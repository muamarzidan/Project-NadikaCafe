import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

import nadikaCodingStandards from "./eslint-rules/coding-standards.mjs";


const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  {
    ignores: [".next/**", "out/**", "build/**", "next-env.d.ts"],
  },
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    plugins: {
      nadika: nadikaCodingStandards,
    },
    rules: {
      // 1. Wajib titik koma (;) di semua akhir statement & deklarasi
      semi: ["error", "always"],
      "no-extra-semi": "off",
      "nadika/require-declaration-semicolon": "error",

      // 2. Pisahkan import library eksternal dan import internal proyek dengan 1 baris kosong
      "nadika/import-group-spacing": "error",

      // 3. Beri jarak tepat 2 baris kosong antara area import dan kode utama
      "nadika/import-padding-after": "error",
    },
  },
];

export default eslintConfig;
