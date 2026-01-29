// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: "2024-11-01",

  devtools: { enabled: true },

  ssr: false, // SPA + static (ok pour cPanel)

  css: ["~/assets/css/main.css", "@/assets/css/font.css"],

  vite: {
    plugins: [tailwindcss()],
  },

  modules: [
    "@nuxt/eslint",
    "@nuxt/fonts",
    "@nuxt/icon",
    "@nuxt/image",
    "@nuxt/test-utils",
    "@nuxt/scripts",
    "@nuxtjs/google-fonts",
    "nuxt-lucide-icons",
    "@nuxtjs/i18n",
  ],

  nitro: {
    preset: "static",
  },

  // ✅ CORRECTION I18N DÉFINITIVE
  i18n: {
    strategy: "no_prefix",
    defaultLocale: "en",

    // 🔴 FIX PRINCIPAL : empêche navbar.home au premier chargement
    lazy: false,

    langDir: "locales",

    locales: [
      {
        code: "en",
        name: "English",
        file: "en.json",
      },
      {
        code: "fr",
        name: "Français",
        file: "fr.json",
      },
    ],

    vueI18n: "./i18n.config.ts",

    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: "i18n_redirected",
      redirectOn: "root",
      alwaysRedirect: false,
      fallbackLocale: "en",
    },

    compilation: {
      strictMessage: false,
      escapeHtml: false,
    },
  },

  image: {
    cloudinary: {
      baseURL: "https://res.cloudinary.com/duu1gc5sf/image/upload/",
    },
    quality: 80,
    format: ["webp", "jpg"],
    presets: {
      hero: {
        modifiers: {
          format: "webp",
          quality: 85,
          width: 1920,
          height: 1080,
          fit: "cover",
        },
      },
      card: {
        modifiers: {
          format: "webp",
          quality: 80,
          width: 600,
          height: 400,
          fit: "cover",
        },
      },
      thumbnail: {
        modifiers: {
          format: "webp",
          quality: 75,
          width: 300,
          height: 200,
          fit: "cover",
        },
      },
    },
  },

  app: {
    head: {
      title: "Adore Comores - Ecotourism with Passion",
      meta: [
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        {
          name: "description",
          content:
            "Discover the hidden gem of the Indian Ocean with authentic ecotourism experiences. Adore Comores offers excursions and travel packages in the Comoros Islands.",
        },
        { name: "theme-color", content: "#10b981" },

        { property: "og:title", content: "Adore Comores - Ecotourism with Passion" },
        {
          property: "og:description",
          content:
            "Discover the hidden gem of the Indian Ocean with authentic ecotourism experiences. Adore Comores offers excursions and travel packages in the Comoros Islands.",
        },
        {
          property: "og:image",
          content:
            "https://res.cloudinary.com/duu1gc5sf/image/upload/v1755202041/AdoreComores-Logo-photo1_pzk4ok.png",
        },
        { property: "og:type", content: "website" },

        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: "Adore Comores - Ecotourism with Passion" },
        {
          name: "twitter:description",
          content:
            "Discover the hidden gem of the Indian Ocean with authentic ecotourism experiences. Adore Comores offers excursions and travel packages in the Comoros Islands.",
        },
        {
          name: "twitter:image",
          content:
            "https://res.cloudinary.com/duu1gc5sf/image/upload/v1755202041/AdoreComores-Logo-photo1_pzk4ok.png",
        },
      ],
      link: [
        {
          rel: "icon",
          type: "image/x-icon",
          href: "https://res.cloudinary.com/dflnckrc2/image/upload/v1769608004/apple-touch-icon_u4iai4.jpg",
        },
      ],
    },
  },
});
