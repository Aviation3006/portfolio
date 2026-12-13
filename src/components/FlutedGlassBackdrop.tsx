import { useEffect, useRef, useState } from 'react';
import { useScrollControl } from '../lib/lenisContext';

interface FlutedGlassBackdropProps {
  variant?: 'hero' | 'footer';
}

const VERTEX_SHADER_WEBGL2 = `#version 300 es
in vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}`;

const FRAGMENT_SHADER_WEBGL2 = `#version 300 es
precision highp float;

uniform vec2 u_resolution;
uniform float u_time;
uniform vec2 u_primary;
uniform vec2 u_ember;
uniform float u_velocity;
uniform float u_flutes;
uniform float u_variant;
uniform float u_motion;

out vec4 fragColor;

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

vec3 sampleLightField(vec2 p, float aspect) {
  vec3 baseNavy = vec3(0.0431, 0.0824, 0.1569); // #0B1528
  vec3 col = baseNavy;

  float t = u_time * u_motion;
  float isHero = step(0.5, u_variant);

  // Aspect correction that keeps blooms circular on both landscape desktop and portrait mobile
  vec2 aspectScale = vec2(max(aspect, 1.0), max(1.0 / max(aspect, 0.25), 1.0));

  // 3. Upper-Left Coastal Slate-Cream Rim Light (#8FA8C2)
  vec2 slatePos = vec2(
    0.20 + sin(t * 0.29) * 0.055,
    mix(0.32, 0.84, isHero) + cos(t * 0.23) * 0.04
  );
  vec2 dSlate = (p - slatePos) * aspectScale * vec2(0.82, 1.0);
  float slateGlow = exp(-dot(dSlate, dSlate) * 5.8);
  vec3 slateColor = vec3(0.5608, 0.6588, 0.7608); // #8FA8C2
  col += slateColor * slateGlow * mix(0.11, 0.24, isHero);

  // 2. Secondary Deep Ember Glow (#8F2D27) trailing primary bloom
  vec2 dEmber = (p - u_ember) * aspectScale * vec2(0.9, 1.0);
  float emberGlow = exp(-dot(dEmber, dEmber) * 4.8);
  vec3 emberColor = vec3(0.5608, 0.1765, 0.1529); // #8F2D27
  col += emberColor * emberGlow * mix(0.34, 0.56, isHero);

  // 1. Primary Warm Coral Spotlight (#F26449 / #D94E3B) reactive to cursor + velocity
  vec2 dCoral = (p - u_primary) * aspectScale;
  float spread = mix(6.8, 4.8, clamp(u_velocity, 0.0, 1.0));
  float coralCore = exp(-dot(dCoral, dCoral) * spread);
  float coralHalo = exp(-dot(dCoral, dCoral) * (spread * 0.48));

  vec3 coralBright = vec3(0.9490, 0.3922, 0.2863); // #F26449
  vec3 coralDeep = vec3(0.8510, 0.3059, 0.2314);   // #D94E3B

  float heroGain = mix(0.38, 0.66, isHero) * (1.0 + u_velocity * 0.18);
  col += coralDeep * coralHalo * (0.36 * heroGain);
  col += coralBright * coralCore * (0.46 * heroGain);

  return col;
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution;
  float aspect = u_resolution.x / max(u_resolution.y, 1.0);
  float isHero = step(0.5, u_variant);

  // Cylindrical vertical fluted lens coordinates
  float fluteCoord = uv.x * u_flutes;
  float phase = fract(fluteCoord);       // 0..1 across each reed
  float nx = (phase - 0.5) * 2.0;        // -1..1
  float nz = sqrt(max(0.0, 1.0 - nx * nx));

  // Horizontal optical refraction across each curved glass cylinder
  float refractMag = (nx * (0.42 + 0.58 * (1.0 - nz))) * (0.85 / u_flutes);
  vec2 sampleUvR = vec2(clamp(uv.x - refractMag * 1.12, 0.0, 1.0), uv.y);
  vec2 sampleUvG = vec2(clamp(uv.x - refractMag * 1.00, 0.0, 1.0), uv.y);
  vec2 sampleUvB = vec2(clamp(uv.x - refractMag * 0.88, 0.0, 1.0), uv.y);

  // Sample refracted light field with subtle optical chromatic warmth
  vec3 refracted;
  refracted.r = sampleLightField(sampleUvR, aspect).r;
  refracted.g = sampleLightField(sampleUvG, aspect).g;
  refracted.b = sampleLightField(sampleUvB, aspect).b;

  float lightLum = dot(refracted, vec3(0.299, 0.587, 0.114));

  // Vertical Fresnel specular edge highlight & subtle inner rim bounce
  float leftSpecular = pow(smoothstep(0.26, 0.03, phase), 2.3) * (0.045 + 0.14 * lightLum);
  float rightInnerBounce = smoothstep(0.68, 0.84, phase) * smoothstep(0.96, 0.85, phase) * (0.02 + 0.05 * lightLum);
  vec3 creamTint = vec3(0.9569, 0.9294, 0.8784); // #F4EDE0
  refracted += creamTint * (leftSpecular + rightInnerBounce);

  // Dark groove shadow at reed seams for crisp physical rib separation
  float groove = smoothstep(0.84, 0.99, phase) + smoothstep(0.045, 0.0, phase) * 0.55;
  groove = clamp(groove, 0.0, 1.0);
  vec3 grooveColor = vec3(0.024, 0.048, 0.098);
  refracted = mix(refracted, grooveColor, groove * 0.64);

  // Deep midnight navy vignetting & headline contrast protection
  vec2 vUv = (uv - vec2(0.55, 0.50)) * vec2(1.0, 1.15);
  float vig = smoothstep(0.28, 1.05, length(vUv));
  vec3 targetNavy = vec3(0.0549, 0.0980, 0.1765); // #0E192D
  refracted = mix(refracted, targetNavy, vig * 0.58);

  // Calm contrast guard behind hero text (left zone on landscape, upper-mid zone on portrait)
  float isPortrait = 1.0 - step(1.0, aspect);
  float landscapeTextGuard = smoothstep(0.62, 0.04, uv.x) * (1.0 - isPortrait);
  float portraitTextGuard = smoothstep(0.18, 0.76, uv.y) * isPortrait;
  float textGuard = max(landscapeTextGuard, portraitTextGuard) * isHero;
  refracted = mix(refracted, targetNavy, textGuard * 0.54);

  // Seamless section boundary fades into #0E192D
  float bottomFade = smoothstep(0.0, 0.16, uv.y);
  float topFade = smoothstep(1.0, 0.78, uv.y);
  float seamMask = mix(topFade, bottomFade, isHero);
  refracted = mix(targetNavy, refracted, seamMask);

  // 2.5% subtle animated film grain
  float grain = (hash12(gl_FragCoord.xy + fract(u_time * u_motion * 7.13) * 251.0) - 0.5) * 0.026;
  refracted = clamp(refracted + grain, 0.0, 1.0);

  fragColor = vec4(refracted, 1.0);
}`;

