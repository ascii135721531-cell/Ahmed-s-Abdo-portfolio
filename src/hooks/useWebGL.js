/**
 * WebGL capability check that fails soft: a machine with no WebGL, a blocked
 * context or a software-rendering blocklist gets `false` instead of a silent
 * empty canvas.
 */
export function detectWebGL() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const attrs = { failIfMajorPerformanceCaveat: false, powerPreference: 'high-performance' };
    const gl =
      canvas.getContext('webgl2', attrs) ||
      canvas.getContext('webgl', attrs) ||
      canvas.getContext('experimental-webgl', attrs);
    if (!gl || typeof gl.getParameter !== 'function') return false;

    const version = gl.getParameter(gl.VERSION);
    const renderer = gl.getParameter(gl.RENDERER);
    if (!version || !renderer) return false;
    // SwiftShader is a software renderer: it "works" but crawls, so prefer the
    // lightweight fallback there.
    if (/swiftshader|software|basic render/i.test(String(renderer))) return false;

    const lose = gl.getExtension('WEBGL_lose_context');
    if (lose && typeof lose.loseContext === 'function') lose.loseContext();
    return true;
  } catch {
    return false;
  }
}
