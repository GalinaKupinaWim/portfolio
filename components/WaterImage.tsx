"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";

/* Pointer-driven water ripple over any image.

   The <Image> below is the real one: it carries the alt text, it is what
   next/image optimises, and it is what renders with JS off, with WebGL
   unavailable, or with reduced motion asked for. The canvas is decoration
   layered on top, and it reuses that same <img> as its texture — so the
   effect costs no extra bytes over the wire.

   `strength` is the dial, and what limits it is not how abstract the image
   is but whether it holds lines a viewer knows should be straight. A face
   has almost no range: distortion reads before "water" does. Product
   mockups turn out to have little either — a wavy laptop chassis or a
   skewed UI label reads as a rendering bug, not as liquid. Raise `sheen`
   instead on those: the highlight sells the water, and it bends nothing.

   Each instance holds its own WebGL context and browsers cap those at
   roughly 16 per page, so this belongs on a handful of deliberate surfaces,
   not on every image in a case study.

   The simulation is the classic height-field wave equation on a 192x256
   grid, ping-ponged between two half-float targets:

     h' = (left + right + up + down) / 2 - h_prev,  then damped

   Pointer movement stamps impulses into it, scaled by speed; the draw pass
   samples the portrait with UVs pushed along the gradient of h, which is
   what reads as refraction. Sampling clamps at the edges, so waves bounce
   off the frame instead of vanishing — a portrait is a contained pool, not
   open water.

   The loop stops ~2.5s after the pointer leaves. Damping has flattened the
   surface well before then, and a portfolio page should not hold a rAF
   loop open for a still image. */

const SIM_W = 192;
const SIM_H = 256;
const DAMPING = 0.982;
const IDLE_MS = 2500;
const RADIUS = 0.045; // impulse radius, in units of box height
const REFRACTION = 0.022; // how far the gradient pushes the UVs, at strength 1
const SHEEN = 0.15; // highlight on the leading face of a wave, at strength 1
const FORCE = 0.25; // cap on a single pointer impulse, at strength 1

const VERT = `#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

const SIM_FRAG = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;
uniform sampler2D uPrev;   // .r = height now, .g = height one step ago
uniform vec2 uTexel;
uniform vec2 uPointer;     // -1,-1 when the pointer is away
uniform float uForce;
uniform float uAspect;
void main() {
  vec2 px = vec2(uTexel.x, 0.0), py = vec2(0.0, uTexel.y);
  float h  = texture(uPrev, vUv).r;
  float hp = texture(uPrev, vUv).g;
  float l = texture(uPrev, vUv - px).r;
  float r = texture(uPrev, vUv + px).r;
  float u = texture(uPrev, vUv + py).r;
  float d = texture(uPrev, vUv - py).r;

  float nh = (l + r + u + d) * 0.5 - hp;
  nh *= uDampingConst;

  if (uForce != 0.0) {
    float dist = length((vUv - uPointer) * vec2(uAspect, 1.0));
    nh += uForce * smoothstep(uRadiusConst, 0.0, dist);
  }
  outColor = vec4(nh, h, 0.0, 1.0);
}`;

const DRAW_FRAG = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;
uniform sampler2D uSim;
uniform sampler2D uImage;
uniform vec2 uTexel;
uniform float uBoxAspect;
uniform float uImgAspect;
uniform float uFade;

// Reproduce CSS object-fit: cover, so the canvas lines up with the <img>
// underneath it to the pixel.
vec2 coverUv(vec2 uv) {
  vec2 s = vec2(1.0);
  if (uImgAspect > uBoxAspect) s.x = uBoxAspect / uImgAspect;
  else s.y = uImgAspect / uBoxAspect;
  return (uv - 0.5) * s + 0.5;
}

