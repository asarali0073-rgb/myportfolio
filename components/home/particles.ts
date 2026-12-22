import {
  AdditiveBlending, BufferAttribute, BufferGeometry, PerspectiveCamera, Points,
  Scene, ShaderMaterial, Vector2, Vector3, WebGLRenderer,
} from 'three';
import { createFlow } from './flow';

const vertexShader = /* glsl */ `
  uniform float time, pointScale, light, strands;
  uniform vec3 weights;
  uniform sampler2D flow;
  attribute vec4 seed;
  varying vec3 tint;
  const float tau = 6.2831853;

  mat2 turn(float a) {
    float c=cos(a), s=sin(a);
    return mat2(c,s,-s,c);
  }

  // Sweep an elliptical cross-section around a slowly flexing closed curve.
  vec3 ring(float u, float v, float t) {
    float twist = 2.*u + 0.55*sin(2.*u-t) + 0.45*t;
    float r = 0.38 + 0.065*sin(3.*u+t) + 0.014*sin(9.*v+2.*u-t);
    v += 2.*u + 0.6*sin(3.*u+t) - t;
    vec2 tube = turn(twist) * (vec2(1.27,0.61)*vec2(cos(v),sin(v))*r);
    float major = 0.845 + 0.055*cos(3.*u+t);
    vec3 p = vec3((major+tube.x)*vec2(cos(u),sin(u)),tube.y+0.23*sin(2.*u-t));
    p.yz = turn(0.42 + 0.11*sin(t)) * p.yz;
    p.xy = turn(0.72 + 0.25*sin(0.65*t)) * p.xy;
    return p;
  }

  vec3 sphere(float u, float v, float t) {
    float latitude = asin(v / tau * 2. - 1.);
    float wave = 3.*u + 4.*latitude + t;
    float r = 1.06 + 0.105*sin(wave) + 0.046*sin(4.*wave - t) + 0.07*cos(7.*v - t);
    vec3 p = vec3(cos(u)*cos(latitude),sin(latitude),sin(u)*cos(latitude))*r;
    p.yz = turn(0.34*sin(t)) * p.yz;
    p.xy = turn(0.5) * p.xy;
    return p;
  }

  vec3 trefoil(float u, float v, float t) {
    vec3 path = vec3(sin(u)+2.*sin(2.*u),cos(u)-2.*cos(2.*u),-sin(3.*u));
    vec3 tangent = normalize(vec3(cos(u)+4.*cos(2.*u),-sin(u)+4.*sin(2.*u),-3.*cos(3.*u)));
    vec3 side = normalize(vec3(-tangent.y,tangent.x,0.));
    v += 3.*u - t;
    vec3 p = path*0.36 + (side*cos(v)+cross(tangent,side)*sin(v))*(0.206+0.025*sin(6.*v+t));
    p.xz = turn(0.32*sin(t)) * p.xz;
    p.xy = turn(t*0.35) * p.xy;
    return p;
  }

  void main() {
    float t = time * 0.33;
    float u = seed.x * tau + t * 0.44;
    float v = (floor(seed.y * strands)+0.5) * tau / strands;
    float dust = pow(seed.w, 16.);
    vec3 p = vec3(0.);
    if(weights.x>0.) p += weights.x * ring(u,v,t);
    if(weights.y>0.) p += weights.y * sphere(u,v,t);
    if(weights.z>0.) p += weights.z * trefoil(u,v,t);

    // Keep most points on fine filaments and let a few drift off the surface.
    p += position * (0.0008 + pow(seed.w,4.) * 0.018 + dust * 0.38);
    p += (0.009 + dust*0.065) * sin(p.yzx*7. + t + sin(p.zxy*4. + t));
    float gather = smoothstep(0., 1., time/(0.7+seed.w*1.35));
    p += position * (1.-gather) * 0.54;

    vec4 view = modelViewMatrix * vec4(p,1.);
    vec4 clip = projectionMatrix * view;
    vec2 uv = 0.5 + 0.5 * clip.xy / clip.w;
    vec3 field = texture2D(flow,uv).xyz;
    vec2 drift = field.xy * field.z * (0.0008+0.003*seed.z);
    view.xy += turn(position.z*0.85)*drift;
    gl_Position = projectionMatrix * view;

    float glint = pow(seed.z,24.);
    float sparkle = 0.5+0.3*sin(time*3.+seed.y*200.);
    float stripe = 0.48+0.25*cos(4.*v+u+t) + 0.85*pow(0.5+0.5*cos(15.*v),6.);
    float shade = (0.94+0.54*p.z+0.18*p.y)*(stripe+0.22*cos(9.*v-t+3.*u));
    vec3 pearl = mix(vec3(0.42,0.21,1.),vec3(1.,0.98,1.),smoothstep(-0.32,0.81,p.z+0.25*p.y));
    tint = mix(pearl,vec3(0.69,0.48,1.),glint);
    tint *= light * max(0.09,shade) * (0.6+0.6*seed.z + sparkle*glint*2. + 0.58*dust);
    gl_PointSize = max(1., pointScale * (1.7+0.75*seed.z+glint*1.2) * 6./-view.z);
  }
`;

