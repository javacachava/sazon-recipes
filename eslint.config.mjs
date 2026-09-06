import next from "eslint-config-next";

/**
 * ESLint (flat config) usando el preset oficial de Next.js,
 * que ya incluye reglas de core-web-vitals, TypeScript, React y a11y.
 */
const eslintConfig = [
  ...next,
  {
    ignores: [".next/**", "node_modules/**", "next-env.d.ts"],
  },
];

export default eslintConfig;
