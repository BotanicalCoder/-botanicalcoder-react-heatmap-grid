import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  dts: true,
  splitting: false,
  sourcemap: true,
  clean: true,
  format: ['esm', 'cjs'],
  target: 'es2020',
  minify: false,
  // copy CSS alongside JS
  // tsup will copy non-TS assets if you mark them as external and re-export path;
  // easiest: just bundle and let CSS be copied by onSuccess:
  onSuccess: 'cp src/styles.css dist/styles.css',
});
