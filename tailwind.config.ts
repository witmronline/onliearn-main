import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{astro,html,js,jsx,ts,tsx,vue,svelte,mdx,md,scss}"],
  theme: {
    extend: {},
  },
  plugins: [],
};

export default config;