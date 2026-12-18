import{r as Ba,S as ri,y as Na}from"./config-BOEYkDl4.js";import{aQ as Zt,a_ as Ha,u as Ga,a9 as Ze,b as A,g as Ki,c8 as qa,j as Ja}from"./Promise-BcwrBkcu.js";import{I as Xa,E as ne,p as nt,u as K,c as Y,C as Ya,o as B,e as se,A as et,x as q,a as tt,_ as Q,P as ze,N as li,g as At,H as Qa}from"./vec3-Csluip6w.js";import{n as V,c as it,r as bt,t as ci,u as Ka,s as Za}from"./aaBoundingRect-CjlfcHXP.js";import{a as Zi,n as rt,s as ea,r as es,u as di,e as pi}from"./vec4f64-DPb6J-GU.js";import{o as Bt,g as ts}from"./projectBuffer-DjoqmniI.js";import{t as T}from"./orientedBoundingBox-C9rxNokd.js";import{H as is,I as as,J as ss,r as re,K as ei,L as ta,M as ti,N as os,P as Xe,Q as ui,R as ia,U as Ge,V as lt,W as Nt,k as Ue,X as ns,h as Ht,Y as rs,Z as aa,_ as sa,$ as oa,a0 as ls,f as cs,d as Ct,a1 as ds,c as ps,a2 as na,B as oe,a3 as ii,l as ra,p as la,a4 as us,a5 as fi,a6 as fs,a7 as hi,a8 as ft,q as ca,s as hs,u as ms,A as Fe,v as da,a9 as vs,aa as mi,ab as gs,ac as Ss,ad as vi,x as pa,y as D,z as ua,ae as bs,af as xs,ag as gi,ah as ys,ai as ws,D as $s,aj as Si,m as me,n as be,ak as Ps,al as bi,am as _s,an as Os,j as fa,ao as zs,b as Gt,w as Cs,a as As,ap as Ts,aq as ht,t as Ds,ar as Vs,as as Rs,at as Es,au as Fs,E as Ls,S as Ms,av as js,aw as xi,ax as Ws,F as yi,ay as wi,az as Is,aA as Us}from"./OutputColorHighlightOLID.glsl-B7pXTi3H.js";import{c as $i,n as qt,H as ks,h as ha,i as Bs}from"./mat4-BLRtycpg.js";import{e as ke,r as Ns}from"./mat4f64-q_b6UJoq.js";import{w as Hs,l as Gs,h as Tt,d as qs,v as ma}from"./sphere-D4Bjlk6g.js";import{m as Js}from"./mathUtils-3vyrnL_U.js";import{i as ai,m as Xs,h as va,z as Ys}from"./BufferView-BQJ9BiQG.js";import{i as Qs}from"./messages-TLVm7S7q.js";import{l as Ks}from"./Octree-CJOlHxg0.js";import{n as ga}from"./SimpleTrackingTarget-CW3tgYnI.js";import{s as We}from"./screenUtils-RuejjMFG.js";import{ac as qe,aW as Sa,b5 as Zs,a3 as Pi,G as eo,P as to}from"./Polyline-DZfPc9G9.js";import{o as xt}from"./vec4-BuOrHLDz.js";import{k as mt,X as $e,y as _i,v as ct,U as io,K as ao}from"./plane-C6wkYt9w.js";import{_ as ba}from"./index-D-YIaPVg.js";import{Q as si,t as Jt}from"./InterleavedLayout-DA28W0kg.js";import{_ as zt}from"./enums-DQOO6RKE.js";import{w as Ke,u as yt,a as Oi,d as so}from"./renderState-7F7BiT4c.js";import{t as zi,r as U,n as ye}from"./vec3f32-WCVSSNPR.js";import{e as xa}from"./DoubleArray-C3iFCCsB.js";import{c as oi,l as oo}from"./Indices-B98KMDzi.js";import{v as no}from"./ray-CaKhTUNu.js";import{n as Je,r as ya}from"./vec2f64-Cgb6qxNH.js";import{af as ro}from"./Portal-xY7D2jeM.js";import{f as lo}from"./computeTranslationToOriginAndRotation-2UlC2nWt.js";import{e as co,n as po,at as uo}from"./OperationalLayer-D6eR3KbQ.js";import{u as fo}from"./hydratedFeatures-DgUPOiIs.js";import{t as p,n as R}from"./glsl-CX8y9w8U.js";import{n as ho}from"./uuid-KYjebW4v.js";import"./Texture-DRMAWlrm.js";import{s as wa}from"./ShaderBuilder-BYT1LQts.js";function mo(a){return a==="position"}function vo(a,e){return a==null&&(a=[]),a.push(e),a}function go(a,e){if(a==null)return null;const t=a.filter(i=>i!==e);return t.length===0?null:t}function Zr(a,e,t,i,s){vt[0]=a.get(e,0),vt[1]=a.get(e,1),vt[2]=a.get(e,2),is(vt,Te,3),t.set(s,0,Te[0]),i.set(s,0,Te[1]),t.set(s,1,Te[2]),i.set(s,1,Te[3]),t.set(s,2,Te[4]),i.set(s,2,Te[5])}const vt=V(),Te=new Float32Array(6);let So=class{constructor(e={}){this.id=Zt(),this._highlightIds=new Set,this._shaderTransformation=null,this._visible=!0,this.castShadow=e.castShadow??!0,this.usesVerticalDistanceToGround=e.usesVerticalDistanceToGround??!1,this.graphicUid=e.graphicUid,this.layerViewUid=e.layerViewUid,e.isElevationSource&&(this.lastValidElevationBB=new $a),this._geometries=e.geometries?Array.from(e.geometries):[]}dispose(){this._geometries.length=0}get layer(){return this._layer}set layer(e){ai(this._layer==null||e==null,"Object3D can only be added to a single Layer"),this._layer=e}addGeometry(e){e.visible=this._visible,this._geometries.push(e);for(const t of this._highlightIds)e.addHighlight(t);this._emit("geometryAdded",{object:this,geometry:e}),this._highlightIds.size&&this._emit("highlightChanged",this),this._invalidateBoundingVolume()}removeGeometry(e){const t=this._geometries.splice(e,1)[0];if(t){for(const i of this._highlightIds)t.removeHighlight(i);this._emit("geometryRemoved",{object:this,geometry:t}),this._highlightIds.size&&this._emit("highlightChanged",this),this._invalidateBoundingVolume()}}removeAllGeometries(){for(;this._geometries.length>0;)this.removeGeometry(0)}geometryVertexAttributeUpdated(e,t,i=!1){this._emit("attributesChanged",{object:this,geometry:e,attribute:t,sync:i}),mo(t)&&this._invalidateBoundingVolume()}get visible(){return this._visible}set visible(e){if(this._visible!==e){this._visible=e;for(const t of this._geometries)t.visible=this._visible;this._emit("visibilityChanged",this)}}maskOccludee(){const e=new as;for(const t of this._geometries)t.occludees=vo(t.occludees,e);return this._emit("occlusionChanged",this),e}removeOcclude(e){for(const t of this._geometries)t.occludees=go(t.occludees,e);this._emit("occlusionChanged",this)}highlight(e){const t=new ss(e);for(const i of this._geometries)i.addHighlight(t);return this._emit("highlightChanged",this),this._highlightIds.add(t),t}removeHighlight(e){this._highlightIds.delete(e);for(const t of this._geometries)t.removeHighlight(e);this._emit("highlightChanged",this)}removeStateID(e){e.channel===0?this.removeHighlight(e):this.removeOcclude(e)}getCombinedStaticTransformation(e,t){return $i(t,this.transformation,e.transformation)}getCombinedShaderTransformation(e,t=ke()){return $i(t,this.effectiveTransformation,e.transformation)}get boundingVolumeWorldSpace(){return this._bvWorldSpace||(this._bvWorldSpace=new Ci,this._validateBoundingVolume(this._bvWorldSpace,0)),this._bvWorldSpace}get boundingVolumeObjectSpace(){return this._bvObjectSpace||(this._bvObjectSpace=new Ci,this._validateBoundingVolume(this._bvObjectSpace,1)),this._bvObjectSpace}_validateBoundingVolume(e,t){const i=t===1;for(const s of this._geometries){const o=s.boundingInfo;o&&bo(o,e,i?s.transformation:this.getCombinedShaderTransformation(s))}Xa(e.bounds.center,e.min,e.max,.5);for(const s of this._geometries){const o=s.boundingInfo;if(o==null)continue;const n=i?s.transformation:this.getCombinedShaderTransformation(s),l=Js(n);ne(Ai,o.center,n);const r=nt(Ai,e.bounds.center),d=o.radius*l;e.bounds.radius=Math.max(e.bounds.radius,r+d)}}_invalidateBoundingVolume(){const e=this._bvWorldSpace?.bounds;this._bvObjectSpace=this._bvWorldSpace=void 0,this.layer&&e&&this.layer.notifyObjectBBChanged(this,e)}_emit(e,t){this.layer?.events.emit(e,t)}get geometries(){return this._geometries}get transformation(){return this._transformation??Ns}set transformation(e){this._transformation=qt(this._transformation??ke(),e),this._invalidateBoundingVolume(),this._emit("transformationChanged",this)}get shaderTransformation(){return this._shaderTransformation}set shaderTransformation(e){this._shaderTransformation=e?qt(this._shaderTransformation??ke(),e):null,this._invalidateBoundingVolume(),this._emit("shaderTransformationChanged",this)}get effectiveTransformation(){return this.shaderTransformation??this.transformation}get test(){}},$a=class{constructor(){this._data=[Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE]}get min(){return it(this._data[0],this._data[1],this._data[2])}get max(){return it(this._data[3],this._data[4],this._data[5])}minWith(e){const{_data:t}=this;t[0]=Math.min(t[0],e[0]),t[1]=Math.min(t[1],e[1]),t[2]=Math.min(t[2],e[2])}maxWith(e){const{_data:t}=this;t[3]=Math.max(t[3],e[0]),t[4]=Math.max(t[4],e[1]),t[5]=Math.max(t[5],e[2])}assignMinMax(e,t){for(let i=0;i<3;++i)this._data[0+i]=e[i],this._data[3+i]=t[i]}isEmpty(){return this._data[3]<this._data[0]&&this._data[4]<this._data[1]&&this._data[5]<this._data[2]}},Ci=class extends $a{constructor(){super(...arguments),this.bounds=new Hs}};function bo(a,e,t){const i=a.bbMin,s=a.bbMax;if(ks(t)){const o=K(xo,t[12],t[13],t[14]);return Y(fe,i,o),Y(xe,s,o),e.minWith(fe),void e.maxWith(xe)}if(ne(fe,i,t),Ya(i,s))return e.minWith(fe),void e.maxWith(fe);ne(xe,s,t),e.minWith(fe),e.minWith(xe),e.maxWith(fe),e.maxWith(xe);for(let o=0;o<3;++o)B(fe,i),B(xe,s),fe[o]=s[o],xe[o]=i[o],ne(fe,fe,t),ne(xe,xe,t),e.minWith(fe),e.minWith(xe),e.maxWith(fe),e.maxWith(xe)}const xo=V(),fe=V(),xe=V(),Ai=V(),yo=["layerObjectAdded","layerObjectRemoved","layerObjectsAdded","layerObjectsRemoved","transformationChanged","shaderTransformationChanged","visibilityChanged","occlusionChanged","highlightChanged","geometryAdded","geometryRemoved","attributesChanged"];let wo=class{constructor(e,t,i=""){this.stage=e,this.apiLayerViewUid=i,this.id=Zt(),this.events=new Qs,this.visible=!0,this.sliceable=!1,this._objectsAdded=new Array,this._handles=new Ha,this._objects=new Map,this._pickable=!0,this.visible=t?.visible??!0,this._pickable=t?.pickable??!0,this.updatePolicy=t?.updatePolicy??0,e.addLayer(this);for(const s of yo)this._handles.add(this.events.on(s,o=>e.handleEvent(s,o)))}destroy(){this._handles.size&&(this._handles.destroy(),this.stage.removeLayer(this),this.invalidateSpatialQueryAccelerator())}get objects(){return this._objects}getObject(e){return Ba(this._objects.get(e))}set pickable(e){this._pickable=e}get pickable(){return this._pickable&&this.visible}add(e){this._objects.set(e.id,e),e.layer=this,this.events.emit("layerObjectAdded",e),this._octree!=null&&this._objectsAdded.push(e)}remove(e){this._objects.delete(e.id)&&(this.events.emit("layerObjectRemoved",e),e.layer=null,this._octree!=null&&(ri(this._objectsAdded,e)||this._octree.remove([e])))}addMany(e){for(const t of e)this._objects.set(t.id,t),t.layer=this;this.events.emit("layerObjectsAdded",e),this._octree!=null&&this._objectsAdded.push(...e)}removeMany(e){const t=new Array;for(const i of e)this._objects.delete(i.id)&&t.push(i);if(t.length!==0&&(this.events.emit("layerObjectsRemoved",t),t.forEach(i=>i.layer=null),this._octree!=null)){for(let i=0;i<t.length;)ri(this._objectsAdded,t[i])?(t[i]=t[t.length-1],t.length-=1):++i;this._octree.remove(t)}}commit(){this.stage.commitLayer(this)}sync(){this.updatePolicy!==1&&this.stage.syncLayer(this.id)}notifyObjectBBChanged(e,t){this._octree==null||this._objectsAdded.includes(e)||this._octree.update(e,t)}getSpatialQueryAccelerator(){return this._octree==null&&this._objects.size>50?(this._octree=new Ks(e=>e.boundingVolumeWorldSpace.bounds),this._octree.add(this._objects.values())):this._octree!=null&&this._objectsAdded.length>0&&(this._octree.add(this._objectsAdded),this._objectsAdded.length=0),this._octree}invalidateSpatialQueryAccelerator(){this._octree=Ga(this._octree),this._objectsAdded.length=0}get test(){}},$o=class{constructor(e,t){this.vec3=e,this.id=t}};function Ti(a,e,t,i){return new $o(it(a,e,t),i)}const X={dash:[4,3],dot:[1,3],"long-dash":[8,3],"short-dash":[4,1],"short-dot":[1,1]},Po={dash:X.dash,"dash-dot":[...X.dash,...X.dot],dot:X.dot,"long-dash":X["long-dash"],"long-dash-dot":[...X["long-dash"],...X.dot],"long-dash-dot-dot":[...X["long-dash"],...X.dot,...X.dot],none:null,"short-dash":X["short-dash"],"short-dash-dot":[...X["short-dash"],...X["short-dot"]],"short-dash-dot-dot":[...X["short-dash"],...X["short-dot"],...X["short-dot"]],"short-dot":X["short-dot"],solid:null},_o=8;let Oo=class{constructor(e,t,i){this.image=e,this.width=t,this.length=i,this.uuid=ho()}};function Pa(a){return a!=null&&"image"in a}function zo(a,e){return a==null?a:{pattern:a.slice(),pixelRatio:e}}function nl(a){return{pattern:[a,a],pixelRatio:2}}function rl(a){switch(a?.type){case"style":return Co(a.style);case"image":return new Oo(a.image,a.width,a.length);case void 0:case null:return null}return null}function Co(a){return a!=null?zo(Po[a],_o):null}const Di=8;function Ao(a,e){const{vertex:t,attributes:i}=a;t.uniforms.add(new re("intrinsicWidth",n=>n.width));const{hasScreenSizePerspective:s,spherical:o}=e;s?(a.include(ei,e),ta(t),ti(t,e),t.uniforms.add(new os("inverseViewMatrix",(n,l)=>ha(Vi,Bs(Vi,l.camera.viewMatrix,n.origin)))),t.code.add(p`
      float applyLineSizeScreenSizePerspective(float size, vec3 pos) {
        vec3 worldPos = (inverseViewMatrix * vec4(pos, 1)).xyz;
        vec3 groundUp = ${o?p`normalize(worldPos + localOrigin)`:p`vec3(0.0, 0.0, 1.0)`};
        float absCosAngle = abs(dot(groundUp, normalize(worldPos - cameraPosition)));

        return screenSizePerspectiveScaleFloat(size, absCosAngle, length(pos), screenSizePerspective);
      }
    `)):t.code.add(p`float applyLineSizeScreenSizePerspective(float size, vec3 pos) {
return size;
}`),e.hasVVSize?(i.add("sizeFeatureAttribute","float"),t.uniforms.add(new Xe("vvSizeMinSize",n=>n.vvSize.minSize),new Xe("vvSizeMaxSize",n=>n.vvSize.maxSize),new Xe("vvSizeOffset",n=>n.vvSize.offset),new Xe("vvSizeFactor",n=>n.vvSize.factor),new Xe("vvSizeFallback",n=>n.vvSize.fallback)),t.code.add(p`
    float getSize(${R(s,"vec3 pos")}) {
      float size = isnan(sizeFeatureAttribute)
        ? vvSizeFallback.x
        : intrinsicWidth * clamp(vvSizeOffset + sizeFeatureAttribute * vvSizeFactor, vvSizeMinSize, vvSizeMaxSize).x;

      return ${R(s,"applyLineSizeScreenSizePerspective(size, pos)","size")};
    }
    `)):(i.add("size","float"),t.code.add(p`
    float getSize(${R(s,"vec3 pos")}) {
      float fullSize = intrinsicWidth * size;
      return ${R(s,"applyLineSizeScreenSizePerspective(fullSize, pos)","fullSize")};
    }
    `)),e.hasVVOpacity?(i.add("opacityFeatureAttribute","float"),t.constants.add("vvOpacityNumber","int",8),t.uniforms.add(new ui("vvOpacityValues",Di,n=>n.vvOpacity.values),new ui("vvOpacityOpacities",Di,n=>n.vvOpacity.opacityValues),new re("vvOpacityFallback",n=>n.vvOpacity.fallback,{supportsNaN:!0})),t.code.add(p`
    float interpolateOpacity(float value) {
      if (value <= vvOpacityValues[0]) {
        return vvOpacityOpacities[0];
      }

      for (int i = 1; i < vvOpacityNumber; ++i) {
        if (vvOpacityValues[i] >= value) {
          float f = (value - vvOpacityValues[i-1]) / (vvOpacityValues[i] - vvOpacityValues[i-1]);
          return mix(vvOpacityOpacities[i-1], vvOpacityOpacities[i], f);
        }
      }

      return vvOpacityOpacities[vvOpacityNumber - 1];
    }

    vec4 applyOpacity(vec4 color) {
      if (isnan(opacityFeatureAttribute)) {
        // If there is a color vv then it will already have taken care of applying the fallback
        return ${R(e.hasVVColor,"color","vec4(color.rgb, vvOpacityFallback)")};
      }

      return vec4(color.rgb, interpolateOpacity(opacityFeatureAttribute));
    }
    `)):t.code.add(p`vec4 applyOpacity(vec4 color) {
return color;
}`),e.hasVVColor?(a.include(ia,e),i.add("colorFeatureAttribute","float"),t.code.add(p`vec4 getColor() {
vec4 color = interpolateVVColor(colorFeatureAttribute);
if (isnan(color.r)) {
return vec4(0);
}
return applyOpacity(color);
}`)):(i.add("color","vec4"),t.code.add(p`vec4 getColor() {
return applyOpacity(color);
}`))}const Vi=ke();function To(a){a.vertex.code.add("#define noPerspectiveWrite(x, w) (x * w)")}function Xt(a){a.fragment.code.add("#define noPerspectiveRead(x) (x * gl_FragCoord.w)")}function Do(a){return a.pattern.map(e=>Math.round(e*a.pixelRatio))}function Vo(a){if(a==null)return 1;const e=Do(a);return Math.floor(e.reduce((t,i)=>t+i))}function Ro(a){return a==null?Zi:a.length===4?a:xt(Eo,a[0],a[1],a[2],1)}const Eo=rt();function Fo(a,e){if(!e.stippleEnabled)return void a.fragment.code.add(p`float getStippleAlpha(float lineWidth) { return 1.0; }
void discardByStippleAlpha(float stippleAlpha, float threshold) {}
vec4 blendStipple(vec4 color, float stippleAlpha) { return color; }`);const t=!(e.draped&&e.stipplePreferContinuous),{vertex:i,fragment:s}=a;e.draped||(ti(i,e),i.uniforms.add(new Ge("worldToScreenPerDistanceRatio",({camera:o})=>1/o.perScreenPixelRatio)).code.add(p`float computeWorldToScreenRatio(vec3 segmentCenter) {
float segmentDistanceToCamera = length(segmentCenter - cameraPosition);
return worldToScreenPerDistanceRatio / segmentDistanceToCamera;
}`)),a.varyings.add("vStippleDistance","float"),a.varyings.add("vStippleDistanceLimits","vec2"),a.varyings.add("vStipplePatternStretch","float"),i.code.add(p`
    float discretizeWorldToScreenRatio(float worldToScreenRatio) {
      float step = ${p.float(Lo)};

      float discreteWorldToScreenRatio = log(worldToScreenRatio);
      discreteWorldToScreenRatio = ceil(discreteWorldToScreenRatio / step) * step;
      discreteWorldToScreenRatio = exp(discreteWorldToScreenRatio);
      return discreteWorldToScreenRatio;
    }
  `),lt(i),i.code.add(p`
    vec2 computeStippleDistanceLimits(float startPseudoScreen, float segmentLengthPseudoScreen, float segmentLengthScreen, float patternLength) {

      // First check if the segment is long enough to support fully screen space patterns.
      // Force sparse mode for segments that are very large in screen space even if it is not allowed,
      // to avoid imprecision from calculating with large floats.
      if (segmentLengthPseudoScreen >= ${t?"patternLength":"1e4"}) {
        // Round the screen length to get an integer number of pattern repetitions (minimum 1).
        float repetitions = segmentLengthScreen / (patternLength * pixelRatio);
        float flooredRepetitions = max(1.0, floor(repetitions + 0.5));
        float segmentLengthScreenRounded = flooredRepetitions * patternLength;

        float stretch = repetitions / flooredRepetitions;

        // We need to impose a lower bound on the stretch factor to prevent the dots from merging together when there is only 1 repetition.
        // 0.75 is the lowest possible stretch value for flooredRepetitions > 1, so it makes sense as lower bound.
        vStipplePatternStretch = max(0.75, stretch);

        return vec2(0.0, segmentLengthScreenRounded);
      }
      return vec2(startPseudoScreen, startPseudoScreen + segmentLengthPseudoScreen);
    }
  `),s.uniforms.add(new Nt("stipplePatternTexture",o=>o.stippleTexture),new re("stipplePatternPixelSizeInv",o=>1/_a(o))),e.stippleOffColorEnabled&&s.uniforms.add(new Ue("stippleOffColor",o=>Ro(o.stippleOffColor))),a.include(Xt),e.worldSizedImagePattern?(a.varyings.add("vStippleV","float"),a.fragment.include(ns),s.code.add(p`vec4 getStippleColor(out bool isClamped) {
vec2 aaCorrectedLimits = vStippleDistanceLimits + vec2(1.0, -1.0) / gl_FragCoord.w;
isClamped = vStippleDistance < aaCorrectedLimits.x || vStippleDistance > aaCorrectedLimits.y;
float u = vStippleDistance * stipplePatternPixelSizeInv;
float v = vStippleV == -1.0 ? 0.5 : vStippleV;
return texture(stipplePatternTexture, vec2(u, v));
}
vec4 getStippleColor() {
bool ignored;
return getStippleColor(ignored);
}
float getStippleSDF() {
vec4 color = getStippleColor();
return color.a == 0.0 ? -0.5 : 0.5;
}
float getStippleAlpha(float lineWidth) {
return getStippleColor().a;
}
vec4 blendStipple(vec4 color, float stippleAlpha) {
vec4 stippleColor = getStippleColor();
int mixMode  = 1;
vec3 col = mixExternalColor(color.rgb, vec3(1.0), stippleColor.rgb, mixMode);
float opacity = mixExternalOpacity(color.a, 1.0, stippleColor.a, mixMode);
return vec4(col, opacity);
}`)):s.code.add(p`
    float getStippleSDF(out bool isClamped) {
      float stippleDistanceClamped = noPerspectiveRead(clamp(vStippleDistance, vStippleDistanceLimits.x, vStippleDistanceLimits.y));
      float lineSizeInv = noPerspectiveRead(vLineSizeInv);

      vec2 aaCorrectedLimits = vStippleDistanceLimits + vec2(1.0, -1.0) / gl_FragCoord.w;
      isClamped = vStippleDistance < aaCorrectedLimits.x || vStippleDistance > aaCorrectedLimits.y;

      float u = stippleDistanceClamped * stipplePatternPixelSizeInv * lineSizeInv;
      u = fract(u);

      float sdf = texture(stipplePatternTexture, vec2(u, 0.5)).r;

      return (sdf - 0.5) * vStipplePatternStretch + 0.5;
    }

    float getStippleSDF() {
      bool ignored;
      return getStippleSDF(ignored);
    }

    float getStippleAlpha(float lineWidth) {
      bool isClamped;
      float stippleSDF = getStippleSDF(isClamped);
      float antiAliasedResult = clamp(stippleSDF * lineWidth + 0.5, 0.0, 1.0);
      return isClamped ? floor(antiAliasedResult + 0.5) : antiAliasedResult;
    }

    vec4 blendStipple(vec4 color, float stippleAlpha) {
      return ${e.stippleOffColorEnabled?"mix(color, stippleOffColor, stippleAlpha)":"vec4(color.rgb, color.a * stippleAlpha)"};
    }
  `),s.code.add(p`
    void discardByStippleAlpha(float stippleAlpha, float threshold) {
     ${R(!e.stippleOffColorEnabled,"if (stippleAlpha < threshold) { discard; }")}
    }
  `)}function _a(a){const e=a.stipplePattern;return Pa(e)?e.length:e?Vo(e)/e.pixelRatio:1}const Lo=.4,Oa=64,Mo=Oa/2,jo=Mo/5,Wo=Oa/jo,ll=.25;function Io(a,e){const t=a.vertex,i=e.hasScreenSizePerspective;lt(t),t.uniforms.get("markerScale")==null&&t.constants.add("markerScale","float",1),t.constants.add("markerSizePerLineWidth","float",Wo).code.add(p`
  float getLineWidth(${R(i,"vec3 pos")}) {
     return max(getSize(${R(i,"pos")}), 1.0) * pixelRatio;
  }

  float getScreenMarkerSize(float lineWidth) {
    return markerScale * markerSizePerLineWidth * lineWidth;
  }
  `),e.space===2&&(t.constants.add("maxSegmentLengthFraction","float",.45),t.uniforms.add(new Ge("perRenderPixelRatio",s=>s.camera.perRenderPixelRatio)),t.code.add(p`
  bool areWorldMarkersHidden(vec3 pos, vec3 other) {
    vec3 midPoint = mix(pos, other, 0.5);
    float distanceToCamera = length(midPoint);
    float screenToWorldRatio = perRenderPixelRatio * distanceToCamera * 0.5;
    float worldMarkerSize = getScreenMarkerSize(getLineWidth(${R(i,"pos")})) * screenToWorldRatio;
    float segmentLen = length(pos - other);
    return worldMarkerSize > maxSegmentLengthFraction * segmentLen;
  }

  float getWorldMarkerSize(vec3 pos) {
    float distanceToCamera = length(pos);
    float screenToWorldRatio = perRenderPixelRatio * distanceToCamera * 0.5;
    return getScreenMarkerSize(getLineWidth(${R(i,"pos")})) * screenToWorldRatio;
  }
  `))}const za=p`vec4(0.0, 0.0, 2.0, 1.0)`,Uo=Ze(1),ko=Ze(1);function Bo(a,e){const{hasAnimation:t,animation:i}=e;if(!t)return;const{attributes:s,varyings:o,vertex:n,fragment:l}=a;s.add("timeStamps","vec4"),o.add("vTimeStamp","float"),o.add("vFirstTime","float"),o.add("vLastTime","float"),o.add("vTransitionType","float"),n.main.add(p`vTimeStamp = timeStamps.x;
vFirstTime = timeStamps.y;
vLastTime = timeStamps.z;
vTransitionType = timeStamps.w;`),i===3&&l.constants.add("decayRate","float",2.3),l.code.add(p`
    float getTrailOpacity(float x) {
      if (x < 0.0) {
        return 0.0;
      }

      ${No(i)}
    }`),l.uniforms.add(new re("timeElapsed",r=>r.timeElapsed),new re("trailLength",r=>r.trailLength),new re("speed",r=>r.animationSpeed),new Ht("startEndTime",r=>qe(Ho,r.startTime,r.endTime))),l.constants.add("fadeInTime","float",ko),l.constants.add("fadeOutTime","float",Uo),l.constants.add("incomingTransition","int",0),l.constants.add("outgoingTransition","int",2),l.code.add(p`float fadeIn(float x) {
return smoothstep(0.0, fadeInTime, x);
}
float fadeOut(float x) {
return isinf(fadeOutTime) ? 1.0 : smoothstep(fadeOutTime, 0.0, x);
}
void updateAlphaIf(inout float alpha, bool condition, float newAlpha) {
alpha = condition ? min(alpha, newAlpha) : alpha;
}
vec4 animate(vec4 color) {
float startTime = startEndTime[0];
float endTime = startEndTime[1];
float totalTime = vLastTime - vFirstTime;
float actualFadeOutTime = min(fadeOutTime * speed, trailLength);
float longStreamlineThreshold = (fadeInTime + 1.0) * speed + actualFadeOutTime;
bool longStreamline = totalTime > longStreamlineThreshold;
float totalTimeWithFadeOut = longStreamline && actualFadeOutTime != trailLength ? totalTime : totalTime + actualFadeOutTime;
float fadeOutStartTime = longStreamline ? totalTime - actualFadeOutTime : totalTime;
float originTime =  -vFirstTime;
float actualEndTime = int(vTransitionType) == outgoingTransition ? min(endTime, startTime + vLastTime / speed) : endTime;
vec4 animatedColor = color;
if (speed == 0.0) {
float alpha = getTrailOpacity((totalTimeWithFadeOut - (vTimeStamp - vFirstTime)) / trailLength);
updateAlphaIf(alpha, !isinf(actualEndTime), fadeOut(timeElapsed - actualEndTime));
updateAlphaIf(alpha, true, fadeIn(timeElapsed - startTime));
animatedColor.a *= alpha;
return animatedColor;
}
float relativeStartTime = mod(startTime, totalTimeWithFadeOut);
float shiftedTimeElapsed = timeElapsed - relativeStartTime + originTime;
float headRelativeToFirst = mod(shiftedTimeElapsed * speed, totalTimeWithFadeOut);
float vRelativeToHead = headRelativeToFirst - originTime - vTimeStamp;
float vAbsoluteTime = timeElapsed - vRelativeToHead / speed;
if (startTime > timeElapsed) {
return vec4(0.0);
}
float alpha = getTrailOpacity(vRelativeToHead / trailLength);
updateAlphaIf(alpha, true, fadeIn(timeElapsed - startTime));
updateAlphaIf(alpha, !isinf(actualEndTime), fadeOut(timeElapsed - actualEndTime));
updateAlphaIf(alpha, int(vTransitionType) != incomingTransition, step(startTime, vAbsoluteTime));
updateAlphaIf(alpha, headRelativeToFirst > fadeOutStartTime, fadeOut((headRelativeToFirst - fadeOutStartTime) / speed));
alpha *= fadeIn(vTimeStamp - vFirstTime);
animatedColor.a *= alpha;
return animatedColor;
}`)}function No(a){switch(a){case 2:return"return x >= 0.0 && x <= 1.0 ? 1.0 : 0.0;";case 3:return`float cutOff = exp(-decayRate);
        return (exp(-decayRate * x) - cutOff) / (1.0 - cutOff);`;default:return"return 1.0;"}}const Ho=Je(),at=1;function Ca(a){const e=new wa,{attributes:t,varyings:i,vertex:s,fragment:o}=e,{applyMarkerOffset:n,draped:l,output:r,capType:d,stippleEnabled:c,falloffEnabled:u,roundJoins:x,wireframe:g,innerColorEnabled:y,hasAnimation:S,hasScreenSizePerspective:f,worldSizedImagePattern:b}=a;o.include(rs),e.include(Ao,a),e.include(Fo,a),e.include(aa,a),e.include(sa,a),e.include(Bo,a);const w=n&&!l;w&&(s.uniforms.add(new re("markerScale",v=>v.markerScale)),e.include(Io,{space:2,hasScreenSizePerspective:f})),oa(s,a),s.uniforms.add(new ls("inverseProjectionMatrix",v=>v.camera.inverseProjectionMatrix),new cs("nearFar",v=>v.camera.nearFar),new re("miterLimit",v=>v.join!=="miter"?0:v.miterLimit),new Ct("viewport",v=>v.camera.fullViewport)),s.constants.add("LARGE_HALF_FLOAT","float",65500),t.add("position","vec3"),t.add("previousDelta","vec4"),t.add("nextDelta","vec4"),t.add("lineParameters","vec2"),t.add("u0","float"),i.add("vColor","vec4"),i.add("vpos","vec3",{invariant:!0}),i.add("vLineDistance","float"),i.add("vLineWidth","float");const m=c;m&&i.add("vLineSizeInv","float");const _=d===2,h=c&&_,P=u||h;P&&i.add("vLineDistanceNorm","float"),_&&(i.add("vSegmentSDF","float"),i.add("vReverseSegmentSDF","float")),s.code.add(p`vec2 perpendicular(vec2 v) {
return vec2(v.y, -v.x);
}
float interp(float ncp, vec4 a, vec4 b) {
return (-ncp - a.z) / (b.z - a.z);
}
vec2 rotate(vec2 v, float a) {
float s = sin(a);
float c = cos(a);
mat2 m = mat2(c, -s, s, c);
return m * v;
}`),s.code.add(p`vec4 projectAndScale(vec4 pos) {
vec4 posNdc = proj * pos;
posNdc.xy *= viewport.zw / posNdc.w;
return posNdc;
}`),s.code.add(p`void clip(
inout vec4 pos,
inout vec4 prev,
inout vec4 next,
bool isStartVertex
) {
float vnp = nearFar[0] * 0.99;
if (pos.z > -nearFar[0]) {
if (!isStartVertex) {
if (prev.z < -nearFar[0]) {
pos = mix(prev, pos, interp(vnp, prev, pos));
next = pos;
} else {
pos = vec4(0.0, 0.0, 0.0, 1.0);
}
} else {
if (next.z < -nearFar[0]) {
pos = mix(pos, next, interp(vnp, pos, next));
prev = pos;
} else {
pos = vec4(0.0, 0.0, 0.0, 1.0);
}
}
} else {
if (prev.z > -nearFar[0]) {
prev = mix(pos, prev, interp(vnp, pos, prev));
}
if (next.z > -nearFar[0]) {
next = mix(next, pos, interp(vnp, next, pos));
}
}
}`),lt(s),s.constants.add("aaWidth","float",c?0:1).main.add(p`
    // unpack values from vertex type
    bool isStartVertex = abs(abs(lineParameters.y) - 3.0) == 1.0;
    vec3 prevPosition = position + previousDelta.xyz * previousDelta.w;
    vec3 nextPosition = position + nextDelta.xyz * nextDelta.w;

    float coverage = 1.0;

    // Check for special value of lineParameters.y which is used by the Renderer when graphics are removed before the
    // VBO is recompacted. If this is the case, then we just project outside of clip space.
    if (lineParameters.y == 0.0) {
      gl_Position = ${za};
    }
    else {
      vec4 pos  = view * vec4(position, 1.0);
      vec4 prev = view * vec4(prevPosition, 1.0);
      vec4 next = view * vec4(nextPosition, 1.0);

      bool isJoin = abs(lineParameters.y) < 3.0;
  `),w&&s.main.add(p`vec4 other = isStartVertex ? next : prev;
bool markersHidden = areWorldMarkersHidden(pos.xyz, other.xyz);
if (!isJoin && !markersHidden) {
pos.xyz += normalize(other.xyz - pos.xyz) * getWorldMarkerSize(pos.xyz) * 0.5;
}`),e.include(To),s.main.add(p`
      clip(pos, prev, next, isStartVertex);

      vec3 clippedPos = pos.xyz;
      vec3 clippedCenter = mix(pos.xyz, isStartVertex ? next.xyz : prev.xyz, 0.5);

      forwardViewPosDepth(pos.xyz);

      pos = projectAndScale(pos);
      next = projectAndScale(next);
      prev = projectAndScale(prev);

      vec2 left = (pos.xy - prev.xy);
      vec2 right = (next.xy - pos.xy);

      float leftLen = length(left);
      float rightLen = length(right);

      float lineSize = getSize(${R(f,"clippedPos")});
      ${R(c&&f,"float patternLineSize = getSize(clippedCenter);")}
      ${R(c&&!f,"float patternLineSize = lineSize;")}

      ${R(b,p`
          lineSize += aaWidth;
          float lineWidth = lineSize * pixelRatio * worldToScreenRatio;
          if (lineWidth < 1.0) {
            coverage = lineWidth;
            lineWidth = 1.0;
          }
        `,p`
          if (lineSize < 1.0) {
            coverage = lineSize; // convert sub-pixel coverage to alpha
            lineSize = 1.0;
          }

          lineSize += aaWidth;
          float lineWidth = lineSize * pixelRatio;
        `)}

      vLineWidth = noPerspectiveWrite(lineWidth, pos.w);
      ${m?p`vLineSizeInv = noPerspectiveWrite(1.0 / lineSize, pos.w);`:""}
  `),(c||_)&&s.main.add(p`
      float isEndVertex = float(!isStartVertex);
      vec2 segmentOrigin = mix(pos.xy, prev.xy, isEndVertex);
      vec2 segment = mix(right, left, isEndVertex);
      ${_?p`vec2 segmentEnd = mix(next.xy, pos.xy, isEndVertex);`:""}
    `),s.main.add(p`left = (leftLen > 0.001) ? left/leftLen : vec2(0.0, 0.0);
right = (rightLen > 0.001) ? right/rightLen : vec2(0.0, 0.0);
vec2 capDisplacementDir = vec2(0, 0);
vec2 joinDisplacementDir = vec2(0, 0);
float displacementLen = lineWidth;
if (isJoin) {
bool isOutside = (left.x * right.y - left.y * right.x) * lineParameters.y > 0.0;
joinDisplacementDir = normalize(left + right);
joinDisplacementDir = perpendicular(joinDisplacementDir);
if (leftLen > 0.001 && rightLen > 0.001) {
float nDotSeg = dot(joinDisplacementDir, left);
displacementLen /= length(nDotSeg * left - joinDisplacementDir);
if (!isOutside) {
displacementLen = min(displacementLen, min(leftLen, rightLen)/abs(nDotSeg));
}
}
float subdivisionFactor = lineParameters.x;
if (isOutside && (displacementLen > miterLimit * lineWidth)) {`),x?s.main.add(p`
        vec2 startDir = leftLen < 0.001 ? right : left;
        startDir = perpendicular(startDir);

        vec2 endDir = rightLen < 0.001 ? left : right;
        endDir = perpendicular(endDir);

        float factor = ${c?p`min(1.0, subdivisionFactor * ${p.float((at+2)/(at+1))})`:p`subdivisionFactor`};

        float rotationAngle = acos(clamp(dot(startDir, endDir), -1.0, 1.0));
        joinDisplacementDir = rotate(startDir, -sign(lineParameters.y) * factor * rotationAngle);
      `):s.main.add(p`if (leftLen < 0.001) {
joinDisplacementDir = right;
}
else if (rightLen < 0.001) {
joinDisplacementDir = left;
}
else {
joinDisplacementDir = (isStartVertex || subdivisionFactor > 0.0) ? right : left;
}
joinDisplacementDir = perpendicular(joinDisplacementDir);`);const O=d!==0;return s.main.add(p`
        displacementLen = lineWidth;
      }
    } else {
      // CAP handling ---------------------------------------------------
      joinDisplacementDir = isStartVertex ? right : left;
      joinDisplacementDir = perpendicular(joinDisplacementDir);

      ${O?p`capDisplacementDir = isStartVertex ? -right : left;`:""}
    }
  `),s.main.add(p`
    // Displacement (in pixels) caused by join/or cap
    vec2 dpos = joinDisplacementDir * sign(lineParameters.y) * displacementLen + capDisplacementDir * displacementLen;
    float lineDistNorm = noPerspectiveWrite(sign(lineParameters.y), pos.w);

    vLineDistance = lineWidth * lineDistNorm;
    ${P?p`vLineDistanceNorm = lineDistNorm;`:""}

    pos.xy += dpos;
  `),_&&s.main.add(p`vec2 segmentDir = normalize(segment);
vSegmentSDF = noPerspectiveWrite((isJoin && isStartVertex) ? LARGE_HALF_FLOAT : (dot(pos.xy - segmentOrigin, segmentDir)), pos.w);
vReverseSegmentSDF = noPerspectiveWrite((isJoin && !isStartVertex) ? LARGE_HALF_FLOAT : (dot(pos.xy - segmentEnd, -segmentDir)), pos.w);`),c&&(l?s.uniforms.add(new Ge("worldToScreenRatio",v=>1/v.screenToPCSRatio)):s.main.add(p`vec3 segmentCenter = mix((nextPosition + position) * 0.5, (position + prevPosition) * 0.5, isEndVertex);
float worldToScreenRatio = computeWorldToScreenRatio(segmentCenter);`),s.main.add(p`float segmentLengthScreenDouble = length(segment);
float segmentLengthScreen = segmentLengthScreenDouble * 0.5;
float discreteWorldToScreenRatio = discretizeWorldToScreenRatio(worldToScreenRatio);
float segmentLengthRender = length(mix(nextPosition - position, position - prevPosition, isEndVertex));
vStipplePatternStretch = worldToScreenRatio / discreteWorldToScreenRatio;`),l?s.main.add(p`float segmentLengthPseudoScreen = segmentLengthScreen / pixelRatio * discreteWorldToScreenRatio / worldToScreenRatio;
float startPseudoScreen = u0 * discreteWorldToScreenRatio - mix(0.0, segmentLengthPseudoScreen, isEndVertex);`):s.main.add(p`float startPseudoScreen = mix(u0, u0 - segmentLengthRender, isEndVertex) * discreteWorldToScreenRatio;
float segmentLengthPseudoScreen = segmentLengthRender * discreteWorldToScreenRatio;`),s.uniforms.add(new re("stipplePatternPixelSize",v=>_a(v))),s.main.add(p`
      float patternLength = patternLineSize * stipplePatternPixelSize;

      ${R(b,p`
          float uu = mix(u0, u0 - segmentLengthRender, isEndVertex);
          vStippleDistanceLimits = vec2(uu, uu + segmentLengthRender);
          vStipplePatternStretch = 1.0;

          // The v-coordinate used in case of an image pattern.
          bool isLeft = sign(lineParameters.y) < 0.0;
          vStippleV = isLeft ? 0.0 : 1.0;
        `,p`
          // Compute the coordinates at both start and end of the line segment, because we need both to clamp to in the
          // fragment shader
          vStippleDistanceLimits = computeStippleDistanceLimits(startPseudoScreen, segmentLengthPseudoScreen, segmentLengthScreen, patternLength);
        `)}

      vStippleDistance = mix(vStippleDistanceLimits.x, vStippleDistanceLimits.y, isEndVertex);

      // Adjust the coordinate to the displaced position (the pattern is shortened/overextended on the in/outside of
      // joins)
      if (segmentLengthScreenDouble >= 0.001) {
        // Project the actual vertex position onto the line segment. Note that the resulting factor is within [0..1]
        // at the original vertex positions, and slightly outside of that range at the displaced positions
        vec2 stippleDisplacement = pos.xy - segmentOrigin;
        float stippleDisplacementFactor = dot(segment, stippleDisplacement) / (segmentLengthScreenDouble * segmentLengthScreenDouble);

        // Apply this offset to the actual vertex coordinate (can be screen or pseudo-screen space)
        vStippleDistance += (stippleDisplacementFactor - isEndVertex) * (vStippleDistanceLimits.y - vStippleDistanceLimits.x);
      }

      // Cancel out perspective correct interpolation because we want this length the really represent the screen
      // distance
      vStippleDistanceLimits = noPerspectiveWrite(vStippleDistanceLimits, pos.w);
      vStippleDistance = noPerspectiveWrite(vStippleDistance, pos.w);

      // Disable stipple distance limits on caps
      vStippleDistanceLimits = isJoin ?
                                 vStippleDistanceLimits :
                                 isStartVertex ?
                                  vec2(-1e34, vStippleDistanceLimits.y) :
                                  vec2(vStippleDistanceLimits.x, 1e34);
    `)),s.main.add(p`
      // Convert back into NDC
      pos.xy = (pos.xy / viewport.zw) * pos.w;

      vColor = getColor();
      vColor.a = noPerspectiveWrite(vColor.a * coverage, pos.w);

      ${g&&!l?"pos.z -= 0.001 * pos.w;":""}

      // transform final position to camera space for slicing
      vpos = (inverseProjectionMatrix * pos).xyz;
      gl_Position = pos;
      forwardObjectAndLayerIdColor();
    }`),e.fragment.include(ds,a),e.include(ps,a),o.include(na),o.main.add(p`discardBySlice(vpos);
discardByTerrainDepth();`),e.include(Xt),o.main.add(p`
    float lineWidth = noPerspectiveRead(vLineWidth);
    float lineDistance = noPerspectiveRead(vLineDistance);
    ${R(P,p`float lineDistanceNorm = noPerspectiveRead(vLineDistanceNorm);`)}
  `),g?o.main.add(p`vec4 finalColor = vec4(1.0, 0.0, 1.0, 1.0);`):(_&&o.main.add(p`
        float sdf = noPerspectiveRead(min(vSegmentSDF, vReverseSegmentSDF));
        vec2 fragmentPosition = vec2(min(sdf, 0.0), lineDistance);

        float fragmentRadius = length(fragmentPosition);
        float fragmentCapSDF = (fragmentRadius - lineWidth) * 0.5; // Divide by 2 to transform from double pixel scale
        float capCoverage = clamp(0.5 - fragmentCapSDF, 0.0, 1.0);

        if (capCoverage < ${p.float(oe)}) {
          discard;
        }
      `),h?o.main.add(p`
      vec2 stipplePosition = vec2(
        min(getStippleSDF() * 2.0 - 1.0, 0.0),
        lineDistanceNorm
      );
      float stippleRadius = length(stipplePosition * lineWidth);
      float stippleCapSDF = (stippleRadius - lineWidth) * 0.5; // Divide by 2 to transform from double pixel scale
      float stippleCoverage = clamp(0.5 - stippleCapSDF, 0.0, 1.0);
      float stippleAlpha = step(${p.float(oe)}, stippleCoverage);
      `):o.main.add(p`float stippleAlpha = getStippleAlpha(lineWidth);`),r!==9&&o.main.add(p`discardByStippleAlpha(stippleAlpha, ${p.float(oe)});`),e.include(Xt),o.uniforms.add(new Ue("intrinsicColor",v=>v.color)).main.add(p`vec4 color = intrinsicColor * vColor;
color.a = noPerspectiveRead(color.a);`),y&&o.uniforms.add(new Ue("innerColor",v=>v.innerColor??v.color),new re("innerWidth",(v,E)=>v.innerWidth*E.camera.pixelRatio)).main.add(p`float distToInner = abs(lineDistance) - innerWidth;
float innerAA = clamp(0.5 - distToInner, 0.0, 1.0);
float innerAlpha = innerColor.a + color.a * (1.0 - innerColor.a);
color = mix(color, vec4(innerColor.rgb, innerAlpha), innerAA);`),o.main.add(p`vec4 finalColor = blendStipple(color, stippleAlpha);`),u&&(o.uniforms.add(new re("falloff",v=>v.falloff)),o.main.add(p`finalColor.a *= pow(max(0.0, 1.0 - abs(lineDistanceNorm)), falloff);`)),c||o.main.add(p`float featherStartDistance = max(lineWidth - 2.0, 0.0);
float value = abs(lineDistance);
float feather = (value - featherStartDistance) / (lineWidth - featherStartDistance);
finalColor.a *= 1.0 - clamp(feather, 0.0, 1.0);`),S&&o.main.add(p`
        finalColor = animate(finalColor);

        ${R(r!==9,p`
            if (finalColor.a <= ${p.float(oe)}) {
              discard;
            }`)}
      `)),o.main.add(p`outputColorHighlightOLID(applySlice(finalColor, vpos), finalColor.rgb);`),e}const Go=Object.freeze(Object.defineProperty({__proto__:null,build:Ca,ribbonlineNumRoundJoinSubdivisions:at},Symbol.toStringTag,{value:"Module"}));let Yt=class extends ra{constructor(e,t){super(e,t,Jt(Aa(t))),this.shader=new la(Go,()=>ba(()=>Promise.resolve().then(()=>hr),void 0,import.meta.url)),this.primitiveType=t.wireframe?zt.LINES:zt.TRIANGLE_STRIP}_makePipelineState(e,t){const{oitPass:i,output:s,hasEmission:o,hasOccludees:n,hasPolygonOffset:l}=e,r=i===0,d=i===2;return Ke({blending:Fe(s)?da(i):null,depthTest:ms(i),depthWrite:hs(e),drawBuffers:ft(s,ca(i,o)),colorWrite:yt,stencilWrite:n?hi:null,stencilTest:n?t?fi:fs:null,polygonOffset:r||d?l?Ri:null:us})}initializePipeline(e){if(e.occluder){const t=e.hasPolygonOffset?Ri:null,{output:i,hasOccludees:s}=e;this._occluderPipelineTransparent=Ke({blending:Oi,polygonOffset:t,depthTest:mi,depthWrite:null,colorWrite:yt,stencilWrite:null,stencilTest:s?vs:null,drawBuffers:ft(i)}),this._occluderPipelineOpaque=Ke({blending:Oi,polygonOffset:t,depthTest:s?mi:vi,depthWrite:null,colorWrite:yt,stencilWrite:s?Ss:null,stencilTest:s?gs:null,drawBuffers:ft(i)}),this._occluderPipelineMaskWrite=Ke({blending:null,polygonOffset:t,depthTest:vi,depthWrite:null,colorWrite:null,stencilWrite:s?hi:null,stencilTest:s?fi:null,drawBuffers:ft(i)})}return this._occludeePipeline=this._makePipelineState(e,!0),this._makePipelineState(e,!1)}getPipeline(e,t){if(t)return this._occludeePipeline;switch(e.occluder){case 12:return this._occluderPipelineTransparent??super.getPipeline(e);case 11:return this._occluderPipelineOpaque??super.getPipeline(e);default:e.occluder;case void 0:case null:return this._occluderPipelineMaskWrite??super.getPipeline(e)}}};Yt=A([Ki("esri.views.3d.webgl-engine.shaders.RibbonLineTechnique")],Yt);const Ri={factor:0,units:-4};function Aa(a){const e=si().vec3f("position").vec4f16("previousDelta").vec4f16("nextDelta").f32("u0").vec2f16("lineParameters");return a.hasVVColor?e.f32("colorFeatureAttribute"):e.vec4u8("color",{glNormalized:!0}),a.hasVVSize?e.f32("sizeFeatureAttribute"):e.f32("size"),a.hasVVOpacity&&e.f32("opacityFeatureAttribute"),ii()&&e.vec4u8("olidColor"),a.hasAnimation&&e.vec4f16("timeStamps"),e}let j=class extends pa{constructor(e){super(),this.spherical=e,this.capType=0,this.emissionSource=0,this.animation=2,this.hasPolygonOffset=!1,this.writeDepth=!1,this.draped=!1,this.stippleEnabled=!1,this.stippleOffColorEnabled=!1,this.stipplePreferContinuous=!0,this.roundJoins=!1,this.applyMarkerOffset=!1,this.hasVVSize=!1,this.hasVVColor=!1,this.hasVVOpacity=!1,this.falloffEnabled=!1,this.innerColorEnabled=!1,this.hasOccludees=!1,this.occluder=!1,this.terrainDepthTest=!1,this.cullAboveTerrain=!1,this.wireframe=!1,this.discardInvisibleFragments=!1,this.hasScreenSizePerspective=!1,this.worldSizedImagePattern=!1,this.textureCoordinateType=0,this.occlusionPass=!1,this.hasVVInstancing=!1,this.hasSliceTranslatedView=!0,this.overlayEnabled=!1,this.snowCover=!1}get hasAnimation(){return this.animation!==0}};A([D({count:3})],j.prototype,"capType",void 0),A([D({count:8})],j.prototype,"emissionSource",void 0),A([D({count:4})],j.prototype,"animation",void 0),A([D()],j.prototype,"hasPolygonOffset",void 0),A([D()],j.prototype,"writeDepth",void 0),A([D()],j.prototype,"draped",void 0),A([D()],j.prototype,"stippleEnabled",void 0),A([D()],j.prototype,"stippleOffColorEnabled",void 0),A([D()],j.prototype,"stipplePreferContinuous",void 0),A([D()],j.prototype,"roundJoins",void 0),A([D()],j.prototype,"applyMarkerOffset",void 0),A([D()],j.prototype,"hasVVSize",void 0),A([D()],j.prototype,"hasVVColor",void 0),A([D()],j.prototype,"hasVVOpacity",void 0),A([D()],j.prototype,"falloffEnabled",void 0),A([D()],j.prototype,"innerColorEnabled",void 0),A([D()],j.prototype,"hasOccludees",void 0),A([D()],j.prototype,"occluder",void 0),A([D()],j.prototype,"terrainDepthTest",void 0),A([D()],j.prototype,"cullAboveTerrain",void 0),A([D()],j.prototype,"wireframe",void 0),A([D()],j.prototype,"discardInvisibleFragments",void 0),A([D()],j.prototype,"hasScreenSizePerspective",void 0),A([D()],j.prototype,"worldSizedImagePattern",void 0);let qo=class extends ua{constructor(e,t){super(e,Xo),this.produces=new Map([[2,i=>bs(i)||Fe(i)&&this.parameters.renderOccluded===8],[3,i=>xs(i)],[11,i=>gi(i)&&this.parameters.renderOccluded===8],[12,i=>gi(i)&&this.parameters.renderOccluded===8],[4,i=>Fe(i)&&this.parameters.writeDepth&&this.parameters.renderOccluded!==8],[9,i=>Fe(i)&&!this.parameters.writeDepth&&this.parameters.renderOccluded!==8],[20,i=>ys(i)]]),this._configuration=new j(t)}getConfiguration(e,t){super.getConfiguration(e,t,this._configuration);const i=t.slot===20,s=this.parameters.stipplePattern!=null&&this.parameters.stippleTexture!=null&&e!==8,o=s&&i&&this.parameters.isImagePattern();return this._configuration.draped=i,this._configuration.stippleEnabled=s,this._configuration.stippleOffColorEnabled=s&&this.parameters.stippleOffColor!=null,this._configuration.stipplePreferContinuous=s&&this.parameters.stipplePreferContinuous,this._configuration.hasSlicePlane=this.parameters.hasSlicePlane,this._configuration.roundJoins=this.parameters.join==="round",this._configuration.capType=this.parameters.cap,this._configuration.applyMarkerOffset=this.parameters.markerParameters!=null&&Qo(this.parameters.markerParameters),this._configuration.hasPolygonOffset=this.parameters.hasPolygonOffset,this._configuration.writeDepth=this.parameters.writeDepth,this._configuration.hasVVSize=this.parameters.hasVVSize,this._configuration.hasVVColor=this.parameters.hasVVColor,this._configuration.hasVVOpacity=this.parameters.hasVVOpacity,this._configuration.innerColorEnabled=this.parameters.innerWidth>0&&this.parameters.innerColor!=null,this._configuration.falloffEnabled=this.parameters.falloff>0,this._configuration.hasOccludees=t.hasOccludees,this._configuration.occluder=this.parameters.renderOccluded===8,this._configuration.terrainDepthTest=t.terrainDepthTest&&Fe(e),this._configuration.cullAboveTerrain=t.cullAboveTerrain,this._configuration.wireframe=this.parameters.wireframe,this._configuration.animation=this.parameters.animation,this._configuration.emissionSource=this.hasEmissions?1:0,this._configuration.hasScreenSizePerspective=!!this.parameters.screenSizePerspective&&!o,this._configuration.worldSizedImagePattern=o,this._configuration}get visible(){return this.parameters.color[3]>=oe||this.parameters.stipplePattern!=null&&(this.parameters.stippleOffColor?.[3]??0)>oe}setParameters(e,t){e.animation=this.parameters.animation,super.setParameters(e,t)}intersectDraped({attributes:e,screenToWorldRatio:t},i,s,o,n){if(!i.options.selectionMode)return;const l=e.get("size");let r=this.parameters.width;if(this.parameters.vvSize){const f=e.get("sizeFeatureAttribute").data[0];Number.isNaN(f)?r*=this.parameters.vvSize.fallback[0]:r*=bt(this.parameters.vvSize.offset[0]+f*this.parameters.vvSize.factor[0],this.parameters.vvSize.minSize[0],this.parameters.vvSize.maxSize[0])}else l&&(r*=l.data[0]);const d=s[0],c=s[1],u=(r/2+4)*t;let x=Number.MAX_VALUE,g=0;const y=e.get("position").data,S=Qt(this.parameters,e)?y.length-2:y.length-5;for(let f=0;f<S;f+=3){const b=y[f],w=y[f+1],m=(f+3)%y.length,_=d-b,h=c-w,P=y[m]-b,O=y[m+1]-w,v=bt((P*_+O*h)/(P*P+O*O),0,1),E=P*v-_,$=O*v-h,L=E*E+$*$;L<x&&(x=L,g=f/3)}x<u*u&&o(n.distance,n.normal,g)}intersect(e,t,i,s,o,n){const{options:l,camera:r,rayBegin:d,rayEnd:c}=i;if(!l.selectionMode||!e.visible||!r)return;if(!Xs(t))return void ga.getLogger("esri.views.3d.webgl-engine.materials.RibbonLineMaterial").error("intersection assumes a translation-only matrix");const u=e.attributes,x=u.get("position").data;let g=this.parameters.width;if(this.parameters.vvSize){const m=u.get("sizeFeatureAttribute").data[0];Number.isNaN(m)||(g*=bt(this.parameters.vvSize.offset[0]+m*this.parameters.vvSize.factor[0],this.parameters.vvSize.minSize[0],this.parameters.vvSize.maxSize[0]))}else u.has("size")&&(g*=u.get("size").data[0]);const y=Ko;Sa(y,i.point);const S=g*r.pixelRatio/2+4*r.pixelRatio;K(Ye[0],y[0]-S,y[1]+S,0),K(Ye[1],y[0]+S,y[1]+S,0),K(Ye[2],y[0]+S,y[1]-S,0),K(Ye[3],y[0]-S,y[1]-S,0);for(let m=0;m<4;m++)if(!r.unprojectFromRenderScreen(Ye[m],Oe[m]))return;mt(r.eye,Oe[0],Oe[1],Vt),mt(r.eye,Oe[1],Oe[2],Rt),mt(r.eye,Oe[2],Oe[3],Et),mt(r.eye,Oe[3],Oe[0],Ft);let f=Number.MAX_VALUE,b=0;const w=Qt(this.parameters,u)?x.length-2:x.length-5;for(let m=0;m<w;m+=3){te[0]=x[m]+t[12],te[1]=x[m+1]+t[13],te[2]=x[m+2]+t[14];const _=(m+3)%x.length;if(ie[0]=x[_]+t[12],ie[1]=x[_+1]+t[13],ie[2]=x[_+2]+t[14],$e(Vt,te)<0&&$e(Vt,ie)<0||$e(Rt,te)<0&&$e(Rt,ie)<0||$e(Et,te)<0&&$e(Et,ie)<0||$e(Ft,te)<0&&$e(Ft,ie)<0)continue;const h=r.projectToRenderScreen(te,Zo),P=r.projectToRenderScreen(ie,en);if(h==null||P==null)continue;if(h[2]<0&&P[2]>0){se(Pe,te,ie);const v=r.frustum,E=-$e(v[4],te)/et(Pe,_i(v[4]));if(q(Pe,Pe,E),Y(te,te,Pe),!r.projectToRenderScreen(te,h))continue}else if(h[2]>0&&P[2]<0){se(Pe,ie,te);const v=r.frustum,E=-$e(v[4],ie)/et(Pe,_i(v[4]));if(q(Pe,Pe,E),Y(ie,ie,Pe),!r.projectToRenderScreen(ie,P))continue}else if(h[2]<0&&P[2]<0)continue;h[2]=0,P[2]=0;const O=Gs(Tt(h,P,Li),y);O<f&&(f=O,B(Ei,te),B(Fi,ie),b=m/3)}if(f<S*S){let m=Number.MAX_VALUE;if(qs(Tt(Ei,Fi,Li),Tt(d,c,tn),De)){se(De,De,d);const _=tt(De);q(De,De,1/_),m=_/nt(d,c)}n(m,De,b)}}get hasEmissions(){return this.parameters.emissiveStrength>0}createBufferWriter(){return new Yo(Aa(this.parameters),this.parameters)}createGLMaterial(e){return new Jo(e)}validateParameters(e){e.join!=="miter"&&(e.miterLimit=0),e.markerParameters!=null&&(e.markerScale=e.markerParameters.width/e.width)}update(e){return!!this.parameters.hasAnimation&&(this.setParameters({timeElapsed:qa(e.time)},!1),e.dt!==0)}};class Jo extends $s{constructor(){super(...arguments),this._stipplePattern=null}dispose(){super.dispose(),this._stippleTextures?.release(this._stipplePattern),this._stipplePattern=null}beginSlot(e){const{stipplePattern:t}=this._material.parameters;return this._stipplePattern!==t&&(this._material.setParameters({stippleTexture:this._stippleTextures.swap(t,this._stipplePattern)}),this._stipplePattern=t),this.getTechnique(Yt,e)}}let Xo=class extends ws{constructor(){super(...arguments),this._width=0,this.color=ea,this.join="miter",this.cap=0,this.miterLimit=5,this.writeDepth=!0,this.hasPolygonOffset=!1,this.stippleTexture=null,this.stipplePreferContinuous=!0,this.markerParameters=null,this.markerScale=1,this.hasSlicePlane=!1,this.vvFastUpdate=!1,this.isClosed=!1,this.falloff=0,this.innerWidth=0,this.wireframe=!1,this.timeElapsed=Ze(0),this.animation=0,this.animationSpeed=1,this.trailLength=1,this.startTime=Ze(0),this.endTime=Ze(1/0),this.emissiveStrength=0}get width(){return this.isImagePattern()?this.stipplePattern.width:this._width}set width(e){this._width=e}get transparent(){return this.color[3]<1||this.hasAnimation||this.stipplePattern!=null&&(this.stippleOffColor?.[3]??0)<1}get hasAnimation(){return this.animation!==0}isImagePattern(){return Pa(this.stipplePattern)&&this.stippleTexture!=null}},Yo=class{constructor(e,t){this.layout=e,this._parameters=t;const i=t.stipplePattern?1:0;switch(this._parameters.join){case"miter":case"bevel":this.numJoinSubdivisions=i;break;case"round":this.numJoinSubdivisions=at+i}}_isClosed(e){return Qt(this._parameters,e)}allocate(e){return this.layout.createBuffer(e)}elementCount(e){const i=e.get("position").indices.length/2+1,s=this._isClosed(e);let o=s?2:4;return o+=((s?i:i-1)-(s?0:1))*(2*this.numJoinSubdivisions+4),o+=2,this._parameters.wireframe&&(o=2+4*(o-2)),o}write(e,t,i,s,o,n){const l=this.layout,r=i.get("position"),d=r.indices,c=r.data.length/3,u=i.get("distanceToStart")?.data;d&&d.length!==2*(c-1)&&console.warn("RibbonLineMaterial does not support indices");const x=l.fields.has("sizeFeatureAttribute");let g=1,y=null;if(x){const F=i.get("sizeFeatureAttribute");F.data.length===1?g=F.data[0]:y=F.data}else g=i.get("size")?.data[0]??1;let S=[1,1,1,1],f=0,b=null;const w=l.fields.has("colorFeatureAttribute");if(w){const F=i.get("colorFeatureAttribute");F.data.length===1?f=F.data[0]:b=F.data}else S=i.get("color")?.data??S;const m=i.get("timeStamps")?.data,_=m&&l.fields.has("timeStamps"),h=l.fields.has("opacityFeatureAttribute");let P=0,O=null;if(h){const F=i.get("opacityFeatureAttribute");F.data.length===1?P=F.data[0]:O=F.data}const v=new Float32Array(o.buffer),E=va(o.buffer),$=new Uint8Array(o.buffer),L=l.stride/4;let z=n*L;const we=z;let N=0;const ve=u?(F,Se,Ae)=>N=u[Ae]:(F,Se,Ae)=>N+=nt(F,Se),de=v.BYTES_PER_ELEMENT/E.BYTES_PER_ELEMENT,Ce=4/de,C=ii(),J=(F,Se,Ae,ue,dt,Ua,pt,ka)=>{v[z++]=Se[0],v[z++]=Se[1],v[z++]=Se[2],Si(F,Se,E,z*de),z+=Ce,Si(Ae,Se,E,z*de),z+=Ce,v[z++]=ka;let _e=z*de;if(E[_e++]=dt,E[_e++]=Ua,z=Math.ceil(_e/de),w)v[z]=b?.[pt]??f;else{const le=Math.min(4*pt,S.length-4),ut=4*z;$[ut]=255*S[le],$[ut+1]=255*S[le+1],$[ut+2]=255*S[le+2],$[ut+3]=255*S[le+3]}if(z++,v[z++]=y?.[pt]??g,h&&(v[z++]=O?.[pt]??P),C){let le=4*z;s?($[le++]=s[0],$[le++]=s[1],$[le++]=s[2],$[le++]=s[3]):($[le++]=0,$[le++]=0,$[le++]=0,$[le++]=0),z=Math.ceil(.25*le)}_&&(_e=z*de,E[_e++]=ue[0],E[_e++]=ue[1],E[_e++]=ue[2],E[_e++]=ue[3],z=Math.ceil(_e/de))};z+=L,K(M,r.data[0],r.data[1],r.data[2]),_&&xt(ae,m[0],m[1],m[2],m[3]),e&&ne(M,M,e);const Z=this._isClosed(i);if(Z){const F=r.data.length-3;K(H,r.data[F],r.data[F+1],r.data[F+2]),e&&ne(H,H,e)}else K(I,r.data[3],r.data[4],r.data[5]),e&&ne(I,I,e),J(M,M,I,ae,1,-4,0,0),J(M,M,I,ae,1,4,0,0),B(H,M),B(M,I),_&&xt(ae,m[4],m[5],m[6],m[7]);const pe=Z?0:1,ge=Z?c:c-1;for(let F=pe;F<ge;F++){const Se=(F+1)%c*3;K(I,r.data[Se],r.data[Se+1],r.data[Se+2]),e&&ne(I,I,e),ve(H,M,F),J(H,M,I,ae,0,-1,F,N),J(H,M,I,ae,0,1,F,N);const Ae=this.numJoinSubdivisions;for(let ue=0;ue<Ae;++ue){const dt=(ue+1)/(Ae+1);J(H,M,I,ae,dt,-1,F,N),J(H,M,I,ae,dt,1,F,N)}if(J(H,M,I,ae,1,-2,F,N),J(H,M,I,ae,1,2,F,N),B(H,M),B(M,I),_){const ue=(F+1)%c*4;xt(ae,m[ue],m[ue+1],m[ue+2],m[ue+3])}}return Z?(K(I,r.data[3],r.data[4],r.data[5]),e&&ne(I,I,e),N=ve(H,M,ge),J(H,M,I,ae,0,-1,pe,N),J(H,M,I,ae,0,1,pe,N)):(N=ve(H,M,ge),J(H,M,M,ae,0,-5,ge,N),J(H,M,M,ae,0,5,ge,N)),Dt(v,we+L,v,we,L),z=Dt(v,z-L,v,z,L),this._parameters.wireframe&&this._addWireframeVertices(o,we,z,L),null}_addWireframeVertices(e,t,i,s){const o=new Float32Array(e.buffer,i*Float32Array.BYTES_PER_ELEMENT),n=new Float32Array(e.buffer,t*Float32Array.BYTES_PER_ELEMENT,i-t);let l=0;const r=d=>l=Dt(n,d,o,l,s);for(let d=0;d<n.length-1;d+=2*s)r(d),r(d+2*s),r(d+1*s),r(d+2*s),r(d+1*s),r(d+3*s)}};function Dt(a,e,t,i,s){for(let o=0;o<s;o++)t[i++]=a[e++];return i}function Qt(a,e){return a.isClosed?e.get("position").indices.length>2:!1}function Qo(a){return a.anchor===1&&a.hideOnShortSegments&&a.placement==="begin-end"&&a.worldSpace}const te=V(),ie=V(),Pe=V(),De=V(),Ko=V(),Zo=We(),en=We(),Ei=V(),Fi=V(),Li=ma(),tn=ma(),H=V(),M=V(),I=V(),ae=rt(),Ye=[We(),We(),We(),We()],Oe=[V(),V(),V(),V()],Vt=ct(),Rt=ct(),Et=ct(),Ft=ct();let hl=class{constructor(e){this._originSR=e,this._rootOriginId="root/"+Zt(),this._origins=new Map,this._objects=new Map,this._gridSize=5e5,this._baselineDistance=.5*this._gridSize;const t=this._baselineDistance*an;this._baselineObjectSize=t/sn}getOrigin(e){const t=this._origins.get(this._rootOriginId);if(t==null){const c=Ti(e[0]+Math.random()-.5,e[1]+Math.random()-.5,e[2]+Math.random()-.5,this._rootOriginId);return this._origins.set(this._rootOriginId,c),c}const i=this._gridSize,s=Math.round(e[0]/i),o=Math.round(e[1]/i),n=Math.round(e[2]/i),l=`${s}/${o}/${n}`;let r=this._origins.get(l);const d=.5*i;if(se(k,e,t.vec3),k[0]=Math.abs(k[0]),k[1]=Math.abs(k[1]),k[2]=Math.abs(k[2]),k[0]<d&&k[1]<d&&k[2]<d){if(r){const c=Math.max(...k);if(se(k,e,r.vec3),k[0]=Math.abs(k[0]),k[1]=Math.abs(k[1]),k[2]=Math.abs(k[2]),Math.max(...k)<c)return r}return t}return r||(r=Ti(s*i,o*i,n*i,l),this._origins.set(l,r)),r}needsOriginUpdate(e,t,i){const s=nt(e.vec3,t),o=Math.max(1,i/this._baselineObjectSize);return s>this._baselineDistance*o}_drawOriginBox(e,t=es(1,1,0,1)){const i=window.view,s=i.stage,o=t.toString();if(!this._objects.has(o)){this._material=new qo({width:2,color:t},!1);const g=new wo(s,{pickable:!1}),y=new So({castShadow:!1});g.add(y),this._objects.set(o,y)}const n=this._objects.get(o),l=[0,1,5,4,0,2,1,7,6,2,0,1,3,7,5,4,6,2,0],r=l.length,d=new Array(3*r),c=new Array,u=.5*this._gridSize;for(let g=0;g<r;g++)d[3*g]=e[0]+(1&l[g]?u:-u),d[3*g+1]=e[1]+(2&l[g]?u:-u),d[3*g+2]=e[2]+(4&l[g]?u:-u),g>0&&c.push(g-1,g);Bt(d,this._originSR,0,d,i.renderSpatialReference,0,r);const x=new me(this._material,[["position",new T(d,c,3,!0)]],null,2);n.addGeometry(x)}get test(){}};const k=V(),an=2**-23,sn=.05;function on(a,e=!1){return a<=Na?e?new Array(a).fill(0):new Array(a):va(a)}function vl(a,e,t=null){const i=[],s=e.mapPositions,o=nn(e,i),n=o.data,l=o.indices.length,r=oi(l);return rn(e,i,r),dn(e,i,r),ln(e,i,r),cn(e,i,o.indices,r),pn(e,i,o.indices,r),un(e,i),fn(e,i,o.indices,r),hn(e,i,n),new me(a,i,s,2,t)}function nn(a,e){const{attributeData:{position:t},removeDuplicateStartEnd:i}=a,s=mn(t)&&i,o=t.length/3-(s?1:0),n=new Array(2*(o-1)),l=s?t.slice(0,-3):t;let r=0;for(let c=0;c<o-1;c++)n[r++]=c,n[r++]=c+1;const d=new T(l,n,3,s);return e.push(["position",d]),d}function rn(a,e,t){if(a.attributeData.colorFeature!=null)return;const i=a.attributeData.color;e.push(["color",new T(i??ea,t,4)])}function ln(a,e,t){a.attributeData.normal&&e.push(["normal",new T(a.attributeData.normal,t,3)])}function cn(a,e,t,i){const s=a.attributeData.colorFeature;s!=null&&(typeof s=="number"?e.push(["colorFeatureAttribute",new T([s],i,1,!0)]):e.push(["colorFeatureAttribute",new T(s,t,1,!0)]))}function dn(a,e,t){a.attributeData.sizeFeature==null&&e.push(["size",new T([a.attributeData.size??1],t,1,!0)])}function pn(a,e,t,i){const s=a.attributeData.sizeFeature;s!=null&&(typeof s=="number"?e.push(["sizeFeatureAttribute",new T([s],i,1,!0)]):e.push(["sizeFeatureAttribute",new T(s,t,1,!0)]))}function un(a,e){const{attributeData:{position:t,timeStamps:i}}=a;if(!i)return;const s=t.length/3,o=new Array(2*(s-1));let n=0;for(let l=0;l<s-1;l++)o[n++]=l,o[n++]=l+1;e.push(["timeStamps",new T(i,o,Ee,!0)])}function fn(a,e,t,i){const s=a.attributeData.opacityFeature;s!=null&&(typeof s=="number"?e.push(["opacityFeatureAttribute",new T([s],i,1,!0)]):e.push(["opacityFeatureAttribute",new T(s,t,1,!0)]))}function hn(a,e,t){if(a.overlayInfo==null||a.overlayInfo.renderCoordsHelper.viewingMode!==1||!a.overlayInfo.spatialReference.isGeographic)return;const i=xa(t.length),s=ro(a.overlayInfo.spatialReference);for(let u=0;u<i.length;u+=3)ts(t,u,i,u,s);const o=t.length/3,n=be(o+1);let l=vn,r=gn,d=0,c=0;qe(l,i[c++],i[c++]),c++,n[0]=0;for(let u=1;u<o+1;++u)u===o&&(c=0),qe(r,i[c++],i[c++]),c++,d+=Zs(l,r),n[u]=d,[l,r]=[r,l];e.push(["distanceToStart",new T(n,e[0][1].indices,1,!0)])}function mn(a){const e=a.length;return a[0]===a[e-3]&&a[1]===a[e-2]&&a[2]===a[e-1]}const vn=Je(),gn=Je(),Ee=4;function Sn(a,e){const t=on(a.length*Ee),i=a[0],s=a[a.length-1];for(let o=0;o<a.length;o++)t[o*Ee]=a[o],t[o*Ee+1]=i,t[o*Ee+2]=s,t[o*Ee+3]=e+.5;return t}function Mi(a,e){const t=a[e],i=a[e+1],s=a[e+2];return Math.sqrt(t*t+i*i+s*s)}function bn(a,e){const t=a[e],i=a[e+1],s=a[e+2],o=1/Math.sqrt(t*t+i*i+s*s);a[e]*=o,a[e+1]*=o,a[e+2]*=o}function ji(a,e,t){a[e]*=t,a[e+1]*=t,a[e+2]*=t}function xn(a,e,t,i,s,o=e){(s=s||a)[o]=a[e]+t[i],s[o+1]=a[e+1]+t[i+1],s[o+2]=a[e+2]+t[i+2]}function yn(){return Wi??=wn(),Wi}function wn(){const t=new T([0,0,0,255,255,0,255,255],[0,1,2,3],2,!0);return new Ps([["uv0",t]])}let Wi=null;const Lt=[[-.5,-.5,.5],[.5,-.5,.5],[.5,.5,.5],[-.5,.5,.5],[-.5,-.5,-.5],[.5,-.5,-.5],[.5,.5,-.5],[-.5,.5,-.5]],$n=[0,0,1,-1,0,0,1,0,0,0,-1,0,0,1,0,0,0,-1],Pn=[0,0,1,0,1,1,0,1],_n=[0,1,2,2,3,0,4,0,3,3,7,4,1,5,6,6,2,1,1,0,4,4,5,1,3,2,6,6,7,3,5,4,7,7,6,5],Ta=new Array(36);for(let a=0;a<6;a++)for(let e=0;e<6;e++)Ta[6*a+e]=a;const Re=new Array(36);for(let a=0;a<6;a++)Re[6*a]=0,Re[6*a+1]=1,Re[6*a+2]=2,Re[6*a+3]=2,Re[6*a+4]=3,Re[6*a+5]=0;function gl(a,e){Array.isArray(e)||(e=[e,e,e]);const t=new Array(24);for(let i=0;i<8;i++)t[3*i]=Lt[i][0]*e[0],t[3*i+1]=Lt[i][1]*e[1],t[3*i+2]=Lt[i][2]*e[2];return new me(a,[["position",new T(t,_n,3,!0)],["normal",new T($n,Ta,3)],["uv0",new T(Pn,Re,2)]])}const Mt=[[-.5,0,-.5],[.5,0,-.5],[.5,0,.5],[-.5,0,.5],[0,-.5,0],[0,.5,0]],On=[0,1,-1,1,1,0,0,1,1,-1,1,0,0,-1,-1,1,-1,0,0,-1,1,-1,-1,0],zn=[5,1,0,5,2,1,5,3,2,5,0,3,4,0,1,4,1,2,4,2,3,4,3,0],Cn=[0,0,0,1,1,1,2,2,2,3,3,3,4,4,4,5,5,5,6,6,6,7,7,7];function Sl(a,e){Array.isArray(e)||(e=[e,e,e]);const t=new Array(18);for(let i=0;i<6;i++)t[3*i]=Mt[i][0]*e[0],t[3*i+1]=Mt[i][1]*e[1],t[3*i+2]=Mt[i][2]*e[2];return new me(a,[["position",new T(t,zn,3,!0)],["normal",new T(On,Cn,3)]])}const wt=U(-.5,0,-.5),$t=U(.5,0,-.5),Pt=U(0,0,.5),_t=U(0,.5,0),Le=ye(),Me=ye(),Be=ye(),Ne=ye(),He=ye();se(Le,wt,_t),se(Me,wt,$t),ze(Be,Le,Me),Q(Be,Be),se(Le,$t,_t),se(Me,$t,Pt),ze(Ne,Le,Me),Q(Ne,Ne),se(Le,Pt,_t),se(Me,Pt,wt),ze(He,Le,Me),Q(He,He);const jt=[wt,$t,Pt,_t],An=[0,-1,0,Be[0],Be[1],Be[2],Ne[0],Ne[1],Ne[2],He[0],He[1],He[2]],Tn=[0,1,2,3,1,0,3,2,1,3,0,2],Dn=[0,0,0,1,1,1,2,2,2,3,3,3];function bl(a,e){Array.isArray(e)||(e=[e,e,e]);const t=new Array(12);for(let i=0;i<4;i++)t[3*i]=jt[i][0]*e[0],t[3*i+1]=jt[i][1]*e[1],t[3*i+2]=jt[i][2]*e[2];return new me(a,[["position",new T(t,Tn,3,!0)],["normal",new T(An,Dn,3)]])}function xl(a,e,t,i,s={uv:!0}){const o=-Math.PI,n=2*Math.PI,l=-Math.PI/2,r=Math.PI,d=Math.max(3,Math.floor(t)),c=Math.max(2,Math.floor(i)),u=(d+1)*(c+1),x=be(3*u),g=be(3*u),y=be(2*u),S=[];let f=0;for(let m=0;m<=c;m++){const _=[],h=m/c,P=l+h*r,O=Math.cos(P);for(let v=0;v<=d;v++){const E=v/d,$=o+E*n,L=Math.cos($)*O,z=Math.sin(P),we=-Math.sin($)*O;x[3*f]=L*e,x[3*f+1]=z*e,x[3*f+2]=we*e,g[3*f]=L,g[3*f+1]=z,g[3*f+2]=we,y[2*f]=E,y[2*f+1]=h,_.push(f),++f}S.push(_)}const b=new Array;for(let m=0;m<c;m++)for(let _=0;_<d;_++){const h=S[m][_],P=S[m][_+1],O=S[m+1][_+1],v=S[m+1][_];m===0?(b.push(h),b.push(O),b.push(v)):m===c-1?(b.push(h),b.push(P),b.push(O)):(b.push(h),b.push(P),b.push(O),b.push(O),b.push(v),b.push(h))}const w=[["position",new T(x,b,3,!0)],["normal",new T(g,b,3,!0)]];return s.uv&&w.push(["uv0",new T(y,b,2,!0)]),s.offset&&(w[0][0]="offset",w.push(["position",new T(Float64Array.from(s.offset),oi(b.length),3,!0)])),new me(a,w)}function yl(a,e,t,i){const s=Vn(e,t);return new me(a,s)}function Vn(a,e,t){let i,s;i=[0,-1,0,1,0,0,0,0,1,-1,0,0,0,0,-1,0,1,0],s=[0,1,2,0,2,3,0,3,4,0,4,1,1,5,2,2,5,3,3,5,4,4,5,1];for(let r=0;r<i.length;r+=3)ji(i,r,a/Mi(i,r));let o={};function n(r,d){r>d&&([r,d]=[d,r]);const c=r.toString()+"."+d.toString();if(o[c])return o[c];let u=i.length;return i.length+=3,xn(i,3*r,i,3*d,i,u),ji(i,u,a/Mi(i,u)),u/=3,o[c]=u,u}for(let r=0;r<e;r++){const d=s.length,c=new Array(4*d);for(let u=0;u<d;u+=3){const x=s[u],g=s[u+1],y=s[u+2],S=n(x,g),f=n(g,y),b=n(y,x),w=4*u;c[w]=x,c[w+1]=S,c[w+2]=b,c[w+3]=g,c[w+4]=f,c[w+5]=S,c[w+6]=y,c[w+7]=b,c[w+8]=f,c[w+9]=S,c[w+10]=f,c[w+11]=b}s=c,o={}}const l=bi(i);for(let r=0;r<l.length;r+=3)bn(l,r);return[["position",new T(bi(i),s,3,!0)],["normal",new T(l,s,3,!0)]]}function wl(a,{normal:e,position:t,color:i,rotation:s,size:o,centerOffsetAndDistance:n,uvi:l,featureAttribute:r,olidColor:d=null}={}){const c=t?ci(t):V(),u=e?ci(e):it(0,0,1),x=i?[i[0],i[1],i[2],i.length>3?i[3]:255]:[255,255,255,255],g=o!=null&&o.length===2?o:[1,1],y=s!=null?[s]:[0],S=oi(1),f=[["position",new T(c,S,3,!0)],["normal",new T(u,S,3,!0)],["color",new T(x,S,4,!0)],["size",new T(g,S,2)],["rotation",new T(y,S,1,!0)]];if(l&&f.push(["uvi",new T(l,S,l.length)]),n!=null){const b=[n[0],n[1],n[2],n[3]];f.push(["centerOffsetAndDistance",new T(b,S,4)])}if(r){const b=[r[0],r[1],r[2],r[3]];f.push(["featureAttribute",new T(b,S,4)])}return new me(a,f,null,1,d,void 0,yn())}function Rn(a,e,t,i,s=!0,o=!0){let n=0;const l=e,r=a;let d=U(0,n,0),c=U(0,n+r,0),u=U(0,-1,0),x=U(0,1,0);i&&(n=r,c=U(0,0,0),d=U(0,n,0),u=U(0,1,0),x=U(0,-1,0));const g=[c,d],y=[u,x],S=t+2,f=Math.sqrt(r*r+l*l);if(i)for(let h=t-1;h>=0;h--){const P=h*(2*Math.PI/t),O=U(Math.cos(P)*l,n,Math.sin(P)*l);g.push(O);const v=U(r*Math.cos(P)/f,-l/f,r*Math.sin(P)/f);y.push(v)}else for(let h=0;h<t;h++){const P=h*(2*Math.PI/t),O=U(Math.cos(P)*l,n,Math.sin(P)*l);g.push(O);const v=U(r*Math.cos(P)/f,l/f,r*Math.sin(P)/f);y.push(v)}const b=new Array,w=new Array;if(s){for(let h=3;h<g.length;h++)b.push(1),b.push(h-1),b.push(h),w.push(0),w.push(0),w.push(0);b.push(g.length-1),b.push(2),b.push(1),w.push(0),w.push(0),w.push(0)}if(o){for(let h=3;h<g.length;h++)b.push(h),b.push(h-1),b.push(0),w.push(h),w.push(h-1),w.push(1);b.push(0),b.push(2),b.push(g.length-1),w.push(1),w.push(2),w.push(y.length-1)}const m=be(3*S);for(let h=0;h<S;h++)m[3*h]=g[h][0],m[3*h+1]=g[h][1],m[3*h+2]=g[h][2];const _=be(3*S);for(let h=0;h<S;h++)_[3*h]=y[h][0],_[3*h+1]=y[h][1],_[3*h+2]=y[h][2];return[["position",new T(m,b,3,!0)],["normal",new T(_,w,3,!0)]]}function $l(a,e,t,i,s,o=!0,n=!0){return new me(a,Rn(e,t,i,s,o,n))}function Pl(a,e,t,i,s,o,n){const l=s?zi(s):U(1,0,0),r=o?zi(o):U(0,0,0);n??=!0;const d=ye();Q(d,l);const c=ye();q(c,d,Math.abs(e));const u=ye();q(u,c,-.5),Y(u,u,r);const x=U(0,1,0);Math.abs(1-et(d,x))<.2&&K(x,0,0,1);const g=ye();ze(g,d,x),Q(g,g),ze(x,g,d);const y=2*i+(n?2:0),S=i+(n?2:0),f=be(3*y),b=be(3*S),w=be(2*y),m=new Array(3*i*(n?4:2)),_=new Array(3*i*(n?4:2));n&&(f[3*(y-2)]=u[0],f[3*(y-2)+1]=u[1],f[3*(y-2)+2]=u[2],w[2*(y-2)]=0,w[2*(y-2)+1]=0,f[3*(y-1)]=f[3*(y-2)]+c[0],f[3*(y-1)+1]=f[3*(y-2)+1]+c[1],f[3*(y-1)+2]=f[3*(y-2)+2]+c[2],w[2*(y-1)]=1,w[2*(y-1)+1]=1,b[3*(S-2)]=-d[0],b[3*(S-2)+1]=-d[1],b[3*(S-2)+2]=-d[2],b[3*(S-1)]=d[0],b[3*(S-1)+1]=d[1],b[3*(S-1)+2]=d[2]);const h=($,L,z)=>{m[$]=L,_[$]=z};let P=0;const O=ye(),v=ye();for(let $=0;$<i;$++){const L=$*(2*Math.PI/i);q(O,x,Math.sin(L)),q(v,g,Math.cos(L)),Y(O,O,v),b[3*$]=O[0],b[3*$+1]=O[1],b[3*$+2]=O[2],q(O,O,t),Y(O,O,u),f[3*$]=O[0],f[3*$+1]=O[1],f[3*$+2]=O[2],w[2*$]=$/i,w[2*$+1]=0,f[3*($+i)]=f[3*$]+c[0],f[3*($+i)+1]=f[3*$+1]+c[1],f[3*($+i)+2]=f[3*$+2]+c[2],w[2*($+i)]=$/i,w[2*$+1]=1;const z=($+1)%i;h(P++,$,$),h(P++,$+i,$),h(P++,z,z),h(P++,z,z),h(P++,$+i,$),h(P++,z+i,z)}if(n){for(let $=0;$<i;$++){const L=($+1)%i;h(P++,y-2,S-2),h(P++,$,S-2),h(P++,L,S-2)}for(let $=0;$<i;$++){const L=($+1)%i;h(P++,$+i,S-1),h(P++,y-1,S-1),h(P++,L+i,S-1)}}const E=[["position",new T(f,m,3,!0)],["normal",new T(b,_,3,!0)],["uv0",new T(w,m,2,!0)]];return new me(a,E)}function _l(a,e,t,i,s,o){i=i||10,s=s==null||s,ai(e.length>1);const n=[[0,0,0]],l=[],r=[];for(let d=0;d<i;d++){l.push([0,-d-1,-(d+1)%i-1]);const c=d/i*2*Math.PI;r.push([Math.cos(c)*t,Math.sin(c)*t])}return En(a,r,e,n,l,s,o)}function En(a,e,t,i,s,o,n=U(0,0,0)){const l=e.length,r=be(t.length*l*3+(6*i.length||0)),d=be(t.length*l*3+(i?6:0)),c=new Array,u=new Array;let x=0,g=0;const y=V(),S=V(),f=V(),b=V(),w=V(),m=V(),_=V(),h=V(),P=V(),O=V(),v=V(),E=V(),$=V(),L=ct();K(P,0,1,0),se(S,t[1],t[0]),Q(S,S),o?(Y(h,t[0],n),Q(f,h)):K(f,0,0,1),Ii(S,f,P,P,w,f,Ui),B(b,f),B(E,w);for(let C=0;C<i.length;C++)q(m,w,i[C][0]),q(h,f,i[C][2]),Y(m,m,h),Y(m,m,t[0]),r[x++]=m[0],r[x++]=m[1],r[x++]=m[2];d[g++]=-S[0],d[g++]=-S[1],d[g++]=-S[2];for(let C=0;C<s.length;C++)c.push(s[C][0]>0?s[C][0]:-s[C][0]-1+i.length),c.push(s[C][1]>0?s[C][1]:-s[C][1]-1+i.length),c.push(s[C][2]>0?s[C][2]:-s[C][2]-1+i.length),u.push(0),u.push(0),u.push(0);let z=i.length;const we=i.length-1;for(let C=0;C<t.length;C++){let J=!1;C>0&&(B(y,S),C<t.length-1?(se(S,t[C+1],t[C]),Q(S,S)):J=!0,Y(O,y,S),Q(O,O),Y(v,t[C-1],b),io(t[C],O,L),ao(L,no(v,y),h)?(se(h,h,t[C]),Q(f,h),ze(w,O,f),Q(w,w)):Ii(O,b,E,P,w,f,Ui),B(b,f),B(E,w)),o&&(Y(h,t[C],n),Q($,h));for(let Z=0;Z<l;Z++)if(q(m,w,e[Z][0]),q(h,f,e[Z][1]),Y(m,m,h),Q(_,m),d[g++]=_[0],d[g++]=_[1],d[g++]=_[2],Y(m,m,t[C]),r[x++]=m[0],r[x++]=m[1],r[x++]=m[2],!J){const pe=(Z+1)%l;c.push(z+Z),c.push(z+l+Z),c.push(z+pe),c.push(z+pe),c.push(z+l+Z),c.push(z+l+pe);for(let ge=0;ge<6;ge++){const F=c.length-6;u.push(c[F+ge]-we)}}z+=l}const N=t[t.length-1];for(let C=0;C<i.length;C++)q(m,w,i[C][0]),q(h,f,i[C][1]),Y(m,m,h),Y(m,m,N),r[x++]=m[0],r[x++]=m[1],r[x++]=m[2];const ve=g/3;d[g++]=S[0],d[g++]=S[1],d[g++]=S[2];const de=z-l;for(let C=0;C<s.length;C++)c.push(s[C][0]>=0?z+s[C][0]:-s[C][0]-1+de),c.push(s[C][2]>=0?z+s[C][2]:-s[C][2]-1+de),c.push(s[C][1]>=0?z+s[C][1]:-s[C][1]-1+de),u.push(ve),u.push(ve),u.push(ve);const Ce=[["position",new T(r,c,3,!0)],["normal",new T(d,u,3,!0)]];return new me(a,Ce)}function Ol(a,e,t,i,s){const o=xa(3*e.length),n=new Array(2*(e.length-1));let l=0,r=0;for(let c=0;c<e.length;c++){for(let u=0;u<3;u++)o[l++]=e[c][u];c>0&&(n[r++]=c-1,n[r++]=c)}const d=[["position",new T(o,n,3,!0)]];if(t?.length===e.length&&t[0].length===3){const c=be(3*t.length);let u=0;for(let x=0;x<e.length;x++)for(let g=0;g<3;g++)c[u++]=t[x][g];d.push(["normal",new T(c,n,3,!0)])}if(i&&d.push(["color",new T(i,oo(i.length/4),4)]),s?.length===e.length){const c=Sn(s,1);d.push(["timeStamps",new T(c,n,Ee,!0)])}return new me(a,d,null,2)}function zl(a,e,t,i,s,o=0){const n=new Array(18),l=[[-t,o,s/2],[i,o,s/2],[0,e+o,s/2],[-t,o,-s/2],[i,o,-s/2],[0,e+o,-s/2]],r=[0,1,2,3,0,2,2,5,3,1,4,5,5,2,1,1,0,3,3,4,1,4,3,5];for(let d=0;d<6;d++)n[3*d]=l[d][0],n[3*d+1]=l[d][1],n[3*d+2]=l[d][2];return new me(a,[["position",new T(n,r,3,!0)]])}function Cl(a,e){const t=a.getMutableAttribute("position").data;for(let i=0;i<t.length;i+=3){const s=t[i],o=t[i+1],n=t[i+2];K(je,s,o,n),ne(je,je,e),t[i]=je[0],t[i+1]=je[1],t[i+2]=je[2]}}function Al(a,e=a){const t=a.attributes,i=t.get("position").data,s=t.get("normal").data;if(s){const o=e.getMutableAttribute("normal").data;for(let n=0;n<s.length;n+=3){const l=s[n+1];o[n+1]=-s[n+2],o[n+2]=l}}if(i){const o=e.getMutableAttribute("position").data;for(let n=0;n<i.length;n+=3){const l=i[n+1];o[n+1]=-i[n+2],o[n+2]=l}}}function Wt(a,e,t,i,s){return!(Math.abs(et(e,a))>s)&&(ze(t,a,e),Q(t,t),ze(i,t,a),Q(i,i),!0)}function Ii(a,e,t,i,s,o,n){return Wt(a,e,s,o,n)||Wt(a,t,s,o,n)||Wt(a,i,s,o,n)}const Ui=.99619469809,je=V();function Da(a){return a.type==="point"}class Tl{constructor(e,t=null,i=0){this.array=e,this.spatialReference=t,this.offset=i}}function Va(a){return"array"in a}function gt(a,e,t="ground"){if(Da(e))return a.getElevation(e.x,e.y,e.z||0,e.spatialReference,t);if(Va(e)){let i=e.offset;return a.getElevation(e.array[i++],e.array[i++],e.array[i]||0,e.spatialReference??a.spatialReference,t)}return a.getElevation(e[0],e[1],e[2]||0,a.spatialReference,t)}function Dl(a,e,t,i,s,o,n,l,r,d,c){const u=kn[c.mode];let x,g,y=0;if(Bt(a,e,t,i,r.spatialReference,s,l))return u?.requiresAlignment(c)?(y=u.applyElevationAlignmentBuffer(i,s,o,n,l,r,d,c),x=o,g=n):(x=i,g=s),Bt(x,r.spatialReference,g,o,d.spatialReference,n,l)?y:void 0}function Ra(a,e,t,i,s){const o=(Da(a)?a.z:Va(a)?a.array[a.offset+2]:a[2])||0;switch(t.mode){case"on-the-ground":{const n=gt(e,a,"ground")??0;return s.verticalDistanceToGround=0,s.sampledElevation=n,void(s.z=n)}case"relative-to-ground":{const n=gt(e,a,"ground")??0,l=t.geometryZWithOffset(o,i);return s.verticalDistanceToGround=l,s.sampledElevation=n,void(s.z=l+n)}case"relative-to-scene":{const n=gt(e,a,"scene")??0,l=t.geometryZWithOffset(o,i);return s.verticalDistanceToGround=l,s.sampledElevation=n,void(s.z=l+n)}case"absolute-height":{const n=t.geometryZWithOffset(o,i),l=gt(e,a,"ground")??0;return s.verticalDistanceToGround=n-l,s.sampledElevation=l,void(s.z=n)}default:return void(s.z=0)}}function Vl(a,e,t,i){return Ra(a,e,t,i,Ie),Ie.z}function Rl(a,e,t){return e==="on-the-ground"&&t==="on-the-ground"?a.staysOnTheGround:e===t||e!=="on-the-ground"&&t!=="on-the-ground"?e==null||t==null?a.definedChanged:1:a.onTheGroundChanged}function El(a){return a==="relative-to-ground"||a==="relative-to-scene"}function Fl(a){return a!=="absolute-height"}function Ll(a,e,t,i,s){Ra(e,t,s,i,Ie),Fn(a,Ie.verticalDistanceToGround);const o=Ie.sampledElevation,n=qt(Bn,a.transformation);return St[0]=e.x,St[1]=e.y,St[2]=Ie.z,lo(e.spatialReference,St,n,i.spatialReference)?a.transformation=n:console.warn("Could not locate symbol object properly, it might be misplaced"),o}function Fn(a,e){for(let t=0;t<a.geometries.length;++t){const i=a.geometries[t].getMutableAttribute("centerOffsetAndDistance");i&&i.data[3]!==e&&(i.data[3]=e,a.geometryVertexAttributeUpdated(a.geometries[t],"centerOffsetAndDistance"))}}function Ln(a,e,t,i,s,o){let n=0;const l=o.spatialReference;e*=3,i*=3;for(let r=0;r<s;++r){const d=a[e],c=a[e+1],u=a[e+2],x=o.getElevation(d,c,u,l,"ground")??0;n+=x,t[i]=d,t[i+1]=c,t[i+2]=x,e+=3,i+=3}return n/s}function Mn(a,e,t,i,s,o,n,l){let r=0;const d=l.calculateOffsetRenderUnits(n),c=l.featureExpressionInfoContext,u=o.spatialReference;e*=3,i*=3;for(let x=0;x<s;++x){const g=a[e],y=a[e+1],S=a[e+2],f=o.getElevation(g,y,S,u,"ground")??0;r+=f,t[i]=g,t[i+1]=y,t[i+2]=c==null?S+f+d:f+d,e+=3,i+=3}return r/s}function jn(a,e,t,i,s,o,n,l){let r=0;const d=l.calculateOffsetRenderUnits(n),c=l.featureExpressionInfoContext,u=o.spatialReference;e*=3,i*=3;for(let x=0;x<s;++x){const g=a[e],y=a[e+1],S=a[e+2],f=o.getElevation(g,y,S,u,"scene")??0;r+=f,t[i]=g,t[i+1]=y,t[i+2]=c==null?S+f+d:f+d,e+=3,i+=3}return r/s}function Wn(a){const e=a.meterUnitOffset,t=a.featureExpressionInfoContext;return e!==0||t!=null}function In(a,e,t,i,s,o,n,l){const r=l.calculateOffsetRenderUnits(n),d=l.featureExpressionInfoContext;e*=3,i*=3;for(let c=0;c<s;++c){const u=a[e],x=a[e+1],g=a[e+2];t[i]=u,t[i+1]=x,t[i+2]=d==null?g+r:r,e+=3,i+=3}return 0}class Un{constructor(){this.verticalDistanceToGround=0,this.sampledElevation=0,this.z=0}}const kn={"absolute-height":{applyElevationAlignmentBuffer:In,requiresAlignment:Wn},"on-the-ground":{applyElevationAlignmentBuffer:Ln,requiresAlignment:()=>!0},"relative-to-ground":{applyElevationAlignmentBuffer:Mn,requiresAlignment:()=>!0},"relative-to-scene":{applyElevationAlignmentBuffer:jn,requiresAlignment:()=>!0}},Bn=ke(),Ie=new Un,St=V(),Nn=()=>ga.getLogger("esri.views.3d.layers.graphics.featureExpressionInfoUtils");function Hn(a){return{cachedResult:a.cachedResult,arcade:a.arcade?{func:a.arcade.func,context:a.arcade.modules.arcadeUtils.createExecContext(null,{sr:a.arcade.context.spatialReference}),modules:a.arcade.modules}:null}}async function Ml(a,e,t,i){const s=a?.expression;if(typeof s!="string")return null;const o=Xn(s);if(o!=null)return{cachedResult:o};const n=await co();Ja(t);const l=n.arcadeUtils,r=l.createSyntaxTree(s);return l.dependsOnView(r)?(i?.error("Expressions containing '$view' are not supported on ElevationInfo"),{cachedResult:0}):{arcade:{func:l.createFunction(r),context:l.createExecContext(null,{sr:e}),modules:n}}}function Gn(a,e,t){return a.arcadeUtils.createFeature(e.attributes,e.geometry,t)}function qn(a,e){if(a!=null&&!Ea(a)){if(!e||!a.arcade)return void Nn().errorOncePerTick("Arcade support required but not provided");const t=e;t._geometry&&(t._geometry=fo(t._geometry)),a.arcade.modules.arcadeUtils.updateExecContext(a.arcade.context,e)}}function Jn(a){if(a!=null){if(Ea(a))return a.cachedResult;const e=a.arcade;let t=e?.modules.arcadeUtils.executeFunction(e.func,e.context);return typeof t!="number"&&(a.cachedResult=0,t=0),t}return 0}function jl(a,e=!1){let t=a?.featureExpressionInfo;const i=t?.expression;return e||i==="0"||(t=null),t??null}const Wl={cachedResult:0};function Ea(a){return a.cachedResult!=null}function Xn(a){return a==="0"?0:null}let Il=class Fa{constructor(){this._meterUnitOffset=0,this._renderUnitOffset=0,this._unit="meters",this._metersPerElevationInfoUnit=1,this._featureExpressionInfoContext=null,this.mode=null,this.centerInElevationSR=null}get featureExpressionInfoContext(){return this._featureExpressionInfoContext}get meterUnitOffset(){return this._meterUnitOffset}get unit(){return this._unit}set unit(e){this._unit=e,this._metersPerElevationInfoUnit=po(e)}get requiresSampledElevationInfo(){return this.mode!=="absolute-height"}reset(){this.mode=null,this._meterUnitOffset=0,this._renderUnitOffset=0,this._featureExpressionInfoContext=null,this.unit="meters"}set offsetMeters(e){this._meterUnitOffset=e,this._renderUnitOffset=0}set offsetElevationInfoUnits(e){this._meterUnitOffset=e*this._metersPerElevationInfoUnit,this._renderUnitOffset=0}addOffsetRenderUnits(e){this._renderUnitOffset+=e}geometryZWithOffset(e,t){const i=this.calculateOffsetRenderUnits(t);return this.featureExpressionInfoContext!=null?i:e+i}calculateOffsetRenderUnits(e){let t=this._meterUnitOffset;const i=this.featureExpressionInfoContext;return i!=null&&(t+=Jn(i)*this._metersPerElevationInfoUnit),t/e.unitInMeters+this._renderUnitOffset}setFromElevationInfo(e){this.mode=e.mode,this.unit=uo(e.unit)?e.unit:"meters",this.offsetElevationInfoUnits=e.offset??0}setFeatureExpressionInfoContext(e){this._featureExpressionInfoContext=e}updateFeatureExpressionInfoContextForGraphic(e,t,i){e.arcade?(this._featureExpressionInfoContext=Hn(e),this.updateFeatureExpressionFeature(t,i)):this._featureExpressionInfoContext=e}updateFeatureExpressionFeature(e,t){const i=this.featureExpressionInfoContext;i?.arcade&&(i.cachedResult=void 0,qn(this._featureExpressionInfoContext,e.geometry?Gn(i.arcade.modules,e,t):null))}static fromElevationInfo(e){const t=new Fa;return e!=null&&t.setFromElevationInfo(e),t}};const La=.5;function Yn(a,e){a.include(ei),a.attributes.add("position","vec3"),a.attributes.add("normal","vec3"),a.attributes.add("centerOffsetAndDistance","vec4");const t=a.vertex;oa(t,e),ti(t,e),t.uniforms.add(new Ct("viewport",i=>i.camera.fullViewport),new re("polygonOffset",i=>i.shaderPolygonOffset),new Ge("aboveGround",i=>i.camera.aboveGround?1:-1)),e.hasVerticalOffset&&_s(t),t.code.add(p`struct ProjectHUDAux {
vec3 posModel;
vec3 posView;
vec3 vnormal;
float distanceToCamera;
float absCosAngle;
};`),t.code.add(p`
    float applyHUDViewDependentPolygonOffset(float pointGroundDistance, float absCosAngle, inout vec3 posView) {
      float pointGroundSign = ${e.terrainDepthTest?p.float(0):p`sign(pointGroundDistance)`};
      if (pointGroundSign == 0.0) {
        pointGroundSign = aboveGround;
      }

      // aboveGround is -1 if camera is below ground, 1 if above ground
      // groundRelative is 1 if both camera and symbol are on the same side of the ground, -1 otherwise
      float groundRelative = aboveGround * pointGroundSign;

      // view angle dependent part of polygon offset emulation: we take the absolute value because the sign that is
      // dropped is instead introduced using the ground-relative position of the symbol and the camera
      if (polygonOffset > .0) {
        float cosAlpha = clamp(absCosAngle, 0.01, 1.0);
        float tanAlpha = sqrt(1.0 - cosAlpha * cosAlpha) / cosAlpha;
        float factor = (1.0 - tanAlpha / viewport[2]);

        // same side of the terrain
        if (groundRelative > 0.0) {
          posView *= factor;
        }
        // opposite sides of the terrain
        else {
          posView /= factor;
        }
      }

      return groundRelative;
    }
  `),e.draped&&!e.hasVerticalOffset||Os(t),e.draped||(t.uniforms.add(new Ge("perDistancePixelRatio",i=>Math.tan(i.camera.fovY/2)/(i.camera.fullViewport[2]/2))),t.code.add(p`
      void applyHUDVerticalGroundOffset(vec3 normalModel, inout vec3 posModel, inout vec3 posView) {
        float distanceToCamera = length(posView);

        // Compute offset in world units for a half pixel shift
        float pixelOffset = distanceToCamera * perDistancePixelRatio * ${p.float(La)};

        // Apply offset along normal in the direction away from the ground surface
        vec3 modelOffset = normalModel * aboveGround * pixelOffset;

        // Apply the same offset also on the view space position
        vec3 viewOffset = (viewNormal * vec4(modelOffset, 1.0)).xyz;

        posModel += modelOffset;
        posView += viewOffset;
      }
    `)),e.screenCenterOffsetUnitsEnabled&&lt(t),e.hasScreenSizePerspective&&fa(t),t.code.add(p`
    vec4 projectPositionHUD(out ProjectHUDAux aux) {
      vec3 centerOffset = centerOffsetAndDistance.xyz;
      float pointGroundDistance = centerOffsetAndDistance.w;

      aux.posModel = position;
      aux.posView = (view * vec4(aux.posModel, 1.0)).xyz;
      aux.vnormal = normal;
      ${e.draped?"":"applyHUDVerticalGroundOffset(aux.vnormal, aux.posModel, aux.posView);"}

      // Screen sized offset in world space, used for example for line callouts
      // Note: keep this implementation in sync with the CPU implementation, see
      //   - MaterialUtil.verticalOffsetAtDistance
      //   - HUDMaterial.applyVerticalOffsetTransformation

      aux.distanceToCamera = length(aux.posView);

      vec3 viewDirObjSpace = normalize(cameraPosition - aux.posModel);
      float cosAngle = dot(aux.vnormal, viewDirObjSpace);

      aux.absCosAngle = abs(cosAngle);

      ${e.hasScreenSizePerspective&&(e.hasVerticalOffset||e.screenCenterOffsetUnitsEnabled)?"vec3 perspectiveFactor = screenSizePerspectiveScaleFactor(aux.absCosAngle, aux.distanceToCamera, screenSizePerspectiveAlignment);":""}

      ${e.hasVerticalOffset?e.hasScreenSizePerspective?"float verticalOffsetScreenHeight = applyScreenSizePerspectiveScaleFactorFloat(verticalOffset.x, perspectiveFactor);":"float verticalOffsetScreenHeight = verticalOffset.x;":""}

      ${e.hasVerticalOffset?p`
            float worldOffset = clamp(verticalOffsetScreenHeight * verticalOffset.y * aux.distanceToCamera, verticalOffset.z, verticalOffset.w);
            vec3 modelOffset = aux.vnormal * worldOffset;
            aux.posModel += modelOffset;
            vec3 viewOffset = (viewNormal * vec4(modelOffset, 1.0)).xyz;
            aux.posView += viewOffset;
            // Since we elevate the object, we need to take that into account
            // in the distance to ground
            pointGroundDistance += worldOffset;`:""}

      float groundRelative = applyHUDViewDependentPolygonOffset(pointGroundDistance, aux.absCosAngle, aux.posView);

      ${e.screenCenterOffsetUnitsEnabled?"":p`
            // Apply x/y in view space, but z in screen space (i.e. along posView direction)
            aux.posView += vec3(centerOffset.x, centerOffset.y, 0.0);

            // Same material all have same z != 0.0 condition so should not lead to
            // branch fragmentation and will save a normalization if it's not needed
            if (centerOffset.z != 0.0) {
              aux.posView -= normalize(aux.posView) * centerOffset.z;
            }
          `}

      vec4 posProj = proj * vec4(aux.posView, 1.0);

      ${e.screenCenterOffsetUnitsEnabled?e.hasScreenSizePerspective?"float centerOffsetY = applyScreenSizePerspectiveScaleFactorFloat(centerOffset.y, perspectiveFactor);":"float centerOffsetY = centerOffset.y;":""}

      ${e.screenCenterOffsetUnitsEnabled?"posProj.xy += vec2(centerOffset.x, centerOffsetY) * pixelRatio * 2.0 / viewport.zw * posProj.w;":""}

      // constant part of polygon offset emulation
      posProj.z -= groundRelative * polygonOffset * posProj.w;
      return posProj;
    }
  `)}function ni(a){a.uniforms.add(new zs("alignPixelEnabled",e=>e.alignPixelEnabled)),a.code.add(p`vec4 alignToPixelCenter(vec4 clipCoord, vec2 widthHeight) {
if (!alignPixelEnabled)
return clipCoord;
vec2 xy = vec2(0.500123) + 0.5 * clipCoord.xy / clipCoord.w;
vec2 pixelSz = vec2(1.0) / widthHeight;
vec2 ij = (floor(xy * widthHeight) + vec2(0.5)) * pixelSz;
vec2 result = (ij * 2.0 - vec2(1.0)) * clipCoord.w;
return vec4(result, clipCoord.zw);
}`),a.code.add(p`vec4 alignToPixelOrigin(vec4 clipCoord, vec2 widthHeight) {
if (!alignPixelEnabled)
return clipCoord;
vec2 xy = vec2(0.5) + 0.5 * clipCoord.xy / clipCoord.w;
vec2 pixelSz = vec2(1.0) / widthHeight;
vec2 ij = floor((xy + 0.5 * pixelSz) * widthHeight) * pixelSz;
vec2 result = (ij * 2.0 - vec2(1.0)) * clipCoord.w;
return vec4(result, clipCoord.zw);
}`)}function Qn(a,e){const{vertex:t,fragment:i}=a;a.include(sa,e),t.include(ni),t.main.add(p`vec4 posProjCenter;
if (dot(position, position) > 0.0) {
ProjectHUDAux projectAux;
vec4 posProj = projectPositionHUD(projectAux);
posProjCenter = alignToPixelCenter(posProj, viewport.zw);
forwardViewPosDepth(projectAux.posView);
vec3 vpos = projectAux.posModel;
if (rejectBySlice(vpos)) {
posProjCenter = vec4(1e038, 1e038, 1e038, 1.0);
}
} else {
posProjCenter = vec4(1e038, 1e038, 1e038, 1.0);
}
gl_Position = posProjCenter;
gl_PointSize = 1.0;`),i.main.add(p`fragColor = vec4(1);
if(discardByTerrainDepth()) {
fragColor.g = 0.5;
}`)}function Kn(a){a.vertex.uniforms.add(new Ge("renderTransparentlyOccludedHUD",e=>e.hudRenderStyle===0?1:e.hudRenderStyle===1?0:.75),new Ct("viewport",e=>e.camera.fullViewport),new Gt("hudVisibilityTexture",e=>e.hudVisibility?.getTexture())),a.vertex.include(ni),a.vertex.code.add(p`bool testHUDVisibility(vec4 posProj) {
vec4 posProjCenter = alignToPixelCenter(posProj, viewport.zw);
vec4 occlusionPixel = texture(hudVisibilityTexture, .5 + .5 * posProjCenter.xy / posProjCenter.w);
if (renderTransparentlyOccludedHUD > 0.5) {
return occlusionPixel.r * occlusionPixel.g > 0.0 && occlusionPixel.g * renderTransparentlyOccludedHUD < 1.0;
}
return occlusionPixel.r * occlusionPixel.g > 0.0 && occlusionPixel.g == 1.0;
}`)}function Ma(a){const e=new wa;if(e.include(Yn,a),e.vertex.include(Cs,a),a.occlusionPass)return e.include(Qn,a),e;const{output:t,oitPass:i,hasOcclusionTexture:s,signedDistanceFieldEnabled:o,useVisibilityPixel:n,pixelSnappingEnabled:l,hasEmission:r,hasScreenSizePerspective:d,debugDrawLabelBorder:c,hasVVSize:u,hasVVColor:x,hasRotation:g,occludedFragmentFade:y,sampleSignedDistanceFieldTexelCenter:S}=a;e.include(ei),e.include(ia,a),e.include(aa,a),n&&e.include(Kn);const{vertex:f,fragment:b}=e;b.include(na),e.varyings.add("vcolor","vec4"),e.varyings.add("vtc","vec2"),e.varyings.add("vsize","vec2");const w=t===8,m=w&&n;m&&e.varyings.add("voccluded","float"),f.uniforms.add(new Ct("viewport",v=>v.camera.fullViewport),new Ht("screenOffset",(v,E)=>qe(Ot,2*v.screenOffset[0]*E.camera.pixelRatio,2*v.screenOffset[1]*E.camera.pixelRatio)),new Ht("anchorPosition",v=>st(v)),new Ue("materialColor",({color:v})=>v),new re("materialRotation",v=>v.rotation),new Nt("tex",v=>v.texture)),lt(f),o&&(f.uniforms.add(new Ue("outlineColor",v=>v.outlineColor)),b.uniforms.add(new Ue("outlineColor",v=>ki(v)?v.outlineColor:Zi),new re("outlineSize",v=>ki(v)?v.outlineSize:0))),l&&f.include(ni),d&&(ta(f),fa(f)),c&&e.varyings.add("debugBorderCoords","vec4"),e.attributes.add("uv0","vec2"),e.attributes.add("uvi","vec4"),e.attributes.add("color","vec4"),e.attributes.add("size","vec2"),e.attributes.add("rotation","float"),(u||x)&&e.attributes.add("featureAttribute","vec4"),f.main.add(p`
    ProjectHUDAux projectAux;
    vec4 posProj = projectPositionHUD(projectAux);
    forwardObjectAndLayerIdColor();

    if (rejectBySlice(projectAux.posModel)) {
      gl_Position = ${za};
      return;
    }

    vec2 inputSize;
    ${R(d,p`
        inputSize = screenSizePerspectiveScaleVec2(size, projectAux.absCosAngle, projectAux.distanceToCamera, screenSizePerspective);
        vec2 screenOffsetScaled = screenSizePerspectiveScaleVec2(screenOffset, projectAux.absCosAngle, projectAux.distanceToCamera, screenSizePerspectiveAlignment);`,p`
        inputSize = size;
        vec2 screenOffsetScaled = screenOffset;`)}
    ${R(u,p`inputSize *= vvScale(featureAttribute).xx;`)}

    vec2 combinedSize = inputSize * pixelRatio;
    vec4 quadOffset = vec4(0.0);

    ${R(n,p`
        bool visible = testHUDVisibility(posProj);
        if (!visible) {
          vtc = vec2(0.0);
          ${R(c,"debugBorderCoords = vec4(0.5, 0.5, 1.5 / combinedSize);")}
          return;
        }
      `)}
    ${R(m,p`voccluded = visible ? 0.0 : 1.0;`)}
  `);const _=p`
    vec2 uv = mix(uvi.xy, uvi.zw, bvec2(uv0));
    vec2 texSize = vec2(textureSize(tex, 0));
    uv = mix(vec2(1.0), uv / texSize, lessThan(uv, vec2(${tr})));
    quadOffset.xy = (uv0 - anchorPosition) * 2.0 * combinedSize;

    ${R(g,p`
        float angle = radians(materialRotation + rotation);
        float cosAngle = cos(angle);
        float sinAngle = sin(angle);
        mat2 rotate = mat2(cosAngle, -sinAngle, sinAngle,  cosAngle);

        quadOffset.xy = rotate * quadOffset.xy;
      `)}

    quadOffset.xy = (quadOffset.xy + screenOffsetScaled) / viewport.zw * posProj.w;
  `,h=l?o?p`posProj = alignToPixelOrigin(posProj, viewport.zw) + quadOffset;`:p`posProj += quadOffset;
if (inputSize.x == size.x) {
posProj = alignToPixelOrigin(posProj, viewport.zw);
}`:p`posProj += quadOffset;`;f.main.add(p`
    ${_}
    ${x?"vcolor = interpolateVVColor(featureAttribute.y) * materialColor;":"vcolor = color * materialColor;"}

    ${R(t===9,p`vcolor.a = 1.0;`)}

    bool alphaDiscard = vcolor.a < ${p.float(oe)};
    ${R(o,`alphaDiscard = alphaDiscard && outlineColor.a < ${p.float(oe)};`)}
    if (alphaDiscard) {
      // "early discard" if both symbol color (= fill) and outline color (if applicable) are transparent
      gl_Position = vec4(1e38, 1e38, 1e38, 1.0);
      return;
    } else {
      ${h}
      gl_Position = posProj;
    }

    vtc = uv;

    ${R(c,p`debugBorderCoords = vec4(uv0, 1.5 / combinedSize);`)}
    vsize = inputSize;
  `),b.uniforms.add(new Nt("tex",v=>v.texture)),y&&!w&&(b.include(As),b.uniforms.add(new Gt("depthMap",v=>v.mainDepth),new re("occludedOpacity",v=>v.occludedFragmentOpacity?.value??1))),s&&b.uniforms.add(new Gt("texOcclusion",v=>v.hudOcclusion?.attachment));const P=c?p`(isBorder > 0.0 ? 0.0 : ${p.float(oe)})`:p.float(oe),O=p`
    ${R(c,p`float isBorder = float(any(lessThan(debugBorderCoords.xy, debugBorderCoords.zw)) || any(greaterThan(debugBorderCoords.xy, 1.0 - debugBorderCoords.zw)));`)}

    vec2 samplePos = vtc;

    ${R(S,p`
      float txSize = float(textureSize(tex, 0).x);
      float texelSize = 1.0 / txSize;

      // Calculate how much we have to add/subtract to/from each texel to reach the size of an onscreen pixel
      vec2 scaleFactor = (vsize - txSize) * texelSize;
      samplePos += (vec2(1.0, -1.0) * texelSize) * scaleFactor;`)}

    ${o?p`
      vec4 fillPixelColor = vcolor;

      // Get distance in output units (i.e. pixels)

      float sdf = texture(tex, samplePos).r;
      float pixelDistance = sdf * vsize.x;

      // Create smooth transition from the icon into its outline
      float fillAlphaFactor = clamp(0.5 - pixelDistance, 0.0, 1.0);
      fillPixelColor.a *= fillAlphaFactor;

      if (outlineSize > 0.25) {
        vec4 outlinePixelColor = outlineColor;
        float clampedOutlineSize = min(outlineSize, 0.5*vsize.x);

        // Create smooth transition around outline
        float outlineAlphaFactor = clamp(0.5 - (abs(pixelDistance) - 0.5*clampedOutlineSize), 0.0, 1.0);
        outlinePixelColor.a *= outlineAlphaFactor;

        if (
          outlineAlphaFactor + fillAlphaFactor < ${P} ||
          fillPixelColor.a + outlinePixelColor.a < ${p.float(oe)}
        ) {
          discard;
        }

        // perform un-premultiplied over operator (see https://en.wikipedia.org/wiki/Alpha_compositing#Description)
        float compositeAlpha = outlinePixelColor.a + fillPixelColor.a * (1.0 - outlinePixelColor.a);
        vec3 compositeColor = vec3(outlinePixelColor) * outlinePixelColor.a +
                              vec3(fillPixelColor) * fillPixelColor.a * (1.0 - outlinePixelColor.a);

        ${R(!w,p`fragColor = vec4(compositeColor, compositeAlpha);`)}
      } else {
        if (fillAlphaFactor < ${P}) {
          discard;
        }

        ${R(!w,p`fragColor = premultiplyAlpha(fillPixelColor);`)}
      }

      // visualize SDF:
      // fragColor = vec4(clamp(-pixelDistance/vsize.x*2.0, 0.0, 1.0), clamp(pixelDistance/vsize.x*2.0, 0.0, 1.0), 0.0, 1.0);
      `:p`
          vec4 texColor = texture(tex, samplePos, -0.5);
          if (texColor.a < ${P}) {
            discard;
          }
          ${R(!w,p`fragColor = texColor * premultiplyAlpha(vcolor);`)}
          `}

    ${R(y&&!w,p`
        float zSample = -linearizeDepth(texelFetch(depthMap, ivec2(gl_FragCoord.xy), 0).x);
        float zFragment = -linearizeDepth(gl_FragCoord.z);
        if (zSample < ${p.float(1-er)} * zFragment) {
          fragColor *= occludedOpacity;
        }
      `)}
    ${R(s,p`fragColor *= texelFetch(texOcclusion, ivec2(gl_FragCoord.xy), 0).r;`)}

    ${R(!w&&c,p`fragColor = mix(fragColor, vec4(1.0, 0.0, 1.0, 1.0), isBorder * 0.5);`)}

    ${R(i===2,p`
    if (fragColor.a < ${p.float(oe)}) {
      discard;
    }`)}
  `;switch(t){case 0:e.outputs.add("fragColor","vec4",0),r&&e.outputs.add("fragEmission","vec4",1),i===1&&e.outputs.add("fragAlpha","float",r?2:1),b.main.add(p`
        ${O}
        // Unlike other materials, the fragment shader outputs premultiplied colors.
        // Disable this for front face rendering for correct OIT compositing.
        ${R(i===2,p`fragColor.rgb /= fragColor.a;`)}
        ${R(r,p`fragEmission = vec4(0.0);`)}
        ${R(i===1,p`fragAlpha = fragColor.a;`)}`);break;case 9:b.main.add(p`
        ${O}
        outputObjectAndLayerIdColor();`);break;case 8:e.include(Ts,a),b.main.add(p`
        ${O}
        outputHighlight(${R(m,p`voccluded == 1.0`,p`false`)});`)}return e}function ki(a){return a.outlineColor[3]>0&&a.outlineSize>0}function st(a){return a.textureIsSignedDistanceField?Zn(a.anchorPosition,a.distanceFieldBoundingBox,Ot):Sa(Ot,a.anchorPosition),Ot}const Ot=Je();function Zn(a,e,t){qe(t,a[0]*(e[2]-e[0])+e[0],a[1]*(e[3]-e[1])+e[1])}const er=.08,ot=32e3,tr=p.float(ot),ir=Object.freeze(Object.defineProperty({__proto__:null,build:Ma,calculateAnchorPosition:st,fullUV:ot},Symbol.toStringTag,{value:"Module"}));let Kt=class extends ra{constructor(a,e){super(a,e,Jt(ja).concat(Jt(Ia()))),this.shader=new la(ir,()=>ba(()=>Promise.resolve().then(()=>mr),void 0,import.meta.url)),this.primitiveType=e.occlusionPass?zt.POINTS:zt.TRIANGLE_STRIP}initializePipeline(a){const{oitPass:e,hasEmission:t,hasPolygonOffset:i,draped:s,output:o,depthTestEnabled:n,occlusionPass:l}=a,r=n&&!s&&e!==1&&!l&&o!==8;return Ke({blending:Fe(o)?da(e,!0):null,depthTest:n&&!s?{func:515}:null,depthWrite:r?so:null,drawBuffers:ca(e,t),colorWrite:yt,polygonOffset:i?ar:null})}};Kt=A([Ki("esri.views.3d.webgl-engine.shaders.HUDMaterialTechnique")],Kt);const ar={factor:0,units:-4},ja=si().vec2u8("uv0",{glNormalized:!0}),Wa=si().vec3f("position").vec3f("normal").vec4i16("uvi").vec4u8("color",{glNormalized:!0}).vec2f("size").f32("rotation").vec4f("centerOffsetAndDistance").vec4f("featureAttribute"),sr=Wa.clone().vec4u8("olidColor");function Ia(){return ii()?sr:Wa}class W extends pa{constructor(e,t){super(),this.spherical=e,this.screenCenterOffsetUnitsEnabled=!1,this.useVisibilityPixel=!0,this.signedDistanceFieldEnabled=!1,this.sampleSignedDistanceFieldTexelCenter=!1,this.hasVVSize=!1,this.hasVVColor=!1,this.hasVerticalOffset=!1,this.hasScreenSizePerspective=!1,this.hasRotation=!1,this.debugDrawLabelBorder=!1,this.hasPolygonOffset=!1,this.depthTestEnabled=!0,this.pixelSnappingEnabled=!0,this.draped=!1,this.terrainDepthTest=!1,this.cullAboveTerrain=!1,this.occlusionPass=!1,this.occludedFragmentFade=!1,this.hasOcclusionTexture=!1,this.isFocused=!0,this.olidColorInstanced=!1,this.textureCoordinateType=0,this.emissionSource=0,this.discardInvisibleFragments=!0,this.hasVVInstancing=!1,this.snowCover=!1,this.transparentOccluded=t}}A([D()],W.prototype,"transparentOccluded",void 0),A([D()],W.prototype,"screenCenterOffsetUnitsEnabled",void 0),A([D()],W.prototype,"useVisibilityPixel",void 0),A([D()],W.prototype,"signedDistanceFieldEnabled",void 0),A([D()],W.prototype,"sampleSignedDistanceFieldTexelCenter",void 0),A([D()],W.prototype,"hasVVSize",void 0),A([D()],W.prototype,"hasVVColor",void 0),A([D()],W.prototype,"hasVerticalOffset",void 0),A([D()],W.prototype,"hasScreenSizePerspective",void 0),A([D()],W.prototype,"hasRotation",void 0),A([D()],W.prototype,"debugDrawLabelBorder",void 0),A([D()],W.prototype,"hasPolygonOffset",void 0),A([D()],W.prototype,"depthTestEnabled",void 0),A([D()],W.prototype,"pixelSnappingEnabled",void 0),A([D()],W.prototype,"draped",void 0),A([D()],W.prototype,"terrainDepthTest",void 0),A([D()],W.prototype,"cullAboveTerrain",void 0),A([D()],W.prototype,"occlusionPass",void 0),A([D()],W.prototype,"occludedFragmentFade",void 0),A([D()],W.prototype,"hasOcclusionTexture",void 0),A([D()],W.prototype,"isFocused",void 0);class Ul extends ua{constructor(e,t,i=!1){super(e,pr),this.produces=new Map([[14,s=>ht(s)&&!this.parameters.drawAsLabel&&!this._configuration.transparentOccluded],[15,s=>ht(s)&&!this.parameters.drawAsLabel&&this._configuration.transparentOccluded],[16,s=>ht(s)&&this.parameters.drawAsLabel],[13,()=>this.parameters.useVisibilityPixel],[20,s=>this.parameters.draped&&ht(s)]]),this._visible=!0,this._configuration=new W(t,i)}getConfiguration(e,t){const i=this.parameters.draped;return super.getConfiguration(e,t,this._configuration),this._configuration.hasSlicePlane=this.parameters.hasSlicePlane,this._configuration.hasVerticalOffset=!!this.parameters.verticalOffset,this._configuration.hasScreenSizePerspective=!!this.parameters.screenSizePerspective,this._configuration.screenCenterOffsetUnitsEnabled=this.parameters.centerOffsetUnits==="screen",this._configuration.hasPolygonOffset=this.parameters.polygonOffset,this._configuration.draped=i,this._configuration.useVisibilityPixel=this.parameters.useVisibilityPixel,this._configuration.pixelSnappingEnabled=this.parameters.pixelSnappingEnabled,this._configuration.signedDistanceFieldEnabled=this.parameters.textureIsSignedDistanceField,this._configuration.sampleSignedDistanceFieldTexelCenter=this.parameters.sampleSignedDistanceFieldTexelCenter,this._configuration.hasRotation=this.parameters.hasRotation,this._configuration.hasVVSize=!!this.parameters.vvSize,this._configuration.hasVVColor=!!this.parameters.vvColor,this._configuration.occlusionPass=t.slot===13,this._configuration.occludedFragmentFade=!i&&!!this.parameters.occludedFragmentOpacity,this._configuration.isFocused=this.parameters.isFocused,this._configuration.depthTestEnabled=this.parameters.depthEnabled||t.slot===13,Fe(e)&&(this._configuration.debugDrawLabelBorder=!!Ds.LABELS_SHOW_BORDER),this._configuration.terrainDepthTest=t.terrainDepthTest,this._configuration.cullAboveTerrain=t.cullAboveTerrain,this._configuration.hasOcclusionTexture=this._configuration.transparentOccluded&&t.oitPass!==0,this._configuration}intersect(e,t,i,s,o,n){const{options:{selectionMode:l,hud:r,excludeLabels:d},point:c,camera:u}=i,{parameters:x}=this;if(!l||!r||d&&x.isLabel||!e.visible||!c||!u)return;const g=e.attributes.get("featureAttribute"),y=g==null?null:di(g.data,Ji),{scaleX:S,scaleY:f}=Yi(y,x,u.pixelRatio),b=e.attributes.get("position"),w=e.attributes.get("size"),m=e.attributes.get("normal"),_=e.attributes.get("rotation"),h=e.attributes.get("centerOffsetAndDistance");ai(b.size>=3);const P=st(x),O=this.parameters.centerOffsetUnits==="screen";for(let v=0;v<b.data.length/b.size;v++){const E=v*b.size;K(G,b.data[E],b.data[E+1],b.data[E+2]),ne(G,G,t),ne(G,G,u.viewMatrix);const $=v*h.size;if(K(he,h.data[$],h.data[$+1],h.data[$+2]),!O&&(G[0]+=he[0],G[1]+=he[1],he[2]!==0)){const ve=he[2];Q(he,G),se(G,G,q(he,he,ve))}const L=v*m.size;K(Ve,m.data[L],m.data[L+1],m.data[L+2]),li(Ve,Ve,Pi(qi,t));const{normal:z,cosAngle:we}=Bi(Ve,u,Xi),N=Qi(this.parameters,G,we,u,It);if(At(G,G,z,N),u.applyProjection(G,ee),ee[0]>-1){O&&(he[0]||he[1])&&(ee[0]+=he[0]*u.pixelRatio,he[1]!==0&&(ee[1]+=It.alignmentEvaluator.apply(he[1])*u.pixelRatio),u.unapplyProjection(ee,G)),ee[0]+=this.parameters.screenOffset[0]*u.pixelRatio,ee[1]+=this.parameters.screenOffset[1]*u.pixelRatio,ee[0]=Math.floor(ee[0]),ee[1]=Math.floor(ee[1]);const ve=v*w.size;ce[0]=w.data[ve],ce[1]=w.data[ve+1],It.evaluator.applyVec2(ce,ce);const de=lr*u.pixelRatio;let Ce=0;x.textureIsSignedDistanceField&&(Ce=Math.min(x.outlineSize,.5*ce[0])*u.pixelRatio/2),ce[0]*=S,ce[1]*=f;const C=v*_.size,J=x.rotation+_.data[C];if(Ni(c,ee[0],ee[1],ce,de,Ce,J,x,P)){const Z=i.ray;if(ne(Hi,G,ha(rr,u.viewMatrix)),ee[0]=c[0],ee[1]=c[1],u.unprojectFromRenderScreen(ee,G)){const pe=V();B(pe,Z.direction);const ge=1/tt(pe);q(pe,pe,ge),n(nt(Z.origin,G)*ge,pe,-1,Hi)}}}}}intersectDraped(e,t,i,s,o){const n=e.attributes.get("position"),l=e.attributes.get("size"),r=e.attributes.get("rotation"),d=this.parameters,c=st(d),u=e.attributes.get("featureAttribute"),x=u==null?null:di(u.data,Ji),{scaleX:g,scaleY:y}=Yi(x,d,e.screenToWorldRatio),S=cr*e.screenToWorldRatio;for(let f=0;f<n.data.length/n.size;f++){const b=f*n.size,w=n.data[b],m=n.data[b+1],_=f*l.size;ce[0]=l.data[_],ce[1]=l.data[_+1];let h=0;d.textureIsSignedDistanceField&&(h=Math.min(d.outlineSize,.5*ce[0])*e.screenToWorldRatio/2),ce[0]*=g,ce[1]*=y;const P=f*r.size,O=d.rotation+r.data[P];Ni(i,w,m,ce,S,h,O,d,c)&&s(o.distance,o.normal,-1)}}createBufferWriter(){return new ur}applyShaderOffsets(e,t,i,s,o,n,l){li(Ut,i,Pi(qi,s));const r=Bi(Ut,n,Xi),d=fr(tt(t),n),c=Qi(this.parameters,t,r.cosAngle,n,l);At(t,t,r.normal,c+d),At(e,e,Ut,c+d);const u=o[3]+c;this._applyPolygonOffsetView(t,r,u,n,t),this._applyCenterOffsetView(t,o,t)}applyShaderOffsetsNDC(e,t,i,s,o){return this._applyCenterOffsetNDC(e,t,i,s),o!=null&&B(o,s),this._applyPolygonOffsetNDC(s,t,i,s),s}_applyPolygonOffsetView(e,t,i,s,o){const n=s.aboveGround?1:-1;let l=Math.sign(i);l===0&&(l=n);const r=n*l;if(this.parameters.shaderPolygonOffset<=0)return B(o,e);const d=bt(Math.abs(t.cosAngle),.01,1),c=1-Math.sqrt(1-d*d)/d/s.viewport[2];return q(o,e,r>0?c:1/c),o}_applyCenterOffsetView(e,t,i){const s=this.parameters.centerOffsetUnits!=="screen";return i!==e&&B(i,e),s&&(i[0]+=t[0],i[1]+=t[1],t[2]&&(Q(Ve,i),Qa(i,i,q(Ve,Ve,t[2])))),i}_applyCenterOffsetNDC(e,t,i,s){const o=this.parameters.centerOffsetUnits!=="screen";return s!==e&&B(s,e),o||(s[0]+=t[0]/i.fullWidth*2,s[1]+=t[1]/i.fullHeight*2),s}_applyPolygonOffsetNDC(e,t,i,s){const o=this.parameters.shaderPolygonOffset;if(e!==s&&B(s,e),o){const n=i.aboveGround?1:-1,l=n*Math.sign(t[3]);s[2]-=(l||n)*o}return s}set visible(e){this._visible=e}get visible(){const{color:e,outlineSize:t,outlineColor:i}=this.parameters,s=e[3]>=oe||t>=oe&&i[3]>=oe;return this._visible&&s}createGLMaterial(e){return new or(e)}calculateRelativeScreenBounds(e,t,i=Ka()){return nr(this.parameters,e,t,i),i[2]=i[0]+e[0],i[3]=i[1]+e[1],i}}class or extends Us{constructor(e){super({...e,...e.material.parameters})}beginSlot(e){return this.updateTexture(this._material.parameters.textureId),this._material.setParameters(this.textureBindParameters),this.getTechnique(Kt,e)}}function nr(a,e,t,i){i[0]=a.anchorPosition[0]*-e[0]+a.screenOffset[0]*t,i[1]=a.anchorPosition[1]*-e[1]+a.screenOffset[1]*t}function Bi(a,e,t){return ne(t.normal,a,e.viewInverseTransposeMatrix),t.cosAngle=et(t.normal,dr),t}function Ni(a,e,t,i,s,o,n,l,r){let d=e-s-i[0]*r[0],c=d+i[0]+2*s,u=t-s-i[1]*r[1],x=u+i[1]+2*s;const g=l.distanceFieldBoundingBox;return l.textureIsSignedDistanceField&&g!=null&&(d+=i[0]*g[0],u+=i[1]*g[1],c-=i[0]*(1-g[2]),x-=i[1]*(1-g[3]),d-=o,c+=o,u-=o,x+=o),qe(Gi,e,t),to(Qe,a,Gi,Za(n)),Qe[0]>d&&Qe[0]<c&&Qe[1]>u&&Qe[1]<x}const It=new Vs,G=V(),Ve=V(),ee=rt(),Ut=V(),Hi=V(),Qe=Je(),Gi=Je(),qi=eo(),rr=ke(),he=V(),kt=V(),Ji=rt(),Xi={normal:V(),cosAngle:0},lr=1,cr=2,ce=ya(0,0),dr=it(0,0,1);class pr extends Rs{constructor(){super(...arguments),this.renderOccluded=1,this.testsTransparentRenderOrder=0,this.isDecoration=!1,this.color=pi(1,1,1,1),this.polygonOffset=!1,this.anchorPosition=ya(.5,.5),this.screenOffset=[0,0],this.shaderPolygonOffset=1e-5,this.textureIsSignedDistanceField=!1,this.sampleSignedDistanceFieldTexelCenter=!1,this.outlineColor=pi(1,1,1,1),this.outlineSize=0,this.distanceFieldBoundingBox=rt(),this.rotation=0,this.hasRotation=!1,this.vvSizeEnabled=!1,this.vvSize=null,this.vvColor=null,this.vvOpacity=null,this.vvSymbolAnchor=null,this.vvSymbolRotationMatrix=null,this.hasSlicePlane=!1,this.pixelSnappingEnabled=!0,this.useVisibilityPixel=!0,this.occludedVisibilityMode="hidden",this.centerOffsetUnits="world",this.drawAsLabel=!1,this.depthEnabled=!0,this.isFocused=!0,this.draped=!1,this.isLabel=!1}get hasVVSize(){return!!this.vvSize}get hasVVColor(){return!!this.vvColor}get hasVVOpacity(){return!!this.vvOpacity}}class ur{constructor(){this.layout=Ia(),this.baseInstanceLayout=ja}elementCount(e){return e.get("position").indices.length}elementCountBaseInstance(e){return e.get("uv0").indices.length}write(e,t,i,s,o,n){const{position:l,normal:r,color:d,size:c,rotation:u,centerOffsetAndDistance:x,featureAttribute:g,uvi:y}=o;Ls(i.get("position"),e,l,n),Ms(i.get("normal"),t,r,n);const S=i.get("position").indices.length;let f=0,b=0,w=ot,m=ot;const _=i.get("uvi")?.data;_&&_.length>=4&&(f=_[0],b=_[1],w=_[2],m=_[3]);for(let h=0;h<S;++h){const P=n+h;y.setValues(P,f,b,w,m)}if(js(i.get("color"),4,d,n),xi(i.get("size"),c,n),Ws(i.get("rotation"),u,n),i.get("centerOffsetAndDistance")?yi(i.get("centerOffsetAndDistance"),x,n):wi(x,n,S),i.get("featureAttribute")?yi(i.get("featureAttribute"),g,n):wi(g,n,S),s!=null){const h=i.get("position")?.indices;if(h){const P=h.length,O=o.getField("olidColor",Ys);Is(s,O,P,n)}}return{numVerticesPerItem:1,numItems:S}}writeBaseInstance(e,t){const{uv0:i}=t;xi(e.get("uv0"),i,0)}}function Yi(a,e,t){return a==null||e.vvSize==null?{scaleX:t,scaleY:t}:(Es(kt,e,a),{scaleX:kt[0]*t,scaleY:kt[1]*t})}function fr(a,e){const t=e.computeRenderPixelSizeAtDist(a)*La;return(e.aboveGround?1:-1)*t}function Qi(a,e,t,i,s){if(!a.verticalOffset?.screenLength){const r=tt(e);return s.update(t,r,a.screenSizePerspective,a.screenSizePerspectiveMinPixelReferenceSize,a.screenSizePerspectiveAlignment,null),0}const o=tt(e),n=a.screenSizePerspectiveAlignment??a.screenSizePerspective,l=Fs(i,o,a.verticalOffset,t,n,a.screenSizePerspectiveMinPixelReferenceSize);return s.update(t,o,a.screenSizePerspective,a.screenSizePerspectiveMinPixelReferenceSize,a.screenSizePerspectiveAlignment,null),l}const hr=Object.freeze(Object.defineProperty({__proto__:null,build:Ca,ribbonlineNumRoundJoinSubdivisions:at},Symbol.toStringTag,{value:"Module"})),mr=Object.freeze(Object.defineProperty({__proto__:null,build:Ma,calculateAnchorPosition:st,fullUV:ot},Symbol.toStringTag,{value:"Module"}));export{xl as A,Vl as B,gt as C,zl as D,gl as E,Cl as F,_l as G,En as H,wl as I,Ti as J,Fl as K,Ao as L,Ol as M,Io as N,To as O,za as P,Sl as Q,Oa as R,Xt as S,Mo as T,ll as U,rl as V,Zr as W,on as X,qo as Y,Ii as Z,hl as _,Ml as a,Al as b,Ra as c,jl as d,Tl as e,$l as f,Wl as g,yl as h,So as i,Ll as j,ni as k,Dl as l,Yn as m,Kn as n,Il as o,Fn as p,Rl as q,bl as r,El as s,mo as t,wo as u,Ul as v,Pl as w,Un as x,nl as y,vl as z};
