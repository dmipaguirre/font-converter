# Font Converter 🔤

Herramienta de línea de comandos para convertir archivos de fuentes `.ttf` a formatos web modernos (`.woff` y `.woff2`).

## 🚀 Uso rápido (Sin instalar nada)

```bash
pnpm dlx github:dmipaguirre/font-converter ruta/a/tu/fuente/MiFuente.ttf
```

Donde `ruta/a/tu/fuente/MiFuente.ttf` es la **ruta al archivo `.ttf`** que deseas convertir (puede ser relativa o absoluta).

Esto generará dos archivos en el mismo directorio: `MiFuente.woff` y `MiFuente.woff2`.

También se admiten extensiones como `.TTF` y `.TtF`. Si la conversión falla, el comando muestra el error y termina con código de salida `1`.

## 📦 Instalación local

```bash
pnpm add font-converter
```

Luego ejecútalo con:

```bash
npx font-converter ruta/a/tu/fuente/MiFuente.ttf
```

## 📋 Requisitos

- **Node.js** y **pnpm** instalados
- Archivo de entrada con extensión `.ttf`

## 🔧 Cómo funciona

1. Lee el archivo `.ttf` proporcionado
2. Lo convierte a `.woff` usando `ttf2woff`
3. Lo convierte a `.woff2` usando `ttf2woff2`
4. Genera ambos archivos en el mismo directorio de entrada

## 🧪 Desarrollo y pruebas

Desde el repositorio:

```bash
pnpm install
pnpm test
```

La configuración de pnpm utiliza la implementación JavaScript incluida en `ttf2woff2`, sin compilar su módulo nativo.

Las pruebas requieren Node.js 18 o posterior y comprueban conversiones reales, nombres con espacios, extensiones en mayúsculas y errores de lectura, conversión y escritura.

La fuente mínima de `test/fixtures/minimal.ttf` contiene un glifo triangular original y se distribuye bajo la licencia ISC del proyecto. Está incluida en el repositorio; Python no es necesario para ejecutar las pruebas. Para regenerarla con Python y `fontTools` instalados:

```bash
python test/fixtures/generate-font.py
```
