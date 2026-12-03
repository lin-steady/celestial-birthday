import{M as L,O as ue,B as U,F as Y,S,U as G,V as m,W as I,H as O,N as fe,C as pe,a as D,b as k,A as W,c as re,R as de,d as me,e as ge,L as ve,f as xe,g as we,h as ne,i as be,j as ye,k as Me,G as F,l as E,m as j,I as J,n as $,o as _e,E as Te,p as Z,T as Ce,q as Se,r as ee,P as Pe,s as ke,t as le,u as he,v as ze,w as H,x as ce,y as Ae,z as C,D as Re,J as Be,K as te,Q as ie}from"./three-DD4iUih_.js";import{m as Ee,t as Fe,s as q}from"./opening-particles-C0kVGrtw.js";const V={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class B{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const De=new ue(-1,1,1,-1,0,1);class Ue extends U{constructor(){super(),this.setAttribute("position",new Y([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Y([0,2,0,0,2,0],2))}}const Ne=new Ue;class X{constructor(e){this._mesh=new L(Ne,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,De)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Ie extends B{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof S?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=G.clone(e.uniforms),this.material=new S({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new X(this.material)}render(e,t,s){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=s.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class se extends B{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,s){const a=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let o,r;this.inverse?(o=0,r=1):(o=1,r=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(a.REPLACE,a.REPLACE,a.REPLACE),i.buffers.stencil.setFunc(a.ALWAYS,o,4294967295),i.buffers.stencil.setClear(r),i.buffers.stencil.setLocked(!0),e.setRenderTarget(s),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(a.EQUAL,1,4294967295),i.buffers.stencil.setOp(a.KEEP,a.KEEP,a.KEEP),i.buffers.stencil.setLocked(!0)}}class Oe extends B{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Ve{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const s=e.getSize(new m);this._width=s.width,this._height=s.height,t=new I(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:O}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ie(V),this.copyPass.material.blending=fe,this.clock=new pe}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let s=!1;for(let a=0,i=this.passes.length;a<i;a++){const o=this.passes[a];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(a),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,s),o.needsSwap){if(s){const r=this.renderer.getContext(),h=this.renderer.state.buffers.stencil;h.setFunc(r.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),h.setFunc(r.EQUAL,1,4294967295)}this.swapBuffers()}se!==void 0&&(o instanceof se?s=!0:o instanceof Oe&&(s=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new m);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const s=this._width*this._pixelRatio,a=this._height*this._pixelRatio;this.renderTarget1.setSize(s,a),this.renderTarget2.setSize(s,a);for(let i=0;i<this.passes.length;i++)this.passes[i].setSize(s,a)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Le extends B{constructor(e,t,s=null,a=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=s,this.clearColor=a,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new D}render(e,t,s){const a=e.autoClear;e.autoClear=!1;let i,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:s),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=a}}const Ge={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new D(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class R extends B{constructor(e,t=1,s,a){super(),this.strength=t,this.radius=s,this.threshold=a,this.resolution=e!==void 0?new m(e.x,e.y):new m(256,256),this.clearColor=new D(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new I(i,o,{type:O}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let p=0;p<this.nMips;p++){const g=new I(i,o,{type:O});g.texture.name="UnrealBloomPass.h"+p,g.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(g);const v=new I(i,o,{type:O});v.texture.name="UnrealBloomPass.v"+p,v.texture.generateMipmaps=!1,this.renderTargetsVertical.push(v),i=Math.round(i/2),o=Math.round(o/2)}const r=Ge;this.highPassUniforms=G.clone(r.uniforms),this.highPassUniforms.luminosityThreshold.value=a,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new S({uniforms:this.highPassUniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader}),this.separableBlurMaterials=[];const h=[6,10,14,18,22];i=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let p=0;p<this.nMips;p++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(h[p])),this.separableBlurMaterials[p].uniforms.invSize.value=new m(1/i,1/o),i=Math.round(i/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=G.clone(V.uniforms),this.blendMaterial=new S({uniforms:this.copyUniforms,vertexShader:V.vertexShader,fragmentShader:V.fragmentShader,blending:W,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new D,this._oldClearAlpha=1,this._basic=new re,this._fsQuad=new X(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let s=Math.round(e/2),a=Math.round(t/2);this.renderTargetBright.setSize(s,a);for(let i=0;i<this.nMips;i++)this.renderTargetsHorizontal[i].setSize(s,a),this.renderTargetsVertical[i].setSize(s,a),this.separableBlurMaterials[i].uniforms.invSize.value=new m(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2)}render(e,t,s,a,i){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),i&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=s.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=s.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let r=this.renderTargetBright;for(let h=0;h<this.nMips;h++)this._fsQuad.material=this.separableBlurMaterials[h],this.separableBlurMaterials[h].uniforms.colorTexture.value=r.texture,this.separableBlurMaterials[h].uniforms.direction.value=R.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[h]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[h].uniforms.colorTexture.value=this.renderTargetsHorizontal[h].texture,this.separableBlurMaterials[h].uniforms.direction.value=R.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[h]),e.clear(),this._fsQuad.render(e),r=this.renderTargetsVertical[h];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,i&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(s),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],s=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(s*s))/s);return new S({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new m(.5,.5)},direction:{value:new m(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * w;
					}
					gl_FragColor = vec4( diffuseSum, 1.0 );
				}`})}_getCompositeMaterial(e){return new S({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}R.BlurDirectionX=new m(1,0);R.BlurDirectionY=new m(0,1);const N={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Qe extends B{constructor(){super(),this.uniforms=G.clone(N.uniforms),this.material=new de({name:N.name,uniforms:this.uniforms,vertexShader:N.vertexShader,fragmentShader:N.fragmentShader}),this._fsQuad=new X(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,s){this.uniforms.tDiffuse.value=s.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},me.getTransfer(this._outputColorSpace)===ge&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ve?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===xe?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===we?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ne?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===be?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ye?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Me&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const je=`
attribute vec3 goal;
attribute float seed;
uniform float clock, blend, size, density, shape, alpha, impulse, beat;
uniform vec3 touch;
varying vec3 tint;
varying float intensity;
float hash(vec3 p){p=fract(p*.3183+vec3(.13,.27,.41));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float noise(vec3 p){
  vec3 a=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(mix(hash(a),hash(a+vec3(1,0,0)),f.x),mix(hash(a+vec3(0,1,0)),hash(a+vec3(1,1,0)),f.x),f.y),
             mix(mix(hash(a+vec3(0,0,1)),hash(a+vec3(1,0,1)),f.x),mix(hash(a+vec3(0,1,1)),hash(a+vec3(1,1,1)),f.x),f.y),f.z);
}
void main(){
  float t=smoothstep(0.,1.,clamp(blend*1.18-seed*.18,0.,1.));
  vec3 p=mix(position,goal,t);
  float arc=sin(t*3.14159265);
  vec3 field=vec3(noise(p*.57+clock*.10),noise(p.yzx*.54+seed*2.+clock*.10),noise(p.zxy*.56-clock*.11))-.5;
  p+=field*(.048+arc*2.45);
  p.xy*=1.+beat*.025;
  p.xy+=vec2(cos(seed*63.+t*4.),sin(seed*63.+t*4.))*arc*.29;
  if(shape==2.){p.z+=abs(p.x)*(.13+.14*sin(clock*2.1));p.x*=.95+.05*cos(clock*2.1);}
  vec3 q=p-touch;float influence=impulse*exp(-dot(q.xy,q.xy)*1.45);
  p.xy+=normalize(q.xy+vec2(.001))*.47*influence;p.z+=influence*.23;
  vec4 mv=modelViewMatrix*vec4(p,1.);
  gl_Position=projectionMatrix*mv;
  gl_PointSize=clamp(size*(.58+seed*1.24)*density*14./max(2.,-mv.z),1.,9.);
  tint=mix(vec3(1.15,.40,.67),vec3(1.65,1.11,.82),smoothstep(.18,.91,seed));
  if(shape==3.||shape==5.)tint=mix(vec3(.87,.43,1.12),vec3(1.66,1.04,.74),smoothstep(-1.7,2.,p.y+.7*seed));
  if(shape==4.)tint=mix(vec3(.93,.34,.69),vec3(1.86,.87,.71),smoothstep(.3,2.6,length(p.xy)+seed*.3));
  if(shape==1.||shape==6.||shape==7.)tint=mix(vec3(1.08,.56,.65),vec3(1.8,1.38,1.13),seed);
  intensity=alpha*(.44+.56*seed)*(.93+.07*sin(seed*538.+clock*.8))*(1.+influence+beat*.14);
}`,He=`
varying vec3 tint; varying float intensity;
void main(){vec2 p=gl_PointCoord*2.-1.;float r=dot(p,p);if(r>1.)discard;float f=exp(-r*4.);gl_FragColor=vec4(tint,intensity*f);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,We=`
attribute float seed;uniform float clock,travel,density,impulse;uniform vec2 cursor;uniform vec2 aspect;varying vec3 tint;varying float intensity;
void main(){vec3 p=position;p.z=mod(position.z+travel,45.)-31.;p.x+=.09*sin(clock*.085+seed*8.);
vec4 mv=modelViewMatrix*vec4(p,1.);vec4 clip=projectionMatrix*mv;vec2 d=(clip.xy/clip.w-cursor)*aspect;float touch=exp(-dot(d,d)*26.)*impulse;clip.xy+=normalize(d+vec2(.001))*.048*clip.w*touch;gl_Position=clip;
gl_PointSize=clamp((.48+pow(seed,4.)*2.6+touch)*density*15./max(1.,-mv.z),1.,6.5*density);
tint=mix(vec3(.86,.49,.77),vec3(1.55,1.13,.89),seed);intensity=(.28+.60*seed)*(.9+.10*sin(clock*.5+seed*200.))*(1.+touch);}`,qe=`
attribute vec3 origin;attribute vec3 velocity;attribute float offset,tail,kind,seed;uniform float clock,density,alpha,beat;varying vec3 tint;varying float intensity;
void main(){
float elapsed=mod(clock+offset,5.6)-tail*.42;float age=clamp(elapsed,0.,3.9);
vec3 p=origin+1.30*velocity*(1.-exp(-age*1.65))-.5*vec3(0.,.28,0.)*age*age;
float fade=smoothstep(.0,.3,elapsed)*(1.-smoothstep(1.45,3.35,elapsed));
if(kind>1.5){float u=mod(clock*.17+offset,1.);p=origin+vec3(5.,-3.,0.)*(u-tail*.023);fade=smoothstep(.0,.15,u)*(1.-smoothstep(.73,1.,u));}
else if(kind>.5){float u=mod(clock*.19+offset,1.);float a=seed*6.28318;float r=.2+u*5.8;p=vec3(cos(a)*r,-1.35+.24*sin(a*3.+u*7.)+.11*u,sin(a)*r*.68);fade=sin(3.14159*u)*.55;}
vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;gl_PointSize=clamp((1.85+seed*2.25)*(1.-tail*.35)*density*14./max(3.,-mv.z),1.,8.);
tint=mix(vec3(2.05,.81,1.62),vec3(2.9,1.78,1.20),smoothstep(.14,.62,fract(offset*.61+seed*.16)));intensity=fade*alpha*(1.-tail*.70)*(1.+beat*.13);}`;function Xe(){const l=new F,e=new F,t=new E({color:16769735,roughness:.58}),s=new E({color:16314086,roughness:.34}),a=new E({color:12756937,roughness:.48}),i=new E({color:15776882,metalness:.57,roughness:.29}),o=new E({color:5128287,metalness:.5,roughness:.34}),r=(n,f,c,d,x,M=l)=>{const b=new L(n,f);return b.position.set(c,d,x),M.add(b),b};function h(n,f,c,d){const M=[[0,0],[n-.065,0],[n-.018,.015],[n,.065],[n,c-.065],[n-.018,c-.018],[n-.065,c],[0,c]];r(new ee(M.map(([b,_])=>new m(b,_)),72),d,0,f,0)}function u(n,f,c,d){const x=r(new ke(n,c,8,80),d,0,f,0);x.rotation.x=Math.PI/2}function p(n,f,c,d,x,M=0){const b=new j(1,8,6),_=new J(b,x,c),y=new $;for(let T=0;T<c;T++){const P=T/c*Math.PI*2;y.position.set(n*Math.sin(P),f-M*Math.abs(Math.sin(P*5)),n*Math.cos(P)),y.scale.setScalar(d*(.8+.2*Math.cos(P*10))),y.updateMatrix(),_.setMatrixAt(T,y.matrix)}l.add(_)}h(2.14,-1.48,.16,o),u(2.11,-1.38,.027,i),h(1.87,-1.32,.9,a),h(1.88,-.52,.14,t),u(1.86,-1.22,.025,i),u(1.86,-1.14,.012,i),p(1.872,-.54,220,.04,s,.23),p(1.877,-.61,220,.018,i,.23),h(1.4,-.39,.8,t),h(1.41,.325,.1,s),u(1.4,-.32,.024,i),p(1.395,.28,170,.034,s,.17),h(.92,.425,.61,a),h(.935,.965,.115,s),u(.92,.48,.02,i),p(.925,.92,120,.029,s,.1);for(const[n,f,c,d]of[[1.62,-.34,21,.1],[1.2,.45,16,.085],[.76,1.1,12,.07]]){const x=new j(1,10,8),M=new J(x,s,c*5),b=new $;for(let _=0;_<c;_++)for(let y=0;y<5;y++){const T=_/c*Math.PI*2,P=y*Math.PI*.4;b.position.set(n*Math.cos(T)+d*.48*Math.cos(P),f+.045,n*Math.sin(T)+d*.48*Math.sin(P)),b.scale.set(d*.72,d*.81,d*.63),b.updateMatrix(),M.setMatrixAt(_*5+y,b.matrix)}l.add(M)}const g=new _e;for(let n=0;n<10;n++){const f=Math.PI/2+n*Math.PI/5,c=n%2?.065:.145;g[n?"lineTo":"moveTo"](Math.cos(f)*c,Math.sin(f)*c)}g.closePath();const v=new Te(g,{depth:.023,bevelEnabled:!1});for(let n=0;n<11;n++){const f=n/11*Math.PI*2,c=r(v,i,1.878*Math.sin(f),-.91,1.878*Math.cos(f));c.rotation.y=f,c.rotation.z=Math.sin(n)*.25}for(let n=0;n<5;n++){const f=n/5*Math.PI*2+.3,c=Math.sin(f)*.47,d=Math.cos(f)*.47,x=.56+n%3*.12;r(new Z(.06,.06,x,14),n%2?a:t,c,1.07+x/2,d);const M=[];for(let y=0;y<=40;y++){const T=y/40;M.push(new k(c+.061*Math.cos(T*16),1.07+T*x,d+.061*Math.sin(T*16)))}r(new Ce(new Se(M),40,.008,4,!1),i,0,0,0),r(new Z(.012,.012,.075,6),o,c,1.09+x,d);const b=new F;b.position.set(c,1.125+x,d),e.add(b);const _=new ee([[0,0],[.048,.04],[.055,.09],[.04,.15],[.016,.21],[0,.25]].map(y=>new m(...y)),14);r(_,new re({color:new D(3,1.27,.35)}),0,0,0,b)}l.add(e);const w=new Pe(16762512,4,7);return w.position.set(0,2.2,1),l.add(w),l.rotation.x=.14,{group:l,update(n,f){const c=Math.max(0,1-f);e.visible=c>.005,e.children.forEach((d,x)=>{d.scale.set(c,c*(.98+.055*Math.sin(n*3+x)),c),d.rotation.z=.075*Math.sin(n*2.2+x)}),w.intensity=4*c,l.rotation.y=Math.sin(n*.14)*.1,l.position.y=.1*Math.sin(n*.62)}}}const Ke=`
attribute vec4 detail;
uniform float clock, phase, kind, density, motion, beat;
uniform vec2 cursor;
uniform vec4 filmBounds;
varying vec3 ink;
varying float opacity, ray, rotation;
const float PI = 3.14159265;
void main() {
  float seed=detail.x, tw=detail.y;
  vec3 p=position;
  float spark=smoothstep(.12,1.65,phase);
  float orbit=smoothstep(2.2,4.5,phase);
  float grow=smoothstep(5.7,10.3,phase);
  float crown=smoothstep(10.15,12.65,phase);
  float height=(p.y+2.38)/4.8;
  float pulse=.87+.13*sin(clock*1.6+tw*91.);
  vec3 ice=vec3(1.,.80,1.03);
  vec3 lilac=vec3(1.37,.36,.67);
  vec3 gold=vec3(2.0,1.31,.78);
  ink=mix(ice,lilac,tw);
  float size=1.;
  if(kind<.5){
    p.x+=motion*.10*sin(clock*.15+seed*6.);
    size=.68+pow(tw,9.)*4.6;
    opacity=(.17+.63*seed)*smoothstep(.35,3.40,phase);
    ink=mix(ink,gold,pow(tw,7.));ray=step(.988,tw)*.68;
  }else if(kind<1.5){
    float angle=detail.w+clock*.22*motion;
    float r=length(p.xz);
    p.xz=vec2(cos(angle),sin(angle))*r;
    float spread=smoothstep(2.25+seed*.34,4.5+seed*.23,phase);
    p.xz*=.05+.95*spread;
    float tilt=.08+.42*smoothstep(3.90,5.8,phase)-.10*grow;
    float bank=.38*smoothstep(3.7,5.4,phase)-.33*grow;
    p.yz=mat2(cos(tilt),sin(tilt),-sin(tilt),cos(tilt))*p.yz;
    p.xy=mat2(cos(bank),sin(bank),-sin(bank),cos(bank))*p.xy;
    p.y-=2.40*grow;
    float wave=.37+.63*pow(.5+.5*cos(angle*3.+r*2.3-phase*1.8),2.);
    opacity=spread*(.20+.59*wave)*mix(1.,.49,grow);
    size=.65+tw*1.1+pow(tw,11.)*3.6;
    ink=mix(ink,gold,smoothstep(.86,1.,seed));
    ray=step(.966,tw)*.94;
  }else if(kind<2.5){
    float rise=smoothstep(height*.76-.12,height*.76+.28,grow);
    float angle=atan(p.z,p.x)+clock*.20*motion;
    float radius=length(p.xz);
    p.xz=vec2(cos(angle),sin(angle))*radius;
    p.y=mix(-2.38,p.y,rise);
    p.xz*=1.0+(.5+.45*tw)*(1.-rise);
    p+=.025*sin(p.yzx*5.+clock*1.28+seed*25.)*motion;
    float ribbons=smoothstep(.72,.80,seed);
    float front=smoothstep(-1.8,1.9,p.z);
    size=.64+.86*tw+ribbons*.43+pow(tw,13.)*5.6;
    opacity=rise*(.26+.43*front+ribbons*.13);
    ink=mix(ink,gold,smoothstep(.75,.98,detail.z));
    ray=step(.948,tw)*mix(.65,.95,ribbons);
  }else if(kind<3.5){
    p.y+=2.94;
    ink=mix(ice,lilac,tw);
    size=.85+pow(tw,6.)*3.4;
    opacity=crown*(1.0-.55*seed);
    ray=step(.945,tw)*.72;
  }else if(kind<4.5){
    float rise=smoothstep(height*.76-.10,height*.76+.32,grow);
    float a=atan(p.z,p.x)+clock*.20*motion;
    float r=length(p.xz);
    p.xz=vec2(cos(a),sin(a))*r;
    p.y=mix(-2.38,p.y,rise);
    float glints=.40+.60*pow(.5+.5*sin(3.2*a+8.*height-clock*.8),5.);
    ink=mix(ice*1.33,gold,smoothstep(.75,.98,seed));
    size=.95+tw*1.35+pow(tw,15.)*5.;
    opacity=rise*glints*mix(.43,.95,smoothstep(-1.6,1.9,p.z));
    ray=step(.964,tw)*.96;
  }else{
    float r=length(p.xy);
    p.xy*=.45+.85*smoothstep(1.25,2.4,phase);
    float corona=smoothstep(1.25+r*.43,2.20+r*.45,phase)*(1.-smoothstep(2.4,3.58,phase));
    ink=mix(lilac,gold,tw);
    size=.85+tw*.78;
    opacity=corona*(1.-r*.85)*(.46+.49*seed);
    ray=0.;
  }
  float finish=smoothstep(12.20,13.7,phase);
  p.x+=clamp(cursor.x,-1.,1.)*p.z*.027*motion*orbit;
  p.y+=clamp(cursor.y,-1.,1.)*p.z*.023*motion*orbit;
  vec4 mv=modelViewMatrix*vec4(p,1.);
  gl_Position=projectionMatrix*mv;
  if(kind<.5&&seed<.055){
    float side=detail.z<.5?-1.:1.;
    float edgeX=filmBounds.z+.025+.17*seed/.055;
    float drift=fract(tw+clock*.042*motion);
    float flicker=.5+.5*sin(detail.w*13.+clock*.86);
    vec2 border=filmBounds.xy+vec2(side*(edgeX+.027*sin(clock*.74+detail.w*7.)),(drift*2.-1.)*(filmBounds.w+.08));
    gl_Position.xy=border*gl_Position.w;
    opacity=(.40+.42*flicker)*sin(PI*drift)*smoothstep(.4,2.,phase);
    size=1.6+pow(tw,4.)*3.7;
    ray=.35+flicker*.40;
    ink=mix(lilac,gold,flicker);
  }
  vec2 screen=gl_Position.xy/gl_Position.w;
  vec2 edge=filmBounds.zw-abs(screen-filmBounds.xy);
  float overFilm=smoothstep(0.,.16,min(edge.x,edge.y));
  gl_PointSize=clamp(size*density*11.8/max(4.,-mv.z)*(1.+beat*.27+finish*.10),1.,16.);
  opacity*=pulse*(.80+beat*.25)*mix(1.,.105,overFilm);
  rotation=(detail.w-.5)*.35;
}`,Ye=`
varying vec3 ink;
varying float opacity, ray, rotation;
void main() {
  vec2 p=gl_PointCoord*2.-1.;
  float d=dot(p,p);
  if(d>1.||opacity<.008)discard;
  vec2 q=abs(mat2(cos(rotation),sin(rotation),-sin(rotation),cos(rotation))*p);
  float flare=(exp(-q.x*35.-q.y*3.9)+exp(-q.y*35.-q.x*3.9))*ray;
  float shape=exp(-d*8.)*.68+exp(-d*2.9)*.15+flare*.50;
  gl_FragColor=vec4(ink,opacity*shape);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Je=`
uniform float scale; uniform vec2 sizes;
varying vec2 uvPoint;
void main(){uvPoint=uv*2.-1.;vec4 mv=modelViewMatrix*vec4(0.,0.,0.,1.);mv.xy+=position.xy*scale*sizes;gl_Position=projectionMatrix*mv;}`,$e=`
uniform float strength, hue, power;
varying vec2 uvPoint;
void main(){
  vec2 p=uvPoint;float r=length(p);
  if(r>1.||strength<.003)discard;
  float a=atan(p.y,p.x);
  float spikes=pow(abs(cos(a*3.+.18)),47.)*.55+pow(abs(cos(a*4.-.19)),58.)*.20;
  float rays=spikes*exp(-r*3.45)*(1.-smoothstep(.06,1.,r));
  float bars=exp(-abs(p.y)*59.-abs(p.x)*4.1)*.22;
  float core=exp(-r*r*255.)+exp(-r*16.)*.58+exp(-r*4.9)*.13;
  float ring=exp(-pow((r-.37)*14.,2.))*.14*power;
  vec3 color=mix(vec3(1.15,.57,.84),vec3(1.65,1.2,.86),hue);
  gl_FragColor=vec4(color,(rays+bars+core+ring)*strength);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Ze=`
varying vec3 normalView, point;
void main(){point=position;normalView=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
`,et=`
varying vec3 normalView, point;
uniform float amount, clock;
void main(){
  if(amount<.005)discard;
  vec3 n=normalize(normalView);
  float rim=pow(1.-max(0.,n.z),2.25);
  float light=.5+.5*sin(13.*point.y+7.*point.x+2.*sin(point.z*14.-clock*.15));
  float dust=pow(.5+.5*sin(45.*point.x+17.*point.y)*sin(41.*point.z+7.*point.x),15.);
  float streak=pow(light,4.)*(.29+.17*sin(19.*point.z));
  vec3 color=mix(vec3(.86,.44,1.04),vec3(1.65,1.06,1.24),light);
  gl_FragColor=vec4(color,amount*(rim*.83+streak*.28+dust*.28+.035));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Q=(l,e,t)=>new S({vertexShader:l,fragmentShader:e,uniforms:Object.fromEntries(Object.entries(t).map(([s,a])=>[s,{value:a}])),transparent:!0,depthWrite:!1,blending:W}),A=(l,e,t)=>C.smoothstep(l,e,t),ae=[[1600,3900,6700],[5500,11300,22e3],[8100,17400,34600],[420,720,1400],[3500,8800,14700],[350,600,900]];class tt{constructor(){this.scene=new le,this.camera=new he(39,1,.1,62),this.root=new F,this.scene.add(this.root),this.filmBounds=new ze,this.layers=ae.map((e,t)=>{const{positions:s,details:a}=Ee(t,e[2]),i=new U;i.setAttribute("position",new H(s,3)),i.setAttribute("detail",new H(a,4));const o=new ce(i,Q(Ke,Ye,{clock:0,phase:0,kind:t,density:1,motion:1,beat:0,cursor:new m,filmBounds:this.filmBounds}));return o.frustumCulled=!1,this.root.add(o),o}),this.flare=new L(new Ae(2,2),Q(Je,$e,{strength:0,hue:0,scale:1,sizes:new m(1,1),power:0})),this.flare.frustumCulled=!1,this.flare.renderOrder=2,this.root.add(this.flare),this.orb=new L(new j(.47,36,24),Q(Ze,et,{amount:0,clock:0})),this.orb.position.y=2.94,this.root.add(this.orb)}resize(e,t,s,a,i,o){this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.distance=Math.max(this.camera.aspect<.85?13.25:12.75,7/this.camera.aspect),this.filmBounds.set(2*(i.left+i.width/2-o.left)/e-1,1-2*(i.top+i.height/2-o.top)/t,i.width/e,i.height/t),this.layers.forEach((r,h)=>{r.geometry.setDrawRange(0,ae[h][a]),r.material.uniforms.density.value=s*Math.max(.83,Math.min(1.47,t/680))})}update(e,t,s,a){const i=t?0:1,o=t?14:Math.min(e,14),r=t?12:e,h=A(o,5.7,11.8),u=A(o,10.15,12.65),p=A(o,2.25,5.7),g=i*(.4*p+.18*h);this.camera.position.set(g,this.camera.aspect<.85?.02:.1,this.distance),this.camera.lookAt(0,0,0);const v=Math.tan(C.degToRad(this.camera.fov/2))*this.distance;this.root.position.x=this.filmBounds.x*v*this.camera.aspect,this.root.position.y=v*this.filmBounds.y;for(const c of this.layers){const d=c.material.uniforms;d.clock.value=r,d.phase.value=o,d.motion.value=i,d.beat.value=a,d.cursor.value.copy(s)}this.layers[0].visible=o>.35,this.layers[1].visible=o>2.18,this.layers[2].visible=o>5.65,this.layers[3].visible=o>10.15,this.layers[4].visible=o>5.65,this.layers[5].visible=o>1.2&&o<3.59,this.orb.material.uniforms.amount.value=u*.46,this.orb.material.uniforms.clock.value=r*.8,this.orb.visible=u>.002;const w=this.flare.material.uniforms;this.flare.position.set(0,-2.38*h+5.27*u,.68);const n=A(o,.09,2.35),f=A(o,1.5,2.45)*(1-A(o,2.65,4));w.scale.value=.25+1.95*n+.3*p-.79*h+.5*u,w.sizes.value.set(1.33,1),w.strength.value=(n*(.16-.09*h)+u*.16)*(t?.73:1)*(1+a*.22),w.hue.value=.34+.54*u,w.power.value=f}}const oe=["galaxy","name","butterfly","planet","flower","ring","anthem","letter"],z=(l,e)=>new H(l,e),it=l=>Object.fromEntries(Object.entries(l).map(([e,t])=>[e,{value:t}]));function K(l,e,t){const s=new S({vertexShader:e,fragmentShader:He,uniforms:it(t),transparent:!0,depthWrite:!1,blending:W}),a=new ce(l,s);return a.frustumCulled=!1,a}function st(){const e=q(345),t=new Float32Array(1900*3),s=new Float32Array(1900);for(let i=0;i<1900;i++)t.set([(e()-.5)*63,(e()-.5)*37,e()*45],i*3),s[i]=e();const a=new U;return a.setAttribute("position",z(t,3)),a.setAttribute("seed",z(s,1)),K(a,We,{clock:0,travel:0,density:1,impulse:0,cursor:new m(9,9),aspect:new m(1,1)})}function at(){const l=q(8712),e=[],t=[],s=[],a=[],i=[],o=[];function r(u,p,g,v,w,n){for(let f=0;f<v;f++)e.push(...u),t.push(...p),s.push(g),a.push(f/Math.max(1,v-1)),i.push(w),o.push(n)}for(let u=0;u<8;u++){const p=[(u%3-1)*1.84+(l()-.5)*.84,(l()-.24)*2.35,(l()-.5)*2],g=u*.72+.55;for(let v=0;v<200;v++){const w=l()*Math.PI*2,n=l()*2-1,f=Math.sqrt(1-n*n),c=.95+l()*.92;r(p,[f*Math.cos(w)*c,n*c,f*Math.sin(w)*c],g,11,l(),0)}}for(let u=0;u<1400;u++)r([0,0,0],[0,0,0],l()*.07,1,l(),1);for(let u=0;u<12;u++)r([(l()-.8)*9,1.8+l()*3,-2-l()*4],[0,0,0],l(),32,l(),2);const h=new U;h.setAttribute("position",z(new Float32Array(e.length),3));for(const[u,p,g]of[["origin",e,3],["velocity",t,3],["offset",s,1],["tail",a,1],["seed",i,1],["kind",o,1]])h.setAttribute(u,z(new Float32Array(p),g));return K(h,qe,{clock:0,density:1,alpha:0,beat:0})}class nt{constructor(e,t,s){this.canvas=e,this.name=t.name,this.onQuality=s,this.film=document.getElementById("film"),this.renderer=new Re({canvas:e,antialias:!1,alpha:!0,powerPreference:"high-performance"}),this.renderer.setClearColor(0,1),this.renderer.toneMapping=ne,this.renderer.toneMappingExposure=1.04,this.scene=new le,this.camera=new he(40,1,.1,95),this.camera.position.z=14,this.scene.add(new Be(16770266,7890326,2.1));const a=new te(16770761,3.1);a.position.set(-4,7,5),this.scene.add(a);const i=new te(12758015,2.8);i.position.set(4,3,-3),this.scene.add(i),this.anchor=new F,this.scene.add(this.anchor),this.baseTier=matchMedia("(pointer:coarse)").matches||innerWidth<760||navigator.hardwareConcurrency<=4?1:2,this.count=[8192,24576,49152][this.baseTier],this.cache=new Map,this.current="scatter",this.morph=1;const o=this.get("scatter"),r=q(),h=new U;h.setAttribute("position",z(o.slice(),3).setUsage(ie)),h.setAttribute("goal",z(o.slice(),3).setUsage(ie)),h.setAttribute("seed",z(Float32Array.from({length:this.count},r),1)),this.dust=K(h,je,{clock:0,blend:0,size:1.47,density:1,shape:0,alpha:0,beat:0,impulse:0,touch:new k(99,99,0)}),this.anchor.add(this.dust),this.stars=st(),this.scene.add(this.stars),this.opening=new tt,this.openingCursor=new m,this.clock=0,this.travel=0,this.dustAlpha=0,this.cakeAlpha=0,this.fireAlpha=0,this.impulse=0,this.cursor=new m(9,9),this.frameSamples=[],this.autoTier=this.baseTier,this.mode="auto",this.setQuality("auto"),this.observer=new ResizeObserver(()=>this.resize()),this.observer.observe(e),this.observer.observe(this.film)}get(e){return this.cache.has(e)||this.cache.set(e,Fe(e,this.count,this.name)),this.cache.get(e)}setQuality(e,t=this.autoTier){this.mode=e,this.autoTier=t,this.tier=e==="low"?0:t,this.drawCount=Math.min(this.count,[8192,24576,49152][this.tier]),this.dust.geometry.setDrawRange(0,this.drawCount),this.stars.geometry.setDrawRange(0,[650,1100,1900][this.tier]),this.dpr=Math.min(devicePixelRatio||1,[.9,1.18,1.55][this.tier]),this.renderer.setPixelRatio(this.dpr),this.composer?.setPixelRatio(this.dpr),this.composer&&this.tier===0&&(this.composer.dispose(),this.bloom.dispose(),this.output.dispose(),this.composer=null),this.canvas.dataset.tier=String(this.tier),this.canvas.dataset.particles=String(this.drawCount),this.resize(),this.onQuality?.(this.tier,this.drawCount)}resize(){const e=this.canvas.clientWidth,t=this.canvas.clientHeight;if(!e||!t)return;this.dirty=!0,this.renderer.setSize(e,t,!1),this.composer?.setSize(e,t),this.camera.aspect=e/t,this.camera.updateProjectionMatrix();const s=14*Math.tan(C.degToRad(20)),a=s*e/t,i=innerWidth<=760&&e/t<1.25;this.anchor.position.set(i?0:a*.438,i?s*.38:-s*.035,0),this.worldScale=i?Math.min(a*.3,.86):Math.min(a*.132,1.18),this.anchor.scale.setScalar(this.worldScale);const o=this.dpr*Math.max(.76,Math.min(1.7,t/730));this.opening.resize(e,t,this.dpr,this.tier,this.film.getBoundingClientRect(),this.canvas.getBoundingClientRect()),this.density=o;for(const r of[this.dust,this.stars])r.material.uniforms.density.value=o;this.fire&&(this.fire.material.uniforms.density.value=o),this.stars.material.uniforms.aspect.value.set(e/t,1)}aim(e,t,s=1){this.cursor.set(e,t),this.openingCursor.set(e,t),this.impulse=s}morphTo(e){if(e===this.current)return;const t=this.dust.geometry,s=t.attributes.position,a=t.attributes.goal;if(this.morph>=1)s.array.set(a.array);else for(let i=0;i<this.count;i++){let o=C.clamp(this.morph*1.18-t.attributes.seed.array[i]*.18,0,1);o=o*o*(3-2*o);for(let r=3*i;r<i*3+3;r++)s.array[r]=C.lerp(s.array[r],a.array[r],o)}s.needsUpdate=!0,a.array.set(this.get(e)),a.needsUpdate=!0,this.morph=0,this.current=e}measure(e){if(!(this.mode!=="auto"||!this.autoTier||e<=0)&&(this.frameSamples.push(Math.min(e,.3)),this.frameSamples.length>=70)){const t=this.frameSamples.reduce((s,a)=>s+a,0)/this.frameSamples.length;this.frameSamples=[],t>.043&&this.setQuality("auto",this.autoTier-1)}}render(e,t){if(this.dirty=!1,!e.started){this.opening.update(e.openingElapsed,e.reduced,this.openingCursor,e.beat),this.draw(this.opening.scene,this.opening.camera,!0);return}const s=e.reduced?.36:1;this.clock+=t*s,this.impulse=Math.max(0,this.impulse-t*1.16);const a=e.started&&e.index!==3&&e.index!==4,i=e.index===0?"galaxy":e.index===1?"name":e.index===2?oe[2+e.form]:e.index===5?"anthem":"letter";a&&this.morphTo(i);const o=1-Math.exp(-t*4.1);this.morph=Math.min(1,this.morph+t/(e.reduced?.72:1.72)),this.dustAlpha=C.lerp(this.dustAlpha,a?1:0,o),this.cakeAlpha=C.lerp(this.cakeAlpha,e.index===3?1:0,o),this.fireAlpha=C.lerp(this.fireAlpha,e.index===4?1:0,o);const r=this.dust.material.uniforms,h=this.stars.material.uniforms;r.clock.value=this.clock,r.blend.value=this.morph,r.shape.value=oe.indexOf(this.current),r.beat.value=e.beat;const u=this.current==="galaxy",p=["anthem","name","letter"].includes(this.current),g=this.tier===0?1.35:this.tier===1?1.08:.88;r.size.value=g*(u?1.43:p?1.17:1.48),r.alpha.value=this.dustAlpha*g*(u?.59:p?.55:.72),this.dust.visible=this.dustAlpha>.012;const v=this.camera.position.z*Math.tan(C.degToRad(20)),w=v*this.camera.aspect;r.touch.value.set((this.cursor.x*w-this.anchor.position.x)/this.worldScale,(this.cursor.y*v-this.anchor.position.y)/this.worldScale,0),r.impulse.value=this.impulse,this.dust.rotation.y=u?Math.sin(this.clock*.12)*.22:p?0:Math.sin(this.clock*.22)*.17,this.dust.rotation.z=u?.075*Math.sin(this.clock*.13):0;const n=e.started&&e.index===0;this.camera.position.z=C.lerp(this.camera.position.z,n?14-1.6*Math.min(e.elapsed/10,1):14,o*.43),this.camera.position.x=C.lerp(this.camera.position.x,e.reduced?0:.1*Math.sin(this.clock*.13),o*.32),this.travel+=t*(n?3.4:.18)*s,h.clock.value=this.clock,h.travel.value=this.travel,h.cursor.value.copy(this.cursor),h.impulse.value=this.impulse,e.index===3&&!this.cake&&(this.cake=Xe(),this.anchor.add(this.cake.group)),this.cake&&(this.cake.group.visible=this.cakeAlpha>.018,this.cake.group.visible&&(this.cake.group.scale.setScalar(this.cakeAlpha*1.18),this.cake.update(this.clock,e.wishTime===null?0:Math.min(e.wishTime/.9,1)))),e.index===4&&!this.fire&&(this.fire=at(),this.fire.material.uniforms.density.value=this.density,this.anchor.add(this.fire)),this.fire&&(this.fire.visible=this.fireAlpha>.012,this.fire.visible&&(this.fire.material.uniforms.clock.value=e.index===4?e.elapsed+.65:this.fire.material.uniforms.clock.value,this.fire.material.uniforms.alpha.value=this.fireAlpha,this.fire.material.uniforms.beat.value=e.beat)),this.draw(this.scene,this.camera,!1),this.canvas.dataset.shape=this.current}draw(e,t,s){this.tier>0?(this.composer||(this.composer=new Ve(this.renderer),this.renderPass=new Le(e,t),this.composer.addPass(this.renderPass),this.bloom=new R(new m(1,1),.3,.5,.94),this.output=new Qe,this.composer.addPass(this.bloom),this.composer.addPass(this.output)),this.renderPass.scene=e,this.renderPass.camera=t,this.bloom.strength=s?.53:.3,this.bloom.threshold=s?.63:.94,this.composer.render()):this.renderer.render(e,t)}}export{nt as Space};
