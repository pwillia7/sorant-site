// A dim projector haze behind the closing section: two slow glows in the
// mark's blue and the app's teal, drifting smoke, the app's idle-screen scan
// lines and a little film grain. Kept dark so white text stays above 7:1.
struct Params { time: f32, width: f32, height: f32 }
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

@fragment fn fs_main(@location(0) uv: vec2f) -> @location(0) vec4f {
  let t = params.time;
  let aspect = params.width / max(params.height, 1.0);
  let p = vec2f(uv.x * aspect, uv.y);

  let c1 = vec2f(aspect * (0.78 + 0.10 * sin(t * 0.11)), 0.30 + 0.14 * cos(t * 0.13));
  let c2 = vec2f(aspect * (0.42 + 0.14 * cos(t * 0.09)), 0.85 + 0.10 * sin(t * 0.07));
  let d1 = p - c1;
  let d2 = p - c2;
  let blue = exp(-dot(d1, d1) * 2.2);
  let teal = exp(-dot(d2, d2) * 3.0);

  let haze = noise(p * 2.5 + vec2f(t * 0.04, -t * 0.025)) * noise(p * 5.0 - vec2f(t * 0.03, t * 0.02));

  var col = vec3f(0.027);
  col += vec3f(0.18, 0.42, 1.0) * blue * 0.20;
  col += vec3f(0.02, 0.68, 0.60) * teal * 0.13;
  col += vec3f(0.55, 0.6, 0.65) * haze * (0.05 + 0.10 * (blue + teal));

  let line = step(0.5, fract(uv.y * params.height / 3.0));
  col += vec3f(0.012) * line;

  let grain = hash(uv * vec2f(params.width, params.height) + vec2f(fract(t * 7.0) * 113.0)) - 0.5;
  col += vec3f(grain * 0.025);

  return vec4f(col, 1.0);
}
