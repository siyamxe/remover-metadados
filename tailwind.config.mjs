/** @type {import('tailwindcss').Config} */
const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;
export default {
  darkMode: 'class',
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
        accent: v('accent'),
        blue: v('blue'),
        bluehi: v('blue-hi'),
        bluebright: v('blue-bright'),
        mint: v('mint'),
        success: v('success'),
        successbg: v('successbg'),
        feature: v('feature'),
        featureink: v('feature-ink'),
        featuremuted: v('feature-muted'),
      },
    },
  },
  plugins: [],
};
