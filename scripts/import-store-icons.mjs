// Manual maintenance only; never loaded by the public website.
// Node.js 20+. Run from the repository root.
// Default is a source inventory. --apply downloads and records verified store-page artwork.
import { readFileSync, writeFileSync } from 'node:fs';
const sources = {
  "spacedesk": "https://play.google.com/store/apps/details?id=ph.spacedesk.beta&hl=en",
  "SuperDisplay": "https://play.google.com/store/apps/details?id=com.kelocube.mirrorclient&hl=en",
  "Chrome Remote Desktop": "https://play.google.com/store/apps/details?id=com.google.chromeremotedesktop&hl=en",
  "CPU X": "https://play.google.com/store/apps/details?id=com.abs.cpu_z_advance&hl=en",
  "Hidden Settings": "https://play.google.com/store/apps/details?id=com.ceyhan.sets&hl=en",
  "SetEdit (Settings Database Editor)": "https://play.google.com/store/apps/details?id=by4a.setedit22&hl=en",
  "External Keyboard Helper Pro (EKH)": "https://play.google.com/store/apps/details?id=com.apedroid.hwkeyboardhelper&hl=en",
  "MacroDroid": "https://play.google.com/store/apps/details?id=com.arlosoft.macrodroid&hl=en",
  "Automate (LlamaLab)": "https://play.google.com/store/apps/details?id=com.llamalab.automate&hl=en",
  "Automation (Jens Schröder)": "https://play.google.com/store/apps/details?id=com.jens.automation2&hl=en",
  "Termius": "https://play.google.com/store/apps/details?id=com.server.auditor.ssh.client&hl=en",
  "ZArchiver": "https://play.google.com/store/apps/details?id=ru.zdevs.zarchiver&hl=en",
  "v2RayTun": "https://play.google.com/store/apps/details?id=com.v2raytun.android&hl=en",
  "V2rayGG": "https://play.google.com/store/apps/details?id=com.github.v2raygg&hl=en",
  "Shadowrocket for Android (Cross Ltd.)": "https://play.google.com/store/apps/details?id=com.v2cross.proxy&hl=en",
  "V2BOX": "https://play.google.com/store/apps/details?id=dev.hexasoftware.v2box&hl=en",
  "V2Ray Client+ (V2ray VPN Client: Xray Vless)": "https://play.google.com/store/apps/details?id=com.v2ray.client&hl=en",
  "Happ — Proxy Utility": "https://play.google.com/store/apps/details?id=com.happproxy&hl=en",
  "Headunit Reloaded (HUR)": "https://play.google.com/store/apps/details?id=gb.xxy.hr&hl=en",
  "AirMusic Pro": "https://play.google.com/store/apps/details?id=app.airmusic.pro&hl=en",
  "AirMusic Trial": "https://play.google.com/store/apps/details?id=app.airmusic.trial&hl=en",
  "AudioRelay": "https://play.google.com/store/apps/details?id=com.azefsw.audioconnect&hl=en",
  "NFC Tools": "https://play.google.com/store/apps/details?id=com.wakdev.wdnfc&hl=en",
  "NFC Tools Pro": "https://play.google.com/store/apps/details?id=com.wakdev.nfctools.pro&hl=en",
  "NFC TagWriter by NXP": "https://play.google.com/store/apps/details?id=com.nxp.nfc.tagwriter&hl=en",
  "NFC TagInfo by NXP": "https://play.google.com/store/apps/details?id=com.nxp.taginfolite&hl=en",
  "MIFARE Ultralight Tool": "https://play.google.com/store/apps/details?id=com.mtoolstec.mifareultralighttool&hl=en",
  "MTools": "https://play.google.com/store/apps/details?id=tk.toolkeys.mtools&hl=en",
  "MTools BLE": "https://play.google.com/store/apps/details?id=com.mtoolstec.mtoolsLite&hl=en",
  "Google Chrome": "https://play.google.com/store/apps/details?id=com.android.chrome&hl=en",
  "Comet": "https://play.google.com/store/apps/details?id=ai.perplexity.comet&hl=en"
};
const PREFIX = 'globalThis.APP_ICONS = ';
const original = readFileSync('docs/icons.js', 'utf8');
const icons = JSON.parse(original.slice(PREFIX.length).replace(/;\s*$/, ''));
const missing = Object.entries(sources).filter(([name]) => !Object.hasOwn(icons, name));
const apply = process.argv.includes('--apply');
const only = process.argv.find(arg => arg.startsWith('--only='))?.slice(7);
const selected = missing.filter(([name]) => !only || name === only);
if (!apply) {
  console.log(JSON.stringify(Object.fromEntries(selected), null, 2));
  console.log('Use --apply to import locally, then visually review each result before committing.');
  process.exit(0);
}
function decode(s) { return s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&#x([0-9a-f]+);/gi, (_, v) => String.fromCodePoint(parseInt(v, 16))).replace(/&#(\d+);/g, (_, v) => String.fromCodePoint(Number(v))); }
function attrs(tag) {
  const result = {};
  for (const m of tag.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)) result[m[1].toLowerCase()] = decode(m[2] ?? m[3]);
  return result;
}
function iconUrl(html, page) {
  const tags = [...html.matchAll(/<(?:meta|img)\b[^>]*>/gi)].map(m => attrs(m[0]));
  const play = new URL(page).hostname === 'play.google.com';
  const specific = tags.find(a => play ? /^icon image$/i.test(a.alt || '') : (a.class || '').split(/\s+/).includes('package-icon'));
  const og = tags.find(a => a.property === 'og:image');
  const raw = specific?.src || (play ? og?.content : null);
  if (!raw) throw Error('App-specific icon metadata not found');
  const url = new URL(raw, page);
  if (url.protocol !== 'https:' || url.username || url.password) throw Error('Unexpected image URL');
  if (play ? url.hostname !== 'play-lh.googleusercontent.com' : url.hostname !== 'f-droid.org' || !/^\/(repo|archive)\//.test(url.pathname)) throw Error('Unexpected image host/path: ' + url.hostname);
  return url.href;
}
async function load(url, allowed, limit) {
  let current = new URL(url);
  for (let i=0; i<5; i++) {
    if (current.protocol !== 'https:' || !allowed.includes(current.hostname) || current.username || current.password || current.port) throw Error('Unexpected URL or redirect');
    const res = await fetch(current, {redirect:'manual',signal:AbortSignal.timeout(20000),headers:{'User-Agent':'Mozilla/5.0 (Android 13; Mobile) AppleWebKit/537.36 Chrome/131.0 Mobile Safari/537.36','Accept-Language':'en-US,en;q=0.9'}});
    if (res.status >= 300 && res.status < 400) {
      const loc = res.headers.get('location'); if (!loc) throw Error('Redirect missing location');
      current = new URL(loc, current); continue;
    }
    if (!res.ok) throw Error('HTTP '+res.status);
    const chunks=[]; let size=0;
    for await (const chunk of res.body) {
      size+=chunk.length;
      if(size>limit) throw Error('Response exceeds size limit');
      chunks.push(Buffer.from(chunk));
    }
    return Buffer.concat(chunks);
  }
  throw Error('Too many redirects');
}
function mime(bytes) {
  if (bytes.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]))) return 'image/png';
  if(bytes.subarray(0,3).equals(Buffer.from([255,216,255]))) return 'image/jpeg';
  if(bytes.toString('ascii',0,4)==='RIFF' && bytes.toString('ascii',8,12)==='WEBP') return 'image/webp';
  throw Error('Not a supported image format');
}
const imported=[];
for (const [name,page] of selected) {
  try {
    const host=new URL(page).hostname;
    const html=(await load(page,[host],8*1024*1024)).toString('utf8');
    const url=iconUrl(html,page);
    const bytes=await load(url,[new URL(url).hostname],1024*1024);
    icons[name]='data:'+mime(bytes)+';base64,'+bytes.toString('base64');
    imported.push({name,page,url});
    console.log('Imported '+name);
  } catch(e) { console.error(name+': '+e.message); }
}
if(imported.length){
  writeFileSync('docs/icons.js',PREFIX+JSON.stringify(icons)+';\n');
  const path='docs/MAINTENANCE.md';
  const notes=readFileSync(path,'utf8');
  const lines=imported.map(x=>'- '+x.name+': '+x.page+' (store icon: '+x.url+')').join('\n');
  writeFileSync(path,notes+'\n\n### Store icon import ('+new Date().toISOString().slice(0,10)+')\n'+lines+'\n');
}
console.log('Imported '+imported.length+' / '+selected.length+'; manually review before committing.');