const VERTEX_SHADER_WEBGL1 = `
attribute vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}`;

const FRAGMENT_SHADER_WEBGL1 = FRAGMENT_SHADER_WEBGL2
  .replace('#version 300 es\n', '')
  .replace('in vec2 a_position;', '')
  .replace('out vec4 fragColor;', '')
  .replace(/fragColor\s*=\s*/g, 'gl_FragColor = ');

function compileProgram(
  gl: WebGLRenderingContext | WebGL2RenderingContext,
  vsSource: string,
  fsSource: string,
): WebGLProgram | null {
  const vs = gl.createShader(gl.VERTEX_SHADER);
  const fs = gl.createShader(gl.FRAGMENT_SHADER);
  if (!vs || !fs) return null;

  gl.shaderSource(vs, vsSource);
  gl.compileShader(vs);
  if (!gl.getShaderParameter(vs, gl.COMPILE_STATUS)) {
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    return null;
  }

  gl.shaderSource(fs, fsSource);
  gl.compileShader(fs);
  if (!gl.getShaderParameter(fs, gl.COMPILE_STATUS)) {
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    return null;
  }

  const program = gl.createProgram();
  if (!program) return null;
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  gl.deleteShader(vs);
  gl.deleteShader(fs);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  return program;
}

export function FlutedGlassBackdrop({ variant = 'hero' }: FlutedGlassBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { prefersReducedMotion } = useScrollControl();
  const [useCssFallback, setUseCssFallback] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let gl: WebGL2RenderingContext | WebGLRenderingContext | null = null;
    let isWebGL2 = false;

    try {
      const ctx2 = canvas.getContext('webgl2', {
        alpha: false,
        antialias: false,
        depth: false,
        stencil: false,
        powerPreference: 'high-performance',
      });
      if (ctx2) {
        gl = ctx2;
        isWebGL2 = true;
      } else {
        const ctx1 =
          canvas.getContext('webgl', { alpha: false, antialias: false, depth: false }) ??
          (canvas.getContext('experimental-webgl') as WebGLRenderingContext | null);
        if (ctx1) {
          gl = ctx1;
          isWebGL2 = false;
        }
      }
    } catch {
      gl = null;
    }

    if (!gl) {
      setUseCssFallback(true);
      return;
    }

    const program = compileProgram(
      gl,
      isWebGL2 ? VERTEX_SHADER_WEBGL2 : VERTEX_SHADER_WEBGL1,
      isWebGL2 ? FRAGMENT_SHADER_WEBGL2 : FRAGMENT_SHADER_WEBGL1,
    );

    if (!program) {
      setUseCssFallback(true);
      return;
    }

    const positionLoc = gl.getAttribLocation(program, 'a_position');
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    // Single full-viewport overscan triangle (avoids diagonal seam)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);

    const uniforms = {
      resolution: gl.getUniformLocation(program, 'u_resolution'),
      time: gl.getUniformLocation(program, 'u_time'),
      primary: gl.getUniformLocation(program, 'u_primary'),
      ember: gl.getUniformLocation(program, 'u_ember'),
      velocity: gl.getUniformLocation(program, 'u_velocity'),
      flutes: gl.getUniformLocation(program, 'u_flutes'),
      variant: gl.getUniformLocation(program, 'u_variant'),
      motion: gl.getUniformLocation(program, 'u_motion'),
    };

    let animationFrameId = 0;
    let isVisible = true;
    let cssWidth = 1440;
    let lastTimestamp = performance.now();
    let lastPointerMoveAt = -9999;

    const restX = variant === 'hero' ? 0.62 : 0.56;
    const restY = variant === 'hero' ? 0.34 : 0.28; // WebGL bottom-up UV

    const state = {
      mouseX: restX,
      mouseY: restY,
      primaryX: restX,
      primaryY: restY,
      emberX: restX,
      emberY: restY,
      velocity: 0,
      targetVelocity: 0,
      hasMouseMoved: false,
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent || !gl) return;
      const rect = parent.getBoundingClientRect();
      cssWidth = Math.max(1, rect.width);
      const cssHeight = Math.max(1, rect.height);
      const dpr = Math.min(Math.max(window.devicePixelRatio || 1, 1), 1.5);
      canvas.width = Math.max(1, Math.round(cssWidth * dpr));
      canvas.height = Math.max(1, Math.round(cssHeight * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);

      if (prefersReducedMotion) {
        render(0, 0.016);
      }
    };

    const render = (timeSec: number, dt: number) => {
      if (!gl || gl.isContextLost()) return;

      const motionActive = !prefersReducedMotion;
      const clampedDt = Math.min(dt, 0.05);
      const scale60 = clampedDt * 60;

      // Figure-8 ambient orbit when idle (>2.2s) or on touch/before pointer move
      const idleSeconds = (performance.now() - lastPointerMoveAt) / 1000;
      const orbitWeight =
        !state.hasMouseMoved || !motionActive
          ? 1
          : Math.min(1, Math.max(0, (idleSeconds - 2.0) / 1.8));

      const orbitX = restX + (motionActive ? Math.sin(timeSec * 0.42) * 0.095 : 0);
      const orbitY = restY + (motionActive ? Math.sin(timeSec * 0.84) * 0.075 : 0);

      const targetX = state.mouseX * (1 - orbitWeight) + orbitX * orbitWeight;
      const targetY = state.mouseY * (1 - orbitWeight) + orbitY * orbitWeight;

      // Frame-rate independent viscous spring inertia (0.055 coral, 0.025 ember)
      const coralAlpha = motionActive ? 1 - Math.pow(1 - 0.055, scale60) : 1;
      const emberAlpha = motionActive ? 1 - Math.pow(1 - 0.025, scale60) : 1;
      const velAlpha = motionActive ? 1 - Math.pow(1 - 0.08, scale60) : 1;

      state.primaryX += (targetX - state.primaryX) * coralAlpha;
      state.primaryY += (targetY - state.primaryY) * coralAlpha;
      state.emberX += (state.primaryX - state.emberX) * emberAlpha;
      state.emberY += (state.primaryY - state.emberY) * emberAlpha;

      state.targetVelocity *= Math.pow(0.88, scale60);
      state.velocity += (state.targetVelocity - state.velocity) * velAlpha;

      const fluteCount = Math.min(62, Math.max(18, cssWidth / 24));

      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.enableVertexAttribArray(positionLoc);
      gl.vertexAttribPointer(positionLoc, 2, gl.FLOAT, false, 0, 0);

      gl.uniform2f(uniforms.resolution, canvas.width, canvas.height);
      gl.uniform1f(uniforms.time, timeSec);
      gl.uniform2f(uniforms.primary, state.primaryX, state.primaryY);
      gl.uniform2f(uniforms.ember, state.emberX, state.emberY);
      gl.uniform1f(uniforms.velocity, state.velocity);
      gl.uniform1f(uniforms.flutes, fluteCount);
      gl.uniform1f(uniforms.variant, variant === 'hero' ? 1.0 : 0.0);
      gl.uniform1f(uniforms.motion, motionActive ? 1.0 : 0.0);

      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const loop = (nowMs: number) => {
      if (!isVisible || prefersReducedMotion) return;
      const dt = Math.max(0.001, (nowMs - lastTimestamp) / 1000);
      lastTimestamp = nowMs;
      render(nowMs / 1000, dt);
      animationFrameId = window.requestAnimationFrame(loop);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const nx = Math.max(0.04, Math.min(0.96, (e.clientX - rect.left) / rect.width));
      const ny = Math.max(0.06, Math.min(0.94, 1 - (e.clientY - rect.top) / rect.height));
      const dist = Math.hypot(nx - state.mouseX, ny - state.mouseY);

      state.mouseX = nx;
      state.mouseY = ny;
      state.targetVelocity = Math.min(1, state.targetVelocity + dist * 6.5);
      state.hasMouseMoved = true;
      lastPointerMoveAt = performance.now();
    };

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
        animationFrameId = 0;
      }
      setUseCssFallback(true);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisible = Boolean(entry?.isIntersecting);
        if (isVisible && !prefersReducedMotion && !animationFrameId) {
          lastTimestamp = performance.now();
          animationFrameId = window.requestAnimationFrame(loop);
        } else if (!isVisible && animationFrameId) {
          window.cancelAnimationFrame(animationFrameId);
          animationFrameId = 0;
        }
      },
      { threshold: 0.01 },
    );

    resize();
    observer.observe(canvas);
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    canvas.addEventListener('webglcontextlost', handleContextLost);

    if (!prefersReducedMotion) {
      lastTimestamp = performance.now();
      animationFrameId = window.requestAnimationFrame(loop);
    } else {
      render(0, 0.016);
    }

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      canvas.removeEventListener('webglcontextlost', handleContextLost);
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
      }
      gl?.deleteBuffer(buffer);
      gl?.deleteProgram(program);
    };
  }, [prefersReducedMotion, variant]);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden bg-[#0E192D]">
      {!useCssFallback ? (
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      ) : (
        /* Graceful CSS fallback if WebGL is unavailable */
        <div className="absolute inset-0">
          <div
            className="absolute inset-0"
            style={{
              background:
                variant === 'hero'
                  ? 'radial-gradient(circle at 62% 66%, rgba(242,100,73,0.45) 0%, rgba(143,45,39,0.22) 32%, rgba(11,21,40,0) 62%), radial-gradient(circle at 20% 16%, rgba(143,168,194,0.22) 0%, rgba(14,25,45,0) 45%), #0B1528'
                  : 'radial-gradient(circle at 56% 72%, rgba(242,100,73,0.28) 0%, rgba(11,21,40,0) 58%), #0E192D',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'repeating-linear-gradient(90deg, rgba(244,237,224,0.11) 0px, rgba(244,237,224,0.03) 2px, rgba(14,25,45,0.02) 9px, rgba(7,14,28,0.56) 20px, rgba(7,14,28,0.62) 22px)',
            }}
          />
          <div className="fluted-film-grain absolute inset-0" />
        </div>
      )}
    </div>
  );
}
