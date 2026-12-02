# Catalog website

Edit both root README tables in matching order. Regenerate locally with Node.js, no dependencies:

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

The remaining cards retain initials until an authentic icon can be copied locally. `node scripts/import-store-icons.mjs` lists official Google Play/F-Droid sources; `node scripts/import-store-icons.mjs --apply` attempts an offline-site maintenance import (requires network access in the maintainer's environment). Optionally add `--only=App name`. Review the images and rights before committing; the script does not add external runtime requests. It was added because store pages can be inspected but image bytes could not be downloaded in the current connector environment. The importer has not been live-network tested. No CI.
