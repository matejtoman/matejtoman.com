// JSON for inline <script> blocks: escapes < > & and the JS line separators so text like "</script>" can't end the block.
const LS = String.fromCharCode(0x2028);
const PS = String.fromCharCode(0x2029);

export const safeJson = (data: unknown): string =>
  JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .split(LS)
    .join('\\u2028')
    .split(PS)
    .join('\\u2029');
