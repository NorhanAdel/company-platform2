import mongoose, { Schema } from "mongoose";

const LocalizedTextSchema = new Schema(
  {
    ar: {
      type: String,
      required: true,
    },

    en: {
      type: String,
      default: "",
    },

    fr: {
      type: String,
      default: "",
    },

    ru: {
      type: String,
      default: "",
    },

    zh: {
      type: String,
      default: "",
    },
  },
  {
    _id: false,
  }
);

const NewsSchema = new Schema({
  title: {
    type: LocalizedTextSchema,
    required: true,
  },

  description: {
    type: LocalizedTextSchema,
    required: true,
  },

  images: {
    type: [String],
    required: true,
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const News =
  mongoose.models.News ||
  mongoose.model("News", NewsSchema);

export default News;