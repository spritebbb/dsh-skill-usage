/**
 * Build the client bundle (lib/client.js): esbuild CJS → wrap in the
 * `__ModuleLoader__.load({ id, factory })` format consumed by the DSH modules
 * service.
 */
import { writeFileSync } from 'node:fs'
import { build } from 'esbuild'

const PACKAGE_NAME = 'dsh-skill-usage'

const result = await build({
  entryPoints: ['src/client/index.ts'],
  bundle: true,
  outfile: 'lib/client.js',
  format: 'cjs',
  platform: 'browser',
  target: 'es2022',
  jsx: 'automatic',
  jsxImportSource: 'react',
  // Framework packages are provided by the host shell; never bundle them.
  external: [
    'react',
    'react-dom',
    '@deepseek-ai/*',
  ],
  sourcemap: false,
  write: false,
})

const code = result.outputFiles[0].text

// Wrap in the module loader factory registration format.
const wrapped = `window.__ModuleLoader__.load({
	id: "${PACKAGE_NAME}",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
${code.replace(/\n/g, '\n' + '\t\t')}
		return module.exports;
	}
});\n`

writeFileSync('lib/client.js', wrapped, 'utf8')
console.log(`[build:client] lib/client.js written (${Buffer.byteLength(wrapped)} bytes)`)
