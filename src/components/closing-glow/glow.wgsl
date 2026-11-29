// A projector beam behind the closing section. It comes in from above the
// top-left corner and points at the cursor (or wanders on its own), with haze
// and dust drifting through it, and throws a flickering 16:9 frame of light
// where it lands. `power` ramps up as the section scrolls in; `scroll` slides
// the projector along. Peak brightness stays low so the white text keeps its
// contrast.
struct Params {
  pointer: vec2f,
  time: f32,
  width: f32,
  height: f32,
  power: f32,
  scroll: f32,
}
@group(0) @binding(0) var<uniform> params: Params;

fn hash(p: vec2f) -> f32 {
  return fract(sin(dot(p, vec2f(12.9898, 78.233))) * 43758.5453);
}

fn noise(p: vec2f) -> f32 {
  let i = floor(p);
  let f = fract(p);
  let u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2f(1.0, 0.0)), u.x),
    mix(hash(i + vec2f(0.0, 1.0)), hash(i + vec2f(1.0, 1.0)), u.x),
    u.y,
  );
}

fn fbm(p: vec2f) -> f32 {
  return noise(p) * 0.55 + noise(p * 2.1 + 3.7) * 0.3 + noise(p * 4.3 + 9.1) * 0.15;
}

// Dust: one mote per grid cell, drifting slowly, a few pixels across.
fn dust(p: vec2f, t: f32) -> f32 {
  let scale = 26.0;
  let q = p * scale + vec2f(t * 0.35, -t * 0.6);
  let cell = floor(q);
  let r = hash(cell);
  let pos = vec2f(hash(cell + 1.3), hash(cell + 7.1));
  let d = length(fract(q) - pos);
  let twinkle = 0.5 + 0.5 * sin(t * (1.0 + r * 3.0) + r * 40.0);
  return step(0.72, r) * smoothstep(0.09, 0.0, d) * twinkle;
}

@fragment fn fs_main(@location(0) uv: vec2f) -> @location(0) vec4f {
  let t = params.time;
  let aspect = params.width / max(params.height, 1.0);
  let p = vec2f(uv.x * aspect, uv.y);

  let source = vec2f((-0.12 + 0.35 * params.scroll) * aspect, -0.35);
  let aim = vec2f(params.pointer.x * aspect, params.pointer.y);
  let reach = length(aim - source);
  let dir = (aim - source) / max(reach, 1e-4);

  // The frame the beam throws where it lands: 16:9, soft-edged.
  let size = vec2f(0.26, 0.146);

  let v = p - source;
  let along = dot(v, dir);
  let across = length(v - dir * along);
  let width = mix(0.012, size.y * 1.15, clamp(along / reach, 0.0, 1.4));
  let cone = smoothstep(width, width * 0.35, across) * step(0.0, along);
  let falloff = smoothstep(reach + 0.35, reach - 0.05, along);
  let beam = cone * falloff;

  let flow = vec2f(t * 0.05, -t * 0.03) + dir * t * 0.12;
  let haze = fbm(p * 3.0 + flow);
  let motes = dust(p, t) * beam;

  let flicker = mix(0.6 + 0.4 * noise(vec2f(t * 18.0, 0.0)), 0.94 + 0.06 * noise(vec2f(t * 11.0, 4.0)), params.power);
  let power = params.power * flicker;

  let s = p - aim;
  let box = abs(s) - size;
  let outside = max(box.x, box.y);
  let frame = smoothstep(0.018, -0.004, outside);
  let edge = smoothstep(0.006, 0.0, abs(outside)) * 0.8 + smoothstep(0.03, 0.0, abs(outside)) * 0.2;
  let inner = s / size * 0.5 + 0.5;
  let picture = 0.55 + 0.45 * fbm(inner * vec2f(3.0, 2.0) + vec2f(t * 0.2, 0.0));
  let rows = 0.85 + 0.15 * step(0.5, fract(inner.y * 40.0 - t * 2.0));
  let tint = mix(vec3f(0.18, 0.42, 1.0), vec3f(0.02, 0.68, 0.60), clamp(inner.x * 0.8 + 0.1 * sin(t * 0.4), 0.0, 1.0));

  var col = vec3f(0.027);
  col += vec3f(0.55, 0.68, 1.0) * beam * (0.06 + 0.30 * haze) * power;
  col += vec3f(0.9, 0.95, 1.0) * motes * 0.7 * power;
  col += tint * frame * picture * rows * 0.30 * power;
  col += vec3f(0.6, 0.8, 1.0) * edge * frame * 0.18 * power;
  col += tint * exp(-max(outside, 0.0) * 14.0) * (1.0 - frame) * 0.06 * power;
  col += vec3f(0.18, 0.42, 1.0) * exp(-dot(p - source, p - source) * 1.5) * 0.10 * power;

  let line = step(0.5, fract(uv.y * params.height / 3.0));
  col += vec3f(0.012) * line;
  let grain = hash(uv * vec2f(params.width, params.height) + vec2f(fract(t * 7.0) * 113.0)) - 0.5;
  col += vec3f(grain * 0.025);

  return vec4f(col, 1.0);
}
