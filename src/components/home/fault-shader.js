// Close-up cutaways of five faults, computed per pixel. The picture is 1.6 wide by 1 high,
// with y running upwards. `grow` goes from 0 (healthy) to 1 (the fault fully developed).

const vertex = `
  attribute vec2 corner;
  void main() { gl_Position = vec4(corner, 0.0, 1.0); }
`;

const fragment = `
  precision highp float;
  uniform vec2 size;
  uniform float time;
  uniform int fault;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float fbm(vec2 p) {
    float v = 0.0, w = 0.5;
    for (int i = 0; i < 4; i++) { v += w * noise(p); p = p * 2.03 + vec2(1.7, 9.2); w *= 0.5; }
    return v;
  }
  float inside(float d) { return smoothstep(0.004, -0.004, d); }
  float box(vec2 p, vec2 half_, float round_) {
    vec2 q = abs(p) - half_ + round_;
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - round_;
  }

  // Lit metal or plastic: across runs from -1 to 1 over the width of the part.
  vec3 tube(vec3 base, float across, vec2 p) {
    float round_ = sqrt(max(0.0, 1.0 - across * across));
    float shine = pow(max(0.0, 1.0 - abs(across - 0.42) * 2.2), 4.0);
    return base * (0.3 + 0.85 * round_) + shine * 0.45 + (noise(p * 220.0) - 0.5) * 0.05;
  }

  // Moving water, streaked along the direction of flow. 'along' already includes the travel.
  vec3 water(float along, float across) {
    float a = fbm(vec2(along * 5.0, across * 16.0));
    float b = fbm(vec2(along * 11.0 + 4.0, across * 34.0));
    vec3 c = mix(vec3(0.02, 0.2, 0.36), vec3(0.06, 0.48, 0.68), smoothstep(0.25, 0.7, a));
    return c + smoothstep(0.58, 0.82, b) * vec3(0.3, 0.42, 0.45);
  }

  // A level copper pipe cut open along its length.
  vec3 pipe(vec3 col, vec2 p, float cy, float outer, float bore, float along) {
    float d = abs(p.y - cy);
    float shade = smoothstep(outer + 0.09, outer, d) * step(p.y, cy);
    col *= 1.0 - 0.45 * shade;
    vec3 copper = tube(vec3(0.76, 0.43, 0.2), (p.y - cy) / outer, p);
    vec3 flow = water(along, p.y - cy) * (1.0 - 0.55 * pow(d / bore, 4.0));
    col = mix(col, copper, inside(d - outer));
    col = mix(col, vec3(0.94, 0.66, 0.42), inside(d - bore - 0.012));
    return mix(col, flow, inside(d - bore));
  }

  vec3 wall(vec2 p) {
    float grain = fbm(p * 26.0);
    return vec3(0.2, 0.24, 0.3) + (grain - 0.5) * 0.09 - 0.07 * length(p - vec2(0.8, 0.6));
  }

  // Pinhole in a concealed pipe: a fine jet, and damp creeping through the plaster.
  vec3 damp(vec2 p, float grow) {
    vec3 col = wall(p);
    vec2 hole = vec2(0.8, 0.45);
    float reach = 0.04 + 0.37 * grow;
    float d = length((p - hole - vec2(0.0, 0.17)) * vec2(0.8, 1.15)) + (fbm(p * 7.0) - 0.5) * 0.34 + (fbm(p * 31.0) - 0.5) * 0.07;
    float wet = smoothstep(reach, reach - 0.12, d) * smoothstep(0.0, 0.12, grow);
    col = mix(col, col * vec3(0.74, 0.68, 0.56) * (0.85 + 0.3 * fbm(p * 14.0)), wet);
    col = mix(col, vec3(0.46, 0.36, 0.22), 0.5 * smoothstep(0.022, 0.0, abs(d - reach + 0.03)) * step(0.05, grow));
    col += 0.07 * wet * smoothstep(0.62, 0.85, fbm(vec2(p.x * 22.0, p.y * 6.0 + time * 0.25)));
    col = pipe(col, p, 0.34, 0.13, 0.085, p.x - time * 0.55);
    float up = p.y - 0.425;
    float spread = 0.008 + up * 0.22;
    float fan = smoothstep(spread, spread * 0.3, abs(p.x - hole.x - up * 0.12)) * step(0.0, up) * smoothstep(0.3, 0.0, up);
    float mist = smoothstep(0.45, 0.8, noise(vec2((p.x - hole.x) / (spread + 0.01) * 5.0, up * 26.0 - time * 12.0)));
    col = mix(col, vec3(0.78, 0.9, 1.0), clamp(fan * (mist + 0.2 * smoothstep(0.08, 0.0, up)), 0.0, 1.0) * smoothstep(0.05, 0.3, grow));
    col = mix(col, vec3(0.05, 0.08, 0.11), inside(length((p - hole + vec2(0.0, 0.028)) * vec2(1.0, 0.7)) - 0.008 * smoothstep(0.0, 0.15, grow)));
    return col;
  }

  // A blockage builds in a waste pipe and the water backs up behind it.
  vec3 blocked(vec2 p, float grow) {
    vec3 soil = vec3(0.17, 0.13, 0.1) + (fbm(p * 22.0) - 0.5) * 0.2;
    vec3 col = soil;
    float d = abs(p.y - 0.46);
    col *= 1.0 - 0.4 * smoothstep(0.34, 0.24, d);
    col = mix(col, tube(vec3(0.46, 0.5, 0.55), (p.y - 0.46) / 0.25, p), inside(d - 0.25));
    float bottom = 0.46 - 0.19, top = 0.46 + 0.19;
    vec3 air = vec3(0.07, 0.09, 0.11) + 0.05 * smoothstep(0.1, 0.2, d);
    col = mix(col, air, inside(d - 0.19));
    float behind = smoothstep(1.13, 1.08, p.x);
    float level = bottom + mix(0.09, 0.37, grow) + 0.008 * sin(p.x * 22.0 - time * 3.0);
    if (p.x > 1.12) level = bottom + mix(0.09, 0.015, grow);
    float fill = inside(p.y - level) * inside(d - 0.19);
    float travel = p.x - time * mix(0.45, 0.04, grow * behind);
    vec3 liquid = mix(water(travel, p.y), vec3(0.22, 0.23, 0.14), grow * 0.65 * behind);
    col = mix(col, liquid, fill);
    col += 0.35 * smoothstep(0.009, 0.0, abs(p.y - level)) * inside(d - 0.19);
    vec2 q = p - vec2(1.13, bottom + 0.02);
    float heap = length(q * vec2(1.7, 1.0)) - mix(0.04, 0.34, grow) + (fbm(p * 30.0) - 0.5) * 0.11;
    float clog = inside(heap) * step(bottom, p.y) * step(p.y, top);
    vec3 gunk = vec3(0.2, 0.15, 0.08) * (0.5 + fbm(p * 55.0)) + 0.12 * step(0.72, noise(p * vec2(140.0, 45.0)));
    return mix(col, gunk, clog);
  }

  // Limescale settles in a hot water cylinder and the hot water runs short.
  vec3 cylinder(vec2 p, float grow) {
    vec3 col = wall(p);
    vec2 c = p - vec2(0.8, 0.5);
    col *= 1.0 - 0.4 * smoothstep(0.1, 0.0, box(c - vec2(0.03, -0.03), vec2(0.31, 0.45), 0.14));
    float shell = box(c, vec2(0.3, 0.45), 0.14);
    col = mix(col, tube(vec3(0.62, 0.66, 0.7), c.x / 0.3, p), inside(shell));
    float cavity = box(c, vec2(0.26, 0.41), 0.11);
    float scale = 0.12 + mix(0.015, 0.25, grow) + (fbm(vec2(p.x * 17.0, 2.0)) - 0.5) * 0.07;
    float hotFrom = mix(0.34, 0.74, grow);
    float swirl = fbm(vec2(p.x * 7.0, p.y * 6.0 - time * 0.35));
    float heat = smoothstep(hotFrom - 0.14, hotFrom + 0.14, p.y + (swirl - 0.5) * 0.28);
    vec3 liquid = mix(vec3(0.04, 0.27, 0.52), vec3(0.7, 0.24, 0.1), heat) + smoothstep(0.55, 0.85, swirl) * 0.14;
    col = mix(col, liquid, inside(cavity));
    float element = box(c - vec2(-0.04, -0.29), vec2(0.17, 0.016), 0.016);
    float glow = exp(-max(element, 0.0) * 26.0) * (1.0 - 0.6 * grow);
    col += vec3(0.9, 0.35, 0.05) * glow * 0.5 * inside(cavity);
    col = mix(col, vec3(1.0, 0.5, 0.15), inside(element));
    float crust = mix(0.0, 0.035, grow) + (noise(p * 80.0) - 0.5) * 0.02 * grow;
    col = mix(col, vec3(0.8, 0.75, 0.62), inside(element - crust) * step(0.1, grow));
    vec3 lime = vec3(0.77, 0.72, 0.58) * (0.6 + 0.65 * fbm(p * 48.0));
    col = mix(col, lime, inside(p.y - scale) * inside(cavity));
    vec2 cell = floor(vec2(p.x * 26.0, p.y * 17.0 - time * 1.6));
    vec2 f = fract(vec2(p.x * 26.0, p.y * 17.0 - time * 1.6)) - 0.5;
    col += 0.18 * step(0.9, hash(cell)) * smoothstep(0.14, 0.05, length(f)) * inside(cavity) * step(scale, p.y) * (1.0 - grow * 0.6);
    return col;
  }

  // Scale narrows a supply pipe, so little water gets through to the shower.
  vec3 narrowed(vec2 p, float grow) {
    float cy = 0.48;
    float along = p.x - time * mix(0.6, 0.16, grow);
    vec3 col = pipe(wall(p), p, cy, 0.29, 0.2, along);
    float waist = 0.35 + 0.65 * exp(-pow((p.x - 0.85) * 2.4, 2.0));
    float thick = grow * 0.17 * waist * (0.75 + 0.5 * fbm(vec2(p.x * 19.0, step(cy, p.y) * 7.0)));
    float edge = 0.2 - abs(p.y - cy);
    float crust = inside(edge - thick) * inside(abs(p.y - cy) - 0.2) * step(0.005, thick);
    vec3 lime = vec3(0.79, 0.72, 0.55) * (0.55 + 0.75 * fbm(p * 52.0));
    return mix(col, lime * (0.75 + 1.6 * edge), crust);
  }

  // A joint under the sink works loose: drips become a pool.
  vec3 joint(vec2 p, float grow) {
    vec3 col = wall(p) * vec3(1.05, 1.0, 0.95);
    float boards = step(p.y, 0.14);
    col = mix(col, vec3(0.27, 0.19, 0.12) + (fbm(p * vec2(4.0, 40.0)) - 0.5) * 0.12, boards);
    float wide = 0.62 * grow * grow;
    float pool = length((p - vec2(0.83, 0.09)) * vec2(1.0, 5.5)) - wide * 0.6 + (fbm(p * 14.0) - 0.5) * 0.08;
    float sheen = smoothstep(0.55, 0.85, fbm(vec2(p.x * 9.0 - time * 0.15, p.y * 60.0)));
    col = mix(col, vec3(0.07, 0.17, 0.25) + 0.28 * sheen, 0.82 * inside(pool) * boards);
    col += 0.22 * smoothstep(0.006, 0.0, abs(pool)) * boards * step(0.05, grow);
    float dx = p.x - 0.8;
    float body = inside(abs(dx) - 0.09) * step(0.3, p.y);
    col = mix(col, tube(vec3(0.76, 0.43, 0.2), dx / 0.09, p), body);
    col = mix(col, water(p.y + time * 0.6, dx), inside(abs(dx) - 0.05) * step(0.3, p.y));
    float tilt = 0.07 * smoothstep(0.0, 0.4, grow);
    vec2 n_ = mat2(cos(tilt), -sin(tilt), sin(tilt), cos(tilt)) * vec2(dx, p.y - 0.53);
    float nut = box(n_, vec2(0.15, 0.085), 0.018);
    vec3 brass = tube(vec3(0.72, 0.55, 0.27), n_.x / 0.15, p) * (0.85 + 0.15 * step(0.04, abs(abs(n_.x) - 0.055)));
    col = mix(col, brass, inside(nut));
    col *= 1.0 - 0.6 * inside(nut) * smoothstep(0.006, 0.0, abs(n_.y));
    float film = smoothstep(0.014, 0.0, abs(dx - 0.082 - 0.004 * sin(p.y * 60.0))) * step(0.3, p.y) * step(p.y, 0.45);
    col = mix(col, vec3(0.7, 0.86, 0.96), film * smoothstep(0.05, 0.3, grow) * (0.35 + 0.5 * noise(vec2(3.0, p.y * 40.0 + time * 5.0))));
    for (int i = 0; i < 3; i++) {
      float n = float(i);
      float t = fract(time * (0.45 + 0.35 * grow) + n * 0.37);
      vec2 at = vec2(0.884 - n * 0.004, 0.44 - t * t * 0.36);
      vec2 q = p - at;
      q.y *= q.y > 0.0 ? mix(0.8, 0.22, t) : 1.0;
      float on = step(n / 3.0, grow) * step(0.08, grow);
      vec3 glass = vec3(0.5, 0.72, 0.86) + 0.45 * smoothstep(0.006, 0.0, length(p - at - vec2(-0.002, 0.003)));
      col = mix(col, glass, 0.85 * smoothstep(0.011, 0.006, length(q)) * on);
    }
    float bead = length(p - vec2(0.884, 0.443)) - 0.012 * smoothstep(0.02, 0.2, grow);
    return mix(col, vec3(0.55, 0.8, 0.98), inside(bead) * step(0.02, grow));
  }

  void main() {
    vec2 p = gl_FragCoord.xy / size * vec2(1.6, 1.0);
    float grow = smoothstep(0.6, 7.0, time);
    vec3 col = fault == 0 ? narrowed(p, grow)
      : fault == 1 ? cylinder(p, grow)
      : fault == 2 ? joint(p, grow)
      : fault == 3 ? damp(p, grow)
      : blocked(p, grow);
    gl_FragColor = vec4(col, 1.0);
  }
`;

/** Draws the cutaways on a canvas, or returns nothing where WebGL is not available. */
export function createCutaway(canvas) {
  const gl = canvas.getContext("webgl", { antialias: false });
  if (!gl) return null;

  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, "corner");
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);

  const [size, time, fault] = ["size", "time", "fault"].map((name) => gl.getUniformLocation(program, name));

  return {
    draw(index, seconds) {
      const width = Math.round(Math.min(canvas.clientWidth * Math.min(window.devicePixelRatio, 2), 1100));
      const height = Math.round(width / 1.6);
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      gl.viewport(0, 0, width, height);
      gl.uniform2f(size, width, height);
      gl.uniform1i(fault, index);
      gl.uniform1f(time, seconds);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    },
  };
}
