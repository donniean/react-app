import { defineConfig } from 'cspell';

export default defineConfig({
  version: '0.2',
  language: 'en',
  enableGlobDot: true,
  words: [
    // apps
    'webstorm',
    'wechat',
    // brands
    'vercel',
    // Docker
    'buildx',
    'dockerhub',
    // files
    '.autocorrectignore',
    '.autocorrectrc',
    '.browserslistrc',
    '.huskyrc',
    '.markdownlintignore',
    '.ncurc',
    '.nvmrc',
    '.stylelintignore',
    // Git
    'signoff',
    // glossary
    'MECE',
    'SSOT',
    'cooldown',
    'navs',
    'preid',
    // nginx
    'proxied',
    // npm
    'autocorrect',
    'clsx',
    'commitlint',
    'corepack',
    'cssnano',
    'deepmerge',
    'envinfo',
    'immer',
    'mantine',
    'markdownlint',
    'npmjs',
    'numbro',
    'oxfmt',
    'oxlint',
    'rimraf',
    'sonarjs',
    'stylelint',
    'svgr',
    'tailwindcss',
    'tanstack',
    'vitest',
    'zustand',
    // TypeScript
    'nodenext',
    'classname',
    // Vite
    'vite',
    // custom
    'donniean',
  ],
  ignorePaths: [
    '.*ignore',
    '.git/',
    '.gitattributes',
    '.idea/',
    '.vscode/',
    '**/*.min.*',
    '**/*.svg',
    '**/CHANGELOG.md',
    '**/Dockerfile',
    '**/package-lock.json',
    '**/package.json',
    '**/pnpm-lock.yaml',
    '**/pnpm-workspace.yaml',
    '**/yarn.lock',
    'src/routeTree.gen.ts',
  ],
});
