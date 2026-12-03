'use strict';
// Conservative tags based on the English catalog and explicit, app-specific overrides.
// A source link alone does not establish an open-source license.
globalThis.CATALOG_BADGES=function(app,lang){
 const name=app.name.replace(/^⭐\s*Recommended\s*—\s*/,'');
 const text=[app.name,app.description,app.source,app.install].join(' ');
 const tags=new Set();
 if(app.name.startsWith('⭐'))tags.add('recommended');
 if(/closed[- ]source|not published as open source/i.test(text))tags.add('closed');
 else if(!/advertised source URL is currently unavailable/i.test(text)&&/open[- ]source|FOSS|GPLv[23]/i.test(text))tags.add('open');
 if(/\bdeprecated\b/i.test(app.description))tags.add('deprecated');
 else if(/\blegacy\b|maintenance-only|final feature release|upstream updates are infrequent/i.test(app.description))tags.add('legacy');
 if(/compatibility (?:varies|depends|is)|ROM\/Android-Auto dependent|old target SDK|OEM compatibility varies|may lag upstream/i.test(app.description))tags.add('version');
 if(/root-based app\/data backup/i.test(app.description))tags.add('root');
 if(/optional Shizuku\/root|root-assisted|root-based hosts|optional root-based|may require ADB-granted permissions or root|Shizuku\/root\/device-owner|root modes/i.test(app.description))tags.add('rootOptional');
 if(/optional Shizuku|supports Shizuku|Shizuku\/root|Shizuku\/ADB|Shizuku, ADB|Shizuku and root-assisted|Shizuku\/UiAutomation/i.test(app.description))tags.add('shizukuOptional');
 if(['Canta','Install with Options','MagicDesk'].includes(name))tags.add('shizuku');
 if(['Mirror — Screen Mirroring Manager','Extend — Display Manager for Android'].includes(name))tags.add('shizukuOptional');
 if(name==='Shizuku'){tags.add('open');tags.add('rootOptional');}
 if(/free trial/i.test(app.description))tags.add('trial');
 else if(/full paid version|paid edition|one-time purchase/i.test(app.description))tags.add('paid');
 else if(/free tier|free-tier|some features paid/i.test(app.description))tags.add('freemium');
 else if(/fully free\/libre|free\/open-source/i.test(app.description))tags.add('free');
 const translations={en:{recommended:'Recommended',open:'Open source',closed:'Closed source',root:'Root required',rootOptional:'Root option',shizuku:'Shizuku',shizukuOptional:'Shizuku option',free:'Free',paid:'Paid',trial:'Trial',freemium:'Free tier / paid',deprecated:'Deprecated',legacy:'Legacy',version:'Version-sensitive'},ru:{recommended:'Рекомендуем',open:'Открытый код',closed:'Закрытый код',root:'Нужен root',rootOptional:'Root опционально',shizuku:'Shizuku',shizukuOptional:'Shizuku опционально',free:'Бесплатно',paid:'Платно',trial:'Пробная версия',freemium:'Бесплатный тариф / платно',deprecated:'Устарело',legacy:'Legacy',version:'Зависит от версии'}};
 return [...tags].map(t=>translations[lang==='ru'?'ru':'en'][t]);
};
