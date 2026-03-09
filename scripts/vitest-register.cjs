const { TextDecoder, TextEncoder } = require('node:util');

// Set up TextEncoder/TextDecoder for Vitest compatibility
global.TextEncoder = TextEncoder;
global.TextDecoder = TextDecoder;
