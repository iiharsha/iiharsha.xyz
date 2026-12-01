import nextCoreWebVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

const eslintConfig = [
    ...nextCoreWebVitals,
    ...nextTypescript,
    {
        ignores: [
            "node_modules/**",
            ".next/**",
            "out/**",
            "build/**",
            "next-env.d.ts",
            "src/app/_blog/**", // our ignore blog pages
        ],
    },
    {
        files: ["src/app/og/**/route.tsx"],
        rules: {
            "@next/next/no-img-element": "off",
            "jsx-ally/alt-text": "off",
        },
    },
];

export default eslintConfig;
