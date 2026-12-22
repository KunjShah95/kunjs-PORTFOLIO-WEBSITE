/* ==========================================================================
   The landscape renderer.

   One WebGL context for the whole page, however many landscapes are on it:
   each <Atmosphere> owns a plain 2D canvas and asks this module to draw a
   frame into it. Browsers cap live WebGL contexts, and a context per project
   card would hit that cap on phones.

   Raw WebGL on purpose. The scene is one fragment shader on one triangle, so
   a 3D library would be several hundred kilobytes of nothing.

   The ridge lines depend only on x, so they are worked out once per landscape
   on the CPU and handed over as a small lookup texture. Computing that noise
   for every pixel instead is what made the first version drop frames.
   ========================================================================== */

export type Palette = {
  /** Sky at the top of the frame. */
  sky: string;
  /** Light at the horizon. */
  horizon: string;
  /** The furthest ridge, mostly mist. */
  far: string;
  /** The nearest ridge. */
  near: string;
  sun: string;
};

export type Frame = {
  palette: Palette;
  /** Picks a different range of hills. */
  seed: number;
  /** 0-1, origin bottom left. */
  pointer: readonly [number, number];
  /** 0 when the pointer is away, 1 while it is over the glass. */
  hover: number;
  /** Width of one flute, in CSS pixels. */
  flute: number;
  /** Ridge line height, 0-1 of the frame. */
  rise: number;
};

const VERT = `attribute vec2 a; void main(){ gl_Position = vec4(a, 0., 1.); }`;

const LAYERS = 6;
const COLUMNS = 2048;
/** How far past each edge the glass can bend the view, in frame heights. */
const MARGIN = 0.2;

const FRAG = `
precision highp float;
uniform vec2 uRes, uPointer;
uniform float uSeed, uHover, uFlute, uRise;
uniform vec3 uSky, uHorizon, uFar, uNear, uSun;
uniform sampler2D uRidges;

// Each texel holds this column's height and the next one's, 16 bits each, so
// one fetch is enough to interpolate.
float ridge(float x, float asp, float row){
  float u = (x + ${MARGIN.toFixed(2)})/(asp + ${(MARGIN * 2).toFixed(2)})*${(COLUMNS - 1).toFixed(1)};
  float i = floor(u);
  vec4 t = texture2D(uRidges, vec2((i+.5)/${COLUMNS.toFixed(1)}, (row+.5)/${LAYERS.toFixed(1)}));
  vec2 h = (t.xz*65280. + t.yw*255.)/65535.;
  return mix(h.x, h.y, u-i)*2. - .5;
}

// The view behind the glass. x is in frame heights, so hills keep their shape
// whatever the panel's proportions. Nearest ridge first: once one covers the
// pixel, everything behind it is skipped.
vec3 view(vec2 p, float asp){
  vec3 c = vec3(0.);
  float left = 1.;
  for(int n=0;n<${LAYERS};n++){
    float row = ${(LAYERS - 1).toFixed(1)} - float(n);
    float k = row/${(LAYERS - 1).toFixed(1)};
    float depth = ridge(p.x, asp, row) - p.y;
    float cover = smoothstep(-.0016,.0016, depth);
    if(cover > 0.){
      // Mist pools in the valley behind the next ridge.
      float drift = .05 + .05*sin(p.x*2.6 + uSeed*17.3 + row*31.7);
      float mist = smoothstep(.0, mix(.20,.34,k), depth + drift*.4);
      vec3 rock = mix(uFar, uNear, pow(k,1.25));
      rock = mix(rock, mix(uHorizon, uFar, .35), mist*mix(.78,.16,k));
      c += rock*cover*left;
      left *= 1.-cover;
      if(left < .004) return c;
    }
  }
  vec3 sky = mix(uHorizon, uSky, smoothstep(uRise-.06, uRise+.38, p.y));
  float d = length((p - vec2(asp*.70, uRise+.075)) * vec2(.9, 1.));
  sky = mix(sky, uSun, exp(-d*d*9.)*.75);
  sky = mix(sky, uSun*1.04, smoothstep(.066, .058, d)*.9);
  return c + sky*left;
}

float grain(vec2 p){ return fract(sin(dot(p, vec2(1.37,91.7))*1.271)*43758.5453); }

void main(){
  vec2 px = gl_FragCoord.xy;
  float asp = uRes.x/uRes.y;
  vec2 p = px/uRes.y;

  // Reeded glass: each flute is a half-cylinder that bends what is behind it.
  // The pane clears around the pointer.
  vec2 q = (px/uRes - uPointer)*vec2(asp,1.);
  float amt = 1.-uHover*smoothstep(.46,.0,length(q))*.94;
  float f = fract(px.x/uFlute)-.5;
  float bend = f*(1.+2.2*f*f)*.13*amt;
  float spread = .010*amt;

  vec3 c = view(p+vec2(bend-spread,0.),asp)*.27
         + view(p+vec2(bend,0.),asp)*.46
         + view(p+vec2(bend+spread,0.),asp)*.27;

  // Light catches one shoulder of each flute and leaves the other in shade.
  c += (smoothstep(.18,.46,-f)*.034 - smoothstep(.26,.5,f)*.032)*amt;
  c += (grain(px)-.5)*.018;
  gl_FragColor = vec4(c,1.);
}`;

const fract = (n: number) => n - Math.floor(n);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const hash = (n: number) => fract(Math.sin(n * 127.1) * 43758.5453);
const noise = (x: number) => {
  const i = Math.floor(x);
  const f = x - i;
  return mix(hash(i), hash(i + 1), f * f * f * (f * (f * 6 - 15) + 10));
};
const hills = (x: number) =>
  noise(x) * 0.56 + noise(x * 2.13 + 4) * 0.26 + noise(x * 4.7 + 9) * 0.12 + noise(x * 10.3 + 2) * 0.045;

