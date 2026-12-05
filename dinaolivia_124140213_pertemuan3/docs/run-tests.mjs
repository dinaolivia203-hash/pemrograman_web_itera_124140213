import { spawnSync } from 'node:child_process'
import { writeFileSync } from 'node:fs'

// Menjalankan Vitest dan menyimpan output UTF-8 untuk lampiran laporan testing.
const result = spawnSync(
  process.execPath,
  ['node_modules/vitest/vitest.mjs', 'run', '--reporter=verbose'],
  { encoding: 'utf8' },
)

const output = [result.stdout, result.stderr].filter(Boolean).join('')
writeFileSync('docs/test-output.txt', output, 'utf8')
process.stdout.write(output)
process.exit(result.status ?? 1)
