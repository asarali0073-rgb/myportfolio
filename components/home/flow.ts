import {
  HalfFloatType, LinearFilter, Mesh, OrthographicCamera, PlaneGeometry,
  ShaderMaterial, Vector2, WebGLRenderer, WebGLRenderTarget,
} from 'three';

// In the artwork's local coordinates, RG carries velocity in grid cells per second and B
// carries the cursor trail. Packing them lets them share the advection pass.
const common = /* glsl */ `
  varying vec2 uv0;
  uniform sampler2D field, pressure, derivatives;
  uniform float dx, dt, radius;
  uniform vec2 start, end, force;
  #define L (uv0 - vec2(dx, 0.0))
  #define R (uv0 + vec2(dx, 0.0))
  #define B (uv0 - vec2(0.0, dx))
  #define T (uv0 + vec2(0.0, dx))
`;

export function createFlow(renderer: WebGLRenderer, mobile: boolean) {
  const size = mobile ? 128 : 256;
  const target = () => new WebGLRenderTarget(size, size, {
    type: HalfFloatType, depthBuffer: false, minFilter: LinearFilter, magFilter: LinearFilter,
  });
  let read = target(), write = target(), p = target(), nextP = target();
  const derivatives = target();
  const camera = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const uniforms = {
    field: { value: read.texture }, pressure: { value: p.texture },
    derivatives: { value: derivatives.texture }, dx: { value: 1 / size }, dt: { value: 0 },
    start: { value: new Vector2() }, end: { value: new Vector2() },
    force: { value: new Vector2() }, radius: { value: 0 },
  };
  const shader = (body: string) => new ShaderMaterial({
    uniforms, depthTest: false, depthWrite: false,
    vertexShader: 'varying vec2 uv0; void main(){ uv0=uv; gl_Position=vec4(position.xy,0.,1.); }',
    fragmentShader: common + 'void main(){\n' + body + '\n}',
  });
  const measure = shader(`
    vec2 l=texture2D(field,L).xy, r=texture2D(field,R).xy;
    vec2 b=texture2D(field,B).xy, t=texture2D(field,T).xy;
    gl_FragColor=vec4(0.5*(r.x-l.x+t.y-b.y), 0.5*(r.y-l.y-t.x+b.x), 0., 1.);
  `);
  const solve = shader(`
    float neighbours=texture2D(pressure,L).x + texture2D(pressure,R).x
                   + texture2D(pressure,B).x + texture2D(pressure,T).x;
    gl_FragColor=vec4((neighbours*0.99-texture2D(derivatives,uv0).x)*0.25,0.,0.,1.);
  `);
  const project = shader(`
    vec2 gradient=vec2(texture2D(pressure,R).x-texture2D(pressure,L).x,
                       texture2D(pressure,T).x-texture2D(pressure,B).x);
    vec2 spin=vec2(abs(texture2D(derivatives,T).y)-abs(texture2D(derivatives,B).y),
                   abs(texture2D(derivatives,L).y)-abs(texture2D(derivatives,R).y));
    spin *= 30.0 * dt * texture2D(derivatives,uv0).y/(length(spin)+0.001);
    vec3 v=texture2D(field,uv0).xyz;
    gl_FragColor=vec4(v.xy-0.5*gradient+spin,v.z,1.);
  `);
  const advect = shader(`
    vec2 prev=uv0-dt*dx*texture2D(field,uv0).xy;
    vec3 v=texture2D(field,prev).xyz*pow(vec3(0.98,0.98,0.97),vec3(dt*60.));
    if(radius>0.){
      vec2 line=end-start;
      vec2 dist=uv0-start-line*clamp(dot(uv0-start,line)/max(dot(line,line),1e-7),0.,1.);
      float dye=exp(-4.*dot(dist,dist)/(radius*radius));
      v+=vec3(force,1.)*dye;
    }
    gl_FragColor=vec4(clamp(v,vec3(-140.,-140.,0.),vec3(140.,140.,1.)),1.);
  `);
  const quad = new Mesh(new PlaneGeometry(2, 2), measure);
  function pass(material: ShaderMaterial, dest: WebGLRenderTarget) {
    renderer.setRenderTarget(dest);
    quad.material = material;
    renderer.render(quad, camera);
  }
  function swap() {
    [read, write] = [write, read];
    uniforms.field.value = read.texture;
  }
  const previous = new Vector2();
  let lastMove = -Infinity;
  let active = 0;
  return {
    move(x: number, y: number, width: number, pressed: boolean) {
      if (x < -0.2 || x > 1.2 || y < -0.2 || y > 1.2) {
        lastMove = -Infinity;
        return;
      }
      const now = performance.now();
      const dest = uniforms.end.value.set(x, y);
      if (!uniforms.radius.value) uniforms.start.value.copy(previous);
      const delta = uniforms.force.value.subVectors(dest, uniforms.start.value).multiplyScalar(width);
      // A tap can stir the cloud without intercepting a vertical scroll.
      if (pressed) delta.set(0, 12);
      if (pressed || now - lastMove > 50) uniforms.start.value.copy(dest);
      const length = delta.length();
      if (length > 0.01) {
        delta.multiplyScalar(Math.min(length / 15, 1) * 10).clampLength(0, 150);
        uniforms.radius.value = Math.min(1, length / 5) * (mobile ? 0.144 : 0.18);
        active = 2;
      }
      previous.copy(dest);
      lastMove = now;
    },
    update(dt: number) {
      if (active <= 0) return null;
      active -= dt;
      uniforms.dt.value = Math.min(dt, 1 / 30);
      pass(measure, derivatives);
      for (let i = 0; i < 5; i++) {
        pass(solve, nextP);
        [p, nextP] = [nextP, p];
        uniforms.pressure.value = p.texture;
      }
      pass(project, write);
      swap();
      pass(advect, write);
      swap();
      uniforms.radius.value = 0;
      renderer.setRenderTarget(null);
      return read.texture;
    },
    dispose() {
      quad.geometry.dispose();
      for (const resource of [read, write, p, nextP, derivatives, measure, solve, project, advect]) resource.dispose();
    },
  };
}
