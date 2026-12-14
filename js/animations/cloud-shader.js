/**
 * =========================================================================
 * Jahuriya High-Visibility Procedural Cloud Shader Engine
 * WebGL 1.0/2.0 Compatible with robust GLSL ES 1.00 compilation
 * Includes Canvas2D graceful fallback to guarantee clouds are always visible
 * =========================================================================
 */

(function (window) {
  let activeCloudInstance = null;

  const VERT = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

  // Standard GLSL ES 1.00 shader without global matrix constructor
  const FRAG = `
precision highp float;

varying vec2 v_uv;

uniform vec2 u_res;
uniform float u_time;
uniform float u_count;
uniform vec3 u_cloud;
uniform vec3 u_skyTop;
uniform vec3 u_skyBottom;

vec2 rot(vec2 p) {
  return vec2(0.80 * p.x + 0.60 * p.y, -0.60 * p.x + 0.80 * p.y);
}

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(41.31, 289.17))) * 26737.367);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float sum = 0.0;
  float amp = 0.5;
  for (int i = 0; i < 4; i++) {
    sum += amp * vnoise(p);
    p = rot(p) * 2.03 + 19.19;
    amp *= 0.5;
  }
  return sum;
}

// Billow noise: puffy, cauliflower-like cloud tops
float billow(vec2 p) {
  float sum = 0.0;
  float amp = 0.5;
  for (int i = 0; i < 5; i++) {
    sum += amp * (1.0 - abs(2.0 * vnoise(p) - 1.0));
    p = rot(p) * 2.11 + 13.37;
    amp *= 0.5;
  }
  return sum;
}

// Raw cloud density
float cloudDensity(vec2 p, vec2 c, vec2 r, float seed, float t) {
  vec2 q = p - c;
  float ry = q.y > 0.0 ? r.y : r.y * 0.42;
  float env = 1.0 - length(vec2(q.x / r.x, q.y / ry));
  if (env < -0.35) return 0.0;

  vec2 dp = q * (2.4 / r.x) + seed;
  dp += 0.6 * vec2(
    fbm(dp * 1.4 + t * 0.04),
    fbm(dp * 1.4 + 7.7 - t * 0.03)
  );
  float detail = billow(dp * 1.6);
  return env + (detail - 0.55) * 0.65;
}

// Cloud shading with volumetric shadows and silver rims
vec3 shadeCloud(vec3 color, vec3 sky, vec2 p, vec2 c, vec2 r, float seed, float t, float dist) {
  float d = cloudDensity(p, c, r, seed, t);
  if (d < 0.02) return color;

  float dUp = cloudDensity(p + vec2(0.0, r.y * 0.55), c, r, seed, t);
  float occl = clamp((dUp - d) * 1.2 + d * 0.55, 0.0, 1.0);

  vec3 lit = u_cloud * 1.08;
  vec3 shadow = mix(u_cloud * 0.55, sky, 0.45);
  vec3 cloudCol = mix(lit, shadow, occl * 0.85);

  float alpha = smoothstep(0.02, 0.32, d);
  float rim = smoothstep(0.02, 0.15, d) * (1.0 - smoothstep(0.15, 0.45, d));
  cloudCol += rim * 0.15;

  cloudCol = mix(cloudCol, sky, dist * 0.25);
  alpha *= mix(1.0, 0.85, dist);

  return mix(color, cloudCol, alpha);
}

vec3 cloudPass(vec3 color, vec3 sky, vec2 p, float aspect, float t,
               float spd, float phase, float y, vec2 r, float seed, float dist) {
  float cx = mix(-r.x - 0.25, aspect + r.x + 0.25, fract(t * spd + phase));
  float cy = y + sin(t * 0.05 + phase * 6.2831) * 0.015;
  return shadeCloud(color, sky, p, vec2(cx, cy), r, seed, t, dist);
}

void main() {
  float aspect = u_res.x / u_res.y;
  vec2 p = vec2(v_uv.x * aspect, v_uv.y);
  float t = u_time;

  vec3 sky = mix(u_skyBottom, u_skyTop, v_uv.y);
  vec3 color = sky;

  // Soft atmospheric sun glow near top right
  vec2 sunPos = vec2(aspect * 0.75, 0.88);
  float sunDist = length(p - sunPos);
  color += vec3(1.0, 0.92, 0.80) * exp(-sunDist * sunDist * 4.5) * 0.35;

  // Cirrus streaks high in sky
  float cirrusBand = smoothstep(0.50, 0.75, v_uv.y) * (1.0 - smoothstep(0.88, 1.0, v_uv.y));
  if (cirrusBand > 0.01) {
    float streak = fbm(vec2(p.x * 1.5 - t * 0.008, p.y * 10.0));
    float wisp = smoothstep(0.50, 0.78, streak) * cirrusBand;
    color = mix(color, u_cloud * 0.98, wisp * 0.40);
  }

  // Multi-tier drifting billowy clouds across the viewport
  color = cloudPass(color, sky, p, aspect, t, 0.009, 0.15, 0.82, vec2(0.26, 0.14), 43.7, 0.9);
  color = cloudPass(color, sky, p, aspect, t, 0.013, 0.65, 0.68, vec2(0.32, 0.16), 71.3, 0.7);
  color = cloudPass(color, sky, p, aspect, t, 0.018, 0.35, 0.54, vec2(0.42, 0.20), 17.3, 0.4);
  color = cloudPass(color, sky, p, aspect, t, 0.024, 0.85, 0.38, vec2(0.52, 0.24), 29.9, 0.2);
  color = cloudPass(color, sky, p, aspect, t, 0.030, 0.10, 0.22, vec2(0.60, 0.28), 91.1, 0.0);

  gl_FragColor = vec4(color, 1.0);
}
`;

  function parseHex(color) {
    if (!color) return [0.95, 0.95, 0.95];
    const value = color.trim();
    if (value.startsWith("#")) {
      const hex = value.slice(1);
      if (hex.length === 3) {
        return [
          parseInt(hex[0] + hex[0], 16) / 255,
          parseInt(hex[1] + hex[1], 16) / 255,
          parseInt(hex[2] + hex[2], 16) / 255,
        ];
      }
      return [
        parseInt(hex.slice(0, 2), 16) / 255,
        parseInt(hex.slice(2, 4), 16) / 255,
        parseInt(hex.slice(4, 6), 16) / 255,
      ];
    }
    const rgb = value.match(/[\d.]+/g);
    if (rgb && rgb.length >= 3) {
      return [Number(rgb[0]) / 255, Number(rgb[1]) / 255, Number(rgb[2]) / 255];
    }
    return [0.95, 0.95, 0.95];
  }

  function compileShader(gl, type, source) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      console.warn('CloudShader compile error:', gl.getShaderInfoLog(shader));
      gl.deleteShader(shader);
      return null;
    }
    return shader;
  }

  function initCloudShader(canvasId, options = {}) {
    if (activeCloudInstance) {
      activeCloudInstance.destroy();
      activeCloudInstance = null;
    }

    const canvas = document.getElementById(canvasId);
    if (!canvas) return null;

    // Vivid romantic palette for high visibility
    const config = {
      speed: typeof options.speed === 'number' ? options.speed : 1.0,
      count: typeof options.count === 'number' ? options.count : 5,
      cloudColor: options.cloudColor || '#FFFFFF',
      skyTopColor: options.skyTopColor || '#8B1E6D', // Rich luxury mulberry rose sky
      skyBottomColor: options.skyBottomColor || '#FDECF6', // Soft morning rose pearl
    };

    // Low Network / Data Saver Detection (2G / 3G / Save-Data)
    const isSlowConnection = typeof navigator !== 'undefined' && navigator.connection && 
      (navigator.connection.saveData || 
       ['slow-2g', '2g', '3g'].includes(navigator.connection.effectiveType));

    // If on slow connection, instantly route to ultra-lightweight Canvas 2D engine
    if (isSlowConnection) {
      return init2DCloudFallback(canvas, config);
    }

    let gl = null;
    try {
      gl = canvas.getContext('webgl', { alpha: true, antialias: false, powerPreference: 'low-power' }) ||
           canvas.getContext('experimental-webgl', { alpha: true, antialias: false });
    } catch (e) {
      gl = null;
    }

    // If WebGL is unavailable, fallback to gorgeous Canvas 2D drifting clouds
    if (!gl) {
      return init2DCloudFallback(canvas, config);
    }

    const vert = compileShader(gl, gl.VERTEX_SHADER, VERT);
    const frag = compileShader(gl, gl.FRAGMENT_SHADER, FRAG);
    if (!vert || !frag) {
      return init2DCloudFallback(canvas, config);
    }

    const program = gl.createProgram();
    if (!program) return init2DCloudFallback(canvas, config);

    gl.attachShader(program, vert);
    gl.attachShader(program, frag);
    gl.bindAttribLocation(program, 0, "a_pos");
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.warn('CloudShader link error:', gl.getProgramInfoLog(program));
      return init2DCloudFallback(canvas, config);
    }
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW
    );
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    const loc = {
      res: gl.getUniformLocation(program, "u_res"),
      time: gl.getUniformLocation(program, "u_time"),
      count: gl.getUniformLocation(program, "u_count"),
      cloud: gl.getUniformLocation(program, "u_cloud"),
      skyTop: gl.getUniformLocation(program, "u_skyTop"),
      skyBottom: gl.getUniformLocation(program, "u_skyBottom"),
    };

    let frame = 0;
    let running = true;
    const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const resize = () => {
      if (!canvas || !canvas.isConnected) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.clientWidth || window.innerWidth || 360;
      const height = canvas.clientHeight || 280;
      const w = Math.max(1, Math.floor(width * dpr));
      const h = Math.max(1, Math.floor(height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
      gl.uniform2f(loc.res, w, h);
    };

    let observer = null;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(resize);
      observer.observe(canvas);
    }
    window.addEventListener('resize', resize);
    resize();

    const start = performance.now();
    const parsedCloud = parseHex(config.cloudColor);
    const parsedSkyTop = parseHex(config.skyTopColor);
    const parsedSkyBottom = parseHex(config.skyBottomColor);

    const draw = (now) => {
      if (!running || !canvas.isConnected) return;
      const elapsed = reduceMotion ? 0 : ((now - start) / 1000) * config.speed;

      gl.uniform1f(loc.time, elapsed);
      gl.uniform1f(loc.count, config.count);
      gl.uniform3f(loc.cloud, parsedCloud[0], parsedCloud[1], parsedCloud[2]);
      gl.uniform3f(loc.skyTop, parsedSkyTop[0], parsedSkyTop[1], parsedSkyTop[2]);
      gl.uniform3f(loc.skyBottom, parsedSkyBottom[0], parsedSkyBottom[1], parsedSkyBottom[2]);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      frame = requestAnimationFrame(draw);
    };

    frame = requestAnimationFrame(draw);

    const destroy = () => {
      running = false;
      if (frame) cancelAnimationFrame(frame);
      if (observer) {
        observer.disconnect();
        observer = null;
      }
      window.removeEventListener('resize', resize);
      try {
        gl.deleteBuffer(buffer);
        gl.deleteProgram(program);
        gl.deleteShader(vert);
        gl.deleteShader(frag);
      } catch (e) {}
    };

    activeCloudInstance = { destroy };
    return activeCloudInstance;
  }

  // Graceful 2D canvas fallback for 100% visibility guarantee
  function init2DCloudFallback(canvas, config) {
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    let running = true;
    let frame = 0;

    const clouds = [
      { x: 0.1, y: 0.25, r: 80, speed: 0.015 },
      { x: 0.4, y: 0.40, r: 120, speed: 0.022 },
      { x: 0.7, y: 0.20, r: 90, speed: 0.018 },
      { x: 0.9, y: 0.50, r: 140, speed: 0.028 },
    ];

    const resize = () => {
      if (!canvas || !canvas.isConnected) return;
      canvas.width = (canvas.clientWidth || window.innerWidth) * (window.devicePixelRatio || 1);
      canvas.height = (canvas.clientHeight || 280) * (window.devicePixelRatio || 1);
    };
    resize();
    window.addEventListener('resize', resize);

    let last = performance.now();
    const render2D = (now) => {
      if (!running || !canvas.isConnected) return;
      const dt = (now - last) / 1000;
      last = now;

      const w = canvas.width;
      const h = canvas.height;

      // Sky Gradient
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, config.skyTopColor);
      grad.addColorStop(1, config.skyBottomColor);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Puffy Clouds
      clouds.forEach((c) => {
        c.x += c.speed * dt * config.speed;
        if (c.x > 1.3) c.x = -0.3;

        const cx = c.x * w;
        const cy = c.y * h;

        ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
        ctx.beginPath();
        ctx.arc(cx, cy, c.r, 0, Math.PI * 2);
        ctx.arc(cx + c.r * 0.6, cy - c.r * 0.2, c.r * 0.8, 0, Math.PI * 2);
        ctx.arc(cx - c.r * 0.6, cy - c.r * 0.1, c.r * 0.7, 0, Math.PI * 2);
        ctx.arc(cx + c.r * 1.1, cy + c.r * 0.1, c.r * 0.6, 0, Math.PI * 2);
        ctx.fill();
      });

      frame = requestAnimationFrame(render2D);
    };

    frame = requestAnimationFrame(render2D);

    const destroy = () => {
      running = false;
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
    };

    activeCloudInstance = { destroy };
    return activeCloudInstance;
  }

  function destroyCloudShader() {
    if (activeCloudInstance) {
      activeCloudInstance.destroy();
      activeCloudInstance = null;
    }
  }

  window.initCloudShader = initCloudShader;
  window.destroyCloudShader = destroyCloudShader;
})(window);
