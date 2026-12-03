# Reglas del proyecto — GridCraft Web (jzgapps/gridcraft)

## Objetivo
Versión web de GridCraft (hoja de cálculo de storytold/gridcraft, Rust) compilada a WebAssembly (WASM) y alojada en GitHub Pages: https://jzgapps.github.io/gridcraft/

## Fuentes
- Repo origen (referencia, solo lectura): https://github.com/storytold/gridcraft — hoja de cálculo en puro Rust. Clonado como `gc-src/` (excluido del repo destino vía .gitignore).
- La versión web se construye desde `gc-src/apps/gridcraft-web/` con cargo + wasm-bindgen.
- Repo destino: https://github.com/jzgapps/gridcraft (rama main, código estático pusheado; despliegue en GitHub Pages).

## Stack
- Rust 1.100.1 compilado a wasm32-unknown-unknown
- eframe web runner (WebGPU con fallback WebGL2)
- wasm-bindgen — puente Rust ↔ JavaScript
- wasm-opt — optimización WASM
- gridcraft-engine + gridcraft-ui-egui — mismo motor de cálculo y UI de la app nativa (100 % fiel al diseño en Rust)

## Despliegue
1. `cargo build --release --target wasm32-unknown-unknown -p gridcraft-web` → `gc-src/target/wasm32-unknown-unknown/release/gridcraft-web.wasm`
2. `wasm-bindgen gridcraft-web.wasm --out-dir dist/web --out-name gridcraft-web --target web`
3. Copiar `dist/web/*` a la raíz del repo destino + `index.html` + `favicon.ico`
4. Push a `jzgapps/gridcraft` (rama main)
5. GitHub Pages sirve el sitio estático

## Reglas de trabajo
1. Antes de actuar, leer MEMORY.md completo. Después de cada cambio significativo, actualizar MEMORY.md con una entrada fechada.
2. No sobrescribir AGENTS.md ni MEMORY.md sin necesidad.
3. Responder en español.
4. Verificar cada resultado con evidencia (salida de comandos, pruebas, contenido de archivos).
5. No dejar rastro de Next.js/TypeScript en la carpeta de trabajo.
