'use strict';
// Conservative tags based on the English catalog and explicit, app-specific overrides.
// A source link alone does not establish an open-source license.
// SPDX identifiers reported by the linked repositories on 2026-12-03.
// This records source license metadata, not an audit of every distributed binary.
const verifiedCatalogLicenses={
  "MagicDesk": [
    "mekhontsev/magicdesk",
    "GPL-3.0"
  ],
  "Mirror — Screen Mirroring Manager": [
    "jqssun/android-display-mirror",
    "GPL-3.0"
  ],
  "Extend — Display Manager for Android": [
    "jqssun/android-display-extend",
    "GPL-3.0"
  ],
  "scrcpy": [
    "Genymobile/scrcpy",
    "Apache-2.0"
  ],
  "LocalSend": [
    "localsend/localsend",
    "Apache-2.0"
  ],
  "KDE Connect": [
    "KDE/kdeconnect-android",
    "GPL-2.0"
  ],
  "Syncthing-Fork": [
    "researchxxl/syncthing-android",
    "MPL-2.0"
  ],
  "Round Sync": [
    "newhinton/Round-Sync",
    "GPL-3.0"
  ],
  "Obtainium": [
    "ImranR98/Obtainium",
    "GPL-3.0"
  ],
  "SAI (Split APKs Installer)": [
    "Aefyr/SAI",
    "GPL-3.0"
  ],
  "Install with Options": [
    "zacharee/InstallWithOptions",
    "MIT"
  ],
  "Chronotif": [
    "lgg/chronotif",
    "GPL-3.0"
  ],
  "Canta": [
    "samolego/Canta",
    "LGPL-3.0"
  ],
  "Activity Launcher": [
    "ActivityLauncher/ActivityLauncher",
    "ISC"
  ],
  "Shelter": [
    "PeterCxy/Shelter",
    "GPL-3.0"
  ],
  "SD Maid 2/SE": [
    "d4rken-org/sdmaid-se",
    "GPL-3.0"
  ],
  "Hail": [
    "aistra0528/Hail",
    "GPL-3.0"
  ],
  "Neo Backup": [
    "NeoApplications/Neo-Backup",
    "AGPL-3.0"
  ],
  "LibChecker": [
    "LibChecker/LibChecker",
    "Apache-2.0"
  ],
  "Termux Launcher (PickleHik3)": [
    "PickleHik3/termux-launcher",
    "GPL-3.0"
  ],
  "aShell You": [
    "DP-Hridayan/aShellYou",
    "GPL-3.0"
  ],
  "SnapCrop": [
    "SysAdminDoc/SnapCrop",
    "MIT"
  ],
  "ByeByeDPI / ByeDPI for Android": [
    "romanvht/ByeByeDPI",
    "GPL-3.0"
  ],
  "WG Tunnel": [
    "wgtunnel/android",
    "MIT"
  ],
  "WireGuard (official)": [
    "WireGuard/wireguard-android",
    "Apache-2.0"
  ],
  "RKNHardering": [
    "xtclovver/RKNHardering",
    "AGPL-3.0"
  ],
  "Rethink DNS + Firewall + VPN": [
    "celzero/rethink-app",
    "Apache-2.0"
  ],
  "PCAPdroid": [
    "emanuele-f/PCAPdroid",
    "GPL-3.0"
  ],
  "AdAway": [
    "AdAway/AdAway",
    "GPL-3.0"
  ],
  "KingInstaller": [
    "fcaronte/KingInstaller",
    "GPL-3.0"
  ],
  "AAAD (Android Auto Apps Downloader)": [
    "shmykelsa/AAAD",
    "MIT"
  ],
  "CenturyPlay": [
    "lgg/centuryplay",
    "AGPL-3.0"
  ],
  "Universal Patch Manager": [
    "Jman-Github/Universal-Patch-Manager",
    "GPL-3.0"
  ],
  "ReVanced GmsCore": [
    "ReVanced/GmsCore",
    "Apache-2.0"
  ],
  "MIFARE Classic Tool (MCT)": [
    "ikarus23/MifareClassicTool",
    "GPL-3.0"
  ],
  "RFID Tools (RRG)": [
    "RfidResearchGroup/RFIDtools",
    "GPL-3.0"
  ]
};
globalThis.CATALOG_BADGES=function(app,lang){
 const name=app.name.replace(/^⭐\s*Recommended\s*—\s*/,'');
 const text=[app.name,app.description,app.source,app.install].join(' ');
 const tags=new Set();
 if(app.name.startsWith('⭐'))tags.add('recommended');
 if(/closed[- ]source|not published as open source/i.test(text))tags.add('closed');
 else if(Object.hasOwn(verifiedCatalogLicenses,name))tags.add('open');
 else if(!/advertised source URL is currently unavailable/i.test(text)&&/open[- ]source|FOSS|GPLv[23]/i.test(text))tags.add('open');
 if(/\bdeprecated\b/i.test(app.description))tags.add('deprecated');
 else if(/maintenance-only|final feature release|upstream updates are infrequent/i.test(app.description)||name==='External Keyboard Helper Pro (EKH)')tags.add('legacy');
 if(/compatibility (?:varies|depends|is)|ROM\/Android-Auto dependent|old target SDK|OEM compatibility varies|may lag upstream/i.test(app.description))tags.add('version');
 if(/root-based app\/data backup/i.test(app.description))tags.add('root');
 if(/optional Shizuku\/root|root-assisted|root-based hosts|optional root-based|may require ADB-granted permissions or root|Shizuku\/root\/device-owner|root modes/i.test(app.description))tags.add('rootOptional');
 if(/optional Shizuku|supports Shizuku|Shizuku\/root|Shizuku\/ADB|Shizuku, ADB|Shizuku and root-assisted|Shizuku\/UiAutomation/i.test(app.description))tags.add('shizukuOptional');
 if(['Canta','Install with Options','MagicDesk'].includes(name))tags.add('shizuku');
 if(['Mirror — Screen Mirroring Manager','Extend — Display Manager for Android'].includes(name))tags.add('shizukuOptional');
 if(name==='Shizuku'){tags.add('open');tags.add('rootOptional');}
 if(name==='AirMusic Trial')tags.add('closed');
 if(name==='Cider')tags.add('version');
 if(/free trial/i.test(app.description))tags.add('trial');
 else if(/full paid version|paid edition|one-time purchase/i.test(app.description))tags.add('paid');
 else if(/free tier|free-tier|some features paid/i.test(app.description))tags.add('freemium');
 else if(/fully free\/libre|free\/open-source/i.test(app.description))tags.add('free');
 const translations={en:{recommended:'Recommended',open:'Open source',closed:'Closed source',root:'Root required',rootOptional:'Root option',shizuku:'Shizuku',shizukuOptional:'Shizuku option',free:'Free',paid:'Paid',trial:'Trial',freemium:'Free tier / paid',deprecated:'Deprecated',legacy:'Legacy',version:'Version-sensitive'},ru:{recommended:'Рекомендуем',open:'Открытый код',closed:'Закрытый код',root:'Нужен root',rootOptional:'Root опционально',shizuku:'Shizuku',shizukuOptional:'Shizuku опционально',free:'Бесплатно',paid:'Платно',trial:'Пробная версия',freemium:'Бесплатный тариф / платно',deprecated:'Устарело',legacy:'Legacy',version:'Зависит от версии'}};
 return [...tags].map(t=>translations[lang==='ru'?'ru':'en'][t]);
};
