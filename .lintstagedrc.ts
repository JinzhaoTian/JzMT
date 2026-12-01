import type { Configuration } from 'lint-staged';
import path from 'path';

const buildEslintCommand = (filenames: string[]): string =>
    `eslint --fix ${filenames
        .map((f) => path.relative(process.cwd(), f))
        .join(' ')}`;

const config: Configuration = {
    '*.{js,jsx,ts,tsx}': [buildEslintCommand],
    '**/*.{js,jsx,tsx,ts,less,md,json}': ['prettier --write']
};

export default config;
