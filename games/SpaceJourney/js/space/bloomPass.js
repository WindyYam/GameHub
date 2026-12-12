import * as THREE from "three";

// Bloom is applied on top of the already-rendered frame: the frame is copied, its bright
// parts are extracted and blurred at two scales, then added back with additive blending.
// The scene itself is rendered exactly as before, so materials that rely on the renderer's
// tone mapping and sRGB output keep their look.

const FULLSCREEN_VS = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const BRIGHT_FS = /* glsl */ `
  uniform sampler2D tSrc;
  uniform vec2 texel;
  uniform float threshold;
  uniform float knee;
  varying vec2 vUv;
  void main() {
    // 4-tap box downsample of the source frame
    vec3 c = texture2D(tSrc, vUv + texel * vec2(-0.5, -0.5)).rgb
           + texture2D(tSrc, vUv + texel * vec2( 0.5, -0.5)).rgb
           + texture2D(tSrc, vUv + texel * vec2(-0.5,  0.5)).rgb
           + texture2D(tSrc, vUv + texel * vec2( 0.5,  0.5)).rgb;
    c *= 0.25;
    // Soft-knee threshold on luminance
    float l = max(dot(c, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
    float soft = clamp(l - threshold + knee, 0.0, 2.0 * knee);
    soft = soft * soft / (4.0 * knee + 1e-4);
    float w = max(soft, l - threshold) / l;
    gl_FragColor = vec4(c * max(w, 0.0), 1.0);
  }
`;

const BLUR_FS = /* glsl */ `
  uniform sampler2D tSrc;
  uniform vec2 dir;
  varying vec2 vUv;
  void main() {
    // 9-tap separable gaussian
    vec3 s = texture2D(tSrc, vUv).rgb * 0.2270270270;
    s += (texture2D(tSrc, vUv + dir * 1.3846153846).rgb + texture2D(tSrc, vUv - dir * 1.3846153846).rgb) * 0.3162162162;
    s += (texture2D(tSrc, vUv + dir * 3.2307692308).rgb + texture2D(tSrc, vUv - dir * 3.2307692308).rgb) * 0.0702702703;
    gl_FragColor = vec4(s, 1.0);
  }
`;

const COMPOSITE_FS = /* glsl */ `
  uniform sampler2D tNear;
  uniform sampler2D tFar;
  uniform float strength;
  varying vec2 vUv;
  void main() {
    // Tight glow plus wide haze
    vec3 g = texture2D(tNear, vUv).rgb * 0.6 + texture2D(tFar, vUv).rgb;
    gl_FragColor = vec4(g * strength, 1.0);
  }
`;

class BloomPass {
  constructor(renderer, { threshold = 0.62, knee = 0.25, strength = 0.85 } = {}) {
    this.renderer = renderer;
    this.width = 0;
    this.height = 0;
    this.sceneTex = null;
    this.halfA = null;
    this.halfB = null;
    this.quarterA = null;
    this.quarterB = null;

    this.camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
    this.quad.frustumCulled = false;
    this.quadScene = new THREE.Scene();
    this.quadScene.add(this.quad);

    const common = { depthTest: false, depthWrite: false, toneMapped: false };
    this.brightMat = new THREE.ShaderMaterial({
      ...common,
      uniforms: {
        tSrc: { value: null },
        texel: { value: new THREE.Vector2() },
        threshold: { value: threshold },
        knee: { value: knee }
      },
      vertexShader: FULLSCREEN_VS,
      fragmentShader: BRIGHT_FS
    });
    this.blurMat = new THREE.ShaderMaterial({
      ...common,
      uniforms: {
        tSrc: { value: null },
        dir: { value: new THREE.Vector2() }
      },
      vertexShader: FULLSCREEN_VS,
      fragmentShader: BLUR_FS
    });
    this.compMat = new THREE.ShaderMaterial({
      ...common,
      blending: THREE.AdditiveBlending,
      transparent: true,
      uniforms: {
        tNear: { value: null },
        tFar: { value: null },
        strength: { value: strength }
      },
      vertexShader: FULLSCREEN_VS,
      fragmentShader: COMPOSITE_FS
    });
  }

