import { readFileSync, writeFileSync } from 'node:fs'
import { basename } from 'node:path'

const projectName = basename(process.cwd())
const output = readFileSync('docs/test-output.txt', 'utf8').trim().split(/\r?\n/)
const escapeHtml = (value) =>
  value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')

const renderLine = (line) => {
  const safeLine = escapeHtml(line)

  if (line.trim() === '') return '<div class="blank"></div>'
  if (line.startsWith(' ✓')) return `<div class="line pass">${safeLine}</div>`
  if (line.startsWith(' RUN')) return `<div class="line run">${safeLine}</div>`
  if (line.startsWith(' Test Files') || line.trimStart().startsWith('Tests ')) {
    return `<div class="line summary summary-pass">${safeLine}</div>`
  }
  if (line.startsWith(' Start at') || line.startsWith(' Duration')) {
    return `<div class="line muted">${safeLine}</div>`
  }
  if (line.startsWith('>')) return `<div class="line muted">${safeLine}</div>`

  return `<div class="line">${safeLine}</div>`
}

const html = `<!doctype html>
<html lang="id">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Laporan Testing Rak Buku</title>
    <style>
      :root { color-scheme: dark; }
      * { box-sizing: border-box; }
      body {
        min-width: 1220px;
        min-height: 100vh;
        margin: 0;
        padding: 28px;
        background:
          radial-gradient(circle at 12% 0%, rgba(61, 116, 88, 0.22), transparent 24rem),
          #0b1210;
        color: #d7e2da;
        font-family: 'Cascadia Code', Consolas, 'Courier New', monospace;
      }
      .terminal {
        width: 1220px;
        overflow: hidden;
        border: 1px solid #2a3c34;
        border-radius: 14px;
        box-shadow: 0 30px 80px rgba(0, 0, 0, 0.42);
      }
      .terminal-bar {
        display: flex;
        align-items: center;
        gap: 8px;
        height: 44px;
        padding: 0 15px;
        border-bottom: 1px solid #26362f;
        background: #16221d;
      }
      .dot { width: 11px; height: 11px; border-radius: 50%; }
      .dot--red { background: #f06b62; }
      .dot--yellow { background: #e6bd55; }
      .dot--green { background: #62c98c; }
      .terminal-title { margin-left: 8px; color: #8da498; font-size: 12px; }
      .terminal-body {
        padding: 24px 26px 28px;
        background: rgba(7, 12, 10, 0.94);
        font-size: 11.5px;
        line-height: 1.65;
      }
      .prompt { color: #79b98a; }
      .command { color: #f0f5f1; }
      .muted { color: #7e9488; }
      .pass { color: #7dd99b; }
      .run { color: #d7e2da; }
      .summary { color: #f2d38b; font-weight: 700; }
      .summary-pass { color: #79e09c; }
      .line { white-space: pre-wrap; overflow-wrap: anywhere; }
      .blank { height: 8px; }
      .divider { margin: 14px 0; border-top: 1px solid #26362f; }
    </style>
  </head>
  <body>
    <div class="terminal">
      <div class="terminal-bar">
        <span class="dot dot--red"></span>
        <span class="dot dot--yellow"></span>
        <span class="dot dot--green"></span>
        <span class="terminal-title">PowerShell — D:\\PraktikumPaw\\${projectName}</span>
      </div>
      <div class="terminal-body">
        <div class="line"><span class="prompt">PS D:\\PraktikumPaw\\${projectName}&gt;</span> <span class="command">npm run test:run</span></div>
        <div class="line muted">&gt; ${projectName.replaceAll('_', '-')}@0.0.0 test:run</div>
        <div class="line muted">&gt; vitest run</div>
        <div class="blank"></div>
        ${output.map(renderLine).join('\n        ')}
        <div class="divider"></div>
        <div class="line"><span class="prompt">PS D:\\PraktikumPaw\\${projectName}&gt;</span> <span class="muted">_</span></div>
      </div>
    </div>
  </body>
</html>
`

writeFileSync('docs/test-report.html', html)
console.log('docs/test-report.html berhasil dibuat dari docs/test-output.txt')
