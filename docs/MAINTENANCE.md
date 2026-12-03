# Catalog website

Edit both root README tables in matching order. Mark favorites using the localized ⭐ Recommended / ⭐ Рекомендуем prefix; the generator stably sorts favorites before other apps inside each category and validates bilingual favorite parity. Regenerate locally with Node.js, no dependencies:

```sh
node scripts/generate-catalog.mjs
node scripts/generate-catalog.mjs --check
python -m http.server 8000 --directory docs
```

Open http://localhost:8000. Commit both READMEs and docs/catalog.js together. No custom GitHub Actions workflow. Publishing: Settings → Pages → Deploy from a branch → master → /docs → Save. GitHub performs its built-in Pages deployment. URL: https://lgg.github.io/android-power-user-toolkit/ once enabled.

The site mirrors all app table entries, including Shizuku in two categories. Upstream metadata review is not device compatibility testing. WINGS V is listed per owner approval; Guardian capabilities are noted; P2 generic apps deferred; Round Sync maintenance infrequent; Syncthing-Fork uses researchxxl instead of archived nel0x.

## UI and icons

Apps and guides are generated from both README files. The app/guide views are addressable via #apps and #guides. Keep the two-column desktop grid (one column on phones) and expandable description behavior. Local icons are embedded in docs/icons.js; apps without a verified official asset show a deterministic initials tile. Do not fetch third-party icons on visitor devices. Third-party icons remain subject to their respective rights and are not licensed by this repository's CC BY-NC license.