void main() {
  vec2 px = vec2(uTexel.x, 0.0), py = vec2(0.0, uTexel.y);
  float hx = texture(uSim, vUv + px).r - texture(uSim, vUv - px).r;
  float hy = texture(uSim, vUv + py).r - texture(uSim, vUv - py).r;

  vec2 uv = coverUv(vUv) + vec2(hx, hy) * uRefractionConst * uFade;
  vec3 col = texture(uImage, clamp(uv, 0.001, 0.999)).rgb;

  // A wave tilting toward the light catches a little of it.
  col += clamp(-(hx + hy) * uSheenConst, 0.0, 0.35) * uFade;

  outColor = vec4(col, 1.0);
}`;

function compile(gl: WebGL2RenderingContext, type: number, src: string) {
  const s = gl.createShader(type)!;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    throw new Error(gl.getShaderInfoLog(s) || "shader compile failed");
  }
  return s;
}

function program(gl: WebGL2RenderingContext, frag: string) {
  const p = gl.createProgram()!;
  gl.attachShader(p, compile(gl, gl.VERTEX_SHADER, VERT));
  gl.attachShader(p, compile(gl, gl.FRAGMENT_SHADER, frag));
  gl.bindAttribLocation(p, 0, "aPos");
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(p) || "program link failed");
  }
  return p;
}

type Props = {
  src: string;
  alt: string;
  sizes: string;
  /** How far the ripple bends pixels. 1 = the About portrait. */
  strength?: number;
  /** Brightness of the wave highlight. Defaults to `strength`. Worth raising
      on its own: light costs nothing geometrically, so it reads as water on
      images whose straight edges can't survive being bent. */
  sheen?: number;
  className?: string;
  /** Pass `fill`, or `width` and `height` — the same choice next/image offers. */
  fill?: boolean;
  width?: number;
  height?: number;
  priority?: boolean;
};

export default function WaterImage({
  src,
  alt,
  sizes,
  strength = 1,
  sheen,
  className,
  fill,
  width,
  height,
  priority,
}: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(hover: none)").matches) return; // no pointer to trail

    const img = wrap.querySelector("img");
    if (!img) return;

    const gl = canvas.getContext("webgl2", { alpha: false, antialias: false, depth: false });
    if (!gl || !gl.getExtension("EXT_color_buffer_float")) return;

    // The shaders above name their constants; bake them in at compile time so
    // the numbers live beside the comments that explain them.
    const bake = (s: string) =>
      s
        .replace(/uDampingConst/g, DAMPING.toFixed(4))
        .replace(/uRadiusConst/g, RADIUS.toFixed(4))
        .replace(/uRefractionConst/g, (REFRACTION * strength).toFixed(5))
        .replace(/uSheenConst/g, (SHEEN * (sheen ?? strength)).toFixed(5));

    let simProg: WebGLProgram, drawProg: WebGLProgram;
    try {
      simProg = program(gl, bake(SIM_FRAG));
      drawProg = program(gl, bake(DRAW_FRAG));
    } catch {
      return; // a driver that won't compile this doesn't get the effect
    }

    // Fullscreen triangle.
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    const makeTarget = () => {
      const tex = gl.createTexture()!;
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, SIM_W, SIM_H, 0, gl.RGBA, gl.HALF_FLOAT, null);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      const fbo = gl.createFramebuffer()!;
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
      gl.clearColor(0, 0, 0, 1);
      gl.clear(gl.COLOR_BUFFER_BIT);
      return { tex, fbo };
    };
    let a = makeTarget();
    let b = makeTarget();

    const imgTex = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, imgTex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

    // Don't upload the <img> element itself: its decode can be smaller than
    // the file next/image actually served, which would hand the shader a
    // blurred portrait. Load its exact currentSrc instead — same URL, so it
    // comes from cache at full resolution and costs no extra bytes.
    let textured = false;
    let texturedFrom = "";
    let imgAspect = width && height ? width / height : 1;
    const uploadTexture = () => {
      const url = img.currentSrc || img.src;
      if (!url || url === texturedFrom) return;
      const source = new window.Image();
      source.decoding = "async";
      source.src = url;
      source
        .decode()
        .then(() => {
          gl.bindTexture(gl.TEXTURE_2D, imgTex);
          gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
          imgAspect = source.naturalWidth / source.naturalHeight;
          texturedFrom = url;
          textured = true;
        })
        .catch(() => {});
    };
    uploadTexture();
    img.addEventListener("load", uploadTexture);

    const uSim = {
      prev: gl.getUniformLocation(simProg, "uPrev"),
      texel: gl.getUniformLocation(simProg, "uTexel"),
      pointer: gl.getUniformLocation(simProg, "uPointer"),
      force: gl.getUniformLocation(simProg, "uForce"),
      aspect: gl.getUniformLocation(simProg, "uAspect"),
    };
    const uDraw = {
      sim: gl.getUniformLocation(drawProg, "uSim"),
      image: gl.getUniformLocation(drawProg, "uImage"),
      texel: gl.getUniformLocation(drawProg, "uTexel"),
      boxAspect: gl.getUniformLocation(drawProg, "uBoxAspect"),
      imgAspect: gl.getUniformLocation(drawProg, "uImgAspect"),
      fade: gl.getUniformLocation(drawProg, "uFade"),
    };

    let boxAspect = 0.75;
    const resize = () => {
      const r = wrap.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(r.width * dpr);
      canvas.height = Math.round(r.height * dpr);
      boxAspect = r.width / r.height;
      uploadTexture(); // srcset may have swapped to a different candidate
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    // Pointer state. Impulses are stamped along the segment travelled since
    // the last frame, so a fast flick leaves a trail rather than dots.
    let px = -1, py = -1, lx = -1, ly = -1, moved = false;
    let lastMove = 0, fade = 0, visible = true, running = false, raf = 0;

    const onMove = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      px = (e.clientX - r.left) / r.width;
      py = 1 - (e.clientY - r.top) / r.height; // WebGL counts up
      moved = true;
      lastMove = performance.now();
      start();
    };
    const onLeave = () => {
      moved = false;
      lx = ly = -1;
    };

    const step = () => {
      const now = performance.now();

      // Sim pass.
      gl.useProgram(simProg);
      gl.bindFramebuffer(gl.FRAMEBUFFER, b.fbo);
      gl.viewport(0, 0, SIM_W, SIM_H);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, a.tex);
      gl.uniform1i(uSim.prev, 0);
      gl.uniform2f(uSim.texel, 1 / SIM_W, 1 / SIM_H);
      gl.uniform1f(uSim.aspect, boxAspect);

      if (moved && lx >= 0) {
        // Walk the segment, stamping as we go.
        const dx = px - lx, dy = py - ly;
        const speed = Math.hypot(dx, dy);
        const steps = Math.min(8, Math.max(1, Math.ceil(speed / 0.02)));
        const force = Math.min(FORCE * strength, speed * 2.0 * strength) / steps;
        for (let i = 1; i <= steps; i++) {
          gl.uniform2f(uSim.pointer, lx + dx * (i / steps), ly + dy * (i / steps));
          gl.uniform1f(uSim.force, force);
          gl.drawArrays(gl.TRIANGLES, 0, 3);
          // Each stamp must read the result of the previous one.
          [a, b] = [b, a];
          gl.bindFramebuffer(gl.FRAMEBUFFER, b.fbo);
          gl.bindTexture(gl.TEXTURE_2D, a.tex);
        }
      } else {
        gl.uniform1f(uSim.force, 0);
        gl.uniform2f(uSim.pointer, -1, -1);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        [a, b] = [b, a];
      }
      lx = px;
      ly = py;

      // Draw pass.
      const idle = now - lastMove;
      fade += ((textured && idle < IDLE_MS ? 1 : 0) - fade) * 0.08;
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.useProgram(drawProg);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, a.tex);
      gl.uniform1i(uDraw.sim, 0);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, imgTex);
      gl.uniform1i(uDraw.image, 1);
      gl.uniform2f(uDraw.texel, 1 / SIM_W, 1 / SIM_H);
      gl.uniform1f(uDraw.boxAspect, boxAspect);
      gl.uniform1f(uDraw.imgAspect, imgAspect);
      gl.uniform1f(uDraw.fade, fade);
      gl.drawArrays(gl.TRIANGLES, 0, 3);

      canvas.style.opacity = textured ? String(Math.min(1, fade * 3)) : "0";

      // Settle, then hand the pixels back to the plain <img>.
      if (!visible || document.hidden || (idle > IDLE_MS && fade < 0.01)) {
        running = false;
        canvas.style.opacity = "0";
        return;
      }
      raf = requestAnimationFrame(step);
    };

    const start = () => {
      if (running || !visible || document.hidden) return;
      running = true;
      raf = requestAnimationFrame(step);
    };

    // A hidden tab stops firing rAF, so the loop can never reach its exit
    // condition — it would be left marked running, with the canvas frozen
    // part-faded over the portrait, and no pointer could restart it.
    const onVisibility = () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(raf);
        fade = 0;
        canvas.style.opacity = "0";
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        if (!visible) {
          running = false;
          cancelAnimationFrame(raf);
        }
      },
      { rootMargin: "100px" },
    );
    io.observe(wrap);

    wrap.addEventListener("pointermove", onMove);
    wrap.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      wrap.removeEventListener("pointermove", onMove);
      wrap.removeEventListener("pointerleave", onLeave);
      img.removeEventListener("load", uploadTexture);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [width, height, strength, sheen]);

  // The canvas carries the same className as the image so that any object-fit
  // or hover transform on the image applies to it identically — otherwise the
  // ripple visibly detaches the moment a card zooms under the cursor.
  const imageProps = fill ? { fill: true as const } : { width, height };

  return (
    <div ref={wrapRef} className={fill ? "absolute inset-0" : "relative w-full h-full"}>
      <Image {...imageProps} src={src} alt={alt} sizes={sizes} priority={priority} className={className} />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`absolute inset-0 w-full h-full pointer-events-none ${className ?? ""}`}
        style={{ opacity: 0, transition: "opacity 180ms linear" }}
      />
    </div>
  );
}
