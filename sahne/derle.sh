#!/bin/sh
# mahalle-kaynak.js -> mahalle.js (three.js ile tek dosya).
# three Sophram video klasöründen, esbuild sayda projesinden okunur.
cd "$(dirname "$0")"
L=$(cygpath -m "$HOME/Desktop/Sophram_Reklam/video-3d-tam/lib")
E=../../sayda/node_modules/@esbuild/win32-x64/esbuild.exe
derle() { "$E" "$1" --bundle --minify --format=esm --alias:three="$L/three.module.js" --alias:ortam="$L/RoomEnvironment.js" --outfile="$2"; }
derle mahalle-kaynak.js mahalle.js
derle film-sophram-kaynak.js film-sophram.js
