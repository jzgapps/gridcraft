/* tslint:disable */
/* eslint-disable */

export type InitInput = RequestInfo | URL | Response | BufferSource | WebAssembly.Module;

export interface InitOutput {
    readonly memory: WebAssembly.Memory;
    readonly main: (a: number, b: number) => number;
    readonly wasm_bindgen_d0ea436de219ccc6___convert__closures_____invoke___alloc_e55a19737d9c830c___string__String__wasm_bindgen_d0ea436de219ccc6___JsValue__js_sys_a0fa1a2b0b549c63___Promise__true_: (a: number, b: number, c: number, d: number, e: any) => any;
    readonly wasm_bindgen_d0ea436de219ccc6___convert__closures_____invoke___js_sys_a0fa1a2b0b549c63___Function_fn_wasm_bindgen_d0ea436de219ccc6___JsValue_____wasm_bindgen_d0ea436de219ccc6___sys__Undefined___js_sys_a0fa1a2b0b549c63___Function_fn_wasm_bindgen_d0ea436de219ccc6___JsValue_____wasm_bindgen_d0ea436de219ccc6___sys__Undefined_______true_: (a: number, b: number, c: any, d: any) => void;
    readonly wasm_bindgen_d0ea436de219ccc6___convert__closures_____invoke___wasm_bindgen_d0ea436de219ccc6___JsValue__core_6a51abefd5362b2___result__Result_____wasm_bindgen_d0ea436de219ccc6___JsError___true_: (a: number, b: number, c: any) => [number, number];
    readonly wasm_bindgen_d0ea436de219ccc6___convert__closures_____invoke___wasm_bindgen_d0ea436de219ccc6___sys__JsNullable_wgpu_14f381907c35cad2___backend__webgpu__webgpu_sys__gen_GpuAdapter__GpuAdapter___core_6a51abefd5362b2___result__Result_____wasm_bindgen_d0ea436de219ccc6___JsError___true_: (a: number, b: number, c: any) => [number, number];
    readonly wasm_bindgen_d0ea436de219ccc6___convert__closures_____invoke___wasm_bindgen_d0ea436de219ccc6___sys__JsNullable_wgpu_14f381907c35cad2___backend__webgpu__webgpu_sys__gen_GpuAdapter__GpuAdapter___core_6a51abefd5362b2___result__Result_____wasm_bindgen_d0ea436de219ccc6___JsError___true__8: (a: number, b: number, c: any) => [number, number];
    readonly wasm_bindgen_d0ea436de219ccc6___convert__closures_____invoke___wasm_bindgen_d0ea436de219ccc6___sys__JsNullable_wgpu_14f381907c35cad2___backend__webgpu__webgpu_sys__gen_GpuAdapter__GpuAdapter___core_6a51abefd5362b2___result__Result_____wasm_bindgen_d0ea436de219ccc6___JsError___true__9: (a: number, b: number, c: any) => [number, number];
    readonly wasm_bindgen_d0ea436de219ccc6___convert__closures_____invoke___wasm_bindgen_d0ea436de219ccc6___JsValue__js_sys_a0fa1a2b0b549c63___Promise__true_: (a: number, b: number, c: any) => any;
    readonly wasm_bindgen_d0ea436de219ccc6___convert__closures_____invoke___core_6a51abefd5362b2___result__Result_____wasm_bindgen_d0ea436de219ccc6___JsValue___true_: (a: number, b: number) => [number, number];
    readonly wasm_bindgen_d0ea436de219ccc6___convert__closures_____invoke___js_sys_a0fa1a2b0b549c63___Array______true_: (a: number, b: number, c: any) => void;
    readonly wasm_bindgen_d0ea436de219ccc6___convert__closures_____invoke___js_sys_a0fa1a2b0b549c63___Array______true__5: (a: number, b: number, c: any) => void;
    readonly wasm_bindgen_d0ea436de219ccc6___convert__closures_____invoke___web_sys_56ebac3ce98da514___features__gen_CustomEvent__CustomEvent______true_: (a: number, b: number, c: any) => void;
    readonly wasm_bindgen_d0ea436de219ccc6___convert__closures_____invoke___web_sys_56ebac3ce98da514___features__gen_CustomEvent__CustomEvent______true__7: (a: number, b: number, c: any) => void;
    readonly wasm_bindgen_d0ea436de219ccc6___convert__closures_____invoke___js_sys_a0fa1a2b0b549c63___Promise__true_: (a: number, b: number) => any;
    readonly wasm_bindgen_d0ea436de219ccc6___convert__closures_____invoke_______true_: (a: number, b: number) => void;
    readonly wasm_bindgen_d0ea436de219ccc6___convert__closures_____invoke_______true__1_: (a: number, b: number) => void;
    readonly __wbindgen_malloc_command_export: (a: number, b: number) => number;
    readonly __wbindgen_realloc_command_export: (a: number, b: number, c: number, d: number) => number;
    readonly __externref_table_alloc_command_export: () => number;
    readonly __wbindgen_externrefs: WebAssembly.Table;
    readonly __wbindgen_exn_store_command_export: (a: number) => void;
    readonly __wbindgen_free_command_export: (a: number, b: number, c: number) => void;
    readonly __wbindgen_destroy_closure_command_export: (a: number, b: number) => void;
    readonly __externref_table_dealloc_command_export: (a: number) => void;
    readonly __wbindgen_start: () => void;
}

export type SyncInitInput = BufferSource | WebAssembly.Module;

/**
 * Instantiates the given `module`, which can either be bytes or
 * a precompiled `WebAssembly.Module`.
 *
 * @param {{ module: SyncInitInput }} module - Passing `SyncInitInput` directly is deprecated.
 *
 * @returns {InitOutput}
 */
export function initSync(module: { module: SyncInitInput } | SyncInitInput): InitOutput;

/**
 * If `module_or_path` is {RequestInfo} or {URL}, makes a request and
 * for everything else, calls `WebAssembly.instantiate` directly.
 *
 * @param {{ module_or_path: InitInput | Promise<InitInput> }} module_or_path - Passing `InitInput` directly is deprecated.
 *
 * @returns {Promise<InitOutput>}
 */
export default function __wbg_init (module_or_path?: { module_or_path: InitInput | Promise<InitInput> } | InitInput | Promise<InitInput>): Promise<InitOutput>;