  setSize(w, h) {
    if (w === this.width && h === this.height) return;
    this.disposeTargets();
    this.width = Math.max(1, w);
    this.height = Math.max(1, h);
    const rtOpts = {
      depthBuffer: false,
      stencilBuffer: false,
      generateMipmaps: false,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter
    };
    const hw = Math.max(1, this.width >> 1);
    const hh = Math.max(1, this.height >> 1);
    const qw = Math.max(1, this.width >> 2);
    const qh = Math.max(1, this.height >> 2);
    this.sceneTex = new THREE.FramebufferTexture(this.width, this.height);
    this.halfA = new THREE.WebGLRenderTarget(hw, hh, rtOpts);
    this.halfB = new THREE.WebGLRenderTarget(hw, hh, rtOpts);
    this.quarterA = new THREE.WebGLRenderTarget(qw, qh, rtOpts);
    this.quarterB = new THREE.WebGLRenderTarget(qw, qh, rtOpts);
  }

  // Call after the scene has been rendered to the screen this frame.
  render() {
    if (!this.sceneTex) return;
    const r = this.renderer;
    const prevTarget = r.getRenderTarget();
    const prevAutoClear = r.autoClear;
    r.autoClear = true;

    r.setRenderTarget(null);
    r.copyFramebufferToTexture(this.sceneTex);

    // Bright extraction at half resolution
    this.brightMat.uniforms.tSrc.value = this.sceneTex;
    this.brightMat.uniforms.texel.value.set(1 / this.width, 1 / this.height);
    this.runPass(this.brightMat, this.halfA);

    // Two blur iterations at half resolution
    this.blurPass(this.halfA, this.halfB, 1.5 / this.halfA.width, 0);
    this.blurPass(this.halfB, this.halfA, 0, 1.5 / this.halfA.height);
    this.blurPass(this.halfA, this.halfB, 1.5 / this.halfA.width, 0);
    this.blurPass(this.halfB, this.halfA, 0, 1.5 / this.halfA.height);

    // Wider haze: downsample and blur at quarter resolution
    this.blurPass(this.halfA, this.quarterA, 1.5 / this.quarterA.width, 0);
    this.blurPass(this.quarterA, this.quarterB, 2.5 / this.quarterA.width, 0);
    this.blurPass(this.quarterB, this.quarterA, 0, 2.5 / this.quarterA.height);
    this.blurPass(this.quarterA, this.quarterB, 2.5 / this.quarterA.width, 0);
    this.blurPass(this.quarterB, this.quarterA, 0, 2.5 / this.quarterA.height);

    // Additive composite onto the frame already on screen
    this.compMat.uniforms.tNear.value = this.halfA.texture;
    this.compMat.uniforms.tFar.value = this.quarterA.texture;
    r.autoClear = false;
    this.runPass(this.compMat, null);

    r.setRenderTarget(prevTarget);
    r.autoClear = prevAutoClear;
  }

  blurPass(src, dst, dx, dy) {
    this.blurMat.uniforms.tSrc.value = src.texture;
    this.blurMat.uniforms.dir.value.set(dx, dy);
    this.runPass(this.blurMat, dst);
  }

  runPass(material, target) {
    this.quad.material = material;
    this.renderer.setRenderTarget(target);
    this.renderer.render(this.quadScene, this.camera);
  }

  disposeTargets() {
    for (const rt of [this.halfA, this.halfB, this.quarterA, this.quarterB]) rt?.dispose();
    this.sceneTex?.dispose();
    this.halfA = this.halfB = this.quarterA = this.quarterB = null;
    this.sceneTex = null;
  }

  dispose() {
    this.disposeTargets();
    this.brightMat.dispose();
    this.blurMat.dispose();
    this.compMat.dispose();
    this.quad.geometry.dispose();
  }
}

export { BloomPass };
