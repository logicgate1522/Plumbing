// The pour is computed per pixel: a ragged leading edge falls, streaked water races down behind
// it, and a trailing edge follows, uncovering whatever is underneath the canvas.

const vertex = `
  attribute vec2 corner;
  void main() { gl_Position = vec4(corner, 0.0, 1.0); }
`;

const fragment = `
  precision highp float;
  uniform vec2 size;
  uniform float time;
  uniform vec3 deep;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float fbm(vec2 p) {
    float value = 0.0, weight = 0.5;
    for (int i = 0; i < 4; i++) {
      value += weight * noise(p);
      p = p * 2.03 + vec2(1.7, 9.2);
      weight *= 0.5;
    }
    return value;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / size;
    uv.y = 1.0 - uv.y;                         // 0 at the top
    float x = gl_FragCoord.x / 640.0;          // streaks keep their width on any screen

    // Leading edge: gathers speed as it falls, with fingers running ahead.
    float fall = pow(clamp(time / 1.05, 0.0, 1.0), 1.8);
    float front = fall * 1.6 - 0.42
      + fbm(vec2(x * 3.0, time * 1.6)) * 0.26
      + pow(noise(vec2(x * 13.0, 3.0)), 3.0) * 0.24;

    // Trailing edge: the sheet lets go from the top and runs off the bottom.
    float drain = smoothstep(1.35, 2.7, time);
    float back = drain * 2.0 - 0.5
      + (fbm(vec2(x * 4.0 + 7.0, time * 1.3)) - 0.5) * 0.4
      - pow(noise(vec2(x * 17.0, 9.0)), 3.0) * 0.22;

    // Streaks, stretched along the fall and racing downwards.
    float sway = fbm(vec2(x * 2.0, uv.y * 3.0 - time * 2.0));
    float streak = fbm(vec2(x * 10.0 + sway * 1.8, uv.y * 1.7 - time * 3.4));
    float fine = fbm(vec2(x * 40.0 + sway * 3.0, uv.y * 4.5 - time * 7.5));

    vec3 water = mix(deep * 0.85, vec3(0.03, 0.36, 0.58), smoothstep(0.22, 0.6, streak));
    water = mix(water, vec3(0.42, 0.74, 0.88), smoothstep(0.52, 0.82, streak));
    water += smoothstep(0.55, 0.85, fine) * vec3(0.3, 0.36, 0.4);

    // White water where it breaks: along both edges.
    float churn = fbm(vec2(x * 24.0, uv.y * 20.0 - time * 10.0));
    float leading = smoothstep(0.24, 0.0, front - uv.y);
    float trailing = smoothstep(0.11, 0.0, uv.y - back) * step(0.001, drain);
    water = mix(water, vec3(0.93, 0.97, 1.0), clamp(max(leading, trailing * 0.75) * (0.3 + 1.5 * churn * churn), 0.0, 1.0));

    float reached = smoothstep(front + 0.008, front - 0.008, uv.y);
    float left = smoothstep(back - 0.03, back + 0.015, uv.y);

    // Ahead of the water the hero is still covered, with spray flying in front.
    // Drawn out by their speed, each a different size and off its own centre.
    vec2 drop = vec2(x * 62.0, (uv.y - time * 1.5) * 15.0 + hash(vec2(floor(x * 62.0), 2.0)) * 7.0);
    vec2 cell = floor(drop);
    vec2 inside = fract(drop) - 0.5 - (vec2(hash(cell + 3.1), hash(cell + 7.7)) - 0.5) * 0.6;
    float spray = step(0.84, hash(cell)) * smoothstep(0.1 + 0.2 * hash(cell + 5.3), 0.02, length(inside));
    spray *= smoothstep(0.16, 0.0, uv.y - front) * step(front, uv.y);
    vec3 cover = mix(deep, vec3(0.75, 0.9, 1.0), spray);

    // The tail thins to a clear sheet, so the hero shows through before it is uncovered.
    float thin = smoothstep(back + 0.42, back, uv.y) * step(0.001, drain);
    float alpha = mix(1.0, 0.3 + 0.55 * smoothstep(0.35, 0.75, streak), thin);

    vec3 colour = mix(cover, water, reached);
    float opacity = mix(1.0, alpha, reached) * left;

    // A few rivulets cling on after the sheet has gone.
    float rivulet = smoothstep(0.72, 0.9, noise(vec2(x * 46.0, uv.y * 1.6 - time * 1.8)))
      * smoothstep(back - 0.45, back, uv.y) * (1.0 - left) * (1.0 - smoothstep(2.4, 3.0, time));
    colour = mix(colour, vec3(0.8, 0.93, 1.0), step(0.001, rivulet) * (1.0 - left));
    opacity = max(opacity, rivulet * 0.55);

    gl_FragColor = vec4(colour * opacity, opacity);
  }
`;

/** Puts a water canvas inside the node, or returns nothing where WebGL is not available. */
export function createWater(node, coverColour) {
  const canvas = document.createElement("canvas");
  const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false });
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

  // Two triangles covering the canvas.
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, "corner");
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);

  // Water is soft, so fewer pixels than the screen has are plenty and keep it smooth.
  const { width, height } = node.getBoundingClientRect();
  canvas.width = Math.round(Math.min(width, 1280));
  canvas.height = Math.round(height * (canvas.width / width));
  gl.viewport(0, 0, canvas.width, canvas.height);
  gl.uniform2f(gl.getUniformLocation(program, "size"), canvas.width, canvas.height);
  gl.uniform3fv(gl.getUniformLocation(program, "deep"), toRgb(coverColour));
  const time = gl.getUniformLocation(program, "time");

  node.append(canvas);
  return {
    draw(seconds) {
      gl.uniform1f(time, seconds);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    },
    remove() {
      canvas.remove();
    },
  };
}

/** Any CSS colour as red, green and blue from 0 to 1. */
function toRgb(colour) {
  const pen = document.createElement("canvas").getContext("2d");
  pen.fillStyle = colour;
  pen.fillRect(0, 0, 1, 1);
  return [...pen.getImageData(0, 0, 1, 1).data].slice(0, 3).map((part) => part / 255);
}
