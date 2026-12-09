/** @type {import('tailwindcss').Config} */
const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter Variable"', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        serif: ['Fraunces', 'Georgia', 'serif'],
      },
      colors: {
        canvas: v('canvas'),
        surface: v('surface'),
        card: v('card'),
        ink: v('ink'),
        muted: v('muted'),
        dim: v('dim'),
        border: v('border'),
        hairline: v('hairline'),
        strong: v('strong'),
        cta: v('cta'),
        oncta: v('oncta'),
        accent: '#111111',
        success: '#2e6b3c',
        successbg: '#eef3ea',
      },
    },
  },
  plugins: [],
};
