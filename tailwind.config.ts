// tailwind.config.ts
import type { Config } from 'tailwindcss'

export default {
  content: [
    './components/**/*.{js,vue,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './plugins/**/*.{js,ts}',
    './nuxt.config.{js,ts}',
    './app.vue',
  ],
  
  theme: {
    extend: {
      fontFamily: {
        'fontania': ['Fontania', 'sans-serif'],
      },
      // You can add other customizations here, such as:
      // colors, spacing, animation, etc.
    },
  },
  plugins: [],
} satisfies Config