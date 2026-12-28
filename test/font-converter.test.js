import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const cliPath = fileURLToPath(new URL('../font-converter.js', import.meta.url));
const font = fs.readFileSync(new URL('./fixtures/minimal.ttf', import.meta.url));

function createWorkspace(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'font-converter-test-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  return dir;
}

function runConverter(args, cwd) {
  const result = spawnSync(process.execPath, [cliPath, ...args], {
    cwd,
    encoding: 'utf8',
    timeout: 15000,
  });
  assert.ifError(result.error);
  assert.equal(result.signal, null);
  return result;
}

for (const [name, args, message] of [
  ['sin argumentos', [], /proporciona la ruta/],
  ['extensión no admitida', ['fuente.otf'], /extensión \.ttf/],
  ['archivo inexistente', ['inexistente.ttf'], /no existe/],
]) {
  test(`rechaza la entrada: ${name}`, (t) => {
    const result = runConverter(args, createWorkspace(t));
    assert.equal(result.status, 1);
    assert.match(result.stderr, message);
  });
}

for (const ext of ['.ttf', '.TTF', '.TtF']) {
  test(`convierte una fuente ${ext} con espacios en la ruta`, (t) => {
    const dir = createWorkspace(t);
    const input = `Mi Fuente${ext}`;
    fs.writeFileSync(path.join(dir, input), font);

    const result = runConverter([input], dir);

    assert.equal(result.status, 0, result.stderr);
    assert.equal(result.stderr, '');
    assert.ok(result.stdout.includes(`Procesando: ${input}...`));
    assert.deepEqual(fs.readdirSync(dir).sort(), [
      input,
      'Mi Fuente.woff',
      'Mi Fuente.woff2',
    ].sort());
    for (const [extension, signature] of [['woff', 'wOFF'], ['woff2', 'wOF2']]) {
      const output = fs.readFileSync(path.join(dir, `Mi Fuente.${extension}`));
      assert.equal(output.toString('ascii', 0, 4), signature);
      assert.equal(output.readUInt32BE(8), output.length);
      assert.ok(output.readUInt16BE(12) > 0);
    }
  });
}

test('devuelve un error si la entrada es un directorio', (t) => {
  const dir = createWorkspace(t);
  fs.mkdirSync(path.join(dir, 'directorio.ttf'));
  const result = runConverter(['directorio.ttf'], dir);

  assert.equal(result.status, 1);
  assert.match(result.stderr, /Ocurrió un error durante la conversión:/);
});

test('devuelve un error si el archivo no contiene una fuente', (t) => {
  const dir = createWorkspace(t);
  fs.writeFileSync(path.join(dir, 'invalida.ttf'), 'not a font');
  const result = runConverter(['invalida.ttf'], dir);

  assert.equal(result.status, 1);
  assert.match(result.stderr, /Ocurrió un error durante la conversión:/);
  assert.deepEqual(fs.readdirSync(dir), ['invalida.ttf']);
});

test('conserva el mensaje cuando el conversor lanza una cadena', (t) => {
  const dir = createWorkspace(t);
  const damaged = Buffer.from(font);
  let cmapEntry;
  for (let i = 0; i < damaged.readUInt16BE(4); i++) {
    const offset = 12 + i * 16;
    if (damaged.toString('ascii', offset, offset + 4) === 'cmap') {
      cmapEntry = offset;
      break;
    }
  }
  assert.notEqual(cmapEntry, undefined);
  damaged[cmapEntry + 7] ^= 1;
  fs.writeFileSync(path.join(dir, 'danada.ttf'), damaged);

  const result = runConverter(['danada.ttf'], dir);

  assert.equal(result.status, 1);
  assert.match(result.stderr, /Checksum error in cmap/);
  assert.doesNotMatch(result.stderr, /undefined/);
});

for (const extension of ['woff', 'woff2']) {
  test(`devuelve un error si no puede escribir el archivo .${extension}`, (t) => {
    const dir = createWorkspace(t);
    fs.writeFileSync(path.join(dir, 'fuente.ttf'), font);
    fs.mkdirSync(path.join(dir, `fuente.${extension}`));

    const result = runConverter(['fuente.ttf'], dir);

    assert.equal(result.status, 1);
    assert.match(result.stderr, /Ocurrió un error durante la conversión:/);
    assert.ok(result.stderr.includes(`fuente.${extension}`));
  });
}