const fragmentShader = /* glsl */ `
  varying vec3 tint;
  void main() {
    vec2 coord = gl_PointCoord*2.-1.;
    float r2 = dot(coord,coord);
    if (r2>1.) discard;
    float shine = pow(1.-r2,1.6);
    gl_FragColor = vec4(tint,shine);
  }
`;

export function createParticles(mount: HTMLElement, mobile: boolean) {
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'low-power' });
  if (!context || !context.getExtension('EXT_color_buffer_float')) return null;
  const renderer = new WebGLRenderer({ canvas, context });
  const scene = new Scene();
  const camera = new PerspectiveCamera(30, 1, 0.1, 100);
  const fluid = createFlow(renderer, mobile);
  const count = mobile ? 65536 : 262144;
  const geometry = new BufferGeometry();
  const positions = new Float32Array(count * 3);
  const seeds = new Float32Array(count * 4);
  for (let i = 0; i < positions.length; i++) positions[i] = Math.random() * 2 - 1;
  for (let i = 0; i < seeds.length; i++) seeds[i] = Math.random();
  geometry.setAttribute('position', new BufferAttribute(positions, 3));
  geometry.setAttribute('seed', new BufferAttribute(seeds, 4));

  const weights = new Vector3(1,0,0);
  const target = weights.clone();
  const material = new ShaderMaterial({
    vertexShader, fragmentShader, transparent: true, depthWrite: false, blending: AdditiveBlending,
    uniforms: {
      time: { value: 0 }, flow: { value: null },
      weights: { value: weights }, strands: { value: mobile ? 80 : 120 },
      light: { value: mobile ? 0.67 : 0.45 }, pointScale: { value: 1 },
    },
  });
  const cloud = new Points(geometry, material);
  cloud.frustumCulled = false;
  scene.add(cloud);
  const gaze = new Vector2();
  function move(event: PointerEvent) {
    const { left, top, width } = mount.getBoundingClientRect();
    if (!width) return;
    const x = (event.clientX - left) / width;
    const y = 1 - (event.clientY - top) / width;
    gaze.set(0.5 - x, y - 0.5).clampScalar(-0.65, 0.65);
    fluid.move(x, y, width, event.type === 'pointerdown');
  }
  function resize() {
    const side = Math.min(1600, Math.round(mount.clientWidth * Math.min(devicePixelRatio, 2)));
    if (!side) return;
    renderer.setSize(side, side, false);
    material.uniforms.pointScale.value = side / (mobile ? 470 : 790);
    if (!frame) renderer.render(scene, camera);
  }
  let last = 0, frame = 0;
  const observer = new ResizeObserver(resize);
  observer.observe(mount);
  camera.position.z = 6;
  resize();
  function render(now: number) {
    const dt = last ? Math.min((now - last) / 1000, 0.12) : 1 / 60;
    last = now;
    material.uniforms.time.value += dt;
    material.uniforms.flow.value = fluid.update(dt);
    const easing = 1 - Math.exp(-3 * dt);
    weights.lerp(target, 1 - Math.exp(-5 * dt));
    if (weights.distanceToSquared(target) < 0.00001) weights.copy(target);
    camera.position.x += (gaze.x * 1.5 - camera.position.x) * easing;
    camera.position.y += (gaze.y * 2 - camera.position.y) * easing;
    camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
    frame = requestAnimationFrame(render);
  }
  mount.appendChild(canvas);
  function pause() {
    window.removeEventListener('pointermove', move);
    window.removeEventListener('pointerdown', move);
    cancelAnimationFrame(frame);
    // A new canvas created while paused should show a settled shape.
    if (!frame && material.uniforms.time.value === 0) {
      material.uniforms.time.value = 2.15;
      renderer.render(scene, camera);
    }
    last = frame = 0;
  }
  return {
    attach(element: HTMLElement) {
      if (element === mount) return;
      observer.unobserve(mount);
      mount = element;
      mount.appendChild(canvas);
      observer.observe(mount);
      resize();
    },
    setShape(index: number) {
      target.set(0,0,0).setComponent(index, 1);
      if (!frame) {
        weights.copy(target);
        renderer.render(scene, camera);
      }
    },
    pause,
    play() {
      if (frame) return;
      window.addEventListener('pointermove', move, { passive: true });
      window.addEventListener('pointerdown', move, { passive: true });
      frame = requestAnimationFrame(render);
    },
    dispose() {
      pause();
      observer.disconnect();
      canvas.remove();
      geometry.dispose();
      material.dispose();
      fluid.dispose();
      renderer.dispose();
    },
  };
}
