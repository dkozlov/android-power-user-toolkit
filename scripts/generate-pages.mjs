import {readFileSync,writeFileSync,mkdirSync,existsSync} from 'node:fs';
import {dirname} from 'node:path';
const toolsList=[
  [
    "navigation",
    "Navigation Links",
    "Ссылки на карты",
    "Convert map links and routes",
    "Конвертация ссылок на карты и маршруты"
  ],
  [
    "vpn",
    "VPN / Proxy Inspector",
    "VPN / Proxy Inspector",
    "Inspect proxy configurations locally",
    "Локальный разбор конфигураций прокси"
  ],
  [
    "nfc",
    "NFC NDEF",
    "NFC NDEF",
    "Build and decode NDEF records",
    "Создание и разбор записей NDEF"
  ],
  [
    "display",
    "Display PPI / DPI",
    "PPI / DPI экрана",
    "Calculate screen density and Android dp",
    "Расчёт плотности экрана и Android dp"
  ],
  [
    "hash",
    "File Checksums",
    "Контрольные суммы",
    "Calculate SHA-256, SHA-512 and MD5",
    "Расчёт SHA-256, SHA-512 и MD5"
  ],
  [
    "encoders",
    "Encoder / Decoder",
    "Кодирование и декодирование",
    "URL, Base64, HTML and text",
    "URL, Base64, HTML и текст"
  ],
  [
    "json",
    "JSON / YAML / Table",
    "JSON / YAML / таблицы",
    "Format and convert structured data",
    "Форматирование и конвертация данных"
  ],
  [
    "date",
    "Date Converter",
    "Конвертер дат",
    "Unix timestamps and time zones",
    "Unix timestamp и часовые пояса"
  ],
  [
    "qr",
    "QR Generator & Reader",
    "Генератор и сканер QR",
    "Create and read QR codes",
    "Создание и чтение QR-кодов"
  ],
  [
    "base64-image",
    "Base64 Image",
    "Base64 изображений",
    "Encode and decode images",
    "Кодирование и декодирование изображений"
  ]
];
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}

function inline(s,resolve){
 const re=/`([^`]+)`|\[([^\]]+)\]\(([^)]+)\)|\*\*(.+?)\*\*|\*([^*]+)\*|https?:\/\/[^\s<>]+/g;let out="",last=0;
 for(const m of s.matchAll(re)){out+=esc(s.slice(last,m.index));last=m.index+m[0].length;
 if(m[1]!==undefined)out+="<code>"+esc(m[1])+"</code>";
 else if(m[2]!==undefined){const url=resolve(m[3]);out+=url?'<a href="'+esc(url)+'">'+inline(m[2],resolve)+'</a>':esc(m[2]);}
 else if(m[4]!==undefined)out+="<strong>"+inline(m[4],resolve)+"</strong>";
 else if(m[5]!==undefined)out+="<em>"+inline(m[5],resolve)+"</em>";
 else {const url=m[0].replace(/[.,;:!?)]*$/,"");out+='<a href="'+esc(url)+'">'+esc(url)+'</a>'+esc(m[0].slice(url.length));}}
 return out+esc(s.slice(last));
}

function markdown(md,resolve){
 const lines=md.split(/\r?\n/);let i=0,out=[],heading=0,contents=[];
 const render=s=>inline(s,resolve);
 const item=l=>l.match(/^(\s*)([-*]|\d+\.)\s+(.*)$/);
 function list(indent){const first=item(lines[i]),tag=/\d/.test(first[2])?"ol":"ul";let html="<"+tag+">";while(i<lines.length){const m=item(lines[i]);if(!m||m[1].length!==indent||(/\d/.test(m[2])?"ol":"ul")!==tag)break;i++;html+="<li>"+render(m[3]);while(i<lines.length){const child=item(lines[i]);if(child&&child[1].length>indent)html+=list(child[1].length);else if(!child&&lines[i].trim()&&lines[i].match(/^\s+/)?.[0].length>indent){html+="<br>"+render(lines[i++].trim());}else break;}html+="</li>";}return html+"</"+tag+">";}
 function cells(l){return l.trim().replace(/^\||\|$/g,"").split("|").map(x=>x.trim());}
 while(i<lines.length){const l=lines[i];if(!l.trim()){i++;continue;}
 if(/^```/.test(l)){i++;const code=[];while(i<lines.length&&!/^```/.test(lines[i]))code.push(lines[i++]);if(i===lines.length)throw Error("Unclosed code fence");i++;out.push("<pre><code>"+esc(code.join("\n"))+"</code></pre>");continue;}
 const h=l.match(/^(#{1,6})\s+(.+)$/);if(h){i++;const level=h[1].length,id="section-"+(++heading);out.push("<h"+level+' id="'+id+'">'+render(h[2])+"</h"+level+">");if(level===2)contents.push('<a href="#'+id+'">'+render(h[2])+"</a>");continue;}
 if(l.startsWith("|")&&/^\|\s*:?-+/.test(lines[i+1]||"")){const headers=cells(l);i+=2;let table='<div class="table-scroll" tabindex="0"><table><thead><tr>'+headers.map(x=>'<th scope="col">'+render(x)+'</th>').join("")+"</tr></thead><tbody>";while(i<lines.length&&lines[i].startsWith("|")){const row=cells(lines[i++]);if(row.length!==headers.length)throw Error("Unexpected guide table columns");table+="<tr>"+row.map(x=>"<td>"+render(x)+"</td>").join("")+"</tr>";}out.push(table+"</tbody></table></div>");continue;}
 if(item(l)){out.push(list(item(l)[1].length));continue;}
 if(l.startsWith("> ")){const q=[];while(i<lines.length&&lines[i].startsWith("> "))q.push(lines[i++].slice(2));out.push("<blockquote>"+render(q.join(" "))+"</blockquote>");continue;}
 if(/^---+$/.test(l)){out.push("<hr>");i++;continue;}
 const p=[l];i++;while(i<lines.length&&lines[i].trim()&&!/^(#|```|\||> |---+$)/.test(lines[i])&&!item(lines[i]))p.push(lines[i++]);out.push("<p>"+p.map(x=>render(x.trimEnd())+(x.endsWith("  ")?"<br>":" ")).join("").trim()+"</p>");
 }
 return {body:out.join("\n"),contents};
}

