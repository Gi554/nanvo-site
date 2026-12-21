import { defineConfig } from "astro/config";

export default defineConfig({
  // L'adresse du site, par exemple https://nanvo.app : sert au lien et à l'image de partage.
  site: process.env.ADRESSE_SITE || undefined,
});
