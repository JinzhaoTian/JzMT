import lexicalPlugin from '@lexical/eslint-plugin';
import nextCoreWebVitals from 'eslint-config-next/core-web-vitals';
import nextTypescript from 'eslint-config-next/typescript';
import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended';

const eslintConfig = [
    ...nextCoreWebVitals,
    ...nextTypescript,
    lexicalPlugin.configs['flat/recommended'],
    eslintPluginPrettierRecommended,
    {
        rules: {
            '@typescript-eslint/no-empty-object-type': 'off',
            '@typescript-eslint/no-unused-vars': 'off',
            'prettier/prettier': 'error'
        }
    }
];

export default eslintConfig;
