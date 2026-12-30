// থেমে থাকলে ছবি নিজে নিজে সুন্দর হয়: অনেক দিক থেকে আলো ফেলে গড় করা হয়, তাই ছায়া নরম হয় আর কোনায় আলো কমে আসে
import { WebGLRenderTarget, HalfFloatType, FloatType, DepthTexture, UnsignedIntType, NearestFilter, LinearFilter, OrthographicCamera, Mesh, PlaneGeometry, ShaderMaterial, Scene, Matrix4, NoBlending, NormalBlending } from 'three'
const VS = 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}'
export class Fine {
  constructor(rn, N) { this.rn = rn; this.N = N; this.n = 0; const gl = rn.getContext(); this.ok = !!gl.getExtension('EXT_color_buffer_float') || !!gl.getExtension('EXT_color_buffer_half_float'); const fl = !!gl.getExtension('EXT_color_buffer_float') && !!gl.getExtension('EXT_float_blend'); this.cam = new OrthographicCamera(-1, 1, 1, -1, 0, 1); this.q = new Mesh(new PlaneGeometry(2, 2)); this.q.frustumCulled = false; this.sc = new Scene(); this.sc.add(this.q)
    const o = { type: HalfFloatType, magFilter: LinearFilter, minFilter: LinearFilter }; this.live = new WebGLRenderTarget(4, 4, { ...o, samples: 4 }); this.one = new WebGLRenderTarget(4, 4, o); this.one.depthTexture = new DepthTexture(4, 4, UnsignedIntType); this.one.depthTexture.minFilter = this.one.depthTexture.magFilter = NearestFilter; this.sum = new WebGLRenderTarget(4, 4, { ...o, type: fl ? FloatType : HalfFloatType, magFilter: NearestFilter, minFilter: NearestFilter, depthBuffer: false })
    // একটি ধাপ যোগ করা; কোনাকাঞ্চিতে আলো কতটা আটকায়, গভীরতা দেখে মাপে
    this.add = new ShaderMaterial({ transparent: true, blending: NormalBlending, depthTest: false, depthWrite: false, toneMapped: false, uniforms: { t: { value: null }, d: { value: null }, a: { value: 1 }, P: { value: new Matrix4() }, I: { value: new Matrix4() }, r: { value: .8 }, s: { value: 0 }, k: { value: .8 } }, vertexShader: VS, fragmentShader: `varying vec2 u;uniform sampler2D t,d;uniform float a,r,s,k;uniform mat4 P,I;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
vec3 V(vec2 q){float z=texture2D(d,q).r;vec4 p=I*vec4(vec3(q,z)*2.-1.,1.);return p.xyz/p.w;}
void main(){vec4 c=texture2D(t,u);float z=texture2D(d,u).r;float o=0.;if(z<.99999){vec3 p=V(u);vec2 e=1./vec2(textureSize(d,0));vec3 l=V(u-vec2(e.x,0.)),R=V(u+vec2(e.x,0.)),b=V(u-vec2(0.,e.y)),T=V(u+vec2(0.,e.y));vec3 dx=abs(l.z-p.z)<abs(R.z-p.z)?p-l:R-p,dy=abs(b.z-p.z)<abs(T.z-p.z)?p-b:T-p;vec3 n=normalize(cross(dx,dy));
for(int i=0;i<5;i++){float f=float(i)+s*5.;float x=h(u*913.+f*.137),y=h(u*571.+f*.291+3.),w=h(u*337.+f*.417+7.);float th=6.28318*x,ph=acos(2.*y-1.);vec3 q=vec3(sin(ph)*cos(th),sin(ph)*sin(th),cos(ph));q=normalize(q+n*1.02);float L=r*(.05+w*w);vec3 S=p+n*.012*max(1.,-p.z*.05)+q*L;vec4 g=P*vec4(S,1.);vec2 v=g.xy/g.w*.5+.5;if(v.x<0.||v.y<0.||v.x>1.||v.y>1.)continue;float D=V(v).z;if(D>S.z+.004*-p.z*.12+.004&&D-S.z<r*1.3)o+=1.;}}
float A=1.-k*o/5.;gl_FragColor=vec4(min(c.rgb,vec3(24.))*A,a);}` })
    // শেষ ছবি: আলো-রং সমান করা আর চারপাশে সামান্য গাঢ়
    this.out = new ShaderMaterial({ blending: NoBlending, depthTest: false, depthWrite: false, uniforms: { t: { value: null }, v: { value: .16 } }, vertexShader: VS, fragmentShader: `varying vec2 u;uniform sampler2D t;uniform float v;void main(){vec3 c=texture2D(t,u).rgb;float g=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(g),c,1.0);c*=1.05;c=mix(c,c*c*(3.-2.*min(c,vec3(1.))),.18*step(max(c.r,max(c.g,c.b)),1.));vec2 q=u-.5;c*=1.-v*smoothstep(.25,.95,dot(q,q)*2.);gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}` }) }
  size(w, h) { for (const t of [this.live, this.one, this.sum]) t.setSize(w, h); this.w = w; this.h = h; this.n = 0 }
  pass(m, to, clear = true) { const { rn } = this, au = rn.autoClear, sa = rn.shadowMap.needsUpdate; rn.shadowMap.needsUpdate = false; this.q.material = m; rn.autoClear = clear; rn.setRenderTarget(to); rn.render(this.sc, this.cam); rn.autoClear = au; rn.shadowMap.needsUpdate = sa }
  /** নড়ার সময়ের ছবি */
  move(sc, cam) { const { rn } = this; this.n = 0; rn.setRenderTarget(this.live); rn.clear(); rn.render(sc, cam); this.out.uniforms.t.value = this.live.texture; this.pass(this.out, null) }
  /** থেমে থাকা অবস্থার এক ধাপ; set(i, N) আলো বসায়। শেষ হলে false */
  step(sc, cam, set, r) { if (!this.ok || this.n >= this.N) return false; const { rn } = this, i = this.n, U = this.add.uniforms, hal = (q, b) => { let f = 1, x = 0; while (q) { f /= b; x += f * (q % b); q = Math.floor(q / b) } return x }; set(i, this.N, hal); cam.setViewOffset(this.w, this.h, hal(i + 1, 2) - .5, hal(i + 1, 3) - .5, this.w, this.h); rn.shadowMap.needsUpdate = true; rn.setRenderTarget(this.one); rn.clear(); rn.render(sc, cam); U.t.value = this.one.texture; U.d.value = this.one.depthTexture; U.P.value.copy(cam.projectionMatrix); U.I.value.copy(cam.projectionMatrixInverse); U.a.value = 1 / (i + 1); U.s.value = i; U.r.value = r; cam.clearViewOffset(); this.pass(this.add, this.sum, false); this.n++; return this.n < this.N }
  show() { this.out.uniforms.t.value = this.sum.texture; this.pass(this.out, null) }
  dispose() { for (const t of [this.live, this.one, this.sum]) { t.depthTexture?.dispose(); t.dispose() } this.add.dispose(); this.out.dispose(); this.q.geometry.dispose() }
}
