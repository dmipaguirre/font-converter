# Font Converter 🔤

Herramienta de línea de comandos para convertir archivos de fuentes `.ttf` a formatos web modernos (`.woff` y `.woff2`).

## 🚀 Uso rápido (Sin instalar nada)

```bash
pnpm dlx github:dmipaguirre/font-converter ruta/a/tu/fuente/MiFuente.ttf
```

Donde `ruta/a/tu/fuente/MiFuente.ttf` es la **ruta al archivo `.ttf`** que deseas convertir (puede ser relativa o absoluta).

Esto generará dos archivos en el mismo directorio: `MiFuente.woff` y `MiFuente.woff2`.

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
