#!/bin/sh
# mahalle-kaynak.js -> mahalle.js (three.js ile tek dosya).
# three Sophram video klasöründen, esbuild sayda projesinden okunur.
cd "$(dirname "$0")"
L=$(cygpath -m "$HOME/Desktop/designs/Sophram_Reklam/video-3d-tam/lib")
G=$(cygpath -m "$HOME/Desktop/designs/maymun-muz-video/work3d/node_modules/three/examples/jsm/loaders/GLTFLoader.js")
E=../../sayda/node_modules/@esbuild/win32-x64/esbuild.exe
derle() { "$E" "$1" --bundle --minify --format=esm --alias:three="$L/three.module.js" --alias:ortam="$L/RoomEnvironment.js" --alias:gltf="$G" --outfile="$2"; }
derle mahalle-kaynak.js mahalle.js
derle film-sophram-kaynak.js film-sophram.js
derle film-mahalle-kaynak.js film-mahalle.js
derle film-neyle-kaynak.js film-neyle.js
derle film-leyla-kaynak.js film-leyla.js
derle film-sayda-kaynak.js film-sayda.js
derle film-borsa-kaynak.js film-borsa.js
derle film-dost-kaynak.js film-dost.js
derle ic-sophram-kaynak.js ic-sophram.js
derle ic-borsa-kaynak.js ic-borsa.js
derle ic-leyla-kaynak.js ic-leyla.js
derle ic-sayda-kaynak.js ic-sayda.js
