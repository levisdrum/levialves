/*! Liquid Glass UI © 2026 Bilal Abdullah Gürşen. MIT license in liquid-glass-license.txt. */
// Source: https://liquidglass.onemorethink.dev/r/tabs.json and /r/button.json
// Local changes: native radio labels opt in via data-glass-option. placeOf uses const.
// GlassLens respects data-glass-skip, accounts for zoom and borders, and refreshes on theme changes.
// Each observer tracks one host. Use its latest visibility after batched resize events.
export { GlassLayer } from "./glass-layer";
export { GlassLens } from "./glass-lens";
