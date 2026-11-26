
"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { useLocale } from "next-intl";
import {
  LockKeyhole,
  Mail,
  ShieldCheck,
  Loader2,
} from "lucide-react";

const translations = {
  ar: {
    title: "لوحة تحكم الأدمن",
    subtitle: "تسجيل الدخول لإدارة الموقع",
    email: "البريد الإلكتروني",
    password: "كلمة المرور",
    emailPlaceholder: "أدخل البريد الإلكتروني",
    passwordPlaceholder: "أدخل كلمة المرور",
    login: "تسجيل الدخول",
    loading: "جاري تسجيل الدخول...",
    required: "من فضلك أدخل البريد الإلكتروني وكلمة المرور",
    invalid: "البريد الإلكتروني أو كلمة المرور غير صحيحة",
    error: "حدث خطأ أثناء تسجيل الدخول",
    dir: "rtl",
  },
  en: {
    title: "Admin Dashboard",
    subtitle: "Sign in to manage the website",
    email: "Email Address",
    password: "Password",
    emailPlaceholder: "Enter your email",
    passwordPlaceholder: "Enter your password",
    login: "Sign In",
    loading: "Signing in...",
    required: "Please enter your email and password",
    invalid: "Invalid email or password",
    error: "An error occurred while signing in",
    dir: "ltr",
  },
  fr: {
    title: "Panneau d’administration",
    subtitle: "Connectez-vous pour gérer le site",
    email: "Adresse e-mail",
    password: "Mot de passe",
    emailPlaceholder: "Entrez votre e-mail",
    passwordPlaceholder: "Entrez votre mot de passe",
    login: "Se connecter",
    loading: "Connexion en cours...",
    required: "Veuillez saisir votre e-mail et votre mot de passe",
    invalid: "E-mail ou mot de passe incorrect",
    error: "Une erreur est survenue lors de la connexion",
    dir: "ltr",
  },
  ru: {
    title: "Панель администратора",
    subtitle: "Войдите, чтобы управлять сайтом",
    email: "Электронная почта",
    password: "Пароль",
    emailPlaceholder: "Введите электронную почту",
    passwordPlaceholder: "Введите пароль",
    login: "Войти",
    loading: "Выполняется вход...",
    required: "Введите электронную почту и пароль",
    invalid: "Неверная почта или пароль",
    error: "Ошибка при входе в систему",
    dir: "ltr",
  },
  zh: {
    title: "管理员控制面板",
    subtitle: "登录以管理网站",
    email: "电子邮箱",
    password: "密码",
    emailPlaceholder: "请输入电子邮箱",
    passwordPlaceholder: "请输入密码",
    login: "登录",
    loading: "正在登录...",
    required: "请输入电子邮箱和密码",
    invalid: "电子邮箱或密码错误",
    error: "登录时发生错误",
    dir: "ltr",
  },
};

type Locale = keyof typeof translations;

export default function AdminLoginPage() {
  const router = useRouter();
  const currentLocale = useLocale();
  const locale: Locale = currentLocale in translations
    ? (currentLocale as Locale)
    : "ar";
  const t = translations[locale];
  const isRTL = locale === "ar";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError(t.required);
      return;
    }

    try {
      setLoading(true);

      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim(),
          password,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        setError(
          response.status === 401 ? t.invalid : result.message || t.error
        );
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError(t.error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main
      dir={t.dir}
      lang={locale}
      className="flex min-h-screen items-center justify-center bg-gray-950 px-4 py-10"
    >
      <div className="w-full max-w-md">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-600/20">
            <ShieldCheck size={34} />
          </div>

          <h1 className="text-3xl font-bold text-white">
            {t.title}
          </h1>

          <p className="mt-2 text-sm text-gray-400">
            {t.subtitle}
          </p>
        </div>

        <div className="rounded-3xl border border-gray-800 bg-gray-900 p-6 shadow-2xl sm:p-8">
          {error && (
            <div
              role="alert"
              className="mb-5 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-semibold text-gray-200"
              >
                {t.email}
              </label>

              <div className="relative">
                <Mail
                  size={19}
                  className={`absolute top-1/2 -translate-y-1/2 text-gray-500 ${
                    isRTL ? "right-4" : "left-4"
                  }`}
                />

                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder={t.emailPlaceholder}
                  autoComplete="username"
                  required
                  className={`w-full rounded-xl border border-gray-700 bg-gray-950 py-3.5 text-white outline-none transition placeholder:text-gray-600 focus:border-blue-500 ${
                    isRTL ? "pr-12 pl-4" : "pl-12 pr-4"
                  }`}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-semibold text-gray-200"
              >
                {t.password}
              </label>

              <div className="relative">
                <LockKeyhole
                  size={19}
                  className={`absolute top-1/2 -translate-y-1/2 text-gray-500 ${
                    isRTL ? "right-4" : "left-4"
                  }`}
                />

                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder={t.passwordPlaceholder}
                  autoComplete="current-password"
                  required
                  className={`w-full rounded-xl border border-gray-700 bg-gray-950 py-3.5 text-white outline-none transition placeholder:text-gray-600 focus:border-blue-500 ${
                    isRTL ? "pr-12 pl-4" : "pl-12 pr-4"
                  }`}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3.5 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 size={20} className="animate-spin" />
                  {t.loading}
                </>
              ) : (
                <>
                  <ShieldCheck size={20} />
                  {t.login}
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}