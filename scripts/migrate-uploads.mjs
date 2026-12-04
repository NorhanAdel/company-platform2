import mongoose from "mongoose";
import { v2 as cloudinary } from "cloudinary";
import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";

const COLLECTIONS = ["branches", "news", "reports"];

const FIELDS = {
  branches: ["mainImage", "images"],
  news: ["images"],
  reports: ["images"],
};

const MONGODB_URI = process.env.MONGODB_URI;
const CLOUDINARY_CLOUD_NAME = process.env.CLOUDINARY_CLOUD_NAME;
const CLOUDINARY_API_KEY = process.env.CLOUDINARY_API_KEY;
const CLOUDINARY_API_SECRET = process.env.CLOUDINARY_API_SECRET;

const APPLY = process.argv.includes("--apply");

function validateEnvironment() {
  const required = {
    MONGODB_URI,
    CLOUDINARY_CLOUD_NAME,
    CLOUDINARY_API_KEY,
    CLOUDINARY_API_SECRET,
  };

  const missing = Object.entries(required)
    .filter(([, value]) => !value)
    .map(([key]) => key);

  if (missing.length) {
    throw new Error(`Missing environment variables: ${missing.join(", ")}`);
  }
}

function configureCloudinary() {
  cloudinary.config({
    cloud_name: CLOUDINARY_CLOUD_NAME,
    api_key: CLOUDINARY_API_KEY,
    api_secret: CLOUDINARY_API_SECRET,
    secure: true,
  });
}

function isLocalUpload(value) {
  return typeof value === "string" && value.startsWith("/uploads/");
}

function getLocalFilePath(uploadPath) {
  const relativePath = uploadPath.replace(/^\/+/, "");
  const uploadsRoot = path.resolve(process.cwd(), "public", "uploads");
  const fullPath = path.resolve(process.cwd(), "public", relativePath);

  if (
    fullPath !== uploadsRoot &&
    !fullPath.startsWith(uploadsRoot + path.sep)
  ) {
    throw new Error(`Invalid upload path: ${uploadPath}`);
  }

  return fullPath;
}

function createPublicId(oldPath) {
  const hash = crypto.createHash("sha256").update(oldPath).digest("hex");

  return `al-dhaheri/uploads/${hash}`;
}

async function uploadToCloudinary(oldPath) {
  const localFile = getLocalFilePath(oldPath);
  const publicId = createPublicId(oldPath);

  await fs.access(localFile);

  try {
    const existing = await cloudinary.api.resource(publicId, {
      resource_type: "image",
    });

    return existing.secure_url;
  } catch (error) {
    const result = await cloudinary.uploader.upload(localFile, {
      folder: "al-dhaheri/uploads",
      public_id: path.posix.basename(publicId),
      resource_type: "image",
      overwrite: false,
    });

    return result.secure_url;
  }
}