Icon sources:
- Obtainium: https://github.com/ImranR98/Obtainium/blob/main/android/app/src/main/res/mipmap-xhdpi/ic_launcher.png
- Shizuku: https://github.com/RikkaApps/Shizuku/blob/master/manager/src/main/res/mipmap-xhdpi/ic_launcher.png
- LocalSend: https://github.com/localsend/localsend/blob/main/app/android/app/src/main/res/mipmap-xhdpi/ic_launcher.png
- Key Mapper: https://github.com/keymapperorg/KeyMapper/blob/develop/base/src/main/res/mipmap-xhdpi/ic_launcher.png
- OneXray: https://github.com/YuanDevTeam/OneXray/blob/main/assets/app_icon/blue.png
- Install with Options: https://github.com/zacharee/InstallWithOptions/blob/main/app/src/main/res/mipmap-xhdpi/ic_launcher.webp
- Chronotif: https://github.com/lgg/chronotif/blob/main/website/public/apple-touch-icon.png
- Canta: https://github.com/samolego/Canta/blob/HEAD/androidApp/src/main/res/mipmap-xhdpi/ic_launcher.png
- Activity Launcher: https://github.com/ActivityLauncher/ActivityLauncher/blob/HEAD/app/src/main/res/mipmap-xhdpi/ic_launcher.png
- Rethink DNS + Firewall + VPN: https://github.com/celzero/rethink-app/blob/HEAD/app/src/main/res/mipmap-xhdpi/ic_launcher.png
- PCAPdroid: https://github.com/emanuele-f/PCAPdroid/blob/HEAD/app/src/main/res/mipmap-xhdpi/ic_launcher.png
- SD Maid 2/SE: https://github.com/d4rken-org/sdmaid-se/blob/HEAD/app/src/main/res/mipmap-xhdpi/ic_launcher.png
- aShell You: https://github.com/DP-Hridayan/aShellYou/blob/HEAD/app/src/main/res/mipmap-xhdpi/ic_launcher.png
- WG Tunnel: https://github.com/wgtunnel/android/blob/HEAD/app/src/main/res/mipmap-xhdpi/ic_launcher.webp
- AdAway: https://github.com/AdAway/AdAway/blob/HEAD/app/src/main/res/mipmap-hdpi/icon.png
- Hail: https://github.com/aistra0528/Hail/blob/HEAD/app/src/main/res/mipmap-xhdpi/ic_launcher.png
- LibChecker: https://github.com/LibChecker/LibChecker/blob/HEAD/app/src/main/res/mipmap-xhdpi/ic_launcher.webp
- Moonlight: https://github.com/moonlight-stream/moonlight-android/blob/HEAD/app/src/main/res/mipmap-xhdpi/ic_launcher.png
- MagicDesk: https://github.com/mekhontsev/magicdesk/blob/HEAD/app/src/main/res/mipmap-xhdpi/ic_launcher.png
- Syncthing-Fork: https://github.com/researchxxl/syncthing-android/blob/HEAD/app/src/main/res/mipmap-xhdpi/ic_launcher.png
- Round Sync: https://github.com/newhinton/Round-Sync/blob/HEAD/app/src/main/res/mipmap-xhdpi/ic_launcher.png
- App Manager: https://github.com/MuntashirAkon/AppManager/blob/HEAD/app/src/main/res/mipmap-xhdpi/ic_launcher.png
- Neo Backup: https://github.com/NeoApplications/Neo-Backup/blob/HEAD/src/main/res/mipmap-xhdpi/ic_launcher.png
- Termux: https://github.com/termux/termux-app/blob/HEAD/app/src/main/res/mipmap-xhdpi/ic_launcher.png
- WireGuard (official): https://github.com/WireGuard/wireguard-android/blob/HEAD/ui/src/main/res/mipmap-xhdpi/ic_launcher.png
- TrackerControl: https://github.com/TrackerControl/tracker-control-android/blob/HEAD/fastlane/metadata/android/en-US/images/icon.png
- RKNHardering: https://github.com/xtclovver/RKNHardering/blob/HEAD/fastlane/metadata/android/en-US/images/icon.png
- ByeByeDPI / ByeDPI for Android: https://github.com/romanvht/ByeByeDPI/blob/HEAD/app/src/main/res/mipmap-xhdpi/ic_launcher.webp
- WINGS V: https://github.com/WINGS-N/WINGSV/blob/HEAD/app/src/main/res/mipmap-xhdpi/ic_launcher.webp
- Mirror — Screen Mirroring Manager: https://github.com/jqssun/android-display-mirror/blob/HEAD/fastlane/metadata/android/en-US/images/icon.png
- Extend — Display Manager for Android: https://github.com/jqssun/android-display-extend/blob/HEAD/fastlane/metadata/android/en-US/images/icon.png
- KDE Connect: https://github.com/KDE/kdeconnect-android/blob/HEAD/src/main/res/mipmap-xhdpi/ic_launcher.png
- Shelter: https://github.com/PeterCxy/Shelter/blob/HEAD/app/src/main/res/mipmap-xhdpi/ic_launcher_egg.png
- Pastiera: https://github.com/palsoftware/pastiera/blob/HEAD/app/src/main/res/mipmap-xhdpi/ic_launcher.webp
- Plektra: https://github.com/pkb-rocks/plektra/blob/HEAD/app/src/main/res/mipmap-xhdpi/ic_launcher.webp
- TypeQ25: https://github.com/sriharshaKanukuntla/TypeQ25/blob/HEAD/app/src/main/res/mipmap-xhdpi/ic_launcher.webp
- KeymapKit: https://github.com/mahmutaunal/KeymapKit/blob/HEAD/app/src/main/res/mipmap-xhdpi/ic_launcher.png
- Easer: https://github.com/renyuneyun/Easer/blob/HEAD/app/src/main/res/mipmap-xhdpi/ic_launcher.png
- ShizukuAutoTask: https://github.com/ITAnt/ShizukuAutoTask/blob/HEAD/app/src/main/res/mipmap-xhdpi/ic_launcher.png
- Termux Launcher (PickleHik3): https://github.com/PickleHik3/termux-launcher/blob/HEAD/fastlane/metadata/android/en-US/images/icon.png
- LADB: https://github.com/tytydraco/LADB/blob/HEAD/app/src/main/res/mipmap-xhdpi/ic_launcher.png
- Leaf (web/PWA): https://github.com/lgg/leaf/blob/HEAD/leaf-icon-192.png
- SAI (Split APKs Installer): https://github.com/Aefyr/SAI/blob/HEAD/app/src/normal/res/mipmap-xxxhdpi/icon.png
- scrcpy: https://github.com/Genymobile/scrcpy/blob/HEAD/app/data/scrcpy.png
- sing-box (SFA): https://github.com/SagerNet/sing-box-for-android/blob/HEAD/app/src/main/res/mipmap-xhdpi/ic_launcher.png
- Tailscale: https://github.com/tailscale/tailscale-android/blob/HEAD/android/src/main/res/mipmap-xhdpi/ic_launcher.webp
- Hiddify: https://github.com/hiddify/hiddify-app/blob/HEAD/android/app/src/main/res/mipmap-xhdpi/ic_launcher.webp
- Outline Client: https://github.com/OutlineFoundation/outline-apps/blob/HEAD/client/capacitor/android/app/src/main/res/mipmap-xhdpi/ic_launcher.png
- Orbot: https://github.com/guardianproject/orbot-android/blob/HEAD/app/src/main/res/mipmap-xhdpi/ic_launcher.webp
- KingInstaller: https://github.com/fcaronte/KingInstaller/blob/HEAD/app/src/main/res/mipmap-xhdpi/ic_launcher.webp
- MIFARE Classic Tool (MCT): https://github.com/ikarus23/MifareClassicTool/blob/HEAD/Mifare Classic Tool/app/src/main/res/mipmap-xhdpi/ic_launcher.png
- Chameleon Ultra GUI (CU GUI): https://github.com/GameTec-live/ChameleonUltraGUI/blob/HEAD/chameleonultragui/android/app/src/main/res/mipmap-xhdpi/ic_launcher.png
- Lichess: https://github.com/lichess-org/mobile/blob/HEAD/android/app/src/main/ic_launcher-playstore.png
- YouTube ReVanced / ReVanced Manager: https://github.com/ReVanced/revanced-manager/blob/HEAD/assets/revanced-logo/revanced-logo.svg
- Aurora Store: https://github.com/AuroraOSS/AuroraStore/blob/HEAD/app/src/main/res/mipmap-xhdpi/ic_launcher.png
- Firefox: https://github.com/mozilla-mobile/firefox-android/blob/HEAD/fenix/app/src/release/res/mipmap-xhdpi/ic_launcher.webp
- VLC: https://github.com/videolan/vlc-android/blob/HEAD/application/vlc-android/res/mipmap-xhdpi/ic_launcher.png
- F-Droid: https://github.com/f-droid/fdroidclient/blob/HEAD/app/src/main/res/mipmap-xhdpi/ic_launcher.png
- ReVanced GmsCore: https://github.com/ReVanced/GmsCore/blob/HEAD/play-services-core/src/main/res/mipmap-xhdpi/ic_app_settings.png
- microG Services (upstream): https://github.com/microg/GmsCore/blob/HEAD/play-services-core/src/main/res/mipmap-xhdpi/ic_app_settings.png
- RFID Tools (RRG): https://github.com/RfidResearchGroup/RFIDtools/blob/HEAD/apprts/src/main/res/drawable-hdpi/rfid.png
- Termux:API: https://github.com/termux/termux-api/blob/HEAD/app/src/main/res/drawable/ic_launcher.xml (converted from original Android vector; adaptive background retained where applicable)
- Termux:Widget: https://github.com/termux/termux-widget/blob/HEAD/app/src/main/res/drawable/ic_launcher.xml (converted from original Android vector; adaptive background retained where applicable)
- CenturyPlay: https://github.com/g8row/centuryplay/blob/HEAD/app/src/main/res/drawable/ic_launcher_foreground.xml (converted from original Android vector; adaptive background retained where applicable)
- PCR532: https://github.com/touzi/PCR532/blob/HEAD/android/app/src/main/res/drawable/ic_launcher_foreground.xml (converted from original Android vector; adaptive background retained where applicable)
- Fermata Auto / Fermata Media Player: https://github.com/AndreyPavlenko/Fermata/blob/HEAD/fermata/src/main/res/drawable-anydpi-v24/fermata_l.xml + https://github.com/AndreyPavlenko/Fermata/blob/HEAD/fermata/src/main/res/drawable/fermata_bg.xml (original foreground and gradient converted to SVG)

