# Memoria del proyecto — GridCraft Web (Rust/WASM)

## Qué es
Versión web de GridCraft (hoja de cálculo de storytold/gridcraft, Rust) compilada a WebAssembly (WASM), desplegada en GitHub Pages: https://jzgapps.github.io/gridcraft/

## Estado: EN PROGRESO — Construyendo con cargo + wasm-bindgen
- 2026-12-03: Carpeta de trabajo lista para Rust/WASM (sin Next.js).
- 2026-12-03: cargo build --release --target wasm32-unknown-unknown -p gridcraft-web en ejecución.
- Pendiente: wasm-bindgen, copiar dist/web/* a la raíz, push a jzgapps/gridcraft, habilitar GitHub Pages, verificar sitio.

## Estructura de trabajo
- Carpeta raíz: D:\Info Usuarios\SENA\Desktop\Apps REA\GridCraft-Web
- AGENTS.md: reglas del proyecto (Rust/WASM, sin Next.js)
- MEMORY.md: este archivo
- index.html: punto de entrada para GitHub Pages
- .github/workflows/deploy.yml: pipeline de GitHub Actions para Pages
- .gitignore: ignora node_modules, dist, target, gc-src/.git
- gc-src/: referencia local del repo fuente storytold/gridcraft (su .git no se subirá)

## Stack
- Rust 1.100.1 → wasm32-unknown-unknown
- cargo build --release + wasm-bindgen 0.2.129
- wasm-opt version_133
- eframe web runner, gridcraft-engine + gridcraft-ui-egui (100 % Rust, fiel al diseño original)

## Pasos pendientes
1. ✅ Instalar wasm-bindgen/wasm-opt (completado)
2. 🔄 Compilar código Rust a wasm (cargo build en ejecución, ~30-45 min)
3. Ejecutar wasm-bindgen para generar JS + WASM final
4. Copiar dist/web/* a la raíz + index.html + favicon.ico
5. Commit y push a jzgapps/gridcraft (rama main)
6. Configurar GitHub Pages en el repositorio
7. Verificar sitio en https://jzgapps.github.io/gridcraft/

## Pendientes
- Esperar a que termine cargo build (segundo plano)
- Ejecutar wasm-bindgen
- Copiar archivos a la raíz
- Pushear a GitHub
- Habilitar Pages
- Verificar despliegue