async function main() {
  validateEnvironment();
  configureCloudinary();

  console.log("Connecting to MongoDB...");

  await mongoose.connect(MONGODB_URI, {
    dbName: "test",
  });

  const db = mongoose.connection.db;

  if (!db) {
    throw new Error("MongoDB database connection is not available.");
  }

  console.log(`Connected to database: ${db.databaseName}`);
  console.log(`MODE: ${APPLY ? "APPLY" : "DRY RUN"}`);

  const collectionData = {};
  const allPaths = new Set();

  for (const collectionName of COLLECTIONS) {
    const collection = db.collection(collectionName);
    const documents = await collection.find({}).toArray();
    const fields = FIELDS[collectionName];

    collectionData[collectionName] = {
      collection,
      documents,
      fields,
    };

    let documentPathCount = 0;

    for (const doc of documents) {
      for (const field of fields) {
        const value = doc[field];

        if (isLocalUpload(value)) {
          allPaths.add(value);
          documentPathCount++;
        } else if (Array.isArray(value)) {
          for (const item of value) {
            if (isLocalUpload(item)) {
              allPaths.add(item);
              documentPathCount++;
            }
          }
        }
      }
    }

    console.log(
      `${collectionName}: ${documents.length} documents, ${documentPathCount} local image references`
    );
  }

  const existingPaths = [];
  const missingPaths = [];

  for (const uploadPath of allPaths) {
    try {
      await fs.access(getLocalFilePath(uploadPath));
      existingPaths.push(uploadPath);
    } catch {
      missingPaths.push(uploadPath);
    }
  }

  console.log("\nImage scan results:");
  console.log(`Total unique local paths: ${allPaths.size}`);
  console.log(`Files found locally: ${existingPaths.length}`);
  console.log(`Files missing locally: ${missingPaths.length}`);

  if (missingPaths.length) {
    console.error("\nMissing local image files:");

    for (const file of missingPaths) {
      console.error(`- ${file}`);
    }

    if (APPLY) {
      throw new Error(
        "Migration stopped. MongoDB was NOT updated because some local files are missing."
      );
    }
  }

  if (!APPLY) {
    console.log("\nDRY RUN completed. MongoDB was not changed.");
    console.log(
      "If the scan looks correct, run the script again with --apply."
    );
    return;
  }

  const backupFolder = path.join(process.cwd(), "backups");

  await fs.mkdir(backupFolder, { recursive: true });

  const timestamp = new Date().toISOString().replace(/[:.]/g, "-");

  const backupPath = path.join(
    backupFolder,
    `image-migration-${timestamp}.json`
  );

  const backup = {
    createdAt: new Date().toISOString(),
    database: db.databaseName,
    collections: {},
  };

  for (const collectionName of COLLECTIONS) {
    const { documents, fields } = collectionData[collectionName];

    backup.collections[collectionName] = documents.map((doc) => {
      const images = {};

      for (const field of fields) {
        if (doc[field] !== undefined) {
          images[field] = doc[field];
        }
      }

      return {
        _id: doc._id.toString(),
        images,
      };
    });
  }

  await fs.writeFile(backupPath, JSON.stringify(backup, null, 2), "utf8");

  console.log(`\nBackup saved: ${backupPath}`);

  const urlMap = new Map();
  let uploadedCount = 0;
  let failedCount = 0;

  console.log("\nUploading images to Cloudinary...");

  for (const oldPath of existingPaths) {
    try {
      const cloudinaryUrl = await uploadToCloudinary(oldPath);

      urlMap.set(oldPath, cloudinaryUrl);
      uploadedCount++;

      console.log(`SUCCESS: ${oldPath}`);
    } catch (error) {
      failedCount++;

      console.error(
        `FAILED: ${oldPath}`,
        error?.error?.message || error?.message || error
      );
    }
  }

  if (failedCount > 0) {
    console.error("\nMigration stopped: Some images failed to upload.");
    console.error("MongoDB was NOT updated. Fix the errors and run again.");
    return;
  }

  if (missingPaths.length > 0) {
    console.error("\nMigration stopped because some files are missing.");
    console.error("MongoDB was NOT updated.");
    return;
  }

  let updatedDocuments = 0;

  for (const collectionName of COLLECTIONS) {
    const { collection, documents, fields } = collectionData[collectionName];

    for (const doc of documents) {
      const updates = {};

      for (const field of fields) {
        const value = doc[field];

        if (typeof value === "string") {
          if (urlMap.has(value)) {
            updates[field] = urlMap.get(value);
          }
        } else if (Array.isArray(value)) {
          const newValue = value.map((item) =>
            typeof item === "string" && urlMap.has(item)
              ? urlMap.get(item)
              : item
          );

          const changed = newValue.some((item, index) => item !== value[index]);

          if (changed) {
            updates[field] = newValue;
          }
        }
      }

      if (Object.keys(updates).length > 0) {
        const result = await collection.updateOne(
          { _id: doc._id },
          { $set: updates }
        );

        if (result.modifiedCount > 0) {
          updatedDocuments++;
        }
      }
    }
  }

  console.log("\nMigration finished.");
  console.log(`Cloudinary uploads/reused files: ${uploadedCount}`);
  console.log(`Upload failures: ${failedCount}`);
  console.log(`Documents updated: ${updatedDocuments}`);
  console.log(`Missing local files: ${missingPaths.length}`);
  console.log(`Backup: ${backupPath}`);
}

main()
  .catch((error) => {
    console.error("\nMigration error:", error.message || error);
    process.exitCode = 1;
  })
  .finally(async () => {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }
  });