Recommended Apps cross-check (lgg/my-devices-setup): add applicable Android apps and Leaf PWA; existing entries not duplicated. WINGS V included per owner approval; Guardian privacy caveat retained. Desktop/iOS-only apps and generic developer web apps excluded. No account or purchase details copied.

## Missing icon maintenance

ExKeyMo and AAStore intentionally retain initials per maintainer decision. `node scripts/import-store-icons.mjs` lists official Google Play/F-Droid sources; `node scripts/import-store-icons.mjs --apply` attempts an offline-site maintenance import (requires network access in the maintainer's environment). Optionally add `--only=App name`. Review the images and rights before committing; the script does not add external runtime requests. It was added because store pages can be inspected but image bytes could not be downloaded in the current connector environment. The importer has not been live-network tested. No CI.


### Store icon import (2026-12-02)
- spacedesk: https://play.google.com/store/apps/details?id=ph.spacedesk.beta&hl=en (store icon: https://play-lh.googleusercontent.com/ge3VhZjb-c8ofz6FtXg3N2Gd9H7kslPmb3VphmxvfnLoJvGIujW0rqlrMim7kxiqTJfy2BLvnrj1c_uK93eLIA=w240-h480-rw)
- SuperDisplay: https://play.google.com/store/apps/details?id=com.kelocube.mirrorclient&hl=en (store icon: https://play-lh.googleusercontent.com/D7qOFpkomqTNwYbsWoS8Dsf2JwO9odYKnWBRHA9J2GCoOh4wozMAUQS0Y80Vi---o_ZCad-1VuIXtef5hjzX79c=w240-h480-rw)
- Chrome Remote Desktop: https://play.google.com/store/apps/details?id=com.google.chromeremotedesktop&hl=en (store icon: https://play-lh.googleusercontent.com/F6rQGWPtHDR5IGkqHwlmNVMqy_pNoPtUgEE_JuXuAynlkH9L6Lq5u5WzOMj3NU95vdv6B3NrjZMLEujlDfOxmw=w240-h480-rw)
- CPU X: https://play.google.com/store/apps/details?id=com.abs.cpu_z_advance&hl=en (store icon: https://play-lh.googleusercontent.com/KkDt09ciEG8fJ072ngnt_-6wa0m3Grg9R7CRo-abA3kWz4c2RgzRaxKAugfuiE-Bc52NphnIjJ4KKhcwVtcH=w240-h480-rw)
- Hidden Settings: https://play.google.com/store/apps/details?id=com.ceyhan.sets&hl=en (store icon: https://play-lh.googleusercontent.com/rSCb214Jr9ByTboIp1LoMuG-ooAcsUMPQ0YUZClUuCH9aTMk7aDW7NcfcGHvOZx06KtwpbORcx_S5ZNfegXEJoE=w240-h480-rw)
- SetEdit (Settings Database Editor): https://play.google.com/store/apps/details?id=by4a.setedit22&hl=en (store icon: https://play-lh.googleusercontent.com/kOAgALAjFoxeiau-sAAHMh80-gevEKOdi3jdBRR5-URJCY8x7WITq0r166ZK7_tZQiDBexnAH6nbKeu5u76_zQ=w240-h480-rw)
- External Keyboard Helper Pro (EKH): https://play.google.com/store/apps/details?id=com.apedroid.hwkeyboardhelper&hl=en (store icon: https://play-lh.googleusercontent.com/joy3FjWDsodj51vVOCN_vkpXB68xkYAc0G_KMz-rDmGvG_a1MjT-qQn8zeOLStBgGIPHjSOu5j-XfoLS5dUkgQ=w240-h480-rw)
- MacroDroid: https://play.google.com/store/apps/details?id=com.arlosoft.macrodroid&hl=en (store icon: https://play-lh.googleusercontent.com/Jtx8e9Ievb-DmpQa-68I9e1f6JJ1D63RmjvV9Z5IH2V1FHnekVMtC9hOcityelZXzbEEPd0V4mU7vq6WRLCy=w240-h480-rw)
- Automate (LlamaLab): https://play.google.com/store/apps/details?id=com.llamalab.automate&hl=en (store icon: https://play-lh.googleusercontent.com/5zKwrzhGPJzJzHibo1JUdFvDNWyy6zpfMjObSwvEN46khSGnH3e8GoCLy5KrC-H8ib6cWxC8z0nms-LmKxqTCA=w240-h480-rw)
- Automation (Jens Schröder): https://play.google.com/store/apps/details?id=com.jens.automation2&hl=en (store icon: https://play-lh.googleusercontent.com/5Na-91v83xkcAi4IQeIiLy-OTAECeR4IPb7N4NOX6fkLC0TouLkzXFJUfWX61MZiJnvqcfX50jRVKsZwelqMvw=w240-h480-rw)
- Termius: https://play.google.com/store/apps/details?id=com.server.auditor.ssh.client&hl=en (store icon: https://play-lh.googleusercontent.com/h0zYNf7cjzKrPw8hrRIvyDxDe_OpikNa9rl0Udjrk-LOo5d23IO5DyXKeRyta1rc12j0Ta60LrvwPkoq2P6e1Q=w240-h480-rw)
- ZArchiver: https://play.google.com/store/apps/details?id=ru.zdevs.zarchiver&hl=en (store icon: https://play-lh.googleusercontent.com/ubWO7zLAqlwlULUxKYZuzkPjQFT9U2-MDwHlubO5Eee-Lx3LUzUzhTG_X17NltWEAw3ES66-VtectWveKsBS=w240-h480-rw)
- v2RayTun: https://play.google.com/store/apps/details?id=com.v2raytun.android&hl=en (store icon: https://play-lh.googleusercontent.com/7DrGwiDNQ0kueI2GvddHD2D74ZUFIm041uVqfjqBlba0G6-7WsuxgQGruoEWSVLzd0rAh84w32jZ_FTE14SKLIA=w240-h480-rw)
- V2rayGG: https://play.google.com/store/apps/details?id=com.github.v2raygg&hl=en (store icon: https://play-lh.googleusercontent.com/0RGdvKbhJImrfgCN32FUmGdWGhm7yMiYFQ7fnSeNsLMRLfAyTO2JQu4H_Hx1Qdl5Pfa2j81ixb6-szJ-Vx59KQ=w240-h480-rw)
- Shadowrocket for Android (Cross Ltd.): https://play.google.com/store/apps/details?id=com.v2cross.proxy&hl=en (store icon: https://play-lh.googleusercontent.com/MhAXBxtxOH-q5uhLu3Eqws7A07N2_2PqhN02p9W4rVqRRinvuKON3fcdhH8tBFSwI9Ua-epCLIgS7U4k5Oxc5hI=w240-h480-rw)
- V2BOX: https://play.google.com/store/apps/details?id=dev.hexasoftware.v2box&hl=en (store icon: https://play-lh.googleusercontent.com/qQpPZLi7FtvauCecbDnEbFe8JScW1fOP-EuIkUorFDsFFTa3luf3w48PKXjnaBf3kb4QNFJYBTtWxhZctGy1xyA=w240-h480-rw)
- V2Ray Client+ (V2ray VPN Client: Xray Vless): https://play.google.com/store/apps/details?id=com.v2ray.client&hl=en (store icon: https://play-lh.googleusercontent.com/DSG0qqeqlT4F2KW7WV9Pjfu2CICSx80P4tAODOC_70u65uMb-yxqgS_BrXz7zTUzEgt6WObPUNoa4xETb3y3=w240-h480-rw)
- Headunit Reloaded (HUR): https://play.google.com/store/apps/details?id=gb.xxy.hr&hl=en (store icon: https://play-lh.googleusercontent.com/ozIZUu64v1yO6RsFtjs7kc1rbeln99eBdoesRYRxeLZHcfpUCG9bOv6-51N9Vvedjxw8xAIazMOZ83LyDF9gnw=w240-h480-rw)
- AudioRelay: https://play.google.com/store/apps/details?id=com.azefsw.audioconnect&hl=en (store icon: https://play-lh.googleusercontent.com/3H6hrklDey6YbcoHJCiqN1vUD0MqyGtca6nqBoD2I_gZ-104Vs4pDLNrEQ2TodG5Y5i2MMdSr0TgFLstxv3w=w240-h480-rw)
- NFC Tools: https://play.google.com/store/apps/details?id=com.wakdev.wdnfc&hl=en (store icon: https://play-lh.googleusercontent.com/mJRy-kBTgDb97_JWb7BgLTLNFTWT9k0XKXNJa1fA9EA0SqUh_sCwcOo8D5dCTM_ymKK6Qz76H0P0lVU3iatL2Vs=w240-h480-rw)
- NFC Tools Pro: https://play.google.com/store/apps/details?id=com.wakdev.nfctools.pro&hl=en (store icon: https://play-lh.googleusercontent.com/QtEWUam-ZB9nDfw_94Eko2-lnXw8y2b51fFilAfxtIAt54Zi5oQl5qp0RArgotoI1MG-1hVebMuFWaqMwECdo9o=w240-h480-rw)
- NFC TagWriter by NXP: https://play.google.com/store/apps/details?id=com.nxp.nfc.tagwriter&hl=en (store icon: https://play-lh.googleusercontent.com/xA_mssreGqF8wQdR_Y9bIUaulyFg-LU4LTelrcV7lZPL9MGDsyumHc0lndr_8WScZP-BBV5wPRTROCuCJ-wt=w240-h480-rw)
- NFC TagInfo by NXP: https://play.google.com/store/apps/details?id=com.nxp.taginfolite&hl=en (store icon: https://play-lh.googleusercontent.com/-KDXi9Ceo9GIjZjt1h42jcCOazI8EJWAgqgLlZ5U0mb5skPvPghWF4K5Ge-VTib7T7oPZjdvQlV6BpxOIrDlea8=w240-h480-rw)
- MIFARE Ultralight Tool: https://play.google.com/store/apps/details?id=com.mtoolstec.mifareultralighttool&hl=en (store icon: https://play-lh.googleusercontent.com/CG6kgafjZ2Y-tr7NjZdQt98WGoOoRWFKRIGIYxleWFGTZNkcLbkHVATm2MUGfXteVDJ78SqfGNxrRrj_fCEk=w240-h480-rw)
- MTools: https://play.google.com/store/apps/details?id=tk.toolkeys.mtools&hl=en (store icon: https://play-lh.googleusercontent.com/K7MYQraXS7vaplhb6pQFaJHNtqP2KIxik5NC9oOYOOREskXOYqMVy12xwVEnPKirOyx-Z32JBW7FUxXmDSKMRA=w240-h480-rw)
- MTools BLE: https://play.google.com/store/apps/details?id=com.mtoolstec.mtoolsLite&hl=en (store icon: https://play-lh.googleusercontent.com/2Tef_3OVhmSNnxzllvnhZfL8LVpOOx_iu8rVMa0sUjIUrL-K3fCpu__wkBNAz2_-P9bii887CWDiTvot75qmew=w240-h480-rw)
- Google Chrome: https://play.google.com/store/apps/details?id=com.android.chrome&hl=en (store icon: https://play-lh.googleusercontent.com/gbkzfC3R1fXcGR4Uag1uRSN_123Tpo_KxhVZFLFCatmthFuO1bzPczUomFtxI42YYEQMJeAaZuIFVrTF58gZYg=w240-h480-rw)
- Comet: https://play.google.com/store/apps/details?id=ai.perplexity.comet&hl=en (store icon: https://play-lh.googleusercontent.com/BlNHkzKeSb6wdZGKOHs6AUlnc5D3B9eRWdv31cw8vhaQtRlDC9Oyr5D9vh1_qntBlRIIa-jryhKXvt-f5N7M9x4=w240-h480-rw)


### Catalog artwork follow-up
- Cider: maintainer-supplied WebP artwork, resized from 512×512 to 64×64 for catalog use; not independently verified against current Android release.
- YT Auto: https://github.com/begati/yt-auto/blob/master/app/src/main/res/drawable/ic_launcher_foreground.xml and https://github.com/begati/yt-auto/blob/master/app/src/main/res/drawable/ic_launcher_background.xml (converted adaptive vector to SVG).


### Additional artwork and catalog maintenance
- AirMusic Pro and Trial: shared maintainer-provided logo, resized to 64 × 64 WebP.
- Happ — Proxy Utility: maintainer-provided logo, resized to 64 × 64 WebP.
- AAAD (Android Auto Apps Downloader): https://github.com/shmykelsa/AAAD/blob/main/app/src/main/res/mipmap-xhdpi/ic_launcher.png (upstream icon).
- AAStore retained as deprecated; AAAD is the suggested replacement.

- ShiroiKuma Jiyūsagyōban: https://github.com/ShiroiKuma0/shiroikuma-jiyusagyoban/blob/custom/app/src/main/res/mipmap-hdpi/ic_launcher_foreground.png and https://github.com/ShiroiKuma0/shiroikuma-jiyusagyoban/blob/custom/app/src/main/res/values/ic_launcher_background.xml (original adaptive icon layers composed locally as SVG).

- SnapCrop: https://github.com/SysAdminDoc/SnapCrop/blob/main/app/src/main/res/mipmap-xhdpi/ic_launcher.png (upstream launcher PNG).
- AppManagerNG: https://github.com/SysAdminDoc/AppManagerNG/blob/main/app/src/main/res/mipmap-xhdpi/ic_launcher.png (upstream launcher PNG).

## Static guide pages, Tools Hub and metadata

After changing either README or an existing guide, regenerate both outputs from the repository root:

```sh
node scripts/generate-catalog.mjs
node scripts/generate-pages.mjs
node scripts/generate-catalog.mjs --check
node scripts/generate-pages.mjs --check
node --test scripts/site.test.mjs
````

Guide Markdown remains authoritative. The static page generator supports the repository's headings, paragraphs, bold/italic, links, lists, tables, blockquotes and fenced code; HTML is escaped. Guide pages use `guides/<slug>/` and `guides/<slug>/ru/`; keep slugs stable. If adding a guide later, add its bilingual README index entries and regenerate. Remove obsolete generated directories explicitly if a guide is retired. Tools Hub uses `tools/` and `tools/ru/`. Universal utilities link to Toolbox; register Android-specific modules in `docs/tools/registry.js` with slug and en/ru name/description, and place a static module at `docs/tools/<slug>/index.html`. Use the shared stylesheet and preference script for modules with the corresponding page controls. Add any new public module routes to the sitemap generator. No duplicate utility implementations.

Badges are conservative and use explicit catalog statements plus narrowly scoped app-specific metadata in `docs/metadata.js`; unverified licensing or pricing is left unlabelled. Do not equate GitHub hosting with open source. The copy buttons use Clipboard API with manual-copy fallback. Suggest an app opens a prefilled GitHub issue; it does not submit automatically. PWA/offline and a unified metadata source are separate issues #6 and #7. No custom CI or automated link checker.

The explicit open-source overrides record upstream repository SPDX identifiers as of 2026-12-03; a license on a repository does not establish that every distributed binary matches it. Pricing and capability flags are shown only when supported by the existing catalog. Unknown values are intentionally omitted.
