import {
  AdditiveBlending, BufferAttribute, BufferGeometry, PerspectiveCamera, Points,
  Scene, ShaderMaterial, Vector2, WebGLRenderer,
} from 'three';
import { createFlow } from './flow';

const vertexShader = /* glsl */ `
  uniform float time, pointScale, light;
  uniform sampler2D flow;
  attribute vec4 seed;
  varying vec3 tint;

  mat2 turn(float a) {
    float c=cos(a), s=sin(a);
    return mat2(c,s,-s,c);
  }

  // Sweep a twisting, elliptical tube around a saddle. The surface itself
  // is the rest position, so the cloud can always reform after a gesture.
  void main() {
    float t = time * 0.21;
    float u = seed.x * 6.283185 + t * 0.34;
    float v = seed.y * 6.283185 + 0.35*sin(3.*u+t) + t;
    float twist = 1.5*u + 0.5*sin(2.*u+t) - t*0.35;
    float width = 0.37 + 0.06*sin(3.*u-0.8+t) + 0.025*cos(5.*u+t);
    v += 0.073*sin(12.*v+6.*u+2.*sin(3.*u-t));
    float thread = sin(12.*v+6.*u+2.*sin(3.*u-t));
    float dust = pow(seed.w,15.);
    float halo = dust*(0.44+0.5*seed.z);
    float r = width * (1. + 0.028*thread + 0.01*sin(27.*v-4.*u) + halo) + position.z*0.01;
    vec2 tube = turn(twist) * (vec2(1.19,0.76)*vec2(cos(v),sin(v))*r);
    float major = 0.855 + 0.07*cos(3.*u+t) + 0.035*sin(2.*u-t);
    vec3 p = vec3((major+tube.x)*vec2(cos(u),sin(u)),tube.y+0.29*sin(2.*u+0.5+t));
    p += (0.012+0.06*dust)*sin(p.yzx*8.+t+sin(p.zxy*4.+t));
    p.yz = turn(0.45 + 0.075*sin(t)) * p.yz;
    p.xy = turn(0.8 + 0.14*sin(t)) * p.xy;
    float gather = smoothstep(0., 1., time/(0.9+seed.w*1.8));
    p += position * (1.-gather) * 0.8;

    vec4 view = modelViewMatrix * vec4(p,1.);
    vec4 clip = projectionMatrix * view;
    vec2 uv = 0.5 + 0.5 * clip.xy / clip.w;
    vec3 field = texture2D(flow,uv).xyz;
    vec2 drift = field.xy * field.z * (0.0008+0.003*seed.z);
    view.xy += turn(position.z*0.85)*drift;
    gl_Position = projectionMatrix * view;

    float glint = pow(seed.z,16.);
    float sparkle = 0.42+0.28*sin(time*3.+seed.y*200.);
    float shade = (1.04+0.65*p.z+0.34*thread)*(0.82+0.52*cos(2.*v-3.*u+0.3));
    vec3 pearl = mix(vec3(0.67,0.60,1.),vec3(1.,0.99,1.),smoothstep(-0.52,0.41,p.z));
    tint = mix(pearl,vec3(0.56,0.32,1.),smoothstep(0.955,1.,seed.z));
    tint *= light * shade * (0.24+0.52*seed.z + sparkle*glint*2.0 + 0.4*dust);
    gl_PointSize = max(1., pointScale * (1.35+seed.z+1.3*glint) * 6./-view.z);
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
  const count = mobile ? 16384 : 262144;
  const geometry = new BufferGeometry();
  const positions = new Float32Array(count * 3);
  const seeds = new Float32Array(count * 4);
  for (let i = 0; i < positions.length; i++) positions[i] = Math.random() * 2 - 1;
  for (let i = 0; i < seeds.length; i++) seeds[i] = Math.random();
  geometry.setAttribute('position', new BufferAttribute(positions, 3));
  geometry.setAttribute('seed', new BufferAttribute(seeds, 4));

  const material = new ShaderMaterial({
    vertexShader, fragmentShader, transparent: true, depthWrite: false, blending: AdditiveBlending,
    uniforms: {
      time: { value: 0 }, flow: { value: null },
      light: { value: mobile ? 1.24 : 0.54 }, pointScale: { value: 1 },
    },
  });
  const cloud = new Points(geometry, material);
  cloud.frustumCulled = false;
  scene.add(cloud);
  const gaze = new Vector2();
  function move(event: PointerEvent) {
    const { left, top, width } = mount.getBoundingClientRect();
    const x = (event.clientX - left) / width;
    const y = 1 - (event.clientY - top) / width;
    gaze.set(0.5 - x, y - 0.5).clampScalar(-0.65, 0.65);
    fluid.move(x, y, width, event.type === 'pointerdown');
  }
  function resize() {
    const side = Math.min(1600, Math.round(mount.clientWidth * Math.min(devicePixelRatio, 2)));
    canvas.style.visibility = 'hidden';
    renderer.setSize(side, side, false);
    material.uniforms.pointScale.value = side / (mobile ? 380 : 820);
  }
  const observer = new ResizeObserver(resize);
  observer.observe(mount);
  resize();
  camera.position.z = 6;
  let last = 0, frame = 0;
  function render(now: number) {
    const dt = last ? Math.min((now - last) / 1000, 0.12) : 1 / 60;
    last = now;
    material.uniforms.time.value += dt;
    material.uniforms.flow.value = fluid.update(dt);
    const easing = 1 - Math.exp(-3 * dt);
    camera.position.x += (gaze.x * 1.5 - camera.position.x) * easing;
    camera.position.y += (gaze.y * 2 - camera.position.y) * easing;
    camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
    if (canvas.style.visibility === 'hidden') canvas.style.visibility = 'visible';
    frame = requestAnimationFrame(render);
  }
  mount.appendChild(canvas);
  function pause() {
    window.removeEventListener('pointermove', move);
    window.removeEventListener('pointerdown', move);
    cancelAnimationFrame(frame);
    last = frame = 0;
  }
  return {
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
