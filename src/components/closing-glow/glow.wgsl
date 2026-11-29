// A projector beam behind the closing section. It comes in from above the
// top-left corner and points at the cursor (or wanders on its own), with haze
// and dust drifting through it, and projects the Soran't mark where it
// lands. `power` ramps up as the section scrolls in; `scroll` slides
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

// Signed distance to one edge of a convex polygon, positive outside.
fn edge(q: vec2f, a: vec2f, b: vec2f, centre: vec2f) -> f32 {
  let e = b - a;
  var n = normalize(vec2f(e.y, -e.x));
  if (dot(centre - a, n) > 0.0) { n = -n; }
  return dot(q - a, n);
}

fn quad(q: vec2f, a: vec2f, b: vec2f, c: vec2f, d: vec2f) -> f32 {
  let m = (a + b + c + d) * 0.25;
  return max(max(edge(q, a, b, m), edge(q, b, c, m)), max(edge(q, c, d, m), edge(q, d, a, m)));
}

fn tri(q: vec2f, a: vec2f, b: vec2f, c: vec2f) -> f32 {
  let m = (a + b + c) / 3.0;
  return max(max(edge(q, a, b, m), edge(q, b, c, m)), edge(q, c, a, m));
}

fn roundBox(q: vec2f, centre: vec2f, half: vec2f, r: f32) -> f32 {
  let d = abs(q - centre) - half + vec2f(r);
  return length(max(d, vec2f(0.0))) + min(max(d.x, d.y), 0.0) - r;
}

// The Soran't mark in its own 64-unit artwork space (sorant-mark.tsx): two
// translucent rear panels, the film frame with three perforations punched
// out, and the play triangle. Returns colour (rgb) and coverage (a), plus the
// silhouette distance for the glow around it.
struct Mark { colour: vec4f, silhouette: f32 }

fn fill(d: f32, aa: f32) -> f32 { return smoothstep(aa, -aa, d); }

fn mark(q: vec2f, aa: f32) -> Mark {
  let rear = quad(q, vec2f(18.0, 14.5), vec2f(36.0, 17.0), vec2f(36.0, 47.0), vec2f(18.0, 49.5)) - 0.8;
  let middle = quad(q, vec2f(23.0, 13.0), vec2f(39.0, 15.5), vec2f(39.0, 48.5), vec2f(23.0, 51.0)) - 0.8;
  var film = roundBox(q, vec2f(42.0, 32.0), vec2f(14.0, 22.0), 6.0);
  let hole = min(
    min(roundBox(q, vec2f(50.0, 20.5), vec2f(3.0, 3.5), 2.0), roundBox(q, vec2f(50.0, 32.0), vec2f(3.0, 3.5), 2.0)),
    roundBox(q, vec2f(50.0, 43.5), vec2f(3.0, 3.5), 2.0),
  );
  film = max(film, -hole);
  let play = tri(q, vec2f(11.0, 19.5), vec2f(36.5, 32.0), vec2f(11.0, 44.5)) - 0.9;

  var c = vec4f(0.0);
  c = mix(c, vec4f(0.43, 0.61, 1.0, 1.0), fill(rear, aa) * 0.72);
  c = mix(c, vec4f(0.30, 0.51, 1.0, 1.0), fill(middle, aa) * 0.78);
  c = mix(c, vec4f(0.18, 0.42, 1.0, 1.0), fill(film, aa));
  c = mix(c, vec4f(0.92, 0.95, 1.0, 1.0), fill(play, aa));
  return Mark(c, min(min(rear, middle), min(film, play)));
}

@fragment fn fs_main(@location(0) uv: vec2f) -> @location(0) vec4f {
  let t = params.time;
  let aspect = params.width / max(params.height, 1.0);
  let p = vec2f(uv.x * aspect, uv.y);

  let source = vec2f((-0.12 + 0.35 * params.scroll) * aspect, -0.35);
  let aim = vec2f(params.pointer.x * aspect, params.pointer.y);
  let reach = length(aim - source);
  let dir = (aim - source) / max(reach, 1e-4);

  // The mark the beam throws where it lands, `size` tall (in section heights).
  let size = 0.34;

  let v = p - source;
  let along = dot(v, dir);
  let across = length(v - dir * along);
  let width = mix(0.012, size * 0.6, clamp(along / reach, 0.0, 1.4));
  let cone = smoothstep(width, width * 0.35, across) * step(0.0, along);
  let falloff = smoothstep(reach + 0.35, reach - 0.05, along);
  let beam = cone * falloff;

  let flow = vec2f(t * 0.05, -t * 0.03) + dir * t * 0.12;
  let haze = fbm(p * 3.0 + flow);
  let motes = dust(p, t) * beam;

  let flicker = mix(0.6 + 0.4 * noise(vec2f(t * 18.0, 0.0)), 0.94 + 0.06 * noise(vec2f(t * 11.0, 4.0)), params.power);
  let power = params.power * flicker;

  // Section units to artwork units: the mark spans x 11–56, y 10–54.
  let unit = size / 44.0;
  let q = (p - aim) / unit + vec2f(33.5, 32.0);
  let aa = 1.5 / (unit * params.height);
  let m = mark(q, max(aa, 0.35));
  let rows = 0.88 + 0.12 * step(0.5, fract(q.y * 0.9 - t * 2.0));
  let shimmer = 0.85 + 0.15 * fbm(q * 0.08 + vec2f(t * 0.3, 0.0));
  let glow = exp(-max(m.silhouette, 0.0) * 0.25) * (1.0 - m.colour.a);

  var col = vec3f(0.027);
  col += vec3f(0.55, 0.68, 1.0) * beam * (0.06 + 0.30 * haze) * power;
  col += vec3f(0.9, 0.95, 1.0) * motes * 0.7 * power;
  col += m.colour.rgb * m.colour.a * rows * shimmer * 0.34 * power;
  col += vec3f(0.25, 0.45, 1.0) * glow * 0.07 * power;
  col += vec3f(0.18, 0.42, 1.0) * exp(-dot(p - source, p - source) * 1.5) * 0.10 * power;

  let line = step(0.5, fract(uv.y * params.height / 3.0));
  col += vec3f(0.012) * line;
  let grain = hash(uv * vec2f(params.width, params.height) + vec2f(fract(t * 7.0) * 113.0)) - 0.5;
  col += vec3f(grain * 0.025);

  return vec4f(col, 1.0);
}
