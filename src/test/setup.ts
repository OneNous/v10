import { TextDecoder, TextEncoder } from "node:util";

// Force Node's TextEncoder/TextDecoder to avoid esbuild invariant issues.
globalThis.TextEncoder =
  TextEncoder as unknown as typeof globalThis.TextEncoder;
globalThis.TextDecoder =
  TextDecoder as unknown as typeof globalThis.TextDecoder;

// Align Uint8Array realm with TextEncoder output to satisfy esbuild invariant.
const nodeEncoded = new TextEncoder().encode("");
globalThis.Uint8Array = nodeEncoded.constructor as typeof Uint8Array;
