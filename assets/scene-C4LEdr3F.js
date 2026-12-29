import{B as e,C as t,H as n,I as r,M as i,N as a,O,R,T,U,V,_,b,f,g,i as h,m,n as d,o,r as ee,s,v as te,w as ne,y}from"./three.module-CdcAwYsE.js";var x={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},S=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},C=new t(-1,1,1,-1,0,1),w=new class extends h{constructor(){super(),this.setAttribute(`position`,new f([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new f([0,2,0,0,2,0],2))}},c=class{constructor(e){this._mesh=new y(w,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,C)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},E=class extends S{constructor(t,n=`tDiffuse`){super(),this.textureID=n,this.uniforms=null,this.material=null,t instanceof a?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=e.clone(t.uniforms),this.material=new a({name:t.name===void 0?`unspecified`:t.name,defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new c(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},D=class extends S{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,O;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,O=1):(a=1,O=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(O),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},v=class extends S{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},re=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new V);this._width=n.width,this._height=n.height,t=new U(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:m}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new E(x),this.copyPass.material.blending=0,this.timer=new R}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}D!==void 0&&(r instanceof D?n=!0:r instanceof v&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new V);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},k={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`},A=class extends S{constructor(){super(),this.isOutputPass=!0,this.uniforms=e.clone(k.uniforms),this.material=new O({name:k.name,uniforms:this.uniforms,vertexShader:k.vertexShader,fragmentShader:k.fragmentShader}),this._fsQuad=new c(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},s.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},j=class extends S{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new o}render(e,t,n){let r=e.autoClear,i,a;e.autoClear=!1,this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},M={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new o(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},N=class t extends S{constructor(t,r=1,i,O){super(),this.strength=r,this.radius=i,this.threshold=O,this.resolution=t===void 0?new V(256,256):new V(t.x,t.y),this.clearColor=new o(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let R=Math.round(this.resolution.x/2),T=Math.round(this.resolution.y/2);this.renderTargetBright=new U(R,T,{type:m,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new U(R,T,{type:m,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new U(R,T,{type:m,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),R=Math.round(R/2),T=Math.round(T/2)}let _=M;this.highPassUniforms=e.clone(_.uniforms),this.highPassUniforms.luminosityThreshold.value=O,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new a({uniforms:this.highPassUniforms,vertexShader:_.vertexShader,fragmentShader:_.fragmentShader}),this.separableBlurMaterials=[];let f=[6,10,14,18,22];R=Math.round(this.resolution.x/2),T=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(f[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new V(1/R,1/T),R=Math.round(R/2),T=Math.round(T/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=r,this.compositeMaterial.uniforms.bloomRadius.value=.1;let g=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=g,this.bloomTintColors=[new n(1,1,1),new n(1,1,1),new n(1,1,1),new n(1,1,1),new n(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=e.clone(x.uniforms),this.blendMaterial=new a({uniforms:this.copyUniforms,vertexShader:x.vertexShader,fragmentShader:x.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new o,this._oldClearAlpha=1,this._basic=new b,this._fsQuad=new c(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new V(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(e,n,r,i,a){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let O=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),a&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let R=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=R.texture,this.separableBlurMaterials[n].uniforms.direction.value=t.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[n]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=t.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[n]),e.clear(),this._fsQuad.render(e),R=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?e.setRenderTarget(null):e.setRenderTarget(r),this._fsQuad.render(e),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=O}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],O=n+1<e?t[n+1]:0,R=a+O;r.push((n*a+(n+1)*O)/R),i.push(R)}return new a({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new V(.5,.5)},direction:{value:new V(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new a({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};N.BlurDirectionX=new V(1,0),N.BlurDirectionY=new V(0,1);var P=`
uniform float time;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float cloudy(vec2 p) { return noise(p) * 0.5 + noise(p * 2.1 + 7.0) * 0.27 + noise(p * 4.3 + 3.0) * 0.15 + noise(p * 9.1) * 0.08; }
// Cold air, warmed near the horizon by the light of the disk. "lit" is its direction.
uniform vec3 lit;
vec3 air(vec3 dir) {
  float up = max(dir.y, 0.0);
  vec3 cold = mix(vec3(0.020, 0.026, 0.036), vec3(0.0025, 0.0032, 0.005), 1.0 - exp(-up * 7.0));
  float side = exp(-pow((dir.x - lit.x) * 2.6, 2.0));
  return cold + vec3(0.085, 0.05, 0.03) * side * exp(-up * 9.0);
}`,F=`
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  gl_FragColor.rgb += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 700.0;`,I={vertexShader:`
attribute float seed;
varying vec3 vWorld; varying vec3 vLocal; varying vec3 vFace; varying float vSeed;
void main() {
  vLocal = position * vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
  vFace = normal;
  vSeed = seed;
  vec4 world = instanceMatrix * vec4(position, 1.0);
  vWorld = world.xyz;
  gl_Position = projectionMatrix * viewMatrix * world;
}`,fragmentShader:`${P}
varying vec3 vWorld; varying vec3 vLocal; varying vec3 vFace; varying float vSeed;
void main() {
  vec3 toEye = vWorld - cameraPosition;
  float far = length(toEye);
  vec3 dir = toEye / far;
  vec3 colour = vec3(0.0035, 0.004, 0.0052);
  if (abs(vFace.y) < 0.5) {
    // Small lit windows, few of them.
    vec2 grid = vec2(abs(vFace.x) > 0.5 ? vLocal.z : vLocal.x, vWorld.y) / vec2(1.5, 2.3);
    vec2 cell = floor(grid), inside = fract(grid);
    float chance = 0.03 + fract(vSeed * 3.7) * fract(vSeed * 9.1) * 0.24;
    float on = step(1.0 - chance, hash(cell + floor(vSeed * 311.0))) * (0.25 + 0.75 * hash(cell.yx + 3.1));
    float pane = step(0.22, inside.x) * step(inside.x, 0.78) * step(0.3, inside.y) * step(inside.y, 0.74);
    float blur = smoothstep(0.35, 1.1, max(fwidth(grid.x), fwidth(grid.y)));
    vec3 tone = mix(vec3(1.0, 0.62, 0.32), vec3(0.75, 0.86, 1.0), step(0.82, hash(cell + 9.0)));
    colour += tone * mix(on * pane, chance * 0.13, blur) * 0.5;
  }
  float fog = 1.0 - exp(-far * 0.0021 * (0.35 + 1.5 * exp(-vWorld.y * 0.03)));
  colour = mix(colour, air(vec3(dir.x, 0.02, dir.z)), fog);
  gl_FragColor = vec4(colour, 1.0);${F}
}`},ie={vertexShader:`
varying vec3 vDir;
void main() { vDir = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.0); gl_Position = p.xyww; }`,fragmentShader:`${P}
varying vec3 vDir;
float stars(vec2 q, float size, float share) {
  vec2 cell = floor(q * size);
  vec2 at = fract(q * size) - 0.5 - (vec2(hash(cell + 2.0), hash(cell + 5.0)) - 0.5) * 0.6;
  float bright = pow(hash(cell + 8.0), 5.0);
  return step(1.0 - share, hash(cell)) * smoothstep(0.13, 0.0, length(at)) * (0.12 + bright);
}
void main() {
  vec3 dir = normalize(vDir);
  vec2 q = vec2(atan(dir.x, -dir.z), asin(clamp(dir.y, -1.0, 1.0)));
  float open = smoothstep(0.03, 0.22, dir.y);
  vec3 colour = air(dir);
  colour += vec3(0.012, 0.014, 0.019) * cloudy(q * vec2(3.0, 6.0)) * open;
  colour += vec3(0.85, 0.9, 1.0) * (stars(q, 240.0, 0.035) + stars(q + 3.0, 420.0, 0.05) * 0.6) * open;
  gl_FragColor = vec4(colour, 1.0);${F}
}`},ae={vertexShader:`
varying vec2 vUv;
void main() { vUv = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`${P}
varying vec2 vUv;
vec3 fire(float heat) { return mix(vec3(0.95, 0.36, 0.13), vec3(1.0, 0.87, 0.7), heat); }
// Fine rings of gas, drawn out along the direction they turn in.
float gas(float radius, float angle) {
  float rings = 0.55 * noise(vec2(radius * 90.0, 1.0)) + 0.3 * noise(vec2(radius * 240.0, 5.0)) + 0.15 * noise(vec2(radius * 520.0, 9.0));
  float turn = angle - time * 0.05 / (radius + 0.15);
  float drift = noise(vec2(radius * 26.0, 0.0) + vec2(cos(turn), sin(turn)) * 1.6);
  return (0.3 + 1.1 * rings) * (0.7 + 0.6 * drift);
}
void main() {
  vec2 p = vUv * mat2(0.994, 0.105, -0.105, 0.994);
  float r = length(p);
  float beam = 1.0 - 0.5 * smoothstep(-0.6, 0.6, p.x); // the side turning towards us is brighter
  float shadow = smoothstep(0.186, 0.181, r);

  float arc = smoothstep(0.186, 0.2, r) * exp(-(r - 0.19) * 21.0);
  vec3 colour = fire(exp(-(r - 0.19) * 16.0)) * arc * gas(r, atan(p.y, p.x)) * 1.25 * beam * (0.35 + 0.65 * smoothstep(-0.12, 0.16, p.y));
  colour += vec3(1.0, 0.9, 0.76) * exp(-pow((r - 0.1885) * 260.0, 2.0)) * 1.1 * beam;
  colour *= 1.0 - shadow;

  vec2 q = vec2(p.x, (p.y + 0.004) * 17.0);
  float d = length(q);
  float disk = smoothstep(0.19, 0.26, d) * pow(smoothstep(0.96, 0.24, d), 1.5);
  float front = p.y < 0.0 ? 1.0 : 1.0 - smoothstep(0.2, 0.185, r);
  float cover = clamp(disk * front * 1.6, 0.0, 1.0);
  vec3 plate = fire(smoothstep(0.75, 0.22, d)) * disk * gas(d * 0.5, atan(q.y, q.x)) * 2.1 * beam;
  colour = colour * (1.0 - cover * 0.8) + plate * front;
  colour += vec3(1.0, 0.55, 0.28) * exp(-r * 5.5) * 0.055 * (1.0 - shadow) * smoothstep(1.0, 0.5, r);
  gl_FragColor = vec4(colour, max(shadow, cover));${F}
}`},oe=(e,t,n)=>e+(t-e)*n,se=e=>e*e*(3-2*e);function L(e,{still:t=!1,bare:O=!1,getProgress:R=()=>0}={}){let b;try{b=new d({canvas:e,antialias:!1})}catch{return null}b.toneMapping=7;let f=11,h=()=>(f=f*16807%0x7fffffff)/0x7fffffff,o={time:{value:0},lit:{value:new n}},s=new i,x=new ne(32,1,1,2600),S=new y(new r(1e3,48,32),new a({...ie,uniforms:o,side:1,depthWrite:!1}));S.frustumCulled=!1,S.renderOrder=-2;let C=new y(new T(1150,1150),new a({...ae,uniforms:o,transparent:!0,premultipliedAlpha:!0,depthWrite:!1}));C.renderOrder=-1,s.add(S),O||s.add(C);let w=[];for(let e=0;e<26;e+=1)for(let t=-17;t<=17;t+=1){let n=14+h()*11,r=t*29+h()*14,i=-330-e*34+h()*14,a=22+h()**3*96,O=h();w.push([r,a/2,i,n,a,n,O]),a>58&&(w.push([r,a+6,i,n*.62,12,n*.62,O]),h()<.35&&w.push([r,a+24,i,.45,26,.45,0]))}let c=new ee(1,1,1);c.setAttribute(`seed`,new g(new Float32Array(w.map(e=>e[6])),1));let E=new _(c,new a({...I,uniforms:o}),w.length),D=new te;w.forEach(([e,t,n,r,i,a],O)=>E.setMatrixAt(O,D.makeScale(r,i,a).setPosition(e,t,n))),E.frustumCulled=!1,s.add(E);let v=new U(1,1,{type:m,samples:4}),k=new re(b,v),M=new N(new V(256,256),.3,.7,.8);k.addPass(new j(s,x)),k.addPass(M),k.addPass(new A);let P=Math.min(window.devicePixelRatio||1,1.75),F=!1,L=!0,p=0,z=16,B=new n;function u(){let{clientWidth:n,clientHeight:r}=e;n&&r&&(b.setPixelRatio(P),b.setSize(n,r,!1),k.setPixelRatio(P),k.setSize(n,r),x.aspect=n/r,L=x.aspect>1.1,C.position.set(L?375:0,L?400:385,-1500),F=!0,t&&Y(0))}let H={x:0,y:0,toX:0,toY:0};function l(e){H.toX=e.clientX/window.innerWidth-.5,H.toY=e.clientY/window.innerHeight-.5}let W=0,G=!0,K=0,q=0,J=0;function Y(e){if(!F)return;let n=t?0:e/1e3;o.time.value=n,H.x+=(H.toX-H.x)*.03,H.y+=(H.toY-H.y)*.03,x.position.set(Math.sin(n*.05)*14+H.x*12,96-H.y*5,30+Math.cos(n*.04)*14);let r=Math.min(1,Math.max(0,R()));p=t?r:p+(r-p)*(1-Math.exp(-z*.0055));let i=se(p),a=L?178:445;B.set(x.position.x*.4,a,-760),B.lerp(C.position,i*(L?1:.94)),x.position.y+=i*60,x.lookAt(B),x.fov=oe(L?27:44,L?15:26,i),x.updateProjectionMatrix(),C.lookAt(x.position),o.lit.value.copy(C.position).sub(x.position).normalize(),k.render()}function X(e){W=G?requestAnimationFrame(X):0,Y(e);let t=e-K;K=e,z=Math.min(t,60),t<200&&(q+=t,J+=1),J===60&&(q/J>26&&P>.7&&(P*=.8,u()),q=0,J=0)}let Z=new ResizeObserver(u);Z.observe(e);let Q=new IntersectionObserver(([e])=>{(G=e.isIntersecting)&&!W&&!t&&(W=requestAnimationFrame(X))}),$=()=>requestAnimationFrame(()=>Y(0));return u(),t&&window.addEventListener(`scroll`,$,{passive:!0}),t||(Q.observe(e),window.addEventListener(`pointermove`,l,{passive:!0})),()=>{cancelAnimationFrame(W),G=!1,Z.disconnect(),Q.disconnect(),window.removeEventListener(`pointermove`,l),window.removeEventListener(`scroll`,$),s.traverse(e=>{e.geometry?.dispose(),e.material?.dispose()}),k.dispose(),M.dispose(),v.dispose(),b.dispose()}}export{L as startScene};