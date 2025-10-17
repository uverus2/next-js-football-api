import { FlatCompat } from '@eslint/eslintrc'
import {globalIgnores} from "eslint/config";
import reactHooks from 'eslint-plugin-react-hooks';

const compat = new FlatCompat({
    baseDirectory: import.meta.dirname,
})

const eslintConfig = [
    globalIgnores([
        "**/node_modules/**",
        ".next/**"
    ]),
    ...compat.config({
        extends: ['next/core-web-vitals', 'next/typescript'],
    }),

    {
        plugins: {
            'react-hooks': reactHooks
        },
        rules: {
            ...reactHooks.configs.recommended.rules,
        }
    }
]

export default eslintConfig