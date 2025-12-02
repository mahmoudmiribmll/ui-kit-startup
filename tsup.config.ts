import { defineConfig } from 'tsup';
import { mkdirSync, readFileSync, writeFileSync } from 'fs';
import { resolve } from 'path';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['cjs', 'esm'],
  dts: true,
  sourcemap: true,
  clean: true,
  external: ['react', 'react-dom'],
  injectStyle: false,
  treeshake: true,
  splitting: false,
  minify: false,
  onSuccess: async () => {
    // Copy CSS to dist, stripping development-only directives
    mkdirSync('dist', { recursive: true });

    let css = readFileSync(resolve('src/styles/globals.css'), 'utf-8');

    // Remove @config and @source directives - these are for local dev only
    // Consumers will use their own Tailwind config and source paths
    css = css
      .replace(/@config\s+["'][^"']+["'];\n?/g, '')
      .replace(/@source\s+["'][^"']+["'];\n?/g, '')
      // Also remove @import 'tailwindcss' - consumers handle their own Tailwind setup
      .replace(/@import\s+['"]tailwindcss['"];\n?/g, '');

    writeFileSync(resolve('dist/styles.css'), css);
  },
});
