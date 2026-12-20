#!/bin/sh
# Ana sayfanın sahnesi ve teknik taraf.
#  1) kaynak.js (+ ic.js + pano.js + proje.js) -> giris.js
#  2) pano.css + proje.css + ek.css -> teknik.css  (@scope(.tk) içine alınır ki site.css'le karışmasın)
# Sonra index.html'deki ?v= artırılır. Yollar sahne/derle.sh ile aynı.
cd "$(dirname "$0")"
L=$(cygpath -m "$HOME/Desktop/designs/Sophram_Reklam/video-3d-tam/lib")
G=$(cygpath -m "$HOME/Desktop/designs/maymun-muz-video/work3d/node_modules/three/examples/jsm/loaders/GLTFLoader.js")
E=../../sayda/node_modules/@esbuild/win32-x64/esbuild.exe
"$E" kaynak.js --bundle --minify --format=esm --alias:three="$L/three.module.js" --alias:ortam="$L/RoomEnvironment.js" --alias:gltf="$G" --outfile=giris.js || exit 1
node -e '
const fs = require("fs");
const css = ["pano.css", "proje.css"].map(f => fs.readFileSync(f, "utf8")).join("\n").split("\n").filter(l => !/^@font-face|^html,body\{|^body\{|^:root\{/.test(l)).join("\n");
const ek = fs.readFileSync("ek.css", "utf8");
fs.writeFileSync("teknik.css", "/* ÜRETİLDİ: derle.sh (pano.css + proje.css + ek.css). Elle değiştirme, betiği çalıştır. */\n@scope (.tk) {\n:scope{font:450 16px/1.45 Dm,system-ui,sans-serif}\n" + css + "\n" + ek + "\n}\n");
' || exit 1