/** Every ridge's height across the frame, packed for `ridge()` in the shader. */
function bakeRidges(seed: number, rise: number, aspect: number): Uint8Array {
  const data = new Uint8Array(COLUMNS * LAYERS * 4);
  const time = seed * 40;
  for (let row = 0; row < LAYERS; row++) {
    const k = row / (LAYERS - 1);
    const offset = seed * 17.3 + row * 31.7 + time * mix(0.0015, 0.007, k);
    const base = rise * mix(1.02, 0.1, k ** 0.86);
    const at = (column: number) => {
      const x = (column / (COLUMNS - 1)) * (aspect + MARGIN * 2) - MARGIN;
      const top = base + (hills(x * mix(1.1, 1.75, k) + offset) - 0.42) * mix(0.24, 0.34, k);
      return Math.round(Math.min(1, Math.max(0, (top + 0.5) / 2)) * 65535);
    };
    let here = at(0);
    for (let column = 0; column < COLUMNS; column++) {
      const next = at(column + 1);
      data.set([here >> 8, here & 255, next >> 8, next & 255], (row * COLUMNS + column) * 4);
      here = next;
    }
  }
  return data;
}

type GL = {
  canvas: HTMLCanvasElement;
  gl: WebGLRenderingContext;
  uniforms: Record<string, WebGLUniformLocation | null>;
  /** Drawn by the CPU, not a graphics card: one small still, no animation. */
  slow: boolean;
  /** Which landscape the ridge texture currently holds. */
  baked: string;
};

let shared: GL | null | undefined;

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null;
}

/** Some browsers hand out a CPU renderer without calling it a caveat. */
function isSoftware(gl: WebGLRenderingContext) {
  const info = gl.getExtension("WEBGL_debug_renderer_info");
  const name = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
  return /swiftshader|llvmpipe|software|basic render/i.test(name);
}

export type Speed = "fast" | "slow" | "none";

/** What this device can afford. Compiles the shader on first call. */
export function speed(): Speed {
  const ctx = context();
  return ctx ? (ctx.slow ? "slow" : "fast") : "none";
}

/** The shared context, or null where WebGL is missing. The CSS gradient stays. */
function context(): GL | null {
  if (shared && shared.gl.isContextLost()) shared = undefined;
  if (shared !== undefined) return shared;
  shared = null;
  const canvas = document.createElement("canvas");
  const open = (failIfMajorPerformanceCaveat: boolean) =>
    canvas.getContext("webgl", { antialias: false, alpha: false, depth: false, failIfMajorPerformanceCaveat });
  const fast = open(true);
  const gl = fast ?? open(false);
  if (!gl) return null;
  const vert = compile(gl, gl.VERTEX_SHADER, VERT);
  const frag = compile(gl, gl.FRAGMENT_SHADER, FRAG);
  const program = gl.createProgram();
  if (!vert || !frag || !program) return null;
  gl.attachShader(program, vert);
  gl.attachShader(program, frag);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const a = gl.getAttribLocation(program, "a");
  gl.enableVertexAttribArray(a);
  gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);

  const uniforms: GL["uniforms"] = {};
  for (const name of ["uRes", "uPointer", "uSeed", "uHover", "uFlute", "uRise", "uSky", "uHorizon", "uFar", "uNear", "uSun"]) {
    uniforms[name] = gl.getUniformLocation(program, name);
  }
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  for (const [name, value] of [
    [gl.TEXTURE_MIN_FILTER, gl.NEAREST],
    [gl.TEXTURE_MAG_FILTER, gl.NEAREST],
    [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
    [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
  ]) {
    gl.texParameteri(gl.TEXTURE_2D, name, value);
  }
  // A lost context (GPU reset, backgrounded phone) is rebuilt on next use.
  canvas.addEventListener("webglcontextlost", () => {
    shared = undefined;
  });
  shared = { canvas, gl, uniforms, slow: !fast || isSoftware(gl), baked: "" };
  return shared;
}

const rgb = (hex: string): [number, number, number] => {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
};

/** Draws one frame into `target`. Returns false where WebGL is unavailable. */
export function drawFrame(target: HTMLCanvasElement, scale: number, frame: Frame): boolean {
  const ctx = context();
  const out = target.getContext("2d", { alpha: false });
  if (!ctx || !out) return false;
  const { canvas, gl, uniforms: u } = ctx;
  const { width, height } = target;
  if (!width || !height) return false;
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  }
  const landscape = `${frame.seed}|${frame.rise}|${(width / height).toFixed(4)}`;
  if (ctx.baked !== landscape) {
    const ridges = bakeRidges(frame.seed, frame.rise, width / height);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, COLUMNS, LAYERS, 0, gl.RGBA, gl.UNSIGNED_BYTE, ridges);
    ctx.baked = landscape;
  }
  gl.viewport(0, 0, width, height);
  gl.uniform2f(u.uRes, width, height);
  gl.uniform2f(u.uPointer, frame.pointer[0], frame.pointer[1]);
  gl.uniform1f(u.uSeed, frame.seed);
  gl.uniform1f(u.uHover, frame.hover);
  gl.uniform1f(u.uFlute, frame.flute * scale);
  gl.uniform1f(u.uRise, frame.rise);
  gl.uniform3fv(u.uSky, rgb(frame.palette.sky));
  gl.uniform3fv(u.uHorizon, rgb(frame.palette.horizon));
  gl.uniform3fv(u.uFar, rgb(frame.palette.far));
  gl.uniform3fv(u.uNear, rgb(frame.palette.near));
  gl.uniform3fv(u.uSun, rgb(frame.palette.sun));
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  out.drawImage(canvas, 0, 0);
  return true;
}
