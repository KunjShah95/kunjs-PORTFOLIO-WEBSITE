/* ==========================================================================
   The landscape renderer.

   One WebGL context for the whole page, however many landscapes are on it:
   each <Atmosphere> owns a plain 2D canvas and asks this module to draw a
   frame into it. Browsers cap live WebGL contexts, and a context per project
   card would hit that cap on phones.

   Raw WebGL on purpose. The scene is one fragment shader on one triangle, so
   a 3D library would be several hundred kilobytes of nothing.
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
  /** Seconds. */
  time: number;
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

const FRAG = `
precision highp float;
uniform vec2 uRes, uPointer;
uniform float uTime, uSeed, uHover, uFlute, uRise;
uniform vec3 uSky, uHorizon, uFar, uNear, uSun;

float hash(float n){ return fract(sin(n*127.1)*43758.5453); }
float noise(float x){ float i=floor(x), f=fract(x); f=f*f*f*(f*(f*6.-15.)+10.); return mix(hash(i), hash(i+1.), f); }
float ridge(float x){ return noise(x)*.56 + noise(x*2.13+4.)*.26 + noise(x*4.7+9.)*.12 + noise(x*10.3+2.)*.045; }

// The view behind the glass. x is in frame heights, so hills keep their shape
// whatever the panel's proportions.
vec3 view(vec2 p, float asp){
  vec3 c = mix(uHorizon, uSky, smoothstep(uRise-.06, uRise+.38, p.y));
  float d = length((p - vec2(asp*.70, uRise+.075)) * vec2(.9, 1.));
  c = mix(c, uSun, exp(-d*d*9.)*.75);
  c = mix(c, uSun*1.04, smoothstep(.066, .058, d)*.9);

  for(int i=0;i<6;i++){
    float k = float(i)/5.;
    float s = uSeed*17.3 + float(i)*31.7;
    float x = p.x*mix(1.1,1.75,k) + s + uTime*mix(.0015,.007,k);
    float top = uRise*mix(1.02,.10,pow(k,.86)) + (ridge(x)-.42)*mix(.24,.34,k);
    vec3 rock = mix(uFar, uNear, pow(k,1.25));
    // Mist pools in the valley behind the next ridge.
    float drift = noise(p.x*1.6 + s + uTime*.035)*.10;
    float mist = smoothstep(.0, mix(.20,.34,k), top - p.y + drift*.4);
    rock = mix(rock, mix(uHorizon, uFar, .35), mist*mix(.78,.16,k));
    c = mix(c, rock, smoothstep(-.0016,.0016, top - p.y));
  }
  return c;
}

void main(){
  vec2 px = gl_FragCoord.xy;
  float asp = uRes.x/uRes.y;
  vec2 p = px/uRes.y;

  // Reeded glass: each flute is a half-cylinder that bends what is behind it.
  // The pane clears around the pointer.
  vec2 q = (px/uRes - uPointer)*vec2(asp,1.);
  float clear = uHover*smoothstep(.46,.0,length(q));
  float amt = 1.-clear*.94;
  float f = fract(px.x/uFlute)-.5;
  float lens = f*(1.+2.2*f*f);
  float bend = lens*.13*amt;
  float spread = .010*amt;

  vec3 c = view(p+vec2(bend-spread,0.),asp)*.27
         + view(p+vec2(bend,0.),asp)*.46
         + view(p+vec2(bend+spread,0.),asp)*.27;

  // Light catches one shoulder of each flute and leaves the other in shade.
  c += (smoothstep(.18,.46,-f)*.034 - smoothstep(.26,.5,f)*.032)*amt;
  c += (hash(px.x*1.37+px.y*91.7)-.5)*.018;
  gl_FragColor = vec4(c,1.);
}`;

type GL = {
  canvas: HTMLCanvasElement;
  gl: WebGLRenderingContext;
  uniforms: Record<string, WebGLUniformLocation | null>;
};

let shared: GL | null | undefined;

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null;
}

/** The shared context, or null where WebGL is missing. The CSS gradient stays. */
function context(): GL | null {
  if (shared && shared.gl.isContextLost()) shared = undefined;
  if (shared !== undefined) return shared;
  shared = null;
  const canvas = document.createElement("canvas");
  const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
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
  for (const name of ["uRes", "uPointer", "uTime", "uSeed", "uHover", "uFlute", "uRise", "uSky", "uHorizon", "uFar", "uNear", "uSun"]) {
    uniforms[name] = gl.getUniformLocation(program, name);
  }
  // A lost context (GPU reset, backgrounded phone) is rebuilt on next use.
  canvas.addEventListener("webglcontextlost", () => {
    shared = undefined;
  });
  shared = { canvas, gl, uniforms };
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
  gl.viewport(0, 0, width, height);
  gl.uniform2f(u.uRes, width, height);
  gl.uniform2f(u.uPointer, frame.pointer[0], frame.pointer[1]);
  gl.uniform1f(u.uTime, frame.time);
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
