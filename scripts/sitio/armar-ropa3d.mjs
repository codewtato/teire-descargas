// Arma docs/assets/web/ropa3d.js: el Pepi 3D con ropa de la app, para el Guardarropa de la portada.
// Usa el mismo motor que la app (teire-app, al lado de este repo). Hay que correrlo si cambia Pepi o alguna de estas prendas, y después armar-sitio.mjs.
// Uso, desde la raíz del repo:  node scripts/sitio/armar-ropa3d.mjs [carpeta de teire-app]
import { mkdtempSync, rmSync, writeFileSync, statSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const app = resolve(process.argv[2] ?? "../teire-app");
const { rolldown } = await import(pathToFileURL(createRequire(join(app, "package.json")).resolve("rolldown")).href);
const carpeta = mkdtempSync(join(tmpdir(), "ropa3d-"));
const de = (r) => JSON.stringify(join(app, "src", r));
// Cada look en el orden de los botones de plantilla.html, con la cara que pone.
const LOOKS = [["navidad", "ilusionado"], ["oversize", "contento"], ["universitaria", "contento"], ["puffer", "ilusionado"], ["trap", "concentrado"], ["traje", "orgulloso"]];
try {
    writeFileSync(join(carpeta, "e.ts"), `
import { crear } from ${de("ui/pepi3dMotor.ts")};
import { PRENDAS } from ${de("datos/ropaReglas.ts")};
const looks = ${JSON.stringify(LOOKS)}.map(([id, cara]) => { const [a, b] = PRENDAS.find((p) => p.id === id).colores[0]; return { id, a, b, cara }; });
window.RopaPepi = { crear, looks };`);
    const paquete = await rolldown({ input: join(carpeta, "e.ts") });
    const salida = "docs/assets/web/ropa3d.js";
    await paquete.write({ file: salida, format: "iife", minify: true });
    console.log(salida, Math.round(statSync(salida).size / 1024) + " KB");
} finally {
    rmSync(carpeta, { recursive: true, force: true });
}
