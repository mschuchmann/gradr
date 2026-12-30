import{A as e,i,j as r,n,o,t}from"./index-NLJNvWNH.js";var a=`// Verbindet eine KI-App mit %APP% auf demselben Rechner. Es wird nichts gespeichert und nichts ins Internet geschickt.
'use strict'
const fs = require('fs'), net = require('net'), os = require('os'), path = require('path'), rl = require('readline')
const T = JSON.parse(fs.readFileSync(path.join(__dirname, 'tools.json'), 'utf8')), INFO = { name: '%KENNUNG%', title: '%APP%', version: '%VERSION%' }
const MODERN = '2026-07-28', LEGACY = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05'], K = 'io.modelcontextprotocol/'
const ZU = '%APP% ist nicht geöffnet, oder die KI-Verbindung ist dort ausgeschaltet. Bitte die App öffnen, entsperren und in den Einstellungen unter „KI verbinden“ einschalten.'
const home = os.homedir(), E = process.env
const base = process.platform === 'win32' ? E.APPDATA || path.join(home, 'AppData', 'Roaming') : process.platform === 'darwin' ? path.join(home, 'Library', 'Application Support') : E.XDG_DATA_HOME || path.join(home, '.local', 'share')
const forward = (name, args) => new Promise(ok => {
  let v; try { v = JSON.parse(fs.readFileSync(path.join(base, 'de.lehrer-app.desktop', 'ki.json'), 'utf8')) } catch { return ok({ text: ZU, error: true }) }
  let b = ''; const s = net.connect(v.port, '127.0.0.1', () => s.write(JSON.stringify({ token: v.token, name, args }) + '\\n')); s.setEncoding('utf8'); s.setTimeout(30000, () => s.destroy())
  s.on('data', d => { b += d }); s.on('error', () => { }); s.on('close', () => { try { const r = JSON.parse(b); ok({ text: String(r.text), error: !!r.error }) } catch { ok({ text: ZU, error: true }) } })
})
const send = o => process.stdout.write(JSON.stringify({ jsonrpc: '2.0', ...o }) + '\\n')
async function answer(m) {
  if (!m || m.id === undefined || m.id === null || typeof m.method !== 'string') return
  const id = m.id, p = m.params || {}, ver = p._meta && p._meta[K + 'protocolVersion'], modern = ver === MODERN, err = (code, message, data) => send({ id, error: { code, message, ...(data && { data }) } })
  if (ver && !modern && !LEGACY.includes(ver)) return err(-32022, 'Unsupported protocol version', { supported: [MODERN], requested: ver })
  let r
  if (m.method === 'initialize') r = { protocolVersion: LEGACY.includes(p.protocolVersion) ? p.protocolVersion : LEGACY[0], capabilities: { tools: {} }, serverInfo: INFO, instructions: T.instructions }
  else if (m.method === 'server/discover') r = { supportedVersions: [MODERN], capabilities: { tools: {} }, instructions: T.instructions, ttlMs: 3600000, cacheScope: 'public' }
  else if (m.method === 'ping') r = {}
  else if (m.method === 'tools/list') r = { tools: T.tools, ...(modern && { ttlMs: 3600000, cacheScope: 'public' }) }
  else if (m.method === 'tools/call') { if (!T.tools.some(t => t.name === p.name)) return err(-32602, 'Unknown tool'); const a = await forward(p.name, p.arguments || {}); r = { content: [{ type: 'text', text: a.text }], isError: a.error } }
  else return err(-32601, 'Method not found')
  if (modern || m.method === 'server/discover') { r.resultType = 'complete'; r._meta = { [K + 'serverInfo']: INFO } }
  send({ id, result: r })
}
rl.createInterface({ input: process.stdin }).on('line', l => { if (!l.trim()) return; let m; try { m = JSON.parse(l) } catch { return send({ id: null, error: { code: -32700, message: 'Parse error' } }) } answer(m) })
`,s=s=>o({"manifest.json":i(JSON.stringify({manifest_version:`0.3`,name:r.toLowerCase(),display_name:e,version:t,description:`Noten, Anwesenheit, Hausaufgaben und Lehrerplaner in ${e} auf Zuruf eintragen.`,long_description:`Verbindet Claude mit ${e} auf diesem Rechner. Die App muss geöffnet und entsperrt sein, und in ihren Einstellungen muss „KI verbinden“ eingeschaltet sein.`,author:{name:`Marius Schuchmann`},icon:`icon.png`,server:{type:`node`,entry_point:`server/index.js`,mcp_config:{command:`node`,args:["${__dirname}/server/index.js"],env:{}}},tools:n.tools.map(e=>({name:e.name,description:e.description})),compatibility:{platforms:[`win32`,`darwin`,`linux`],runtimes:{node:`>=18.0.0`}}},null,1)),"server/index.js":i(a.replace(`%VERSION%`,t).replaceAll(`%APP%`,e).replace(`%KENNUNG%`,r.toLowerCase())),"server/tools.json":i(JSON.stringify(n)),"icon.png":s});export{s as mcpb};