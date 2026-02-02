import preset from '../../libs/design-system/tailwind.config.mjs'

/** @type {import('tailwindcss').Config} */
const config = {
  presets: [preset],
  content: [
    './src/**/*.{ts,tsx,mdx}',
    '../../libs/design-system/src/**/*.{ts,tsx,mdx}'
  ]
}

export default config
