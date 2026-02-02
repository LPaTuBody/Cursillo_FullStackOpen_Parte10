import js from "@eslint/js";
import globals from "globals";
import pluginReact from "eslint-plugin-react";
import stylistic from "@stylistic/eslint-plugin";
import { defineConfig } from "eslint/config";

export default defineConfig([
  js.configs.recommended,
  pluginReact.configs.flat.recommended,
  {
    files: ["**/*.{js,mjs,cjs,jsx}"],
    plugins: {
      js,
      pluginReact,
      "@stylistic": stylistic
    },
    settings: {
      react: { version: "detect" },
    },
    languageOptions: { globals: globals.browser },
    rules: {
      "react/react-in-jsx-scope": "off",
      "react/prop-types": "off",
      "semi": "error",
      "no-dupe-keys": "error",
      "no-dupe-else-if": "error",
      "no-self-assign": "warn",
      "no-self-compare": "warn",
      "no-sparse-arrays": "error",
      "no-unassigned-vars": "warn",
      "no-unreachable": "error",
      "no-unused-vars": "error",
      "eqeqeq": ["error", "always"],
      "no-empty-function": "error",
      "prefer-destructuring": "error",
      "prefer-arrow-callback": "error",
      "@stylistic/max-len": [
        "warn",
        {
          "code": 80,
          "ignoreUrls": true,
          "ignoreStrings": true,
          "ignoreTemplateLiterals": true,
          "ignoreComments": false
        }
      ],
      "@stylistic/arrow-spacing": "error",
      "@stylistic/brace-style": ["error", "1tbs", { "allowSingleLine": true }],
    },
  },
]);
