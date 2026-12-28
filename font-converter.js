#!/usr/bin/env node
import fs from 'fs';
import path from 'path';
import ttf2woff from 'ttf2woff';
import ttf2woff2 from 'ttf2woff2';

const fontPath = process.argv[2];

if (!fontPath) {
  console.error('Por favor, proporciona la ruta de un archivo .ttf');
  process.exit(1);
}

const ext = path.extname(fontPath).toLowerCase();
if (ext !== '.ttf') {
  console.error('El archivo debe tener extensión .ttf');
  process.exit(1);
}

if (!fs.existsSync(fontPath)) {
  console.error(`El archivo no existe en la ruta: ${fontPath}`);
  process.exit(1);
}

try {
  const ttfBuffer = fs.readFileSync(fontPath);
  const baseName = path.parse(fontPath).name;
  const dirName = path.dirname(fontPath);

  const woffPath = path.join(dirName, `${baseName}.woff`);
  const woff2Path = path.join(dirName, `${baseName}.woff2`);

  console.log(`\n🔄 Procesando: ${path.basename(fontPath)}...`);

  const woffOutput = ttf2woff(new Uint8Array(ttfBuffer));
  fs.writeFileSync(woffPath, Buffer.from(woffOutput.buffer));
  console.log(`✅ Creado con éxito: ${woffPath}`);

  const woff2Output = ttf2woff2(ttfBuffer);
  fs.writeFileSync(woff2Path, woff2Output);
  console.log(`✅ Creado con éxito: ${woff2Path}\n`);

} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error('💥 Ocurrió un error durante la conversión:', message);
  process.exitCode = 1;
}