function buildPages(data,read){
 const base="https://lgg.github.io/android-power-user-toolkit/",repo="https://github.com/lgg/android-power-user-toolkit",toolbox="https://lgg.github.io/toolbox/", files={},urls=[""];
 const guideRoutes=new Map();
 for(const lang of ["en","ru"])for(const g of data.guides[lang]){if(!/^guides\/[a-z0-9-]+\.md$/.test(g.path))throw Error("Invalid guide path: "+g.path);const slug=g.path.slice(7,-3).replace(lang==="ru"?/-ru$/:/$^/,"");guideRoutes.set(g.path,"guides/"+slug+"/"+(lang==="ru"?"ru/":""));}
 function page({lang,route,other,title,description,active,body}){
 const ru=lang==="ru",prefix="../".repeat(route.split("/").filter(Boolean).length),tr=(a,b)=>ru?b:a;
 const nav=(label,href,key)=>'<a href="'+esc(prefix+href)+'"'+(active===key?' aria-current="page"':'')+'>'+esc(label)+'</a>';
 return '<!doctype html>\n<html lang="'+lang+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="light dark"><title>'+esc(title)+' | Android Power User Toolkit</title><meta name="description" content="'+esc(description)+'"><link rel="canonical" href="'+base+route+'"><link rel="alternate" hreflang="en" href="'+base+(ru?other:route)+'"><link rel="alternate" hreflang="ru" href="'+base+(ru?route:other)+'"><link rel="icon" href="'+prefix+'assets/logo.svg"><script>try{const t=localStorage.getItem("android-toolkit.theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch{}</script><link rel="stylesheet" href="'+prefix+'style.css"><script defer src="'+prefix+'page.js"></script></head><body><main><header><a class="brand" href="'+prefix+'"><img src="'+prefix+'assets/logo.svg" alt="" width="34" height="34"><span>Android Power User Toolkit</span></a><div class="controls"><a class="icon" id="page-lang" hreflang="'+(ru?"en":"ru")+'" href="'+prefix+other+'" aria-label="'+tr("Switch to Russian","Переключить на английский")+'">'+tr("🇷🇺","🇬🇧")+'</a><button type="button" id="page-theme" aria-label="'+tr("Switch theme","Переключить тему")+'">☾</button><a class="icon" href="'+repo+'" aria-label="GitHub">GH</a></div></header><nav class="views" aria-label="'+tr("Catalog","Каталог")+'">'+nav(tr("Apps","Приложения"),"#apps","apps")+nav(tr("Guides","Гайды"),"#guides","guides")+nav(tr("Tools","Инструменты"),ru?"tools/ru/":"tools/","tools")+'</nav>'+body+'<footer><a href="'+repo+'">'+tr("GitHub source","Исходники на GitHub")+'</a><a href="'+repo+'/blob/master/LICENSE">CC BY-NC 4.0</a></footer></main></body></html>\n';
 }
 for(const lang of ["en","ru"]){const ru=lang==="ru",tr=(a,b)=>ru?b:a;
 for(const g of data.guides[lang]){const route=guideRoutes.get(g.path),other=guideRoutes.get(ru?g.path.replace(/-ru\.md$/,".md"):g.path.replace(/\.md$/,"-ru.md"));if(!other)throw Error("Missing translated guide");const prefix="../".repeat(route.split("/").filter(Boolean).length);
 const resolve=href=>{if(/^https?:\/\//.test(href))return href;if(href.startsWith("#"))return href;const path="guides/"+href.replace(/^\.\//,"");return guideRoutes.has(path)?prefix+guideRoutes.get(path):null;};
 const article=markdown(read(g.path),resolve);
 const body='<article class="guide-page"><a class="back" href="'+prefix+'#guides">'+tr("← All guides","← Все гайды")+'</a>'+article.body.replace(/(<\/h1>)/,'$1<nav class="guide-toc" aria-label="'+tr("Contents","Содержание")+'">'+article.contents.join("")+'</nav>')+'<aside class="guide-related"><h2>'+tr("Related tools","Связанные инструменты")+'</h2><a href="'+toolbox+'display/">'+tr("Display PPI / DPI in Toolbox","PPI / DPI экрана в Toolbox")+'</a></aside><p><a href="'+repo+'/blob/master/'+esc(g.path)+'">'+tr("View original Markdown","Исходный Markdown")+'</a></p></article>';
 files["docs/"+route+"index.html"]=page({lang,route,other,title:g.name,description:g.description,active:"guides",body});urls.push(route);}
 const route=ru?"tools/ru/":"tools/",other=ru?"tools/":"tools/ru/",prefix="../".repeat(route.split("/").filter(Boolean).length);
 const cards=toolsList.map(([slug,en,russian,descEn,descRu])=>'<article class="app"><h3>'+esc(tr(en,russian))+'</h3><p>'+esc(tr(descEn,descRu))+'</p><div class="links"><a class="install" href="'+toolbox+slug+'/">'+tr("Open in Toolbox","Открыть в Toolbox")+'</a></div></article>').join("");
 const body='<section class="tool-page"><h1>'+tr("Tools","Инструменты")+'</h1><p class="tool-intro">'+tr("Universal browser utilities are maintained in Toolbox. No duplicate implementations.","Универсальные браузерные утилиты поддерживаются в Toolbox. Без дублирования реализации.")+'</p><p class="tool-intro"><a class="primary-link" href="'+toolbox+'">'+tr("Open Toolbox","Открыть Toolbox")+'</a></p><div class="cards">'+cards+'</div><h2>'+tr("Android-specific tools","Инструменты для Android")+'</h2><div id="android-tools" class="cards" data-tool-root="'+prefix+'tools/"></div><p id="android-tools-empty" class="note">'+tr("No Android-specific browser tools published yet.","Специализированные браузерные инструменты для Android пока не опубликованы.")+'</p></section><script defer src="'+prefix+'tools/registry.js"></script><script defer src="'+prefix+'tools/hub.js"></script>';
 files["docs/"+route+"index.html"]=page({lang,route,other,title:tr("Tools","Инструменты"),description:tr("Browser utilities for Android power users, maintained in Toolbox.","Браузерные утилиты для продвинутых пользователей Android в Toolbox."),active:"tools",body});urls.push(route);}
 files["docs/sitemap.xml"]='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(u=>"<url><loc>"+base+u+"</loc></url>").join("\n")+"\n</urlset>\n";
 return files;
}
const data=JSON.parse(readFileSync('docs/catalog.js','utf8').replace(/^globalThis\.ANDROID_CATALOG = /,'').replace(/;\s*$/,''));
const files=buildPages(data,p=>readFileSync(p,'utf8'));
for(const [path,content] of Object.entries(files)){if(process.argv.includes('--check')){if(!existsSync(path)||readFileSync(path,'utf8')!==content)throw Error('Stale generated page: '+path);}else{mkdirSync(dirname(path),{recursive:true});writeFileSync(path,content);}}
console.log(Object.keys(files).length+' static pages/sitemap checked or generated');
