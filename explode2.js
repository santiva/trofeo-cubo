(()=>{var Ni=(i,e,t)=>()=>{if(t)throw t[0];try{return i&&(e=i(i=0)),e}catch(n){throw t=[n],n}};var vf=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function yf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Mf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function bs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function hd(){let i=bs("canvas");return i.style.display="block",i}function pr(...i){let e="THREE."+i.shift();Ts?Ts("log",e,...i):console.log(e,...i)}function ud(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ze(...i){i=ud(i);let e="THREE."+i.shift();if(Ts)Ts("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function qe(...i){i=ud(i);let e="THREE."+i.shift();if(Ts)Ts("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Bi(...i){let e=i.join(" ");e in Oh||(Oh[e]=!0,ze(...i))}function dd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Ln(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qt[i&255]+qt[i>>8&255]+qt[i>>16&255]+qt[i>>24&255]+"-"+qt[e&255]+qt[e>>8&255]+"-"+qt[e>>16&15|64]+qt[e>>24&255]+"-"+qt[t&63|128]+qt[t>>8&255]+"-"+qt[t>>16&255]+qt[t>>24&255]+qt[n&255]+qt[n>>8&255]+qt[n>>16&255]+qt[n>>24&255]).toLowerCase()}function at(i,e,t){return Math.max(e,Math.min(t,i))}function Bc(i,e){return(i%e+e)%e}function Sf(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function bf(i,e,t){return i!==e?(t-i)/(e-i):0}function hr(i,e,t){return(1-t)*i+t*e}function Tf(i,e,t,n){return hr(i,e,1-Math.exp(-t*n))}function Ef(i,e=1){return e-Math.abs(Bc(i,e*2)-e)}function Af(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function wf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Rf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Cf(i,e){return i+Math.random()*(e-i)}function If(i){return i*(.5-Math.random())}function Pf(i){i!==void 0&&(Bh=i);let e=Bh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Lf(i){return i*_s}function Nf(i){return i*Hi}function Df(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Uf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function zc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ff(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),p=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*p,o*h,o*c);break;default:ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function al(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function kc(i,e){if(e.constructor===Float32Array)return i;let t=al(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Hc(i,e){if(e.constructor===Float32Array)return i;let t=al(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}function Of(){let i={enabled:!0,workingColorSpace:$t,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ft&&(s.r=Qn(s.r),s.g=Qn(s.g),s.b=Qn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ft&&(s.r=vs(s.r),s.g=vs(s.g),s.b=vs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fi?fr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[$t]:{primaries:e,whitePoint:n,transfer:fr,toXYZ:kh,fromXYZ:Hh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ct},outputColorSpaceConfig:{drawingBufferColorSpace:Ct}},[Ct]:{primaries:e,whitePoint:n,transfer:ft,toXYZ:kh,fromXYZ:Hh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ct}}}),i}function Qn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Sl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ka.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ze("Texture: Unable to serialize Texture."),{})}function El(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function Nl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ui.fromArray(i,r);let o=s.x*Math.abs(Ui.x)+s.y*Math.abs(Ui.y)+s.z*Math.abs(Ui.z),l=e.dot(Ui),c=t.dot(Ui),h=n.dot(Ui);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function Jh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ln()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}function Qf(i,e,t,n,s,r,a,o){let l;if(e.side===Gt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Bn,o),l===null)return null;Ta.copy(o),Ta.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ta);return c<t.near||c>t.far?null:{distance:c,point:Ta.clone(),object:i}}function Ea(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,ya),i.getVertexPosition(l,Ma),i.getVertexPosition(c,Sa);let h=Qf(i,e,t,n,ya,Ma,Sa,Qh);if(h){let u=new D;$n.getBarycoord(Qh,ya,Ma,Sa,u),s&&(h.uv=$n.getInterpolatedAttribute(s,o,l,c,u,new Me)),r&&(h.uv1=$n.getInterpolatedAttribute(r,o,l,c,u,new Me)),a&&(h.normal=$n.getInterpolatedAttribute(a,o,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new D,materialIndex:0};$n.getNormal(ya,Ma,Sa,d.normal),h.face=d,h.barycoord=u}return h}function Ia(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Qa.fromBufferAttribute(o,s),eo.fromBufferAttribute(o,r),t.distanceSqToSegment(Qa,eo,Hl,cu)>n)return;Hl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Hl);if(!(c<e.near||c>e.far))return{distance:c,point:cu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}function fu(i,e,t,n,s,r,a){let o=Ql.distanceSqToPoint(i);if(o<t){let l=new D;Ql.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}function Gc(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,s(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}function gu(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function sp(i,e){let t=1-i;return t*t*e}function rp(i,e){return 2*(1-i)*i*e}function ap(i,e){return i*i*e}function ur(i,e,t,n){return sp(i,e)+rp(i,t)+ap(i,n)}function op(i,e){let t=1-i;return t*t*t*e}function lp(i,e){let t=1-i;return 3*t*t*i*e}function cp(i,e){return 3*(1-i)*i*i*e}function hp(i,e){return i*i*i*e}function dr(i,e,t,n,s){return op(i,e)+lp(i,t)+cp(i,n)+hp(i,s)}function up(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=md(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=gp(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,u=l;for(let d=t;d<s;d+=t){let p=i[d],g=i[d+1];p<o&&(o=p),g<l&&(l=g),p>h&&(h=p),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Pr(r,a,t,o,l,c,0),a}function md(i,e,t,n,s){let r;if(s===wp(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=xu(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=xu(a/n|0,i[a],i[a+1],r);return r&&Us(r,r.next)&&(Nr(r),r=r.next),r}function Yi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Us(t,t.next)||St(t.prev,t,t.next)===0)){if(Nr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Pr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Mp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?fp(i,n,s,r):dp(i)){e.push(l.i,i.i,c.i),Nr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=pp(Yi(i),e),Pr(i,e,t,n,s,r,2)):a===2&&mp(i,e,t,n,s,r):Pr(Yi(i),e,t,n,s,r,1);break}}}function dp(i){let e=i.prev,t=i,n=i.next;if(St(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),p=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&lr(s,o,r,l,a,c,g.x,g.y)&&St(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function fp(i,e,t,n){let s=i.prev,r=i,a=i.next;if(St(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,p=Math.min(o,l,c),g=Math.min(h,u,d),v=Math.max(o,l,c),x=Math.max(h,u,d),f=tc(p,g,e,t,n),S=tc(v,x,e,t,n),E=i.prevZ,M=i.nextZ;for(;E&&E.z>=f&&M&&M.z<=S;){if(E.x>=p&&E.x<=v&&E.y>=g&&E.y<=x&&E!==s&&E!==a&&lr(o,h,l,u,c,d,E.x,E.y)&&St(E.prev,E,E.next)>=0||(E=E.prevZ,M.x>=p&&M.x<=v&&M.y>=g&&M.y<=x&&M!==s&&M!==a&&lr(o,h,l,u,c,d,M.x,M.y)&&St(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;E&&E.z>=f;){if(E.x>=p&&E.x<=v&&E.y>=g&&E.y<=x&&E!==s&&E!==a&&lr(o,h,l,u,c,d,E.x,E.y)&&St(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;M&&M.z<=S;){if(M.x>=p&&M.x<=v&&M.y>=g&&M.y<=x&&M!==s&&M!==a&&lr(o,h,l,u,c,d,M.x,M.y)&&St(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function pp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Us(n,s)&&xd(n,t,t.next,s)&&Lr(n,s)&&Lr(s,n)&&(e.push(n.i,t.i,s.i),Nr(t),Nr(t.next),t=i=s),t=t.next}while(t!==i);return Yi(t)}function mp(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Tp(a,o)){let l=_d(a,o);a=Yi(a,a.next),l=Yi(l,l.next),Pr(a,e,t,n,s,r,0),Pr(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function gp(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=md(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(bp(c))}s.sort(xp);for(let r=0;r<s.length;r++)t=_p(s[r],t);return t}function xp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function _p(i,e){let t=vp(i,e);if(!t)return e;let n=_d(t,i);return Yi(n,n.next),Yi(t,t.next)}function vp(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Us(i,t))return t;do{if(Us(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&gd(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Lr(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&yp(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function yp(i,e){return St(i.prev,i,e.prev)<0&&St(e.next,i,i.next)<0}function Mp(i,e,t,n){let s=i;do s.z===0&&(s.z=tc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Sp(s)}function Sp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function tc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function bp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function gd(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function lr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&gd(i,e,t,n,s,r,a,o)}function Tp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Ep(i,e)&&(Lr(i,e)&&Lr(e,i)&&Ap(i,e)&&(St(i.prev,i,e.prev)||St(i,e.prev,e))||Us(i,e)&&St(i.prev,i,i.next)>0&&St(e.prev,e,e.next)>0)}function St(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Us(i,e){return i.x===e.x&&i.y===e.y}function xd(i,e,t,n){let s=Oa(St(i,e,t)),r=Oa(St(i,e,n)),a=Oa(St(t,n,i)),o=Oa(St(t,n,e));return!!(s!==r&&a!==o||s===0&&Fa(i,t,e)||r===0&&Fa(i,n,e)||a===0&&Fa(t,i,n)||o===0&&Fa(t,e,n))}function Fa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Oa(i){return i>0?1:i<0?-1:0}function Ep(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&xd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Lr(i,e){return St(i.prev,i,i.next)<0?St(i,e,i.next)>=0&&St(i,i.prev,e)>=0:St(i,e,i.prev)<0||St(i,i.next,e)<0}function Ap(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function _d(i,e){let t=nc(i.i,i.x,i.y),n=nc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function xu(i,e,t,n){let s=nc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Nr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function nc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function wp(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}function _u(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function vu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}function Cp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function es(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(yu(s))s.isRenderTargetTexture?(ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(yu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Zt(i){let e={};for(let t=0;t<i.length;t++){let n=es(i[t]);for(let s in n)e[s]=n[s]}return e}function yu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ip(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Vc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}function Si(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function cr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Np(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Mu(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function Dp(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}function yd(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Up(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Fp(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=yd(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Up(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function Su(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function bu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}function Op(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return oi;case"vector":case"vector2":case"vector3":case"vector4":return Ri;case"color":return Dr;case"quaternion":return li;case"bool":case"boolean":return ai;case"string":return ci}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Bp(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Op(i.type);if(i.times===void 0){let n=[],s=[];Dp(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),cr(i.settings)&&(t.settings={inTangents:Si(i.settings.inTangents,Float32Array),outTangents:Si(i.settings.outTangents,Float32Array)}),t}function Tu(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}function Iu(i,e){return i.distance-e.distance}function cc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)cc(r[a],e,t,!0)}}function qc(i,e,t,n){let s=Yp(n);switch(t){case Ic:return i*e;case Eo:return i*e/s.components*s.byteLength;case Ao:return i*e/s.components*s.byteLength;case Ci:return i*e*2/s.components*s.byteLength;case wo:return i*e*2/s.components*s.byteLength;case Pc:return i*e*3/s.components*s.byteLength;case bn:return i*e*4/s.components*s.byteLength;case Ro:return i*e*4/s.components*s.byteLength;case Wr:case Xr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case qr:case Yr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Io:case Lo:return Math.max(i,16)*Math.max(e,8)/4;case Co:case Po:return Math.max(i,8)*Math.max(e,8)/2;case No:case Do:case Fo:case Oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Uo:case Zr:case Bo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ko:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ho:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Go:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Vo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Wo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Xo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case qo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Yo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Zo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ko:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Jo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case $o:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case jo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Qo:case el:case tl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case nl:case il:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Kr:case sl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Yp(i){switch(i){case an:case Ac:return{byteLength:1,components:1};case qs:case wc:case Pn:return{byteLength:2,components:1};case bo:case To:return{byteLength:2,components:4};case In:case So:case pn:return{byteLength:4,components:1};case Rc:case Cc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var Pu,uc,Lu,Vr,Nu,Gs,Bn,Gt,rn,Ki,Vs,dc,fc,pc,Du,Ji,Uu,Fu,Ou,Bu,zu,ku,Hu,Gu,mc,gc,Vu,Wu,Xu,qu,Yu,Zu,Ku,Ju,$u,Ga,Va,Wa,ys,Xa,qa,Ya,Za,xc,ju,Qu,zn,_c,vc,yc,Mc,Sc,bc,Tc,Zl,ed,Ec,$i,Ws,vo,yo,bi,yn,Ms,Lt,Mo,ji,Ut,Xs,Sn,an,Ac,wc,qs,So,In,pn,Pn,bo,To,Qi,Rc,Cc,Ic,Pc,bn,ei,di,Eo,Ao,Ci,wo,Ro,Wr,Xr,qr,Yr,Co,Io,Po,Lo,No,Do,Uo,Fo,Oo,Zr,Bo,zo,ko,Ho,Go,Vo,Wo,Xo,qo,Yo,Zo,Ko,Jo,$o,jo,Qo,el,tl,nl,il,Kr,sl,zi,ki,ka,Kl,Jl,$l,jl,td,Lc,Jr,Ys,nd,rl,id,fi,Ct,$t,fr,ft,Ha,sd,rd,ad,od,Nc,ld,cd,Dc,Uc,Fc,Oc,Mn,Ss,Oh,Ts,fd,Un,qt,Bh,_s,Hi,kn,Me,Ft,D,yl,zh,Je,Ml,kh,Hh,rt,ss,Ka,Bf,Es,zf,bl,Ot,mt,Ja,un,mr,$a,Ye,rs,wn,kf,Hf,xi,ha,ln,Gh,Vh,ti,As,Gf,Wh,as,Xn,ua,er,Vf,Wf,Xh,qh,Yh,Zh,Xf,os,Tl,bt,Wt,qf,ws,pd,_i,da,Ze,Yt,gr,Rn,qn,Al,Yn,ls,cs,Kh,wl,Rl,Cl,Il,Pl,Ll,$n,jt,Zn,Cn,fa,hs,us,ds,vi,yi,Di,tr,pa,ma,Ui,Nt,ga,Yf,It,xr,_r,Pt,Zf,nr,Dl,tn,Kf,vn,Ul,fs,cn,ir,Ht,wt,Rs,Jt,Cs,Fl,Jf,$f,hn,jf,nn,Kn,Ol,xa,_a,Ti,dn,$h,Fi,va,jh,ya,Ma,Sa,Bl,ba,Qh,Ta,Rt,sr,eu,tu,ep,nu,Aa,zl,iu,kl,vr,Is,Ps,su,tp,yr,ni,ps,ru,wa,au,np,rr,ar,Mr,Oi,ip,Ra,Ei,ou,ja,ii,Qa,eo,lu,or,Ca,Hl,cu,Gi,hu,uu,Ai,Vi,Ls,du,Ql,Pa,La,Sr,br,Tr,si,Er,Ar,ri,Wi,Na,Da,Gl,Ua,Ns,fn,Ds,to,pu,mu,Vl,Wl,Xl,no,wr,io,Rr,so,Cr,ro,Ir,ec,ao,Xi,qi,ic,jn,Fs,Rp,wi,vd,Pp,Lp,Qt,oo,Zi,en,lo,co,Os,Fn,ho,uo,fo,po,sn,ai,Dr,oi,mo,li,ci,Ri,Ur,Dn,go,Md,On,Jn,sc,Bs,ms,xo,Fr,zs,ql,Eu,Au,ks,Ba,za,Nn,Or,Mi,wu,Ru,Vt,rc,Br,ac,zr,hi,oc,kr,ui,Yl,Hr,gs,xs,Hs,_o,Wc,zp,Xc,kp,Hp,Gp,Vp,Wp,Xp,qp,lc,_t,i4,Cu,Gr,hc,Yc=Ni(()=>{Pu=0,uc=1,Lu=2,Vr=1,Nu=2,Gs=3,Bn=0,Gt=1,rn=2,Ki=0,Vs=1,dc=2,fc=3,pc=4,Du=5,Ji=100,Uu=101,Fu=102,Ou=103,Bu=104,zu=200,ku=201,Hu=202,Gu=203,mc=204,gc=205,Vu=206,Wu=207,Xu=208,qu=209,Yu=210,Zu=211,Ku=212,Ju=213,$u=214,Ga=0,Va=1,Wa=2,ys=3,Xa=4,qa=5,Ya=6,Za=7,xc=0,ju=1,Qu=2,zn=0,_c=1,vc=2,yc=3,Mc=4,Sc=5,bc=6,Tc=7,Zl="attached",ed="detached",Ec=300,$i=301,Ws=302,vo=303,yo=304,bi=1e3,yn=1001,Ms=1002,Lt=1003,Mo=1004,ji=1005,Ut=1006,Xs=1007,Sn=1008,an=1009,Ac=1010,wc=1011,qs=1012,So=1013,In=1014,pn=1015,Pn=1016,bo=1017,To=1018,Qi=1020,Rc=35902,Cc=35899,Ic=1021,Pc=1022,bn=1023,ei=1026,di=1027,Eo=1028,Ao=1029,Ci=1030,wo=1031,Ro=1033,Wr=33776,Xr=33777,qr=33778,Yr=33779,Co=35840,Io=35841,Po=35842,Lo=35843,No=36196,Do=37492,Uo=37496,Fo=37488,Oo=37489,Zr=37490,Bo=37491,zo=37808,ko=37809,Ho=37810,Go=37811,Vo=37812,Wo=37813,Xo=37814,qo=37815,Yo=37816,Zo=37817,Ko=37818,Jo=37819,$o=37820,jo=37821,Qo=36492,el=36494,tl=36495,nl=36283,il=36284,Kr=36285,sl=36286,zi=2300,ki=2301,ka=2302,Kl=2303,Jl=2400,$l=2401,jl=2402,td=2500,Lc=0,Jr=1,Ys=2,nd=3200,rl=0,id=1,fi="",Ct="srgb",$t="srgb-linear",fr="linear",ft="srgb",Ha=7680,sd=519,rd=512,ad=513,od=514,Nc=515,ld=516,cd=517,Dc=518,Uc=519,Fc=35044,Oc="300 es",Mn=2e3,Ss=2001;Oh={},Ts=null;fd={[Ga]:Ga,[Wa]:Ya,[Xa]:Xa,[ys]:qa,[Va]:Va,[Ya]:Wa,[Za]:Za,[qa]:ys},Un=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bh=1234567,_s=Math.PI/180,Hi=180/Math.PI;kn={DEG2RAD:_s,RAD2DEG:Hi,generateUUID:Ln,clamp:at,euclideanModulo:Bc,mapLinear:Sf,inverseLerp:bf,lerp:hr,damp:Tf,pingpong:Ef,smoothstep:Af,smootherstep:wf,randInt:Rf,randFloat:Cf,randFloatSpread:If,seededRandom:Pf,degToRad:Lf,radToDeg:Nf,isPowerOfTwo:Df,ceilPowerOfTwo:Uf,floorPowerOfTwo:zc,setQuaternionFromProperEuler:Ff,normalize:Hc,denormalize:kc},Me=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ft=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],p=r[a+1],g=r[a+2],v=r[a+3];if(u!==v||l!==d||c!==p||h!==g){let x=l*d+c*p+h*g+u*v;x<0&&(d=-d,p=-p,g=-g,v=-v,x=-x);let f=1-o;if(x<.9995){let S=Math.acos(x),E=Math.sin(S);f=Math.sin(f*S)/E,o=Math.sin(o*S)/E,l=l*f+d*o,c=c*f+p*o,h=h*f+g*o,u=u*f+v*o}else{l=l*f+d*o,c=c*f+p*o,h=h*f+g*o,u=u*f+v*o;let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*p-c*d,e[t+1]=l*g+h*d+c*u-o*p,e[t+2]=c*g+h*p+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yl.copy(this).projectOnVector(e),this.sub(yl)}reflect(e){return this.sub(yl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yl=new D,zh=new Ft,Je=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],v=s[0],x=s[3],f=s[6],S=s[1],E=s[4],M=s[7],R=s[2],w=s[5],_=s[8];return r[0]=a*v+o*S+l*R,r[3]=a*x+o*E+l*w,r[6]=a*f+o*M+l*_,r[1]=c*v+h*S+u*R,r[4]=c*x+h*E+u*w,r[7]=c*f+h*M+u*_,r[2]=d*v+p*S+g*R,r[5]=d*x+p*E+g*w,r[8]=d*f+p*M+g*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,g=t*u+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(s*c-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=d*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=p*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Bi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ml.makeScale(e,t)),this}rotate(e){return Bi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ml.makeRotation(-e)),this}translate(e,t){return Bi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ml.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ml=new Je,kh=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hh=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);rt=Of();Ka=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ss===void 0&&(ss=bs("canvas")),ss.width=e.width,ss.height=e.height;let s=ss.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ss}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=bs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Qn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Qn(t[n]/255)*255):t[n]=Qn(t[n]);return{data:t,width:e.width,height:e.height}}else return ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Bf=0,Es=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=Ln(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Sl(s[a].image)):r.push(Sl(s[a]))}else r=Sl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};zf=0,bl=new D,Ot=class i extends Un{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=yn,s=yn,r=Ut,a=Sn,o=bn,l=an,c=i.DEFAULT_ANISOTROPY,h=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=Ln(),this.name="",this.source=new Es(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bl).x}get height(){return this.source.getSize(bl).y}get depth(){return this.source.getSize(bl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ec)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case bi:e.x=e.x-Math.floor(e.x);break;case yn:e.x=e.x<0?0:1;break;case Ms:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case bi:e.y=e.y-Math.floor(e.y);break;case yn:e.y=e.y<0?0:1;break;case Ms:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ot.DEFAULT_IMAGE=null;Ot.DEFAULT_MAPPING=Ec;Ot.DEFAULT_ANISOTROPY=1;mt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],v=l[2],x=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-x)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+x)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,M=(p+1)/2,R=(f+1)/2,w=(h+d)/4,_=(u+v)/4,b=(g+x)/4;return E>M&&E>R?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=w/n,r=_/n):M>R?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=w/s,r=b/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=_/r,s=b/r),this.set(n,s,r,t),this}let S=Math.sqrt((x-g)*(x-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(x-g)/S,this.y=(u-v)/S,this.z=(d-h)/S,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ja=class extends Un{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ut,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ot({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ut,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Es(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},un=class extends Ja{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},mr=class extends Ot{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},$a=class extends Ot{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Ye=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,u,d,p,g,v,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,p,g,v,x)}set(e,t,n,s,r,a,o,l,c,h,u,d,p,g,v,x){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=v,f[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/rs.setFromMatrixColumn(e,0).length(),r=1/rs.setFromMatrixColumn(e,1).length(),a=1/rs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,p=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,g=c*h,v=c*u;t[0]=d+v*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=v+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,g=c*h,v=c*u;t[0]=d-v*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,p=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=g*c-p,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=v-d*u,t[8]=g*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+g,t[10]=d-v*u}else if(e.order==="XZY"){let d=a*l,p=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=a*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(kf,e,Hf)}lookAt(e,t,n){let s=this.elements;return ln.subVectors(e,t),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),xi.crossVectors(n,ln),xi.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),xi.crossVectors(n,ln)),xi.normalize(),ha.crossVectors(ln,xi),s[0]=xi.x,s[4]=ha.x,s[8]=ln.x,s[1]=xi.y,s[5]=ha.y,s[9]=ln.y,s[2]=xi.z,s[6]=ha.z,s[10]=ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],v=n[6],x=n[10],f=n[14],S=n[3],E=n[7],M=n[11],R=n[15],w=s[0],_=s[4],b=s[8],U=s[12],L=s[1],F=s[5],z=s[9],H=s[13],N=s[2],G=s[6],Y=s[10],V=s[14],W=s[3],q=s[7],ee=s[11],ie=s[15];return r[0]=a*w+o*L+l*N+c*W,r[4]=a*_+o*F+l*G+c*q,r[8]=a*b+o*z+l*Y+c*ee,r[12]=a*U+o*H+l*V+c*ie,r[1]=h*w+u*L+d*N+p*W,r[5]=h*_+u*F+d*G+p*q,r[9]=h*b+u*z+d*Y+p*ee,r[13]=h*U+u*H+d*V+p*ie,r[2]=g*w+v*L+x*N+f*W,r[6]=g*_+v*F+x*G+f*q,r[10]=g*b+v*z+x*Y+f*ee,r[14]=g*U+v*H+x*V+f*ie,r[3]=S*w+E*L+M*N+R*W,r[7]=S*_+E*F+M*G+R*q,r[11]=S*b+E*z+M*Y+R*ee,r[15]=S*U+E*H+M*V+R*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],g=e[3],v=e[7],x=e[11],f=e[15],S=l*p-c*d,E=o*p-c*u,M=o*d-l*u,R=a*p-c*h,w=a*d-l*h,_=a*u-o*h;return t*(v*S-x*E+f*M)-n*(g*S-x*R+f*w)+s*(g*E-v*R+f*_)-r*(g*M-v*w+x*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],v=e[13],x=e[14],f=e[15],S=t*o-n*a,E=t*l-s*a,M=t*c-r*a,R=n*l-s*o,w=n*c-r*o,_=s*c-r*l,b=h*v-u*g,U=h*x-d*g,L=h*f-p*g,F=u*x-d*v,z=u*f-p*v,H=d*f-p*x,N=S*H-E*z+M*F+R*L-w*U+_*b;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/N;return e[0]=(o*H-l*z+c*F)*G,e[1]=(s*z-n*H-r*F)*G,e[2]=(v*_-x*w+f*R)*G,e[3]=(d*w-u*_-p*R)*G,e[4]=(l*L-a*H-c*U)*G,e[5]=(t*H-s*L+r*U)*G,e[6]=(x*M-g*_-f*E)*G,e[7]=(h*_-d*M+p*E)*G,e[8]=(a*z-o*L+c*b)*G,e[9]=(n*L-t*z-r*b)*G,e[10]=(g*w-v*M+f*S)*G,e[11]=(u*M-h*w-p*S)*G,e[12]=(o*U-a*F-l*b)*G,e[13]=(t*F-n*U+s*b)*G,e[14]=(v*E-g*R-x*S)*G,e[15]=(h*R-u*E+d*S)*G,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,g=r*u,v=a*h,x=a*u,f=o*u,S=l*c,E=l*h,M=l*u,R=n.x,w=n.y,_=n.z;return s[0]=(1-(v+f))*R,s[1]=(p+M)*R,s[2]=(g-E)*R,s[3]=0,s[4]=(p-M)*w,s[5]=(1-(d+f))*w,s[6]=(x+S)*w,s[7]=0,s[8]=(g+E)*_,s[9]=(x-S)*_,s[10]=(1-(d+v))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=rs.set(s[0],s[1],s[2]).length(),o=rs.set(s[4],s[5],s[6]).length(),l=rs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),wn.copy(this);let c=1/a,h=1/o,u=1/l;return wn.elements[0]*=c,wn.elements[1]*=c,wn.elements[2]*=c,wn.elements[4]*=h,wn.elements[5]*=h,wn.elements[6]*=h,wn.elements[8]*=u,wn.elements[9]*=u,wn.elements[10]*=u,t.setFromRotationMatrix(wn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Mn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),p=(n+s)/(n-s),g,v;if(l)g=r/(a-r),v=a*r/(a-r);else if(o===Mn)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Ss)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Mn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),p=-(n+s)/(n-s),g,v;if(l)g=1/(a-r),v=a/(a-r);else if(o===Mn)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===Ss)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},rs=new D,wn=new Ye,kf=new D(0,0,0),Hf=new D(1,1,1),xi=new D,ha=new D,ln=new D,Gh=new Ye,Vh=new Ft,ti=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Gh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Vh.setFromEuler(this),this.setFromQuaternion(Vh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ti.DEFAULT_ORDER="XYZ";As=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Gf=0,Wh=new D,as=new Ft,Xn=new Ye,ua=new D,er=new D,Vf=new D,Wf=new Ft,Xh=new D(1,0,0),qh=new D(0,1,0),Yh=new D(0,0,1),Zh={type:"added"},Xf={type:"removed"},os={type:"childadded",child:null},Tl={type:"childremoved",child:null},bt=class i extends Un{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gf++}),this.uuid=Ln(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new ti,n=new Ft,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ye},normalMatrix:{value:new Je}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new As,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return as.setFromAxisAngle(e,t),this.quaternion.multiply(as),this}rotateOnWorldAxis(e,t){return as.setFromAxisAngle(e,t),this.quaternion.premultiply(as),this}rotateX(e){return this.rotateOnAxis(Xh,e)}rotateY(e){return this.rotateOnAxis(qh,e)}rotateZ(e){return this.rotateOnAxis(Yh,e)}translateOnAxis(e,t){return Wh.copy(e).applyQuaternion(this.quaternion),this.position.add(Wh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Xh,e)}translateY(e){return this.translateOnAxis(qh,e)}translateZ(e){return this.translateOnAxis(Yh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ua.copy(e):ua.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(er,ua,this.up):Xn.lookAt(ua,er,this.up),this.quaternion.setFromRotationMatrix(Xn),s&&(Xn.extractRotation(s.matrixWorld),as.setFromRotationMatrix(Xn),this.quaternion.premultiply(as.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Zh),os.child=e,this.dispatchEvent(os),os.child=null):qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Xf),Tl.child=e,this.dispatchEvent(Tl),Tl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Zh),os.child=e,this.dispatchEvent(os),os.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,e,Vf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,Wf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};bt.DEFAULT_UP=new D(0,1,0);bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Wt=class extends bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},qf={type:"move"},ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let x=t.getJointPose(v,n),f=this._getHandJoint(c,v);x!==null&&(f.matrix.fromArray(x.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=x.radius),f.visible=x!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(qf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Wt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},pd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_i={h:0,s:0,l:0},da={h:0,s:0,l:0};Ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,rt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=rt.workingColorSpace){if(e=Bc(e,1),t=at(t,0,1),n=at(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=El(a,r,e+1/3),this.g=El(a,r,e),this.b=El(a,r,e-1/3)}return rt.colorSpaceToWorking(this,s),this}setStyle(e,t=Ct){function n(r){r!==void 0&&parseFloat(r)<1&&ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ct){let n=pd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qn(e.r),this.g=Qn(e.g),this.b=Qn(e.b),this}copyLinearToSRGB(e){return this.r=vs(e.r),this.g=vs(e.g),this.b=vs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ct){return rt.workingToColorSpace(Yt.copy(this),e),Math.round(at(Yt.r*255,0,255))*65536+Math.round(at(Yt.g*255,0,255))*256+Math.round(at(Yt.b*255,0,255))}getHexString(e=Ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(Yt.copy(this),t);let n=Yt.r,s=Yt.g,r=Yt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(Yt.copy(this),t),e.r=Yt.r,e.g=Yt.g,e.b=Yt.b,e}getStyle(e=Ct){rt.workingToColorSpace(Yt.copy(this),e);let t=Yt.r,n=Yt.g,s=Yt.b;return e!==Ct?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(_i),this.setHSL(_i.h+e,_i.s+t,_i.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_i),e.getHSL(da);let n=hr(_i.h,da.h,t),s=hr(_i.s,da.s,t),r=hr(_i.l,da.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yt=new Ze;Ze.NAMES=pd;gr=class extends bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ti,this.environmentIntensity=1,this.environmentRotation=new ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Rn=new D,qn=new D,Al=new D,Yn=new D,ls=new D,cs=new D,Kh=new D,wl=new D,Rl=new D,Cl=new D,Il=new mt,Pl=new mt,Ll=new mt,$n=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Rn.subVectors(e,t),s.cross(Rn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Rn.subVectors(s,t),qn.subVectors(n,t),Al.subVectors(e,t);let a=Rn.dot(Rn),o=Rn.dot(qn),l=Rn.dot(Al),c=qn.dot(qn),h=qn.dot(Al),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Yn)===null?!1:Yn.x>=0&&Yn.y>=0&&Yn.x+Yn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Yn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Yn.x),l.addScaledVector(a,Yn.y),l.addScaledVector(o,Yn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Il.setScalar(0),Pl.setScalar(0),Ll.setScalar(0),Il.fromBufferAttribute(e,t),Pl.fromBufferAttribute(e,n),Ll.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Il,r.x),a.addScaledVector(Pl,r.y),a.addScaledVector(Ll,r.z),a}static isFrontFacing(e,t,n,s){return Rn.subVectors(n,t),qn.subVectors(e,t),Rn.cross(qn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Rn.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),Rn.cross(qn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ls.subVectors(s,n),cs.subVectors(r,n),wl.subVectors(e,n);let l=ls.dot(wl),c=cs.dot(wl);if(l<=0&&c<=0)return t.copy(n);Rl.subVectors(e,s);let h=ls.dot(Rl),u=cs.dot(Rl);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(ls,a);Cl.subVectors(e,r);let p=ls.dot(Cl),g=cs.dot(Cl);if(g>=0&&p<=g)return t.copy(r);let v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(cs,o);let x=h*g-p*u;if(x<=0&&u-h>=0&&p-g>=0)return Kh.subVectors(r,s),o=(u-h)/(u-h+(p-g)),t.copy(s).addScaledVector(Kh,o);let f=1/(x+v+d);return a=v*f,o=d*f,t.copy(n).addScaledVector(ls,a).addScaledVector(cs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},jt=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Cn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Cn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Cn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Cn):Cn.fromBufferAttribute(r,a),Cn.applyMatrix4(e.matrixWorld),this.expandByPoint(Cn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fa.copy(n.boundingBox)),fa.applyMatrix4(e.matrixWorld),this.union(fa)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Cn),Cn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(tr),pa.subVectors(this.max,tr),hs.subVectors(e.a,tr),us.subVectors(e.b,tr),ds.subVectors(e.c,tr),vi.subVectors(us,hs),yi.subVectors(ds,us),Di.subVectors(hs,ds);let t=[0,-vi.z,vi.y,0,-yi.z,yi.y,0,-Di.z,Di.y,vi.z,0,-vi.x,yi.z,0,-yi.x,Di.z,0,-Di.x,-vi.y,vi.x,0,-yi.y,yi.x,0,-Di.y,Di.x,0];return!Nl(t,hs,us,ds,pa)||(t=[1,0,0,0,1,0,0,0,1],!Nl(t,hs,us,ds,pa))?!1:(ma.crossVectors(vi,yi),t=[ma.x,ma.y,ma.z],Nl(t,hs,us,ds,pa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Cn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Cn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Zn=[new D,new D,new D,new D,new D,new D,new D,new D],Cn=new D,fa=new jt,hs=new D,us=new D,ds=new D,vi=new D,yi=new D,Di=new D,tr=new D,pa=new D,ma=new D,Ui=new D;Nt=new D,ga=new Me,Yf=0,It=class extends Un{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Fc,this.updateRanges=[],this.gpuType=pn,this.version=0,this._normalizationScale=e!==void 0?al(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ga.fromBufferAttribute(this,t),ga.applyMatrix3(e),this.setXY(t,ga.x,ga.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):kc(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Hc(e,this.array)}},xr=class extends It{constructor(e,t,n){super(new Uint16Array(e),t,n)}},_r=class extends It{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Pt=class extends It{constructor(e,t,n){super(new Float32Array(e),t,n)}},Zf=new jt,nr=new D,Dl=new D,tn=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Zf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;nr.subVectors(e,this.center);let t=nr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(nr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Dl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(nr.copy(e.center).add(Dl)),this.expandByPoint(nr.copy(e.center).sub(Dl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Kf=0,vn=new Ye,Ul=new bt,fs=new D,cn=new jt,ir=new jt,Ht=new D,wt=class i extends Un{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=Ln(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(yf(e)?_r:xr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return vn.makeRotationFromQuaternion(e),this.applyMatrix4(vn),this}rotateX(e){return vn.makeRotationX(e),this.applyMatrix4(vn),this}rotateY(e){return vn.makeRotationY(e),this.applyMatrix4(vn),this}rotateZ(e){return vn.makeRotationZ(e),this.applyMatrix4(vn),this}translate(e,t,n){return vn.makeTranslation(e,t,n),this.applyMatrix4(vn),this}scale(e,t,n){return vn.makeScale(e,t,n),this.applyMatrix4(vn),this}lookAt(e){return Ul.lookAt(e),Ul.updateMatrix(),this.applyMatrix4(Ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fs).negate(),this.translate(fs.x,fs.y,fs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Pt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ht.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(Ht),Ht.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(Ht)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(cn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ir.setFromBufferAttribute(o),this.morphTargetsRelative?(Ht.addVectors(cn.min,ir.min),cn.expandByPoint(Ht),Ht.addVectors(cn.max,ir.max),cn.expandByPoint(Ht)):(cn.expandByPoint(ir.min),cn.expandByPoint(ir.max))}cn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ht.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ht));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ht.fromBufferAttribute(o,c),l&&(fs.fromBufferAttribute(e,c),Ht.add(fs)),s=Math.max(s,n.distanceToSquared(Ht))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new It(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let U=0;U<n.count;U++)o[U]=new D,l[U]=new D;let h=new D,u=new D,d=new D,p=new Me,g=new Me,v=new Me,x=new D,f=new D;function S(U,L,F){c[U]=c[L]=c[F]=1,h.fromBufferAttribute(n,U),u.fromBufferAttribute(n,L),d.fromBufferAttribute(n,F),p.fromBufferAttribute(r,U),g.fromBufferAttribute(r,L),v.fromBufferAttribute(r,F),u.sub(h),d.sub(h),g.sub(p),v.sub(p);let z=1/(g.x*v.y-v.x*g.y);isFinite(z)&&(x.copy(u).multiplyScalar(v.y).addScaledVector(d,-g.y).multiplyScalar(z),f.copy(d).multiplyScalar(g.x).addScaledVector(u,-v.x).multiplyScalar(z),o[U].add(x),o[L].add(x),o[F].add(x),l[U].add(f),l[L].add(f),l[F].add(f))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let U=0,L=E.length;U<L;++U){let F=E[U],z=F.start,H=F.count;for(let N=z,G=z+H;N<G;N+=3)S(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let M=new D,R=new D,w=new D,_=new D;function b(U){w.fromBufferAttribute(s,U),_.copy(w);let L=o[U];M.copy(L),M.sub(w.multiplyScalar(w.dot(L))).normalize(),R.crossVectors(_,L);let z=R.dot(l[U])<0?-1:1;a.setXYZW(U,M.x,M.y,M.z,z)}for(let U=0,L=n.count;U<L;++U)c[U]&&b(U);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new It(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),v=e.getX(d+1),x=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,x),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,x),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ht.fromBufferAttribute(e,t),Ht.normalize(),e.setXYZ(t,Ht.x,Ht.y,Ht.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,g=0;for(let v=0,x=l.length;v<x;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let f=0;f<h;f++)d[g++]=c[p++]}return new It(d,h,u)}if(this.index===null)return ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=e(d,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Fc,this.updateRanges=[],this.version=0,this.uuid=Ln()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Jh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Jh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};Jt=new D,Cs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?al(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){pr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new It(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){pr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):kc(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Hc(e,this.data.array)}},Fl=new D,Jf=new D,$f=new Je,hn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Fl.subVectors(n,t).cross(Jf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Fl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||$f.getNormalMatrix(e),s=this.coplanarPoint(Fl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},jf=0,nn=class extends Un{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=Ln(),this.name="",this.type="Material",this.blending=Vs,this.side=Bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mc,this.blendDst=gc,this.blendEquation=Ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ha,this.stencilZFail=Ha,this.stencilZPass=Ha,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new hn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Me().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Kn=new D,Ol=new D,xa=new D,_a=new D,Ti=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Kn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Kn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Kn.copy(this.origin).addScaledVector(this.direction,t),Kn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ol.copy(e).add(t).multiplyScalar(.5),xa.copy(t).sub(e).normalize(),_a.copy(this.origin).sub(Ol);let r=e.distanceTo(t)*.5,a=-this.direction.dot(xa),o=_a.dot(this.direction),l=-_a.dot(xa),c=_a.lengthSq(),h=Math.abs(1-a*a),u,d,p,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let v=1/h;u*=v,d*=v,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ol).addScaledVector(xa,d),p}intersectSphere(e,t){if(e.radius<0)return null;Kn.subVectors(e.center,this.origin);let n=Kn.dot(this.direction),s=Kn.dot(Kn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Kn)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,p=e.z-a.z,g=t.x-a.x,v=t.y-a.y,x=t.z-a.z,f=n.x-a.x,S=n.y-a.y,E=n.z-a.z,M=Math.abs(l),R=Math.abs(c),w=Math.abs(h),_,b,U,L,F,z,H,N,G,Y,V,W;if(M>=R&&M>=w?(U=l,z=u,G=g,W=f,l>=0?(_=c,b=h,L=d,F=p,H=v,N=x,Y=S,V=E):(_=h,b=c,L=p,F=d,H=x,N=v,Y=E,V=S)):R>=w?(U=c,z=d,G=v,W=S,c>=0?(_=h,b=l,L=p,F=u,H=x,N=g,Y=E,V=f):(_=l,b=h,L=u,F=p,H=g,N=x,Y=f,V=E)):(U=h,z=p,G=x,W=E,h>=0?(_=l,b=c,L=u,F=d,H=g,N=v,Y=f,V=S):(_=c,b=l,L=d,F=u,H=v,N=g,Y=S,V=f)),U===0)return null;let q=_/U,ee=b/U,ie=1/U,Ae=L-q*z,Le=F-ee*z,X=H-q*G,Te=N-ee*G,Ce=Y-q*W,Oe=V-ee*W,Se=Ce*Te-Oe*X,Ge=Ae*Oe-Le*Ce,pt=X*Le-Te*Ae;if(s){if(Se<0||Ge<0||pt<0)return null}else if((Se<0||Ge<0||pt<0)&&(Se>0||Ge>0||pt>0))return null;let Ve=Se+Ge+pt;if(Ve===0)return null;let je=ie*(Se*z+Ge*G+pt*W);return(Ve>0?je<0:je>0)?null:this.at(je/Ve,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},dn=class extends nn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=xc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},$h=new Ye,Fi=new Ti,va=new tn,jh=new D,ya=new D,Ma=new D,Sa=new D,Bl=new D,ba=new D,Qh=new D,Ta=new D,Rt=class extends bt{constructor(e=new wt,t=new dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ba.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Bl.fromBufferAttribute(u,e),a?ba.addScaledVector(Bl,h):ba.addScaledVector(Bl.sub(t),h))}t.add(ba)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(r),Fi.copy(e.ray).recast(e.near),!(va.containsPoint(Fi.origin)===!1&&(Fi.intersectSphere(va,jh)===null||Fi.origin.distanceToSquared(jh)>(e.far-e.near)**2))&&($h.copy(r).invert(),Fi.copy(e.ray).applyMatrix4($h),!(n.boundingBox!==null&&Fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Fi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let x=d[g],f=a[x.materialIndex],S=Math.max(x.start,p.start),E=Math.min(o.count,Math.min(x.start+x.count,p.start+p.count));for(let M=S,R=E;M<R;M+=3){let w=o.getX(M),_=o.getX(M+1),b=o.getX(M+2);s=Ea(this,f,e,n,c,h,u,w,_,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let x=g,f=v;x<f;x+=3){let S=o.getX(x),E=o.getX(x+1),M=o.getX(x+2);s=Ea(this,a,e,n,c,h,u,S,E,M),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let x=d[g],f=a[x.materialIndex],S=Math.max(x.start,p.start),E=Math.min(l.count,Math.min(x.start+x.count,p.start+p.count));for(let M=S,R=E;M<R;M+=3){let w=M,_=M+1,b=M+2;s=Ea(this,f,e,n,c,h,u,w,_,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let x=g,f=v;x<f;x+=3){let S=x,E=x+1,M=x+2;s=Ea(this,a,e,n,c,h,u,S,E,M),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};sr=new mt,eu=new mt,tu=new mt,ep=new mt,nu=new Ye,Aa=new D,zl=new tn,iu=new Ye,kl=new Ti,vr=class extends Rt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Zl,this.bindMatrix=new Ye,this.bindMatrixInverse=new Ye,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new jt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Aa),this.boundingBox.expandByPoint(Aa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new tn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Aa),this.boundingSphere.expandByPoint(Aa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zl.copy(this.boundingSphere),zl.applyMatrix4(s),e.ray.intersectsSphere(zl)!==!1&&(iu.copy(s).invert(),kl.copy(e.ray).applyMatrix4(iu),!(this.boundingBox!==null&&kl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,kl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new mt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Zl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ed?this.bindMatrixInverse.copy(this.bindMatrix).invert():ze("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;eu.fromBufferAttribute(s.attributes.skinIndex,e),tu.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(sr.copy(t),t.set(0,0,0,0)):(sr.set(t.x,t.y,t.z,1),t.set(0,0,0)),sr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=tu.getComponent(r);if(a!==0){let o=eu.getComponent(r);nu.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(ep.copy(sr).applyMatrix4(nu),a)}}return t.isVector4&&(t.w=sr.w),t.applyMatrix4(this.bindMatrixInverse)}},Is=class extends bt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ps=class extends Ot{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Lt,h=Lt,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},su=new Ye,tp=new Ye,yr=class i{constructor(e=[],t=[]){this.uuid=Ln(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ze("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ye)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ye;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:tp;su.multiplyMatrices(o,t[r]),su.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ps(t,e,e,bn,pn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(ze("Skeleton: No bone found with UUID:",r),a=new Is),this.bones.push(a),this.boneInverses.push(new Ye().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},ni=class extends It{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ps=new Ye,ru=new Ye,wa=[],au=new jt,np=new Ye,rr=new Rt,ar=new tn,Mr=class extends Rt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ni(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,np)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new jt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ps),au.copy(e.boundingBox).applyMatrix4(ps),this.boundingBox.union(au)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new tn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ps),ar.copy(e.boundingSphere).applyMatrix4(ps),this.boundingSphere.union(ar)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(rr.geometry=this.geometry,rr.material=this.material,rr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ar.copy(this.boundingSphere),ar.applyMatrix4(n),e.ray.intersectsSphere(ar)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ps),ru.multiplyMatrices(n,ps),rr.matrixWorld=ru,rr.raycast(e,wa);for(let a=0,o=wa.length;a<o;a++){let l=wa[a];l.instanceId=r,l.object=this,t.push(l)}wa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ni(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ps(new Float32Array(s*this.count),s,this.count,Eo,pn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Oi=new tn,ip=new Me(.5,.5),Ra=new D,Ei=class{constructor(e=new hn,t=new hn,n=new hn,s=new hn,r=new hn,a=new hn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Mn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],p=r[7],g=r[8],v=r[9],x=r[10],f=r[11],S=r[12],E=r[13],M=r[14],R=r[15];if(s[0].setComponents(c-a,p-h,f-g,R-S).normalize(),s[1].setComponents(c+a,p+h,f+g,R+S).normalize(),s[2].setComponents(c+o,p+u,f+v,R+E).normalize(),s[3].setComponents(c-o,p-u,f-v,R-E).normalize(),n)s[4].setComponents(l,d,x,M).normalize(),s[5].setComponents(c-l,p-d,f-x,R-M).normalize();else if(s[4].setComponents(c-l,p-d,f-x,R-M).normalize(),t===Mn)s[5].setComponents(c+l,p+d,f+x,R+M).normalize();else if(t===Ss)s[5].setComponents(l,d,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Oi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Oi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Oi)}intersectsSprite(e){Oi.center.set(0,0,0);let t=ip.distanceTo(e.center);return Oi.radius=.7071067811865476+t,Oi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Oi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ra.x=s.normal.x>0?e.max.x:e.min.x,Ra.y=s.normal.y>0?e.max.y:e.min.y,Ra.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ra)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ou=new Ye,ja=class i{constructor(){this.coordinateSystem=Mn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];ou.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ei),n[s].setFromProjectionMatrix(ou,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ei),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}},ii=class extends nn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Qa=new D,eo=new D,lu=new Ye,or=new Ti,Ca=new tn,Hl=new D,cu=new D,Gi=class extends bt{constructor(e=new wt,t=new ii){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Qa.fromBufferAttribute(t,s-1),eo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Qa.distanceTo(eo);e.setAttribute("lineDistance",new Pt(n,1))}else ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ca.copy(n.boundingSphere),Ca.applyMatrix4(s),Ca.radius+=r,e.ray.intersectsSphere(Ca)===!1)return;lu.copy(s).invert(),or.copy(e.ray).applyMatrix4(lu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=p,x=g-1;v<x;v+=c){let f=h.getX(v),S=h.getX(v+1),E=Ia(this,e,or,l,f,S,v);E&&t.push(E)}if(this.isLineLoop){let v=h.getX(g-1),x=h.getX(p),f=Ia(this,e,or,l,v,x,g-1);f&&t.push(f)}}else{let p=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let v=p,x=g-1;v<x;v+=c){let f=Ia(this,e,or,l,v,v+1,v);f&&t.push(f)}if(this.isLineLoop){let v=Ia(this,e,or,l,g-1,p,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};hu=new D,uu=new D,Ai=class extends Gi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)hu.fromBufferAttribute(t,s),uu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+hu.distanceTo(uu);e.setAttribute("lineDistance",new Pt(n,1))}else ze("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Vi=class extends Gi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ls=class extends nn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},du=new Ye,Ql=new Ti,Pa=new tn,La=new D,Sr=class extends bt{constructor(e=new wt,t=new Ls){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pa.copy(n.boundingSphere),Pa.applyMatrix4(s),Pa.radius+=r,e.ray.intersectsSphere(Pa)===!1)return;du.copy(s).invert(),Ql.copy(e.ray).applyMatrix4(du);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=d,v=p;g<v;g++){let x=c.getX(g);La.fromBufferAttribute(u,x),fu(La,x,l,s,e,t,this)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=d,v=p;g<v;g++)La.fromBufferAttribute(u,g),fu(La,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};br=class extends Ot{constructor(e=[],t=$i,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Tr=class extends Ot{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},si=class extends Ot{constructor(e,t,n=In,s,r,a,o=Lt,l=Lt,c,h=ei,u=1){if(h!==ei&&h!==di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Es(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Er=class extends si{constructor(e,t=In,n=$i,s,r,a=Lt,o=Lt,l,c=ei){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ar=class extends Ot{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ri=class i extends wt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Pt(c,3)),this.setAttribute("normal",new Pt(h,3)),this.setAttribute("uv",new Pt(u,2));function g(v,x,f,S,E,M,R,w,_,b,U){let L=M/_,F=R/b,z=M/2,H=R/2,N=w/2,G=_+1,Y=b+1,V=0,W=0,q=new D;for(let ee=0;ee<Y;ee++){let ie=ee*F-H;for(let Ae=0;Ae<G;Ae++){let Le=Ae*L-z;q[v]=Le*S,q[x]=ie*E,q[f]=N,c.push(q.x,q.y,q.z),q[v]=0,q[x]=0,q[f]=w>0?1:-1,h.push(q.x,q.y,q.z),u.push(Ae/_),u.push(1-ee/b),V+=1}}for(let ee=0;ee<b;ee++)for(let ie=0;ie<_;ie++){let Ae=d+ie+G*ee,Le=d+ie+G*(ee+1),X=d+(ie+1)+G*(ee+1),Te=d+(ie+1)+G*ee;l.push(Ae,Le,Te),l.push(Le,X,Te),W+=6}o.addGroup(p,W,U),p+=W,d+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Wi=class i extends wt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],g=0,v=[],x=n/2,f=0;S(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Pt(u,3)),this.setAttribute("normal",new Pt(d,3)),this.setAttribute("uv",new Pt(p,2));function S(){let M=new D,R=new D,w=0,_=(t-e)/n;for(let b=0;b<=r;b++){let U=[],L=b/r,F=L*(t-e)+e;for(let z=0;z<=s;z++){let H=z/s,N=H*l+o,G=Math.sin(N),Y=Math.cos(N);R.x=F*G,R.y=-L*n+x,R.z=F*Y,u.push(R.x,R.y,R.z),M.set(G,_,Y).normalize(),d.push(M.x,M.y,M.z),p.push(H,1-L),U.push(g++)}v.push(U)}for(let b=0;b<s;b++)for(let U=0;U<r;U++){let L=v[U][b],F=v[U+1][b],z=v[U+1][b+1],H=v[U][b+1];(e>0||U!==0)&&(h.push(L,F,H),w+=3),(t>0||U!==r-1)&&(h.push(F,z,H),w+=3)}c.addGroup(f,w,0),f+=w}function E(M){let R=g,w=new Me,_=new D,b=0,U=M===!0?e:t,L=M===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,x*L,0),d.push(0,L,0),p.push(.5,.5),g++;let F=g;for(let z=0;z<=s;z++){let N=z/s*l+o,G=Math.cos(N),Y=Math.sin(N);_.x=U*Y,_.y=x*L,_.z=U*G,u.push(_.x,_.y,_.z),d.push(0,L,0),w.x=G*.5+.5,w.y=Y*.5*L+.5,p.push(w.x,w.y),g++}for(let z=0;z<s;z++){let H=R+z,N=F+z;M===!0?h.push(N,N+1,H):h.push(N+1,N,H),b+=3}c.addGroup(f,b,M===!0?1:2),f+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Na=new D,Da=new D,Gl=new D,Ua=new $n,Ns=class extends wt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(_s*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d=new Map,p=[];for(let g=0;g<l;g+=3){a?(c[0]=a.getX(g),c[1]=a.getX(g+1),c[2]=a.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:v,b:x,c:f}=Ua;if(v.fromBufferAttribute(o,c[0]),x.fromBufferAttribute(o,c[1]),f.fromBufferAttribute(o,c[2]),Ua.getNormal(Gl),u[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,u[1]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,u[2]=`${Math.round(f.x*s)},${Math.round(f.y*s)},${Math.round(f.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let S=0;S<3;S++){let E=(S+1)%3,M=u[S],R=u[E],w=Ua[h[S]],_=Ua[h[E]],b=`${M}_${R}`,U=`${R}_${M}`,L=d.get(U);L?(Gl.dot(L.normal)<=r&&(p.push(w.x,w.y,w.z),p.push(_.x,_.y,_.z)),d.set(U,null)):d.has(b)||d.set(b,{index0:c[S],index1:c[E],normal:Gl.clone()})}}for(let g of d.values())if(g){let{index0:v,index1:x}=g;Na.fromBufferAttribute(o,v),Da.fromBufferAttribute(o,x),p.push(Na.x,Na.y,Na.z),p.push(Da.x,Da.y,Da.z)}this.setAttribute("position",new Pt(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(a-h)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Me:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,s=[],r=[],a=[],o=new D,l=new Ye;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(at(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(at(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ds=class extends fn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Me){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},to=class extends Ds{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};pu=new D,mu=new D,Vl=new Gc,Wl=new Gc,Xl=new Gc,no=class extends fn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(mu.subVectors(s[0],s[1]).add(s[0]),c=mu);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(pu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=pu),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(d),p),x=Math.pow(d.distanceToSquared(h),p);v<1e-4&&(v=1),g<1e-4&&(g=v),x<1e-4&&(x=v),Vl.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,v,x),Wl.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,v,x),Xl.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,v,x)}else this.curveType==="catmullrom"&&(Vl.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Wl.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Xl.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Vl.calc(l),Wl.calc(l),Xl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};wr=class extends fn{constructor(e=new Me,t=new Me,n=new Me,s=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Me){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(dr(e,s.x,r.x,a.x,o.x),dr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},io=class extends fn{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(dr(e,s.x,r.x,a.x,o.x),dr(e,s.y,r.y,a.y,o.y),dr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Rr=class extends fn{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},so=class extends fn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cr=class extends fn{constructor(e=new Me,t=new Me,n=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Me){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ur(e,s.x,r.x,a.x),ur(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ro=class extends fn{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ur(e,s.x,r.x,a.x),ur(e,s.y,r.y,a.y),ur(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ir=class extends fn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(gu(o,l.x,c.x,h.x,u.x),gu(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Me().fromArray(s))}return this}},ec=Object.freeze({__proto__:null,ArcCurve:to,CatmullRomCurve3:no,CubicBezierCurve:wr,CubicBezierCurve3:io,EllipseCurve:Ds,LineCurve:Rr,LineCurve3:so,QuadraticBezierCurve:Cr,QuadraticBezierCurve3:ro,SplineCurve:Ir}),ao=class extends fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ec[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new ec[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Xi=class extends ao{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Rr(this.currentPoint.clone(),new Me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Cr(this.currentPoint.clone(),new Me(e,t),new Me(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new wr(this.currentPoint.clone(),new Me(e,t),new Me(n,s),new Me(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ir(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Ds(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},qi=class extends Xi{constructor(e){super(e),this.uuid=Ln(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Xi().fromJSON(s))}return this}};ic=class{static triangulate(e,t,n=2){return up(e,t,n)}},jn=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];_u(e),vu(n,e);let a=e.length;t.forEach(_u);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,vu(n,t[l]);let o=ic.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};Fs=class i extends wt{constructor(e=new qi([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Pt(s,3)),this.setAttribute("uv",new Pt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:Rp,E,M=!1,R,w,_,b;if(f){E=f.getSpacedPoints(h),M=!0,d=!1;let te=f.isCatmullRomCurve3?f.closed:!1;R=f.computeFrenetFrames(h,te),w=new D,_=new D,b=new D}d||(x=0,p=0,g=0,v=0);let U=o.extractPoints(c),L=U.shape,F=U.holes;if(!jn.isClockWise(L)){L=L.reverse();for(let te=0,ge=F.length;te<ge;te++){let _e=F[te];jn.isClockWise(_e)&&(F[te]=_e.reverse())}}function H(te){let _e=10000000000000001e-36,Ie=te[0];for(let he=1;he<=te.length;he++){let We=he%te.length,Be=te[We],tt=Be.x-Ie.x,nt=Be.y-Ie.y,ht=tt*tt+nt*nt,O=Math.max(Math.abs(Be.x),Math.abs(Be.y),Math.abs(Ie.x),Math.abs(Ie.y)),yt=_e*O*O;if(ht<=yt){te.splice(We,1),he--;continue}Ie=Be}}H(L),F.forEach(H);let N=F.length,G=L;for(let te=0;te<N;te++){let ge=F[te];L=L.concat(ge)}function Y(te,ge,_e){return ge||qe("ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(ge,_e)}let V=L.length;function W(te,ge,_e){let Ie,he,We,Be=te.x-ge.x,tt=te.y-ge.y,nt=_e.x-te.x,ht=_e.y-te.y,O=Be*Be+tt*tt,yt=Be*ht-tt*nt;if(Math.abs(yt)>Number.EPSILON){let $e=Math.sqrt(O),ut=Math.sqrt(nt*nt+ht*ht),pe=ge.x-tt/$e,vt=ge.y+Be/$e,Ne=_e.x-ht/ut,Xe=_e.y+nt/ut,A=((Ne-pe)*ht-(Xe-vt)*nt)/(Be*ht-tt*nt);Ie=pe+Be*A-te.x,he=vt+tt*A-te.y;let y=Ie*Ie+he*he;if(y<=2)return new Me(Ie,he);We=Math.sqrt(y/2)}else{let $e=!1;Be>Number.EPSILON?nt>Number.EPSILON&&($e=!0):Be<-Number.EPSILON?nt<-Number.EPSILON&&($e=!0):Math.sign(tt)===Math.sign(ht)&&($e=!0),$e?(Ie=-tt,he=Be,We=Math.sqrt(O)):(Ie=Be,he=tt,We=Math.sqrt(O/2))}return new Me(Ie/We,he/We)}let q=[];for(let te=0,ge=G.length,_e=ge-1,Ie=te+1;te<ge;te++,_e++,Ie++)_e===ge&&(_e=0),Ie===ge&&(Ie=0),q[te]=W(G[te],G[_e],G[Ie]);let ee=[],ie,Ae=q.concat();for(let te=0,ge=N;te<ge;te++){let _e=F[te];ie=[];for(let Ie=0,he=_e.length,We=he-1,Be=Ie+1;Ie<he;Ie++,We++,Be++)We===he&&(We=0),Be===he&&(Be=0),ie[Ie]=W(_e[Ie],_e[We],_e[Be]);ee.push(ie),Ae=Ae.concat(ie)}let Le;if(x===0)Le=jn.triangulateShape(G,F);else{let te=[],ge=[];for(let _e=0;_e<x;_e++){let Ie=_e/x,he=p*Math.cos(Ie*Math.PI/2),We=g*Math.sin(Ie*Math.PI/2)+v;for(let Be=0,tt=G.length;Be<tt;Be++){let nt=Y(G[Be],q[Be],We);Ge(nt.x,nt.y,-he),Ie===0&&te.push(nt)}for(let Be=0,tt=N;Be<tt;Be++){let nt=F[Be];ie=ee[Be];let ht=[];for(let O=0,yt=nt.length;O<yt;O++){let $e=Y(nt[O],ie[O],We);Ge($e.x,$e.y,-he),Ie===0&&ht.push($e)}Ie===0&&ge.push(ht)}}Le=jn.triangulateShape(te,ge)}let X=Le.length,Te=g+v;for(let te=0;te<V;te++){let ge=d?Y(L[te],Ae[te],Te):L[te];M?(_.copy(R.normals[0]).multiplyScalar(ge.x),w.copy(R.binormals[0]).multiplyScalar(ge.y),b.copy(E[0]).add(_).add(w),Ge(b.x,b.y,b.z)):Ge(ge.x,ge.y,0)}for(let te=1;te<=h;te++)for(let ge=0;ge<V;ge++){let _e=d?Y(L[ge],Ae[ge],Te):L[ge];M?(_.copy(R.normals[te]).multiplyScalar(_e.x),w.copy(R.binormals[te]).multiplyScalar(_e.y),b.copy(E[te]).add(_).add(w),Ge(b.x,b.y,b.z)):Ge(_e.x,_e.y,u/h*te)}for(let te=x-1;te>=0;te--){let ge=te/x,_e=p*Math.cos(ge*Math.PI/2),Ie=g*Math.sin(ge*Math.PI/2)+v;for(let he=0,We=G.length;he<We;he++){let Be=Y(G[he],q[he],Ie);Ge(Be.x,Be.y,u+_e)}for(let he=0,We=F.length;he<We;he++){let Be=F[he];ie=ee[he];for(let tt=0,nt=Be.length;tt<nt;tt++){let ht=Y(Be[tt],ie[tt],Ie);M?Ge(ht.x,ht.y+E[h-1].y,E[h-1].x+_e):Ge(ht.x,ht.y,u+_e)}}}Ce(),Oe();function Ce(){let te=s.length/3;if(d){let ge=0,_e=V*ge;for(let Ie=0;Ie<X;Ie++){let he=Le[Ie];pt(he[2]+_e,he[1]+_e,he[0]+_e)}ge=h+x*2,_e=V*ge;for(let Ie=0;Ie<X;Ie++){let he=Le[Ie];pt(he[0]+_e,he[1]+_e,he[2]+_e)}}else{for(let ge=0;ge<X;ge++){let _e=Le[ge];pt(_e[2],_e[1],_e[0])}for(let ge=0;ge<X;ge++){let _e=Le[ge];pt(_e[0]+V*h,_e[1]+V*h,_e[2]+V*h)}}n.addGroup(te,s.length/3-te,0)}function Oe(){let te=s.length/3,ge=0;Se(G,ge),ge+=G.length;for(let _e=0,Ie=F.length;_e<Ie;_e++){let he=F[_e];Se(he,ge),ge+=he.length}n.addGroup(te,s.length/3-te,1)}function Se(te,ge){let _e=te.length;for(;--_e>=0;){let Ie=_e,he=_e-1;he<0&&(he=te.length-1);for(let We=0,Be=h+x*2;We<Be;We++){let tt=V*We,nt=V*(We+1),ht=ge+Ie+tt,O=ge+he+tt,yt=ge+he+nt,$e=ge+Ie+nt;Ve(ht,O,yt,$e)}}}function Ge(te,ge,_e){l.push(te),l.push(ge),l.push(_e)}function pt(te,ge,_e){je(te),je(ge),je(_e);let Ie=s.length/3,he=S.generateTopUV(n,s,Ie-3,Ie-2,Ie-1);st(he[0]),st(he[1]),st(he[2])}function Ve(te,ge,_e,Ie){je(te),je(ge),je(Ie),je(ge),je(_e),je(Ie);let he=s.length/3,We=S.generateSideWallUV(n,s,he-6,he-3,he-2,he-1);st(We[0]),st(We[1]),st(We[3]),st(We[1]),st(We[2]),st(We[3])}function je(te){s.push(l[te*3+0]),s.push(l[te*3+1]),s.push(l[te*3+2])}function st(te){r.push(te.x),r.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Cp(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ec[s.type]().fromJSON(s)),new i(n,e.options)}},Rp={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Me(r,a),new Me(o,l),new Me(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],p=e[s*3+1],g=e[s*3+2],v=e[r*3],x=e[r*3+1],f=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Me(a,1-l),new Me(c,1-u),new Me(d,1-g),new Me(v,1-f)]:[new Me(o,1-l),new Me(h,1-u),new Me(p,1-g),new Me(x,1-f)]}};wi=class i extends wt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,p=[],g=[],v=[],x=[];for(let f=0;f<h;f++){let S=f*d-a;for(let E=0;E<c;E++){let M=E*u-r;g.push(M,-S,0),v.push(0,0,1),x.push(E/o),x.push(1-f/l)}}for(let f=0;f<l;f++)for(let S=0;S<o;S++){let E=S+c*f,M=S+c*(f+1),R=S+1+c*(f+1),w=S+1+c*f;p.push(E,M,w),p.push(M,R,w)}this.setIndex(p),this.setAttribute("position",new Pt(g,3)),this.setAttribute("normal",new Pt(v,3)),this.setAttribute("uv",new Pt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};vd={clone:es,merge:Zt},Pp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qt=class extends nn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pp,this.fragmentShader=Lp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=es(e.uniforms),this.uniformsGroups=Ip(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ze().setHex(s.value);break;case"v2":this.uniforms[n].value=new Me().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new mt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Je().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ye().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},oo=class extends Qt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Zi=class extends nn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rl,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},en=class extends Zi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Me(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return at(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Bi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Bi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},lo=class extends nn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},co=class extends nn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Os=class extends ii{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};Fn=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ho=class extends Fn{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jl,endingEnd:Jl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case $l:r=e,o=2*t-n;break;case jl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case $l:a=e,l=2*n-t;break;case jl:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),v=g*g,x=v*g,f=-d*x+2*d*v-d*g,S=(1+d)*x+(-1.5-2*d)*v+(-.5+d)*g+1,E=(-1-p)*x+(1.5+p)*v+.5*g,M=p*x-p*v;for(let R=0;R!==o;++R)r[R]=f*a[h+R]+S*a[c+R]+E*a[l+R]+M*a[u+R];return r}},uo=class extends Fn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},fo=class extends Fn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},po=class extends Fn{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-t)/(s-t),v=1-g;for(let x=0;x!==o;++x)r[x]=a[c+x]*v+a[l+x]*g;return r}let d=o*2,p=e-1;for(let g=0;g!==o;++g){let v=a[c+g],x=a[l+g],f=p*d+g*2,S=u[f],E=u[f+1],M=e*d+g*2,R=h[M],w=h[M+1],_=Fp(n,t,S,R,s);r[g]=yd(_,v,E,w,x)}return r}};sn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Si(t,this.TimeBufferType),this.values=Si(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Si(e.times,Array),values:Si(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),cr(e.settings)&&(n.settings={inTangents:Si(e.settings.inTangents,Array),outTangents:Si(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new fo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new uo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ho(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new po(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case zi:t=this.InterpolantFactoryMethodDiscrete;break;case ki:t=this.InterpolantFactoryMethodLinear;break;case ka:t=this.InterpolantFactoryMethodSmooth;break;case Kl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ze("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zi;case this.InterpolantFactoryMethodLinear:return ki;case this.InterpolantFactoryMethodSmooth:return ka;case this.InterpolantFactoryMethodBezier:return Kl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;cr(this.settings)&&(Su(this.settings.inTangents,e),Su(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;cr(this.settings)&&(bu(this.settings.inTangents,e),bu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(qe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){qe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){qe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Mf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){qe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ka,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,d=u-n,p=u+n;for(let g=0;g!==n;++g){let v=t[u+g];if(v!==t[d+g]||v!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let p=0;p!==n;++p)t[d+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,cr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};sn.prototype.ValueTypeName="";sn.prototype.TimeBufferType=Float32Array;sn.prototype.ValueBufferType=Float32Array;sn.prototype.DefaultInterpolation=ki;ai=class extends sn{constructor(e,t,n){super(e,t,n)}};ai.prototype.ValueTypeName="bool";ai.prototype.ValueBufferType=Array;ai.prototype.DefaultInterpolation=zi;ai.prototype.InterpolantFactoryMethodLinear=void 0;ai.prototype.InterpolantFactoryMethodSmooth=void 0;Dr=class extends sn{constructor(e,t,n,s){super(e,t,n,s)}};Dr.prototype.ValueTypeName="color";oi=class extends sn{constructor(e,t,n,s){super(e,t,n,s)}};oi.prototype.ValueTypeName="number";mo=class extends Fn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Ft.slerpFlat(r,0,a,c-o,a,c,l);return r}},li=class extends sn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new mo(this.times,this.values,this.getValueSize(),e)}};li.prototype.ValueTypeName="quaternion";li.prototype.InterpolantFactoryMethodSmooth=void 0;ci=class extends sn{constructor(e,t,n){super(e,t,n)}};ci.prototype.ValueTypeName="string";ci.prototype.ValueBufferType=Array;ci.prototype.DefaultInterpolation=zi;ci.prototype.InterpolantFactoryMethodLinear=void 0;ci.prototype.InterpolantFactoryMethodSmooth=void 0;Ri=class extends sn{constructor(e,t,n,s){super(e,t,n,s)}};Ri.prototype.ValueTypeName="vector";Ur=class{constructor(e="",t=-1,n=[],s=td){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ln(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Bp(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(sn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=Np(l);l=Mu(l,1,h),c=Mu(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new oi(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};Dn={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Tu(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Tu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};go=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Md=new go,On=class{constructor(e){this.manager=e!==void 0?e:Md,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};On.DEFAULT_MATERIAL_NAME="__DEFAULT";Jn={},sc=class extends Error{constructor(e,t){super(e),this.response=t}},Bs=class extends On{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Dn.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Jn[e]!==void 0){Jn[e].push({onLoad:t,onProgress:n,onError:s});return}Jn[e]=[],Jn[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&ze("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Jn[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=d?parseInt(d):0,g=p!==0,v=0,x=new ReadableStream({start(f){S();function S(){u.read().then(({done:E,value:M})=>{if(E)f.close();else{v+=M.byteLength;let R=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:p});for(let w=0,_=h.length;w<_;w++){let b=h[w];b.onProgress&&b.onProgress(R)}f.enqueue(M),S()}},E=>{f.error(E)})}}});return new Response(x)}else throw new sc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(d);return c.arrayBuffer().then(g=>p.decode(g))}}}).then(c=>{Dn.add(`file:${e}`,c);let h=Jn[e];delete Jn[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onLoad&&p.onLoad(c)}}).catch(c=>{let h=Jn[e];if(h===void 0)throw this.manager.itemError(e),c;delete Jn[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},ms=new WeakMap,xo=class extends On{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Dn.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=ms.get(a);u===void 0&&(u=[],ms.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=bs("img");function l(){h(),t&&t(this);let u=ms.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onLoad&&p.onLoad(this)}ms.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),Dn.remove(`image:${e}`);let d=ms.get(this)||[];for(let p=0;p<d.length;p++){let g=d[p];g.onError&&g.onError(u)}ms.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Dn.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},Fr=class extends On{constructor(e){super(e)}load(e,t,n,s){let r=new Ot,a=new xo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},zs=class extends bt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ql=new Ye,Eu=new D,Au=new D,ks=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.mapType=an,this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ei,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Eu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Eu),Au.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Au),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){ql.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ql,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Ss||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ql)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ba=new D,za=new Ft,Nn=new D,Or=class extends bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=Mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ba,za,Nn),Nn.x===1&&Nn.y===1&&Nn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ba,za,Nn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ba,za,Nn),Nn.x===1&&Nn.y===1&&Nn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ba,za,Nn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Mi=new D,wu=new Me,Ru=new Me,Vt=class extends Or{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Hi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_s*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hi*2*Math.atan(Math.tan(_s*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Mi.x,Mi.y).multiplyScalar(-e/Mi.z),Mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mi.x,Mi.y).multiplyScalar(-e/Mi.z)}getViewSize(e,t){return this.getViewBounds(e,wu,Ru),t.subVectors(Ru,wu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_s*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},rc=class extends ks{constructor(){super(new Vt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Hi*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Br=class extends zs{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new rc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},ac=class extends ks{constructor(){super(new Vt(90,1,.5,500)),this.isPointLightShadow=!0}},zr=class extends zs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ac}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},hi=class extends Or{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},oc=class extends ks{constructor(){super(new hi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},kr=class extends zs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.shadow=new oc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ui=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Yl=new WeakMap,Hr=class extends On{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&ze("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&ze("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Dn.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Yl.has(a)===!0?(s&&s(Yl.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Dn.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Yl.set(l,c),Dn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Dn.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},gs=-90,xs=1,Hs=class extends bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Vt(gs,xs,e,t);s.layers=this.layers,this.add(s);let r=new Vt(gs,xs,e,t);r.layers=this.layers,this.add(r);let a=new Vt(gs,xs,e,t);a.layers=this.layers,this.add(a);let o=new Vt(gs,xs,e,t);o.layers=this.layers,this.add(o);let l=new Vt(gs,xs,e,t);l.layers=this.layers,this.add(l);let c=new Vt(gs,xs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Mn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ss)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},_o=class extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Wc="\\[\\]\\.:\\/",zp=new RegExp("["+Wc+"]","g"),Xc="[^"+Wc+"]",kp="[^"+Wc.replace("\\.","")+"]",Hp=/((?:WC+[\/:])*)/.source.replace("WC",Xc),Gp=/(WCOD+)?/.source.replace("WCOD",kp),Vp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xc),Wp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xc),Xp=new RegExp("^"+Hp+Gp+Vp+Wp+"$"),qp=["material","materials","bones","map"],lc=class{constructor(e,t,n){let s=n||_t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},_t=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(zp,"")}static parseTrackName(e){let t=Xp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);qp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;qe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_t.Composite=lc;_t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_t.prototype.GetterByBindingType=[_t.prototype._getValue_direct,_t.prototype._getValue_array,_t.prototype._getValue_arrayElement,_t.prototype._getValue_toArray];_t.prototype.SetterByBindingTypeAndVersioning=[[_t.prototype._setValue_direct,_t.prototype._setValue_direct_setNeedsUpdate,_t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_array,_t.prototype._setValue_array_setNeedsUpdate,_t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_arrayElement,_t.prototype._setValue_arrayElement_setNeedsUpdate,_t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_fromArray,_t.prototype._setValue_fromArray_setNeedsUpdate,_t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];i4=new Float32Array(1),Cu=new Ye,Gr=class{constructor(e,t,n=0,s=1/0){this.ray=new Ti(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new As,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):qe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Cu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Cu),this}intersectObject(e,t=!0,n=[]){return cc(e,this,n,t),n.sort(Iu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)cc(e[s],this,n,t);return n.sort(Iu),n}};hc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function Vd(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Kp(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],v=u[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let v=u[p];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}function I5(i,e,t,n,s,r){let a=new Ze(0),o=s===!0?0:1,l,c,h=null,u=0,d=null;function p(S){let E=S.isScene===!0?S.background:null;if(E&&E.isTexture){let M=S.backgroundBlurriness>0;E=e.get(E,M)}return E}function g(S){let E=!1,M=p(S);M===null?x(a,o):M&&M.isColor&&(x(M,1),E=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(S,E){let M=p(E);M&&M.isCubeTexture?(c===void 0&&(c=new Rt(new ri(1,1,1),new Qt({name:"BackgroundCubeMaterial",uniforms:es(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:Gt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(C5.makeRotationFromEuler(E.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Wd),c.material.toneMapped=rt.getTransfer(M.colorSpace)!==ft,(h!==M||u!==M.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,d=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Rt(new wi(2,2),new Qt({name:"BackgroundMaterial",uniforms:es(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=rt.getTransfer(M.colorSpace)!==ft,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,d=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function x(S,E){S.getRGB(ol,Vc(i)),t.buffers.color.setClear(ol.r,ol.g,ol.b,E,r)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,E=1){a.set(S),o=E,x(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,x(a,o)},render:g,addToRenderList:v,dispose:f}}function P5(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(F,z,H,N,G){let Y=!1,V=u(F,N,H,z);r!==V&&(r=V,c(r.object)),Y=p(F,N,H,G),Y&&g(F,N,H,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,M(F,z,H,N),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return i.createVertexArray()}function c(F){return i.bindVertexArray(F)}function h(F){return i.deleteVertexArray(F)}function u(F,z,H,N){let G=N.wireframe===!0,Y=n[z.id];Y===void 0&&(Y={},n[z.id]=Y);let V=F.isInstancedMesh===!0?F.id:0,W=Y[V];W===void 0&&(W={},Y[V]=W);let q=W[H.id];q===void 0&&(q={},W[H.id]=q);let ee=q[G];return ee===void 0&&(ee=d(l()),q[G]=ee),ee}function d(F){let z=[],H=[],N=[];for(let G=0;G<t;G++)z[G]=0,H[G]=0,N[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:H,attributeDivisors:N,object:F,attributes:{},index:null}}function p(F,z,H,N){let G=r.attributes,Y=z.attributes,V=0,W=H.getAttributes();for(let q in W)if(W[q].location>=0){let ie=G[q],Ae=Y[q];if(Ae===void 0&&(q==="instanceMatrix"&&F.instanceMatrix&&(Ae=F.instanceMatrix),q==="instanceColor"&&F.instanceColor&&(Ae=F.instanceColor)),ie===void 0||ie.attribute!==Ae||Ae&&ie.data!==Ae.data)return!0;V++}return r.attributesNum!==V||r.index!==N}function g(F,z,H,N){let G={},Y=z.attributes,V=0,W=H.getAttributes();for(let q in W)if(W[q].location>=0){let ie=Y[q];ie===void 0&&(q==="instanceMatrix"&&F.instanceMatrix&&(ie=F.instanceMatrix),q==="instanceColor"&&F.instanceColor&&(ie=F.instanceColor));let Ae={};Ae.attribute=ie,ie&&ie.data&&(Ae.data=ie.data),G[q]=Ae,V++}r.attributes=G,r.attributesNum=V,r.index=N}function v(){let F=r.newAttributes;for(let z=0,H=F.length;z<H;z++)F[z]=0}function x(F){f(F,0)}function f(F,z){let H=r.newAttributes,N=r.enabledAttributes,G=r.attributeDivisors;H[F]=1,N[F]===0&&(i.enableVertexAttribArray(F),N[F]=1),G[F]!==z&&(i.vertexAttribDivisor(F,z),G[F]=z)}function S(){let F=r.newAttributes,z=r.enabledAttributes;for(let H=0,N=z.length;H<N;H++)z[H]!==F[H]&&(i.disableVertexAttribArray(H),z[H]=0)}function E(F,z,H,N,G,Y,V){V===!0?i.vertexAttribIPointer(F,z,H,G,Y):i.vertexAttribPointer(F,z,H,N,G,Y)}function M(F,z,H,N){v();let G=N.attributes,Y=H.getAttributes(),V=z.defaultAttributeValues;for(let W in Y){let q=Y[W];if(q.location>=0){let ee=G[W];if(ee===void 0&&(W==="instanceMatrix"&&F.instanceMatrix&&(ee=F.instanceMatrix),W==="instanceColor"&&F.instanceColor&&(ee=F.instanceColor)),ee!==void 0){let ie=ee.normalized,Ae=ee.itemSize,Le=e.get(ee);if(Le===void 0)continue;let X=Le.buffer,Te=Le.type,Ce=Le.bytesPerElement,Oe=Te===i.INT||Te===i.UNSIGNED_INT||ee.gpuType===So;if(ee.isInterleavedBufferAttribute){let Se=ee.data,Ge=Se.isInterleavedBuffer===!0?Se.stride:Se.itemSize,pt=ee.offset;if(Se.isInstancedInterleavedBuffer||Se.isInstancedBufferAttribute){for(let Ve=0;Ve<q.locationSize;Ve++)f(q.location+Ve,Se.meshPerAttribute);F.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let Ve=0;Ve<q.locationSize;Ve++)x(q.location+Ve);i.bindBuffer(i.ARRAY_BUFFER,X);for(let Ve=0;Ve<q.locationSize;Ve++)E(q.location+Ve,Ae/q.locationSize,Te,ie,Ge*Ce,(pt+Ae/q.locationSize*Ve)*Ce,Oe)}else{if(ee.isInstancedBufferAttribute){for(let Se=0;Se<q.locationSize;Se++)f(q.location+Se,ee.meshPerAttribute);F.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Se=0;Se<q.locationSize;Se++)x(q.location+Se);i.bindBuffer(i.ARRAY_BUFFER,X);for(let Se=0;Se<q.locationSize;Se++)E(q.location+Se,Ae/q.locationSize,Te,ie,Ae*Ce,Ae/q.locationSize*Se*Ce,Oe)}}else if(V!==void 0){let ie=V[W];if(ie!==void 0)switch(ie.length){case 2:i.vertexAttrib2fv(q.location,ie);break;case 3:i.vertexAttrib3fv(q.location,ie);break;case 4:i.vertexAttrib4fv(q.location,ie);break;default:i.vertexAttrib1fv(q.location,ie)}}}}S()}function R(){U();for(let F in n){let z=n[F];for(let H in z){let N=z[H];for(let G in N){let Y=N[G];for(let V in Y)h(Y[V].object),delete Y[V];delete N[G]}}delete n[F]}}function w(F){if(n[F.id]===void 0)return;let z=n[F.id];for(let H in z){let N=z[H];for(let G in N){let Y=N[G];for(let V in Y)h(Y[V].object),delete Y[V];delete N[G]}}delete n[F.id]}function _(F){for(let z in n){let H=n[z];for(let N in H){let G=H[N];if(G[F.id]===void 0)continue;let Y=G[F.id];for(let V in Y)h(Y[V].object),delete Y[V];delete G[F.id]}}}function b(F){for(let z in n){let H=n[z],N=F.isInstancedMesh===!0?F.id:0,G=H[N];if(G!==void 0){for(let Y in G){let V=G[Y];for(let W in V)h(V[W].object),delete V[W];delete G[Y]}delete H[N],Object.keys(H).length===0&&delete n[z]}}}function U(){L(),a=!0,r!==s&&(r=s,c(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:L,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:x,disableUnusedAttributes:S}}function L5(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function N5(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==bn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let b=_===Pn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==an&&_!==pn&&!b&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(ze("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:x,maxAttributes:f,maxVertexUniforms:S,maxVaryings:E,maxFragmentUniforms:M,maxSamples:R,samples:w}}function D5(i){let e=this,t=null,n=0,s=!1,r=!1,a=new hn,o=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,v=u.clipIntersection,x=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!x)r?h(null):c();else{let S=r?0:n,E=S*4,M=f.clippingState||null;l.value=M,M=h(g,d,E,p);for(let R=0;R!==E;++R)M[R]=t[R];f.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,p,g){let v=u!==null?u.length:0,x=null;if(v!==0){if(x=l.value,g!==!0||x===null){let f=p+v*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(x===null||x.length<f)&&(x=new Float32Array(f));for(let E=0,M=p;E!==v;++E,M+=4)a.copy(u[E]).applyMatrix4(S,o),a.normal.toArray(x,M),x[M+3]=a.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,x}}function bd(i,e,t){return new Qr(i,{minFilter:Sn,generateMipmaps:e,type:Pn,colorSpace:$t,depthBuffer:t})}function ea(i,e,t){return new Qt({name:i,uniforms:e,vertexShader:it.cube_vert,fragmentShader:t,side:Gt,blending:Ki,depthTest:!1,depthWrite:!1})}function k5(){return ea("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Xd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function H5(){return ea("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:qd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function G5(){return ea("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${F5}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Td(){return ea("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Ed(){return ea("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function V5(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,p=!1){return d==null?null:p?a(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===vo||p===yo)if(e.has(d)){let g=e.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let v=new Qr(g.height);return v.fromEquirectangularTexture(i,d),e.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,g=p===vo||p===yo,v=p===$i||p===Ws;if(g||v){let x=t.get(d),f=x!==void 0?x.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return n===null&&(n=new cl(i)),x=g?n.fromEquirectangular(d,x):n.fromCubemap(d,x),x.texture.pmremVersion=d.pmremVersion,t.set(d,x),x.texture;if(x!==void 0)return x.texture;{let S=d.image;return g&&S&&S.height>0||v&&S&&l(S)?(n===null&&(n=new cl(i)),x=g?n.fromEquirectangular(d):n.fromCubemap(d),x.texture.pmremVersion=d.pmremVersion,t.set(d,x),d.addEventListener("dispose",h),x.texture):null}}}return d}function o(d,p){return p===vo?d.mapping=$i:p===yo&&(d.mapping=Ws),d}function l(d){let p=0,g=6;for(let v=0;v<g;v++)d[v]!==void 0&&p++;return p===g}function c(d){let p=d.target;p.removeEventListener("dispose",c);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function W5(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Bi("WebGLRenderer: "+n+" extension not supported."),s}}}function X5(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let x in g.attributes)e.remove(g.attributes[x]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let v=r.get(g);v&&(e.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function h(g){let v=g.attributes;for(let x in v)e.update(v[x],i.ARRAY_BUFFER)}function u(g){let v=g.index,x=g.attributes.position,f=0;if(x===void 0)return;let S=v!==null?v.array.length:x.array.length/3-1,E=x.count>=65535?_r:xr,M=new E(Math.ceil(S/3)*6,1),R=M.array;if(v!==null){let _=v.array;f=v.version;for(let b=0,U=0;b<S;b+=3){let L=_[b+0],F=_[b+1],z=_[b+2];R[U++]=L,R[U++]=F,R[U++]=F,R[U++]=z,R[U++]=z,R[U++]=L}}else{f=x.version;for(let _=0,b=0;_<S;_+=3){let U=_+0,L=_+1,F=_+2;R[b++]=U,R[b++]=L,R[b++]=L,R[b++]=F,R[b++]=F,R[b++]=U}}M.version=f;let w=r.get(g);w&&e.remove(w),r.set(g,M)}function d(g){let v=r.get(g);if(v){let x=g.index;x!==null&&v.version<x.version&&u(g)}else u(g);return r.get(g)}function p(){for(let g in s){let v=s[g].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:d,dispose:p}}function q5(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function c(u,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,u*a,p),t.update(d,n,p))}function h(u,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,p);let v=0;for(let x=0;x<p;x++)v+=d[x];t.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Y5(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:qe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Z5(i,e,t){let n=new WeakMap,s=new mt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let U=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",U)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],E=0;p===!0&&(E=1),g===!0&&(E=2),v===!0&&(E=3);let M=o.attributes.position.count*E,R=1;M>e.maxTextureSize&&(R=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let w=new Float32Array(M*R*4*u),_=new mr(w,M,R,u);_.type=pn,_.needsUpdate=!0;let b=E*4;for(let L=0;L<u;L++){let F=x[L],z=f[L],H=S[L],N=M*R*4*L;for(let G=0;G<F.count;G++){let Y=G*b;p===!0&&(s.fromBufferAttribute(F,G),w[N+Y+0]=s.x,w[N+Y+1]=s.y,w[N+Y+2]=s.z,w[N+Y+3]=0),g===!0&&(s.fromBufferAttribute(z,G),w[N+Y+4]=s.x,w[N+Y+5]=s.y,w[N+Y+6]=s.z,w[N+Y+7]=0),v===!0&&(s.fromBufferAttribute(H,G),w[N+Y+8]=s.x,w[N+Y+9]=s.y,w[N+Y+10]=s.z,w[N+Y+11]=H.itemSize===4?s.w:1)}}d={count:u,texture:_,size:new Me(M,R)},n.set(o,d),o.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function K5(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}function $5(i,e,t,n,s,r){let a=new un(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new wt;h.setAttribute("position",new Pt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Pt([0,2,0,0,2,0],2));let u=new oo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Rt(h,u),p=new hi(-1,1,1,-1,0,1),g=null,v=null,x=!1,f,S=null,E=[],M=!1;this.setSize=function(R,w){a.setSize(R,w),o!==null&&o.setSize(R,w),l!==null&&l.setSize(R,w);for(let _=0;_<E.length;_++){let b=E[_];b.setSize&&b.setSize(R,w)}},this.setEffects=function(R){E=R,M=E.length>0&&E[0].isRenderPass===!0;let w=a.width,_=a.height;E.length>0&&o===null&&(o=new un(w,_,{type:Pn,depthBuffer:!1,stencilBuffer:!1}),l=new un(w,_,{type:Pn,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&E.some(U=>U.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new si(w,_),r===!0&&(c.format=di,c.type=Qi)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let U=0;U<E.length;U++){let L=E[U];L.setSize&&L.setSize(w,_),b&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(R,w){if(x||R.toneMapping===zn&&E.length===0)return!1;if(S=w,w!==null){let _=w.width,b=w.height;(a.width!==_||a.height!==b)&&this.setSize(_,b)}return M===!1&&R.setRenderTarget(a),f=R.toneMapping,R.toneMapping=zn,!0},this.hasRenderPass=function(){return M},this.end=function(R,w){R.toneMapping=f,x=!0;let _=a,b=o;for(let U=0;U<E.length;U++){let L=E[U];L.enabled!==!1&&(L.render(R,b,_,w),L.needsSwap!==!1&&(_=b,b=b===o?l:o))}if(g!==R.outputColorSpace||v!==R.toneMapping){g=R.outputColorSpace,v=R.toneMapping,u.defines={},rt.getTransfer(g)===ft&&(u.defines.SRGB_TRANSFER="");let U=J5[v];U&&(u.defines[U]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,R.setRenderTarget(S),R.render(d,p),S=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}function Ks(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ad[s];if(r===void 0&&(r=new Float32Array(s),Ad[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Bt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ul(i,e){let t=wd[e];t===void 0&&(t=new Int32Array(e),wd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function j5(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Q5(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2fv(this.addr,e),zt(t,e)}}function e3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;i.uniform3fv(this.addr,e),zt(t,e)}}function t3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4fv(this.addr,e),zt(t,e)}}function n3(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(Bt(t,n))return;Id.set(n),i.uniformMatrix2fv(this.addr,!1,Id),zt(t,n)}}function i3(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(Bt(t,n))return;Cd.set(n),i.uniformMatrix3fv(this.addr,!1,Cd),zt(t,n)}}function s3(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(Bt(t,n))return;Rd.set(n),i.uniformMatrix4fv(this.addr,!1,Rd),zt(t,n)}}function r3(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function a3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2iv(this.addr,e),zt(t,e)}}function o3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;i.uniform3iv(this.addr,e),zt(t,e)}}function l3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4iv(this.addr,e),zt(t,e)}}function c3(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function h3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2uiv(this.addr,e),zt(t,e)}}function u3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;i.uniform3uiv(this.addr,e),zt(t,e)}}function d3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4uiv(this.addr,e),zt(t,e)}}function dl(i){return i.version===0&&(i.compareFunction=Uc,i.needsUpdate=!0),i}function f3(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=dl(Zd):r=Yd,t.setTexture2D(e||r,s)}function p3(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||$d,s)}function m3(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=dl(Kd):r=jd,t.setTextureCube(e||r,s)}function g3(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Jd,s)}function x3(i){switch(i){case 5126:return j5;case 35664:return Q5;case 35665:return e3;case 35666:return t3;case 35674:return n3;case 35675:return i3;case 35676:return s3;case 5124:case 35670:return r3;case 35667:case 35671:return a3;case 35668:case 35672:return o3;case 35669:case 35673:return l3;case 5125:return c3;case 36294:return h3;case 36295:return u3;case 36296:return d3;case 35678:case 36198:case 36298:case 36306:case 35682:return f3;case 35679:case 36299:case 36307:return p3;case 35680:case 36300:case 36308:case 36293:return m3;case 36289:case 36303:case 36311:case 36292:return g3}}function _3(i,e){i.uniform1fv(this.addr,e)}function v3(i,e){let t=Ks(e,this.size,2);i.uniform2fv(this.addr,t)}function y3(i,e){let t=Ks(e,this.size,3);i.uniform3fv(this.addr,t)}function M3(i,e){let t=Ks(e,this.size,4);i.uniform4fv(this.addr,t)}function S3(i,e){let t=Ks(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function b3(i,e){let t=Ks(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function T3(i,e){let t=Ks(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function E3(i,e){i.uniform1iv(this.addr,e)}function A3(i,e){i.uniform2iv(this.addr,e)}function w3(i,e){i.uniform3iv(this.addr,e)}function R3(i,e){i.uniform4iv(this.addr,e)}function C3(i,e){i.uniform1uiv(this.addr,e)}function I3(i,e){i.uniform2uiv(this.addr,e)}function P3(i,e){i.uniform3uiv(this.addr,e)}function L3(i,e){i.uniform4uiv(this.addr,e)}function N3(i,e,t){let n=this.cache,s=e.length,r=ul(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=dl(Zd):a=Yd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function D3(i,e,t){let n=this.cache,s=e.length,r=ul(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||$d,r[a])}function U3(i,e,t){let n=this.cache,s=e.length,r=ul(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=dl(Kd):a=jd;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function F3(i,e,t){let n=this.cache,s=e.length,r=ul(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Jd,r[a])}function O3(i){switch(i){case 5126:return _3;case 35664:return v3;case 35665:return y3;case 35666:return M3;case 35674:return S3;case 35675:return b3;case 35676:return T3;case 5124:case 35670:return E3;case 35667:case 35671:return A3;case 35668:case 35672:return w3;case 35669:case 35673:return R3;case 5125:return C3;case 36294:return I3;case 36295:return P3;case 36296:return L3;case 35678:case 36198:case 36298:case 36306:case 35682:return N3;case 35679:case 36299:case 36307:return D3;case 35680:case 36300:case 36308:case 36293:return U3;case 36289:case 36303:case 36311:case 36292:return F3}}function Pd(i,e){i.seq.push(e),i.map[e.id]=e}function B3(i,e,t){let n=i.name,s=n.length;for(Zc.lastIndex=0;;){let r=Zc.exec(n),a=Zc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Pd(t,c===void 0?new Jc(o,i,e):new $c(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new jc(o),Pd(t,u)),t=u}}}function Ld(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function H3(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function G3(i){rt._getMatrix(Nd,rt.workingColorSpace,i);let e=`mat3( ${Nd.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(i)){case fr:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return ze("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Dd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+H3(i.getShaderSource(e),o)}else return r}function V3(i,e){let t=G3(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function X3(i,e){let t=W3[e];return t===void 0?(ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function q3(){rt.getLuminanceCoefficients(ll);let i=ll.x.toFixed(4),e=ll.y.toFixed(4),t=ll.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Y3(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jr).join(`
`)}function Z3(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function K3(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function jr(i){return i!==""}function Ud(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Fd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Qc(i){return i.replace(J3,$3)}function $3(i,e){let t=it[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Qc(t)}function Od(i){return i.replace(j3,Q3)}function Q3(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bd(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function t1(i){return e1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function i1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":n1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function r1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":s1[i.combine]||"ENVMAP_BLENDING_NONE"}function a1(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=t1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=i1(t),u=r1(t),d=Y3(t),p=Z3(r),g=s.createProgram(),v,x,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(jr).join(`
`),v.length>0&&(v+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(jr).join(`
`),x.length>0&&(x+=`
`)):(v=[Bd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jr).join(`
`),x=[Bd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==zn?"#define TONE_MAPPING":"",t.toneMapping!==zn?it.tonemapping_pars_fragment:"",t.toneMapping!==zn?X3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,V3("linearToOutputTexel",t.outputColorSpace),q3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(jr).join(`
`)),a=Qc(a),a=Ud(a,t),a=Fd(a,t),o=Qc(o),o=Ud(o,t),o=Fd(o,t),a=Od(a),o=Od(o),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,x=["#define varying in",t.glslVersion===Oc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Oc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let S=f+v+a,E=f+x+o,M=Ld(s,s.VERTEX_SHADER,S),R=Ld(s,s.FRAGMENT_SHADER,E);s.attachShader(g,M),s.attachShader(g,R),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(L){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(g)||"",z=s.getShaderInfoLog(M)||"",H=s.getShaderInfoLog(R)||"",N=F.trim(),G=z.trim(),Y=H.trim(),V=!0,W=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,R);else{let q=Dd(s,M,"vertex"),ee=Dd(s,R,"fragment");qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+N+`
`+q+`
`+ee)}else N!==""?ze("WebGLProgram: Program Info Log:",N):(G===""||Y==="")&&(W=!1);W&&(L.diagnostics={runnable:V,programLog:N,vertexShader:{log:G,prefix:v},fragmentShader:{log:Y,prefix:x}})}s.deleteShader(M),s.deleteShader(R),_=new Zs(s,g),b=K3(s,g)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(g,z3)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=k3++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=R,this}function l1(i){return i===Ci||i===Zr||i===Kr}function c1(i,e,t,n,s,r){let a=new As,o=new eh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,b,U,L,F,z){let H=L.fog,N=F.geometry,G=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?L.environment:null,Y=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,V=e.get(_.envMap||G,Y),W=d[_.type],q=n.precision;_.precision!==null&&(q=n.getMaxPrecision(_.precision),q!==_.precision&&ze("WebGLProgram.getParameters:",_.precision,"not supported, using",q,"instead."));let ee=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ie=ee!==void 0?ee.length:0,Ae=0;N.morphAttributes.position!==void 0&&(Ae=1),N.morphAttributes.normal!==void 0&&(Ae=2),N.morphAttributes.color!==void 0&&(Ae=3);let Le,X,Te,Ce;if(W){let be=Gn[W];Le=be.vertexShader,X=be.fragmentShader}else{Le=_.vertexShader,X=_.fragmentShader;let be=o.getVertexShaderStage(_),ct=o.getFragmentShaderStage(_);o.update(_,be,ct),Te=be.id,Ce=ct.id}let Oe=i.getRenderTarget(),Se=i.state.buffers.depth.getReversed(),Ge=F.isInstancedMesh===!0,pt=F.isBatchedMesh===!0,Ve=!!_.map,je=!!_.matcap,st=!!V,te=st&&V.isPMREMTexture===!0,ge=!!_.aoMap,_e=!!_.lightMap,Ie=!!_.bumpMap&&_.wireframe===!1,he=!!_.normalMap,We=!!_.displacementMap,Be=!!_.emissiveMap,tt=!!_.metalnessMap,nt=!!_.roughnessMap,ht=_.anisotropy>0,O=_.clearcoat>0,yt=_.diffuseRoughness>0,$e=_.dispersion>0,ut=_.retroreflectivity>0,pe=_.iridescence>0,vt=_.sheen>0,Ne=_.transmission>0,Xe=ht&&!!_.anisotropyMap,A=O&&!!_.clearcoatMap,y=O&&!!_.clearcoatNormalMap,k=O&&!!_.clearcoatRoughnessMap,oe=yt&&!!_.diffuseRoughnessMap,Q=pe&&!!_.iridescenceMap,fe=pe&&!!_.iridescenceThicknessMap,ve=vt&&!!_.sheenColorMap,J=vt&&!!_.sheenRoughnessMap,K=!!_.specularMap,ye=!!_.specularColorMap,P=!!_.specularIntensityMap,j=Ne&&!!_.transmissionMap,Z=Ne&&!!_.thicknessMap,xe=!!_.gradientMap,ce=!!_.alphaMap,me=_.alphaTest>0,Ue=!!_.alphaHash,et=!!_.extensions,re=zn;_.toneMapped&&(Oe===null||Oe.isXRRenderTarget===!0)&&(re=i.toneMapping);let ke=te?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Pe={shaderID:W,shaderType:_.type,shaderName:_.name,vertexShader:Le,fragmentShader:X,defines:_.defines,customVertexShaderID:Te,customFragmentShaderID:Ce,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:q,batching:pt,batchingColor:pt&&F._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&F.instanceColor!==null,instancingMorph:Ge&&F.morphTexture!==null,outputColorSpace:Oe===null?i.outputColorSpace:Oe.isXRRenderTarget===!0?Oe.texture.colorSpace:rt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ve,matcap:je,envMap:st,envMapMode:st&&V.mapping,envMapPMREM:te,envMapMaxLod:te?ke.length-1:null,envMapSize:te?ke[0].width:null,aoMap:ge,lightMap:_e,bumpMap:Ie,normalMap:he,displacementMap:We,emissiveMap:Be,normalMapObjectSpace:he&&_.normalMapType===id,normalMapTangentSpace:he&&_.normalMapType===rl,packedNormalMap:he&&_.normalMapType===rl&&l1(_.normalMap.format),metalnessMap:tt,roughnessMap:nt,anisotropy:ht,anisotropyMap:Xe,clearcoat:O,clearcoatMap:A,clearcoatNormalMap:y,clearcoatRoughnessMap:k,diffuseRoughness:yt,diffuseRoughnessMap:oe,dispersion:$e,retroreflection:ut,iridescence:pe,iridescenceMap:Q,iridescenceThicknessMap:fe,sheen:vt,sheenColorMap:ve,sheenRoughnessMap:J,specularMap:K,specularColorMap:ye,specularIntensityMap:P,transmission:Ne,transmissionMap:j,thicknessMap:Z,gradientMap:xe,opaque:_.transparent===!1&&_.blending===Vs&&_.alphaToCoverage===!1,alphaMap:ce,alphaTest:me,alphaHash:Ue,combine:_.combine,mapUv:Ve&&p(_.map.channel),aoMapUv:ge&&p(_.aoMap.channel),lightMapUv:_e&&p(_.lightMap.channel),bumpMapUv:Ie&&p(_.bumpMap.channel),normalMapUv:he&&p(_.normalMap.channel),displacementMapUv:We&&p(_.displacementMap.channel),emissiveMapUv:Be&&p(_.emissiveMap.channel),metalnessMapUv:tt&&p(_.metalnessMap.channel),roughnessMapUv:nt&&p(_.roughnessMap.channel),anisotropyMapUv:Xe&&p(_.anisotropyMap.channel),clearcoatMapUv:A&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:y&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:J&&p(_.sheenRoughnessMap.channel),specularMapUv:K&&p(_.specularMap.channel),specularColorMapUv:ye&&p(_.specularColorMap.channel),specularIntensityMapUv:P&&p(_.specularIntensityMap.channel),transmissionMapUv:j&&p(_.transmissionMap.channel),thicknessMapUv:Z&&p(_.thicknessMap.channel),alphaMapUv:ce&&p(_.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(he||ht),vertexNormals:!!N.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!N.attributes.uv&&(Ve||ce),fog:!!H,useFog:_.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||N.attributes.normal===void 0&&he===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Se,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:Ae,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:z.filter(be=>be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:re,decodeVideoTexture:Ve&&_.map.isVideoTexture===!0&&rt.getTransfer(_.map.colorSpace)===ft,decodeVideoTextureEmissive:Be&&_.emissiveMap.isVideoTexture===!0&&rt.getTransfer(_.emissiveMap.colorSpace)===ft,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===rn,flipSided:_.side===Gt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:et&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&_.extensions.multiDraw===!0||pt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Pe.vertexUv1s=l.has(1),Pe.vertexUv2s=l.has(2),Pe.vertexUv3s=l.has(3),l.clear(),Pe}function v(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let U in _.defines)b.push(U),b.push(_.defines[U]);return _.isRawShaderMaterial===!1&&(x(b,_),f(b,_),b.push(i.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function x(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function f(_,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function S(_){let b=d[_.type],U;if(b){let L=Gn[b];U=vd.clone(L.uniforms)}else U=_.uniforms;return U}function E(_,b){let U=h.get(b);return U!==void 0?++U.usedTimes:(U=new a1(i,b,_,s),c.push(U),h.set(b,U)),U}function M(_){if(--_.usedTimes===0){let b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function R(_){o.remove(_)}function w(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:S,acquireProgram:E,releaseProgram:M,releaseShaderCache:R,programs:c,dispose:w}}function h1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function u1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function zd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function kd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,g,v,x,f){let S=i[e];return S===void 0?(S={id:d.id,object:d,geometry:p,material:g,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:x,group:f},i[e]=S):(S.id=d.id,S.object=d,S.geometry=p,S.material=g,S.materialVariant=a(d),S.groupOrder=v,S.renderOrder=d.renderOrder,S.z=x,S.group=f),e++,S}function l(d,p,g,v,x,f,S){S.reversedDepth===!0&&(x=-x);let E=o(d,p,g,v,x,f);g.transmission>0?n.push(E):g.transparent===!0?s.push(E):t.push(E)}function c(d,p,g,v,x,f){let S=o(d,p,g,v,x,f);g.transmission>0?n.unshift(S):g.transparent===!0?s.unshift(S):t.unshift(S)}function h(d,p){t.length>1&&t.sort(d||u1),n.length>1&&n.sort(p||zd),s.length>1&&s.sort(p||zd)}function u(){for(let d=e,p=i.length;d<p;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function d1(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new kd,i.set(n,[a])):s>=r.length?(a=new kd,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function f1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new Ze};break;case"SpotLight":t={position:new D,direction:new D,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function p1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function g1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function x1(i){let e=new f1,t=p1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let s=new D,r=new Ye,a=new Ye;function o(c){let h=0,u=0,d=0;for(let z=0;z<9;z++)n.probe[z].set(0,0,0);let p=0,g=0,v=0,x=0,f=0,S=0,E=0,M=0,R=0,w=0,_=0,b=0,U=0,L=0;c.sort(g1);for(let z=0,H=c.length;z<H;z++){let N=c[z],G=N.color,Y=N.intensity,V=N.distance,W=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Ci?W=N.shadow.map.texture:W=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=G.r*Y,u+=G.g*Y,d+=G.b*Y;else if(N.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(N.sh.coefficients[q],Y);L++}else if(N.isSunLight){let q=e.get(N);if(q.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let ee=N.shadow,ie=t.get(N);ie.shadowIntensity=ee.intensity,ie.shadowBias=ee.bias,ie.shadowNormalBias=ee.normalBias,ie.shadowRadius=ee.radius,ie.shadowMapSize.copy(ee.mapSize).multiply(ee.getFrameExtents()),n.sunShadow[g]=ie,n.sunShadowMap[g]=W;let Ae=ee.getViewportCount();for(let Le=0;Le<Ae;Le++)n.sunShadowMatrix[v+Le]=ee.getMatrix(Le),n.sunShadowCascade[v+Le]=ee._cascadeData[Le];v+=Ae,g++}n.sun[p]=q,p++}else if(N.isDirectionalLight){let q=e.get(N);if(q.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let ee=N.shadow,ie=t.get(N);ie.shadowIntensity=ee.intensity,ie.shadowBias=ee.bias,ie.shadowNormalBias=ee.normalBias,ie.shadowRadius=ee.radius,ie.shadowMapSize=ee.mapSize,n.directionalShadow[x]=ie,n.directionalShadowMap[x]=W,n.directionalShadowMatrix[x]=N.shadow.matrix,R++}n.directional[x]=q,x++}else if(N.isSpotLight){let q=e.get(N);q.position.setFromMatrixPosition(N.matrixWorld),q.color.copy(G).multiplyScalar(Y),q.distance=V,q.coneCos=Math.cos(N.angle),q.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),q.decay=N.decay,n.spot[S]=q;let ee=N.shadow;if(N.map&&(n.spotLightMap[b]=N.map,b++,ee.updateMatrices(N),N.castShadow&&U++),n.spotLightMatrix[S]=ee.matrix,N.castShadow){let ie=t.get(N);ie.shadowIntensity=ee.intensity,ie.shadowBias=ee.bias,ie.shadowNormalBias=ee.normalBias,ie.shadowRadius=ee.radius,ie.shadowMapSize=ee.mapSize,n.spotShadow[S]=ie,n.spotShadowMap[S]=W,_++}S++}else if(N.isRectAreaLight){let q=e.get(N);q.color.copy(G).multiplyScalar(Y),q.halfWidth.set(N.width*.5,0,0),q.halfHeight.set(0,N.height*.5,0),n.rectArea[E]=q,E++}else if(N.isPointLight){let q=e.get(N);if(q.color.copy(N.color).multiplyScalar(N.intensity),q.distance=N.distance,q.decay=N.decay,N.castShadow){let ee=N.shadow,ie=t.get(N);ie.shadowIntensity=ee.intensity,ie.shadowBias=ee.bias,ie.shadowNormalBias=ee.normalBias,ie.shadowRadius=ee.radius,ie.shadowMapSize=ee.mapSize,ie.shadowCameraNear=ee.camera.near,ie.shadowCameraFar=ee.camera.far,n.pointShadow[f]=ie,n.pointShadowMap[f]=W,n.pointShadowMatrix[f]=N.shadow.matrix,w++}n.point[f]=q,f++}else if(N.isHemisphereLight){let q=e.get(N);q.skyColor.copy(N.color).multiplyScalar(Y),q.groundColor.copy(N.groundColor).multiplyScalar(Y),n.hemi[M]=q,M++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let F=n.hash;(F.sunLength!==p||F.directionalLength!==x||F.pointLength!==f||F.spotLength!==S||F.rectAreaLength!==E||F.hemiLength!==M||F.numSunShadows!==g||F.numDirectionalShadows!==R||F.numPointShadows!==w||F.numSpotShadows!==_||F.numSpotMaps!==b||F.numLightProbes!==L)&&(n.sun.length=p,n.directional.length=x,n.spot.length=S,n.rectArea.length=E,n.point.length=f,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+b-U,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=U,n.numLightProbes=L,F.sunLength=p,F.directionalLength=x,F.pointLength=f,F.spotLength=S,F.rectAreaLength=E,F.hemiLength=M,F.numSunShadows=g,F.numDirectionalShadows=R,F.numPointShadows=w,F.numSpotShadows=_,F.numSpotMaps=b,F.numLightProbes=L,n.version=m1++)}function l(c,h){let u=0,d=0,p=0,g=0,v=0,x=0,f=h.matrixWorldInverse;for(let S=0,E=c.length;S<E;S++){let M=c[S];if(M.isSunLight){let R=n.sun[u];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(f),u++}else if(M.isDirectionalLight){let R=n.directional[d];R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(f),d++}else if(M.isSpotLight){let R=n.spot[g];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(f),R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(f),g++}else if(M.isRectAreaLight){let R=n.rectArea[v];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(f),a.identity(),r.copy(M.matrixWorld),r.premultiply(f),a.extractRotation(r),R.halfWidth.set(M.width*.5,0,0),R.halfHeight.set(0,M.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){let R=n.point[p];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(f),p++}else if(M.isHemisphereLight){let R=n.hemi[x];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(f),x++}}}return{setup:o,setupView:l,state:n}}function Hd(i){let e=new x1(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function _1(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Hd(i),e.set(s,[o])):r>=a.length?(o=new Hd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function b1(i,e,t){let n=new Ei,s=new Me,r=new Me,a=new mt,o=new lo,l=new co,c={},h=t.maxTextureSize,u={[Bn]:Gt,[Gt]:Bn,[rn]:rn},d=new Qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:v1,fragmentShader:y1}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new wt;g.setAttribute("position",new It(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Rt(g,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vr;let f=this.type;this.render=function(w,_,b){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||w.length===0)return;this.type===Nu&&(ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Vr);let U=i.getRenderTarget(),L=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Ki),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let H=f!==this.type;H&&_.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(G=>G.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,G=w.length;N<G;N++){let Y=w[N],V=Y.shadow;if(V===void 0){ze("WebGLShadowMap:",Y,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let W=V.getFrameExtents();s.multiply(W),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/W.x),s.x=r.x*W.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/W.y),s.y=r.y*W.y,V.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=q,V.map===null||H===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Gs){if(Y.isPointLight){ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new un(s.x,s.y,{format:Ci,type:Pn,minFilter:Ut,magFilter:Ut,generateMipmaps:!1}),V.map.texture.name=Y.name+".shadowMap",V.map.depthTexture=new si(s.x,s.y,pn),V.map.depthTexture.name=Y.name+".shadowMapDepth",V.map.depthTexture.format=ei,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Lt,V.map.depthTexture.magFilter=Lt}else Y.isPointLight?(V.map=new Qr(s.x),V.map.depthTexture=new Er(s.x,In)):(V.map=new un(s.x,s.y),V.map.depthTexture=new si(s.x,s.y,In)),V.map.depthTexture.name=Y.name+".shadowMap",V.map.depthTexture.format=ei,this.type===Vr?(V.map.depthTexture.compareFunction=q?Dc:Nc,V.map.depthTexture.minFilter=Ut,V.map.depthTexture.magFilter=Ut):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Lt,V.map.depthTexture.magFilter=Lt);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let ee=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();Y.isPointLight!==!0&&V.updateMatrices(Y,b);let ie=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:b.layers;for(let Ae=0;Ae<ee;Ae++){let Le=V.getCamera(Ae);if(Y.isPointLight){let X=V.camera,Te=V.matrix,Ce=Y.distance||X.far;Ce!==X.far&&(X.far=Ce,X.updateProjectionMatrix()),$r.setFromMatrixPosition(Y.matrixWorld),X.position.copy($r),Kc.copy(X.position),Kc.add(M1[Ae]),X.up.copy(S1[Ae]),X.lookAt(Kc),X.updateMatrixWorld(),Te.makeTranslation(-$r.x,-$r.y,-$r.z),Gd.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Gd,X.coordinateSystem,X.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,Ae),i.clear();else{Ae===0&&(i.setRenderTarget(V.map),i.clear());let X=V.getViewport(Ae);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),z.viewport(a)}n=V.getFrustum(Ae),M(_,b,Le,Y,ie,this.type)}V.isPointLightShadow!==!0&&this.type===Gs&&S(V,b),V.needsUpdate=!1}f=this.type,x.needsUpdate=!1,i.setRenderTarget(U,L,F)};function S(w,_){let b=e.update(v);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new un(s.x,s.y,{format:Ci,type:Pn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(_,null,b,d,v,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(_,null,b,p,v,null)}function E(w,_,b,U){let L=null,F=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(F!==void 0)L=F;else if(L=b.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let z=L.uuid,H=_.uuid,N=c[z];N===void 0&&(N={},c[z]=N);let G=N[H];G===void 0&&(G=L.clone(),N[H]=G,_.addEventListener("dispose",R)),L=G}if(L.visible=_.visible,L.wireframe=_.wireframe,U===Gs?L.side=_.shadowSide!==null?_.shadowSide:_.side:L.side=_.shadowSide!==null?_.shadowSide:u[_.side],L.alphaMap=_.alphaMap,L.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,L.map=_.map,L.clipShadows=_.clipShadows,L.clippingPlanes=_.clippingPlanes,L.clipIntersection=_.clipIntersection,L.displacementMap=_.displacementMap,L.displacementScale=_.displacementScale,L.displacementBias=_.displacementBias,L.wireframeLinewidth=_.wireframeLinewidth,L.linewidth=_.linewidth,b.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let z=i.properties.get(L);z.light=b}return L}function M(w,_,b,U,L,F){if(w.visible===!1)return;if(w.layers.test(L)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&F===Gs)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let N=e.update(w),G=w.material;if(Array.isArray(G)){let Y=N.groups;for(let V=0,W=Y.length;V<W;V++){let q=Y[V],ee=G[q.materialIndex];if(ee&&ee.visible){let ie=E(w,ee,U,F);w.onBeforeShadow(i,w,_,b,N,ie,q),i.renderBufferDirect(b,null,N,ie,w,q),w.onAfterShadow(i,w,_,b,N,ie,q)}}}else if(G.visible){let Y=E(w,G,U,F);w.onBeforeShadow(i,w,_,b,N,Y,null),i.renderBufferDirect(b,null,N,Y,w,null),w.onAfterShadow(i,w,_,b,N,Y,null)}}let H=w.children;for(let N=0,G=H.length;N<G;N++)M(H[N],_,b,U,L,F)}function R(w){w.target.removeEventListener("dispose",R);for(let b in c){let U=c[b],L=w.target.uuid;L in U&&(U[L].dispose(),delete U[L])}}}function T1(i,e){function t(){let P=!1,j=new mt,Z=null,xe=new mt(0,0,0,0);return{setMask:function(ce){Z!==ce&&!P&&(i.colorMask(ce,ce,ce,ce),Z=ce)},setLocked:function(ce){P=ce},setClear:function(ce,me,Ue,et,re){re===!0&&(ce*=et,me*=et,Ue*=et),j.set(ce,me,Ue,et),xe.equals(j)===!1&&(i.clearColor(ce,me,Ue,et),xe.copy(j))},reset:function(){P=!1,Z=null,xe.set(-1,0,0,0)}}}function n(){let P=!1,j=!1,Z=null,xe=null,ce=null;return{setReversed:function(me){if(j!==me){let Ue=e.get("EXT_clip_control");me?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT),j=me;let et=ce;ce=null,this.setClear(et)}},getReversed:function(){return j},setTest:function(me){me?Se(i.DEPTH_TEST):Ge(i.DEPTH_TEST)},setMask:function(me){Z!==me&&!P&&(i.depthMask(me),Z=me)},setFunc:function(me){if(j&&(me=fd[me]),xe!==me){switch(me){case Ga:i.depthFunc(i.NEVER);break;case Va:i.depthFunc(i.ALWAYS);break;case Wa:i.depthFunc(i.LESS);break;case ys:i.depthFunc(i.LEQUAL);break;case Xa:i.depthFunc(i.EQUAL);break;case qa:i.depthFunc(i.GEQUAL);break;case Ya:i.depthFunc(i.GREATER);break;case Za:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xe=me}},setLocked:function(me){P=me},setClear:function(me){ce!==me&&(ce=me,j&&(me=1-me),i.clearDepth(me))},reset:function(){P=!1,Z=null,xe=null,ce=null,j=!1}}}function s(){let P=!1,j=null,Z=null,xe=null,ce=null,me=null,Ue=null,et=null,re=null;return{setTest:function(ke){P||(ke?Se(i.STENCIL_TEST):Ge(i.STENCIL_TEST))},setMask:function(ke){j!==ke&&!P&&(i.stencilMask(ke),j=ke)},setFunc:function(ke,Pe,be){(Z!==ke||xe!==Pe||ce!==be)&&(i.stencilFunc(ke,Pe,be),Z=ke,xe=Pe,ce=be)},setOp:function(ke,Pe,be){(me!==ke||Ue!==Pe||et!==be)&&(i.stencilOp(ke,Pe,be),me=ke,Ue=Pe,et=be)},setLocked:function(ke){P=ke},setClear:function(ke){re!==ke&&(i.clearStencil(ke),re=ke)},reset:function(){P=!1,j=null,Z=null,xe=null,ce=null,me=null,Ue=null,et=null,re=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},p=new WeakMap,g=[],v=null,x=!1,f=null,S=null,E=null,M=null,R=null,w=null,_=null,b=new Ze(0,0,0),U=0,L=!1,F=null,z=null,H=null,N=null,G=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,W=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(q)[1]),V=W>=1):q.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),V=W>=2);let ee=null,ie={},Ae=i.getParameter(i.SCISSOR_BOX),Le=i.getParameter(i.VIEWPORT),X=new mt().fromArray(Ae),Te=new mt().fromArray(Le);function Ce(P,j,Z,xe){let ce=new Uint8Array(4),me=i.createTexture();i.bindTexture(P,me),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ue=0;Ue<Z;Ue++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,xe,0,i.RGBA,i.UNSIGNED_BYTE,ce):i.texImage2D(j+Ue,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ce);return me}let Oe={};Oe[i.TEXTURE_2D]=Ce(i.TEXTURE_2D,i.TEXTURE_2D,1),Oe[i.TEXTURE_CUBE_MAP]=Ce(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Oe[i.TEXTURE_2D_ARRAY]=Ce(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Oe[i.TEXTURE_3D]=Ce(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Se(i.DEPTH_TEST),a.setFunc(ys),Ie(!1),he(uc),Se(i.CULL_FACE),ge(Ki);function Se(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function Ge(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function pt(P,j){return d[P]!==j?(i.bindFramebuffer(P,j),d[P]=j,P===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=j),P===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=j),!0):!1}function Ve(P,j){let Z=g,xe=!1;if(P){Z=p.get(j),Z===void 0&&(Z=[],p.set(j,Z));let ce=P.textures;if(Z.length!==ce.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let me=0,Ue=ce.length;me<Ue;me++)Z[me]=i.COLOR_ATTACHMENT0+me;Z.length=ce.length,xe=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,xe=!0);xe&&i.drawBuffers(Z)}function je(P){return v!==P?(i.useProgram(P),v=P,!0):!1}let st={[Ji]:i.FUNC_ADD,[Uu]:i.FUNC_SUBTRACT,[Fu]:i.FUNC_REVERSE_SUBTRACT};st[Ou]=i.MIN,st[Bu]=i.MAX;let te={[zu]:i.ZERO,[ku]:i.ONE,[Hu]:i.SRC_COLOR,[mc]:i.SRC_ALPHA,[Yu]:i.SRC_ALPHA_SATURATE,[Xu]:i.DST_COLOR,[Vu]:i.DST_ALPHA,[Gu]:i.ONE_MINUS_SRC_COLOR,[gc]:i.ONE_MINUS_SRC_ALPHA,[qu]:i.ONE_MINUS_DST_COLOR,[Wu]:i.ONE_MINUS_DST_ALPHA,[Zu]:i.CONSTANT_COLOR,[Ku]:i.ONE_MINUS_CONSTANT_COLOR,[Ju]:i.CONSTANT_ALPHA,[$u]:i.ONE_MINUS_CONSTANT_ALPHA};function ge(P,j,Z,xe,ce,me,Ue,et,re,ke){if(P===Ki){x===!0&&(Ge(i.BLEND),x=!1);return}if(x===!1&&(Se(i.BLEND),x=!0),P!==Du){if(P!==f||ke!==L){if((S!==Ji||R!==Ji)&&(i.blendEquation(i.FUNC_ADD),S=Ji,R=Ji),ke)switch(P){case Vs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dc:i.blendFunc(i.ONE,i.ONE);break;case fc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:qe("WebGLState: Invalid blending: ",P);break}else switch(P){case Vs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case fc:qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pc:qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qe("WebGLState: Invalid blending: ",P);break}E=null,M=null,w=null,_=null,b.set(0,0,0),U=0,f=P,L=ke}return}ce=ce||j,me=me||Z,Ue=Ue||xe,(j!==S||ce!==R)&&(i.blendEquationSeparate(st[j],st[ce]),S=j,R=ce),(Z!==E||xe!==M||me!==w||Ue!==_)&&(i.blendFuncSeparate(te[Z],te[xe],te[me],te[Ue]),E=Z,M=xe,w=me,_=Ue),(et.equals(b)===!1||re!==U)&&(i.blendColor(et.r,et.g,et.b,re),b.copy(et),U=re),f=P,L=!1}function _e(P,j){P.side===rn?Ge(i.CULL_FACE):Se(i.CULL_FACE);let Z=P.side===Gt;j&&(Z=!Z),Ie(Z),P.blending===Vs&&P.transparent===!1?ge(Ki):ge(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let xe=P.stencilWrite;o.setTest(xe),xe&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Be(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?Se(i.SAMPLE_ALPHA_TO_COVERAGE):Ge(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ie(P){F!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),F=P)}function he(P){P!==Pu?(Se(i.CULL_FACE),P!==z&&(P===uc?i.cullFace(i.BACK):P===Lu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ge(i.CULL_FACE),z=P}function We(P){P!==H&&(V&&i.lineWidth(P),H=P)}function Be(P,j,Z){P?(Se(i.POLYGON_OFFSET_FILL),(N!==j||G!==Z)&&(N=j,G=Z,a.getReversed()&&(j=-j,Z=-Z),i.polygonOffset(j,Z))):Ge(i.POLYGON_OFFSET_FILL)}function tt(P){P?Se(i.SCISSOR_TEST):Ge(i.SCISSOR_TEST)}function nt(P){P===void 0&&(P=i.TEXTURE0+Y-1),ee!==P&&(i.activeTexture(P),ee=P)}function ht(P,j,Z){Z===void 0&&(ee===null?Z=i.TEXTURE0+Y-1:Z=ee);let xe=ie[Z];xe===void 0&&(xe={type:void 0,texture:void 0},ie[Z]=xe),(xe.type!==P||xe.texture!==j)&&(ee!==Z&&(i.activeTexture(Z),ee=Z),i.bindTexture(P,j||Oe[P]),xe.type=P,xe.texture=j)}function O(){let P=ie[ee];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function yt(){try{i.compressedTexImage2D(...arguments)}catch(P){qe("WebGLState:",P)}}function $e(){try{i.compressedTexImage3D(...arguments)}catch(P){qe("WebGLState:",P)}}function ut(){try{i.texSubImage2D(...arguments)}catch(P){qe("WebGLState:",P)}}function pe(){try{i.texSubImage3D(...arguments)}catch(P){qe("WebGLState:",P)}}function vt(){try{i.compressedTexSubImage2D(...arguments)}catch(P){qe("WebGLState:",P)}}function Ne(){try{i.compressedTexSubImage3D(...arguments)}catch(P){qe("WebGLState:",P)}}function Xe(){try{i.texStorage2D(...arguments)}catch(P){qe("WebGLState:",P)}}function A(){try{i.texStorage3D(...arguments)}catch(P){qe("WebGLState:",P)}}function y(){try{i.texImage2D(...arguments)}catch(P){qe("WebGLState:",P)}}function k(){try{i.texImage3D(...arguments)}catch(P){qe("WebGLState:",P)}}function oe(P){return u[P]!==void 0?u[P]:i.getParameter(P)}function Q(P,j){u[P]!==j&&(i.pixelStorei(P,j),u[P]=j)}function fe(P){X.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),X.copy(P))}function ve(P){Te.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),Te.copy(P))}function J(P,j){let Z=c.get(j);Z===void 0&&(Z=new WeakMap,c.set(j,Z));let xe=Z.get(P);xe===void 0&&(xe=i.getUniformBlockIndex(j,P.name),i.uniformBlockBinding(j,xe,xe),Z.set(P,xe))}function K(P,j,Z){let ce=c.get(j).get(P);l[ce]!==Z&&(i.bindBufferBase(i.UNIFORM_BUFFER,ce,Z),l[ce]=Z)}function ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},ee=null,ie={},d={},l={},p=new WeakMap,g=[],v=null,x=!1,f=null,S=null,E=null,M=null,R=null,w=null,_=null,b=new Ze(0,0,0),U=0,L=!1,F=null,z=null,H=null,N=null,G=null,X.set(0,0,i.canvas.width,i.canvas.height),Te.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Se,disable:Ge,bindFramebuffer:pt,drawBuffers:Ve,useProgram:je,setBlending:ge,setMaterial:_e,setFlipSided:Ie,setCullFace:he,setLineWidth:We,setPolygonOffset:Be,setScissorTest:tt,activeTexture:nt,bindTexture:ht,unbindTexture:O,compressedTexImage2D:yt,compressedTexImage3D:$e,texImage2D:y,texImage3D:k,pixelStorei:Q,getParameter:oe,updateUBOMapping:J,uniformBlockBinding:K,texStorage2D:Xe,texStorage3D:A,texSubImage2D:ut,texSubImage3D:pe,compressedTexSubImage2D:vt,compressedTexSubImage3D:Ne,scissor:fe,viewport:ve,reset:ye}}function E1(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Me,h=new WeakMap,u=new Set,d,p=new WeakMap,g=new Set,v=new FinalizationRegistry(A=>g.delete(A)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(A,y){return x?new OffscreenCanvas(A,y):bs("canvas")}function S(A,y,k){let oe=1,Q=Xe(A);if((Q.width>k||Q.height>k)&&(oe=k/Math.max(Q.width,Q.height)),oe<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let fe=Math.floor(oe*Q.width),ve=Math.floor(oe*Q.height);d===void 0&&(d=f(fe,ve));let J=y?f(fe,ve):d;return J.width=fe,J.height=ve,J.getContext("2d").drawImage(A,0,0,fe,ve),ze("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+fe+"x"+ve+")."),J}else return"data"in A&&ze("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),A;return A}function E(A){return A.generateMipmaps}function M(A){i.generateMipmap(A)}function R(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(A,y,k,oe,Q,fe=!1){if(A!==null){if(i[A]!==void 0)return i[A];ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ve;oe&&(ve=e.get("EXT_texture_norm16"),ve||ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=y;if(y===i.RED&&(k===i.FLOAT&&(J=i.R32F),k===i.HALF_FLOAT&&(J=i.R16F),k===i.UNSIGNED_BYTE&&(J=i.R8),k===i.UNSIGNED_SHORT&&ve&&(J=ve.R16_EXT),k===i.SHORT&&ve&&(J=ve.R16_SNORM_EXT)),y===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.R8UI),k===i.UNSIGNED_SHORT&&(J=i.R16UI),k===i.UNSIGNED_INT&&(J=i.R32UI),k===i.BYTE&&(J=i.R8I),k===i.SHORT&&(J=i.R16I),k===i.INT&&(J=i.R32I)),y===i.RG&&(k===i.FLOAT&&(J=i.RG32F),k===i.HALF_FLOAT&&(J=i.RG16F),k===i.UNSIGNED_BYTE&&(J=i.RG8),k===i.UNSIGNED_SHORT&&ve&&(J=ve.RG16_EXT),k===i.SHORT&&ve&&(J=ve.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RG8UI),k===i.UNSIGNED_SHORT&&(J=i.RG16UI),k===i.UNSIGNED_INT&&(J=i.RG32UI),k===i.BYTE&&(J=i.RG8I),k===i.SHORT&&(J=i.RG16I),k===i.INT&&(J=i.RG32I)),y===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RGB8UI),k===i.UNSIGNED_SHORT&&(J=i.RGB16UI),k===i.UNSIGNED_INT&&(J=i.RGB32UI),k===i.BYTE&&(J=i.RGB8I),k===i.SHORT&&(J=i.RGB16I),k===i.INT&&(J=i.RGB32I)),y===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),k===i.UNSIGNED_INT&&(J=i.RGBA32UI),k===i.BYTE&&(J=i.RGBA8I),k===i.SHORT&&(J=i.RGBA16I),k===i.INT&&(J=i.RGBA32I)),y===i.RGB&&(k===i.UNSIGNED_SHORT&&ve&&(J=ve.RGB16_EXT),k===i.SHORT&&ve&&(J=ve.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),y===i.RGBA){let K=fe?fr:rt.getTransfer(Q);k===i.FLOAT&&(J=i.RGBA32F),k===i.HALF_FLOAT&&(J=i.RGBA16F),k===i.UNSIGNED_BYTE&&(J=K===ft?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&ve&&(J=ve.RGBA16_EXT),k===i.SHORT&&ve&&(J=ve.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function _(A,y){let k;return A?y===null||y===In||y===Qi?k=i.DEPTH24_STENCIL8:y===pn?k=i.DEPTH32F_STENCIL8:y===qs&&(k=i.DEPTH24_STENCIL8,ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===In||y===Qi?k=i.DEPTH_COMPONENT24:y===pn?k=i.DEPTH_COMPONENT32F:y===qs&&(k=i.DEPTH_COMPONENT16),k}function b(A,y){return E(A)===!0||A.isFramebufferTexture&&A.minFilter!==Lt&&A.minFilter!==Ut?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function U(A){let y=new WeakRef(A);n.get(A).__ref=y,g.add(y),v.register(A,y,y)}function L(A){let y=n.get(A).__ref;y!==void 0&&(g.delete(y),v.unregister(y))}function F(A){H(A.target)}function z(A){N(A.target)}function H(A){A.removeEventListener("dispose",F),L(A),Y(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function N(A){A.removeEventListener("dispose",z),L(A),W(A)}function G(){for(let A of g){let y=A.deref();y!==void 0&&(y.isRenderTarget===!0?N(y):H(y))}g.clear(),u.clear()}function Y(A){let y=n.get(A);if(y.__webglInit===void 0)return;let k=A.source,oe=p.get(k);if(oe){let Q=oe[y.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&V(A),Object.keys(oe).length===0&&p.delete(k)}n.remove(A)}function V(A){let y=n.get(A);i.deleteTexture(y.__webglTexture);let k=A.source,oe=p.get(k);delete oe[y.__cacheKey],a.memory.textures--}function W(A){let y=n.get(A);y.__depthDisposeCallback&&y.__depthDisposeCallback();let k=A.depthTexture;if(k&&k.renderTarget===A&&H(k),A.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(y.__webglFramebuffer[Q]))for(let fe=0;fe<y.__webglFramebuffer[Q].length;fe++)i.deleteFramebuffer(y.__webglFramebuffer[Q][fe]);else i.deleteFramebuffer(y.__webglFramebuffer[Q]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[Q])}else{if(Array.isArray(y.__webglFramebuffer))for(let Q=0;Q<y.__webglFramebuffer.length;Q++)i.deleteFramebuffer(y.__webglFramebuffer[Q]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Q=0;Q<y.__webglColorRenderbuffer.length;Q++)y.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[Q]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let oe=A.textures;for(let Q=0,fe=oe.length;Q<fe;Q++){let ve=n.get(oe[Q]);ve.__webglTexture&&(i.deleteTexture(ve.__webglTexture),a.memory.textures--),n.remove(oe[Q])}n.remove(A)}let q=0;function ee(){q=0}function ie(){return q}function Ae(A){q=A}function Le(){let A=q;return A>=s.maxTextures&&ze("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,A}function X(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.mipmapsAutoUpdate),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function Te(A,y){let k=n.get(A);if(A.isVideoTexture&&vt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){let oe=A.image;if(oe===null)ze("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)ze("WebGLRenderer: Texture marked for update but image is incomplete");else{_e(k,A,y);return}}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+y)}function Ce(A,y){let k=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){_e(k,A,y);return}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+y)}function Oe(A,y){let k=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){_e(k,A,y);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+y)}function Se(A,y){let k=n.get(A);if(A.version>0&&k.__version!==A.version){Ie(k,A,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+y)}let Ge={[bi]:i.REPEAT,[yn]:i.CLAMP_TO_EDGE,[Ms]:i.MIRRORED_REPEAT},pt={[Lt]:i.NEAREST,[Mo]:i.NEAREST_MIPMAP_NEAREST,[ji]:i.NEAREST_MIPMAP_LINEAR,[Ut]:i.LINEAR,[Xs]:i.LINEAR_MIPMAP_NEAREST,[Sn]:i.LINEAR_MIPMAP_LINEAR},Ve={[rd]:i.NEVER,[Uc]:i.ALWAYS,[ad]:i.LESS,[Nc]:i.LEQUAL,[od]:i.EQUAL,[Dc]:i.GEQUAL,[ld]:i.GREATER,[cd]:i.NOTEQUAL};function je(A,y){if(y.type===pn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Ut||y.magFilter===Xs||y.magFilter===ji||y.magFilter===Sn||y.minFilter===Ut||y.minFilter===Xs||y.minFilter===ji||y.minFilter===Sn)&&ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,Ge[y.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Ge[y.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Ge[y.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,pt[y.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,pt[y.minFilter]),y.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Ve[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Lt||y.minFilter!==ji&&y.minFilter!==Sn||y.type===pn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function st(A,y){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",F),U(y));let oe=y.source,Q=p.get(oe);Q===void 0&&(Q={},p.set(oe,Q));let fe=X(y);if(fe!==A.__cacheKey){Q[fe]===void 0&&(Q[fe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),Q[fe].usedTimes++;let ve=Q[A.__cacheKey];ve!==void 0&&(Q[A.__cacheKey].usedTimes--,ve.usedTimes===0&&V(y)),A.__cacheKey=fe,A.__webglTexture=Q[fe].texture}return k}function te(A,y,k){return Math.floor(Math.floor(A/k)/y)}function ge(A,y,k,oe){let fe=A.updateRanges;if(fe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,k,oe,y.data);else{fe.sort((P,j)=>P.start-j.start);let ve=0;for(let P=1;P<fe.length;P++){let j=fe[ve],Z=fe[P],xe=j.start+j.count,ce=te(Z.start,y.width,4),me=te(j.start,y.width,4);Z.start<=xe+1&&ce===me&&te(Z.start+Z.count-1,y.width,4)===ce?j.count=Math.max(j.count,Z.start+Z.count-j.start):(++ve,fe[ve]=Z)}fe.length=ve+1;let J=t.getParameter(i.UNPACK_ROW_LENGTH),K=t.getParameter(i.UNPACK_SKIP_PIXELS),ye=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let P=0,j=fe.length;P<j;P++){let Z=fe[P],xe=Math.floor(Z.start/4),ce=Math.ceil(Z.count/4),me=xe%y.width,Ue=Math.floor(xe/y.width),et=ce,re=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,me),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ue),t.texSubImage2D(i.TEXTURE_2D,0,me,Ue,et,re,k,oe,y.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,J),t.pixelStorei(i.UNPACK_SKIP_PIXELS,K),t.pixelStorei(i.UNPACK_SKIP_ROWS,ye)}}function _e(A,y,k){let oe=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(oe=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(oe=i.TEXTURE_3D);let Q=st(A,y),fe=y.source;t.bindTexture(oe,A.__webglTexture,i.TEXTURE0+k);let ve=n.get(fe);if(fe.version!==ve.__version||Q===!0){if(t.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let re=rt.getPrimaries(rt.workingColorSpace),ke=y.colorSpace===fi?null:rt.getPrimaries(y.colorSpace),Pe=y.colorSpace===fi||re===ke?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe)}t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let K=S(y.image,!1,s.maxTextureSize);K=Ne(y,K);let ye=r.convert(y.format,y.colorSpace),P=r.convert(y.type),j=w(y.internalFormat,ye,P,y.normalized,y.colorSpace,y.isVideoTexture);je(oe,y);let Z,xe=y.mipmaps,ce=y.isVideoTexture!==!0,me=ve.__version===void 0||Q===!0,Ue=fe.dataReady,et=b(y,K);if(y.isDepthTexture)j=_(y.format===di,y.type),me&&(ce?t.texStorage2D(i.TEXTURE_2D,1,j,K.width,K.height):t.texImage2D(i.TEXTURE_2D,0,j,K.width,K.height,0,ye,P,null));else if(y.isDataTexture)if(xe.length>0){ce&&me&&t.texStorage2D(i.TEXTURE_2D,et,j,xe[0].width,xe[0].height);for(let re=0,ke=xe.length;re<ke;re++)Z=xe[re],ce?Ue&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,Z.width,Z.height,ye,P,Z.data):t.texImage2D(i.TEXTURE_2D,re,j,Z.width,Z.height,0,ye,P,Z.data);y.generateMipmaps=!1}else ce?(me&&t.texStorage2D(i.TEXTURE_2D,et,j,K.width,K.height),Ue&&ge(y,K,ye,P)):t.texImage2D(i.TEXTURE_2D,0,j,K.width,K.height,0,ye,P,K.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ce&&me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,et,j,xe[0].width,xe[0].height,K.depth);for(let re=0,ke=xe.length;re<ke;re++)if(Z=xe[re],y.format!==bn)if(ye!==null)if(ce){if(Ue)if(y.layerUpdates.size>0){let Pe=qc(Z.width,Z.height,y.format,y.type);for(let be of y.layerUpdates){let ct=Z.data.subarray(be*Pe/Z.data.BYTES_PER_ELEMENT,(be+1)*Pe/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,be,Z.width,Z.height,1,ye,ct)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,Z.width,Z.height,K.depth,ye,Z.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,re,j,Z.width,Z.height,K.depth,0,Z.data,0,0);else ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?Ue&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,Z.width,Z.height,K.depth,ye,P,Z.data):t.texImage3D(i.TEXTURE_2D_ARRAY,re,j,Z.width,Z.height,K.depth,0,ye,P,Z.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{ce&&me&&t.texStorage2D(i.TEXTURE_2D,et,j,xe[0].width,xe[0].height);for(let re=0,ke=xe.length;re<ke;re++)Z=xe[re],y.format!==bn?ye!==null?ce?Ue&&t.compressedTexSubImage2D(i.TEXTURE_2D,re,0,0,Z.width,Z.height,ye,Z.data):t.compressedTexImage2D(i.TEXTURE_2D,re,j,Z.width,Z.height,0,Z.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?Ue&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,Z.width,Z.height,ye,P,Z.data):t.texImage2D(i.TEXTURE_2D,re,j,Z.width,Z.height,0,ye,P,Z.data)}else if(y.isDataArrayTexture)if(ce){if(me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,et,j,K.width,K.height,K.depth),Ue)if(y.layerUpdates.size>0){let re=qc(K.width,K.height,y.format,y.type);for(let ke of y.layerUpdates){let Pe=K.data.subarray(ke*re/K.data.BYTES_PER_ELEMENT,(ke+1)*re/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ke,K.width,K.height,1,ye,P,Pe)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ye,P,K.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,j,K.width,K.height,K.depth,0,ye,P,K.data);else if(y.isData3DTexture)ce?(me&&t.texStorage3D(i.TEXTURE_3D,et,j,K.width,K.height,K.depth),Ue&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ye,P,K.data)):t.texImage3D(i.TEXTURE_3D,0,j,K.width,K.height,K.depth,0,ye,P,K.data);else if(y.isFramebufferTexture){if(me)if(ce)t.texStorage2D(i.TEXTURE_2D,et,j,K.width,K.height);else{let re=K.width,ke=K.height;for(let Pe=0;Pe<et;Pe++)t.texImage2D(i.TEXTURE_2D,Pe,j,re,ke,0,ye,P,null),re>>=1,ke>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in i){let re=i.canvas;if(re.hasAttribute("layoutsubtree")||re.setAttribute("layoutsubtree","true"),K.parentNode!==re){re.appendChild(K),u.add(y),re.onpaint=ke=>{let Pe=ke.changedElements;for(let be of u)Pe.includes(be.image)&&(be.needsUpdate=!0)},re.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,K);else{let Pe=i.RGBA,be=i.RGBA,ct=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Pe,be,ct,K)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(xe.length>0){if(ce&&me){let re=Xe(xe[0]);t.texStorage2D(i.TEXTURE_2D,et,j,re.width,re.height)}for(let re=0,ke=xe.length;re<ke;re++)Z=xe[re],ce?Ue&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,ye,P,Z):t.texImage2D(i.TEXTURE_2D,re,j,ye,P,Z);y.generateMipmaps=!1}else if(ce){if(me){let re=Xe(K);t.texStorage2D(i.TEXTURE_2D,et,j,re.width,re.height)}Ue&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,P,K)}else t.texImage2D(i.TEXTURE_2D,0,j,ye,P,K);E(y)&&y.mipmapsAutoUpdate===!0&&M(oe),ve.__version=fe.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function Ie(A,y,k){if(y.image.length!==6)return;let oe=st(A,y),Q=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+k);let fe=n.get(Q);if(Q.version!==fe.__version||oe===!0){t.activeTexture(i.TEXTURE0+k);let ve=rt.getPrimaries(rt.workingColorSpace),J=y.colorSpace===fi?null:rt.getPrimaries(y.colorSpace),K=y.colorSpace===fi||ve===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ye=y.isCompressedTexture||y.image[0].isCompressedTexture,P=y.image[0]&&y.image[0].isDataTexture,j=[];for(let be=0;be<6;be++)!ye&&!P?j[be]=S(y.image[be],!0,s.maxCubemapSize):j[be]=P?y.image[be].image:y.image[be],j[be]=Ne(y,j[be]);let Z=j[0],xe=r.convert(y.format,y.colorSpace),ce=r.convert(y.type),me=w(y.internalFormat,xe,ce,y.normalized,y.colorSpace),Ue=y.isVideoTexture!==!0,et=fe.__version===void 0||oe===!0,re=Q.dataReady,ke=b(y,Z);je(i.TEXTURE_CUBE_MAP,y);let Pe;if(y.isDepthTexture){if(me=_(y.format===di,y.type),et)if(Ue)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,me,Z.width,Z.height);else for(let be=0;be<6;be++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,me,Z.width,Z.height,0,xe,ce,null)}else if(ye){Ue&&et&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ke,me,Z.width,Z.height);for(let be=0;be<6;be++){Pe=j[be].mipmaps;for(let ct=0;ct<Pe.length;ct++){let Et=Pe[ct];y.format!==bn?xe!==null?Ue?re&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,ct,0,0,Et.width,Et.height,xe,Et.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,ct,me,Et.width,Et.height,0,Et.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ue?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,ct,0,0,Et.width,Et.height,xe,ce,Et.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,ct,me,Et.width,Et.height,0,xe,ce,Et.data)}}}else{if(Pe=y.mipmaps,Ue&&et){Pe.length>0&&ke++;let be=Xe(j[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ke,me,be.width,be.height)}for(let be=0;be<6;be++)if(P){Ue?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,j[be].width,j[be].height,xe,ce,j[be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,me,j[be].width,j[be].height,0,xe,ce,j[be].data);for(let ct=0;ct<Pe.length;ct++){let Kt=Pe[ct].image[be].image;Ue?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,ct+1,0,0,Kt.width,Kt.height,xe,ce,Kt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,ct+1,me,Kt.width,Kt.height,0,xe,ce,Kt.data)}}else{Ue?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,xe,ce,j[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,me,xe,ce,j[be]);for(let ct=0;ct<Pe.length;ct++){let Et=Pe[ct];Ue?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,ct+1,0,0,xe,ce,Et.image[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,ct+1,me,xe,ce,Et.image[be])}}}E(y)&&y.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),fe.__version=Q.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function he(A,y,k,oe,Q,fe){let ve=r.convert(k.format,k.colorSpace),J=r.convert(k.type),K=w(k.internalFormat,ve,J,k.normalized,k.colorSpace),ye=n.get(y),P=n.get(k);if(P.__renderTarget=y,!ye.__hasExternalTextures){let j=Math.max(1,y.width>>fe),Z=Math.max(1,y.height>>fe);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,fe,K,j,Z,y.depth,0,ve,J,null):t.texImage2D(Q,fe,K,j,Z,0,ve,J,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),pe(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,Q,P.__webglTexture,0,ut(y)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,oe,Q,P.__webglTexture,fe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function We(A,y,k){if(i.bindRenderbuffer(i.RENDERBUFFER,A),y.depthBuffer){let oe=y.depthTexture,Q=oe&&oe.isDepthTexture?oe.type:null,fe=_(y.stencilBuffer,Q),ve=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pe(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut(y),fe,y.width,y.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut(y),fe,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,fe,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,A)}else{let oe=y.textures;for(let Q=0;Q<oe.length;Q++){let fe=oe[Q],ve=r.convert(fe.format,fe.colorSpace),J=r.convert(fe.type),K=w(fe.internalFormat,ve,J,fe.normalized,fe.colorSpace);pe(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut(y),K,y.width,y.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut(y),K,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,K,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Be(A,y,k){let oe=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(y.depthTexture);Q.__renderTarget=y;let fe=oe?y.depthTexture.image[0]:y.depthTexture.image;(!Q.__webglTexture||fe.width!==y.width||fe.height!==y.height)&&(fe.width=y.width,fe.height=y.height,y.depthTexture.needsUpdate=!0),oe?Se(y.depthTexture,0):Te(y.depthTexture,0);let ve=Q.__webglTexture,J=ut(y),K=oe?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,ye=y.depthTexture.format===di?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===ei)pe(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,K,ve,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ye,K,ve,0);else if(y.depthTexture.format===di)pe(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,K,ve,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ye,K,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function tt(A){let y=n.get(A),k=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let oe=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),oe){let Q=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,oe.removeEventListener("dispose",Q)};oe.addEventListener("dispose",Q),y.__depthDisposeCallback=Q}y.__boundDepthTexture=oe}if(A.depthTexture&&!y.__autoAllocateDepthBuffer)if(k)for(let oe=0;oe<6;oe++)Be(y.__webglFramebuffer[oe],A,oe);else A.texture.mipmaps.length>0?Be(y.__webglFramebuffer[0],A,0):Be(y.__webglFramebuffer,A,0);else if(k){y.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[oe]),y.__webglDepthbuffer[oe]===void 0)y.__webglDepthbuffer[oe]=i.createRenderbuffer(),We(y.__webglDepthbuffer[oe],A,!1);else{let Q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=y.__webglDepthbuffer[oe];i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,fe)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),We(y.__webglDepthbuffer,A,!1);else{let Q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,fe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function nt(A,y,k){let oe=n.get(A);y!==void 0&&he(oe.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&tt(A)}function ht(A){let y=A.texture,k=n.get(A),oe=n.get(y);A.addEventListener("dispose",z),U(A);let Q=A.textures,fe=A.isWebGLCubeRenderTarget===!0,ve=Q.length>1;if(ve||(oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture()),oe.__version=y.version,a.memory.textures++),fe){k.__webglFramebuffer=[];for(let J=0;J<6;J++)if(y.mipmaps.length>0){k.__webglFramebuffer[J]=[];for(let K=0;K<y.mipmaps.length;K++)k.__webglFramebuffer[J][K]=i.createFramebuffer()}else k.__webglFramebuffer[J]=i.createFramebuffer()}else{if(y.mipmaps.length>0){k.__webglFramebuffer=[];for(let J=0;J<y.mipmaps.length;J++)k.__webglFramebuffer[J]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(ve)for(let J=0,K=Q.length;J<K;J++){let ye=n.get(Q[J]);ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&pe(A)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let J=0;J<Q.length;J++){let K=Q[J];k.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[J]);let ye=r.convert(K.format,K.colorSpace),P=r.convert(K.type),j=w(K.internalFormat,ye,P,K.normalized,K.colorSpace,A.isXRRenderTarget===!0),Z=ut(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,j,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,k.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),We(k.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(fe){t.bindTexture(i.TEXTURE_CUBE_MAP,oe.__webglTexture),je(i.TEXTURE_CUBE_MAP,y);for(let J=0;J<6;J++)if(y.mipmaps.length>0)for(let K=0;K<y.mipmaps.length;K++)he(k.__webglFramebuffer[J][K],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,K);else he(k.__webglFramebuffer[J],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);E(y)?M(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let J=0,K=Q.length;J<K;J++){let ye=Q[J],P=n.get(ye),j=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(j=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(j,P.__webglTexture),je(j,ye),he(k.__webglFramebuffer,A,ye,i.COLOR_ATTACHMENT0+J,j,0),E(ye)&&M(j)}t.unbindTexture()}else{let J=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(J=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,oe.__webglTexture),je(J,y),y.mipmaps.length>0)for(let K=0;K<y.mipmaps.length;K++)he(k.__webglFramebuffer[K],A,y,i.COLOR_ATTACHMENT0,J,K);else he(k.__webglFramebuffer,A,y,i.COLOR_ATTACHMENT0,J,0);E(y)?M(J):y.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&tt(A)}function O(A){let y=A.textures;for(let k=0,oe=y.length;k<oe;k++){let Q=y[k];if(E(Q)&&Q.mipmapsAutoUpdate===!0){let fe=R(A),ve=n.get(Q).__webglTexture;t.bindTexture(fe,ve),M(fe),t.unbindTexture()}}}let yt=[];function $e(A){if(A.samples>0){if(pe(A)===!1){let y=A.textures,k=A.width,oe=A.height,Q=i.COLOR_BUFFER_BIT,fe=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(A),J=y.length>1;if(J)for(let ye=0;ye<y.length;ye++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let ye=0;ye<y.length;ye++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[ye]);let P=n.get(y[ye]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,P,0)}i.blitFramebuffer(0,0,k,oe,0,0,k,oe,Q,i.NEAREST),l===!0&&(yt.length=0,yt.push(i.COLOR_ATTACHMENT0+ye),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&yt.push(fe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,yt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let ye=0;ye<y.length;ye++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,ve.__webglColorRenderbuffer[ye]);let P=n.get(y[ye]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,P,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function ut(A){return Math.min(s.maxSamples,A.samples)}function pe(A){let y=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function vt(A){let y=a.render.frame;h.get(A)!==y&&(h.set(A,y),A.update())}function Ne(A,y){let k=A.colorSpace,oe=A.format,Q=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==$t&&k!==fi&&(rt.getTransfer(k)===ft?(oe!==bn||Q!==an)&&ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qe("WebGLTextures: Unsupported texture color space:",k)),y}function Xe(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Le,this.resetTextureUnits=ee,this.getTextureUnits=ie,this.setTextureUnits=Ae,this.setTexture2D=Te,this.setTexture2DArray=Ce,this.setTexture3D=Oe,this.setTextureCube=Se,this.rebindTextures=nt,this.setupRenderTarget=ht,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=$e,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=he,this.useMultisampledRTT=pe,this.dispose=G}function A1(i,e){function t(n,s=fi){let r,a=rt.getTransfer(s);if(n===an)return i.UNSIGNED_BYTE;if(n===bo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===To)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Rc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Cc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ac)return i.BYTE;if(n===wc)return i.SHORT;if(n===qs)return i.UNSIGNED_SHORT;if(n===So)return i.INT;if(n===In)return i.UNSIGNED_INT;if(n===pn)return i.FLOAT;if(n===Pn)return i.HALF_FLOAT;if(n===Ic)return i.ALPHA;if(n===Pc)return i.RGB;if(n===bn)return i.RGBA;if(n===ei)return i.DEPTH_COMPONENT;if(n===di)return i.DEPTH_STENCIL;if(n===Eo)return i.RED;if(n===Ao)return i.RED_INTEGER;if(n===Ci)return i.RG;if(n===wo)return i.RG_INTEGER;if(n===Ro)return i.RGBA_INTEGER;if(n===Wr||n===Xr||n===qr||n===Yr)if(a===ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Wr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Wr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Yr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Co||n===Io||n===Po||n===Lo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Co)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Io)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Po)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Lo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===No||n===Do||n===Uo||n===Fo||n===Oo||n===Zr||n===Bo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===No||n===Do)return a===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Uo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Fo)return r.COMPRESSED_R11_EAC;if(n===Oo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Zr)return r.COMPRESSED_RG11_EAC;if(n===Bo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===zo||n===ko||n===Ho||n===Go||n===Vo||n===Wo||n===Xo||n===qo||n===Yo||n===Zo||n===Ko||n===Jo||n===$o||n===jo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===zo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ko)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ho)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Go)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Yo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Zo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ko)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Jo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$o)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Qo||n===el||n===tl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Qo)return a===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===el)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===tl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nl||n===il||n===Kr||n===sl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===nl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===il)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Kr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function I1(i,e){function t(x,f){x.matrixAutoUpdate===!0&&x.updateMatrix(),f.value.copy(x.matrix)}function n(x,f){f.color.getRGB(x.fogColor.value,Vc(i)),f.isFog?(x.fogNear.value=f.near,x.fogFar.value=f.far):f.isFogExp2&&(x.fogDensity.value=f.density)}function s(x,f,S,E,M){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(x,f):f.isMeshLambertMaterial?(r(x,f),f.envMap&&(x.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(x,f),u(x,f)):f.isMeshPhongMaterial?(r(x,f),h(x,f),f.envMap&&(x.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(x,f),d(x,f),f.isMeshPhysicalMaterial&&p(x,f,M)):f.isMeshMatcapMaterial?(r(x,f),g(x,f)):f.isMeshDepthMaterial?r(x,f):f.isMeshDistanceMaterial?(r(x,f),v(x,f)):f.isMeshNormalMaterial?r(x,f):f.isLineBasicMaterial?(a(x,f),f.isLineDashedMaterial&&o(x,f)):f.isPointsMaterial?l(x,f,S,E):f.isSpriteMaterial?c(x,f):f.isShadowMaterial?(x.color.value.copy(f.color),x.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(x,f){x.opacity.value=f.opacity,f.color&&x.diffuse.value.copy(f.color),f.emissive&&x.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(x.map.value=f.map,t(f.map,x.mapTransform)),f.alphaMap&&(x.alphaMap.value=f.alphaMap,t(f.alphaMap,x.alphaMapTransform)),f.bumpMap&&(x.bumpMap.value=f.bumpMap,t(f.bumpMap,x.bumpMapTransform),x.bumpScale.value=f.bumpScale,f.side===Gt&&(x.bumpScale.value*=-1)),f.normalMap&&(x.normalMap.value=f.normalMap,t(f.normalMap,x.normalMapTransform),x.normalScale.value.copy(f.normalScale),f.side===Gt&&x.normalScale.value.negate()),f.displacementMap&&(x.displacementMap.value=f.displacementMap,t(f.displacementMap,x.displacementMapTransform),x.displacementScale.value=f.displacementScale,x.displacementBias.value=f.displacementBias),f.emissiveMap&&(x.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,x.emissiveMapTransform)),f.specularMap&&(x.specularMap.value=f.specularMap,t(f.specularMap,x.specularMapTransform)),f.alphaTest>0&&(x.alphaTest.value=f.alphaTest);let S=e.get(f),E=S.envMap,M=S.envMapRotation;E&&(x.envMap.value=E,x.envMapRotation.value.setFromMatrix4(C1.makeRotationFromEuler(M)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Qd),x.reflectivity.value=f.reflectivity,x.ior.value=f.ior,x.refractionRatio.value=f.refractionRatio),f.lightMap&&(x.lightMap.value=f.lightMap,x.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,x.lightMapTransform)),f.aoMap&&(x.aoMap.value=f.aoMap,x.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,x.aoMapTransform))}function a(x,f){x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,f.map&&(x.map.value=f.map,t(f.map,x.mapTransform))}function o(x,f){x.dashSize.value=f.dashSize,x.totalSize.value=f.dashSize+f.gapSize,x.scale.value=f.scale}function l(x,f,S,E){x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,x.size.value=f.size*S,x.scale.value=E*.5,f.map&&(x.map.value=f.map,t(f.map,x.uvTransform)),f.alphaMap&&(x.alphaMap.value=f.alphaMap,t(f.alphaMap,x.alphaMapTransform)),f.alphaTest>0&&(x.alphaTest.value=f.alphaTest)}function c(x,f){x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,x.rotation.value=f.rotation,f.map&&(x.map.value=f.map,t(f.map,x.mapTransform)),f.alphaMap&&(x.alphaMap.value=f.alphaMap,t(f.alphaMap,x.alphaMapTransform)),f.alphaTest>0&&(x.alphaTest.value=f.alphaTest)}function h(x,f){x.specular.value.copy(f.specular),x.shininess.value=Math.max(f.shininess,1e-4)}function u(x,f){f.gradientMap&&(x.gradientMap.value=f.gradientMap)}function d(x,f){x.metalness.value=f.metalness,f.metalnessMap&&(x.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,x.metalnessMapTransform)),x.roughness.value=f.roughness,f.roughnessMap&&(x.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,x.roughnessMapTransform)),f.envMap&&(x.envMapIntensity.value=f.envMapIntensity)}function p(x,f,S){x.ior.value=f.ior,f.diffuseRoughness>0&&(x.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),f.sheen>0&&(x.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),x.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(x.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,x.sheenColorMapTransform)),f.sheenRoughnessMap&&(x.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,x.sheenRoughnessMapTransform))),f.clearcoat>0&&(x.clearcoat.value=f.clearcoat,x.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(x.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,x.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(x.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Gt&&x.clearcoatNormalScale.value.negate())),f.dispersion>0&&(x.dispersion.value=f.dispersion),f.retroreflectivity>0&&(x.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(x.iridescence.value=f.iridescence,x.iridescenceIOR.value=f.iridescenceIOR,x.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(x.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,x.iridescenceMapTransform)),f.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),f.transmission>0&&(x.transmission.value=f.transmission,x.transmissionSamplerMap.value=S.texture,x.transmissionSamplerSize.value.set(S.width,S.height),f.transmissionMap&&(x.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,x.transmissionMapTransform)),x.thickness.value=f.thickness,f.thicknessMap&&(x.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=f.attenuationDistance,x.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(x.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(x.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=f.specularIntensity,x.specularColor.value.copy(f.specularColor),f.specularColorMap&&(x.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,x.specularColorMapTransform)),f.specularIntensityMap&&(x.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,f){f.matcap&&(x.matcap.value=f.matcap)}function v(x,f){let S=e.get(f).light;x.referencePosition.value.setFromMatrixPosition(S.matrixWorld),x.nearDistance.value=S.shadow.camera.near,x.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function P1(i,e,t,n){let s={},r={};function a(S,E){let M=E.program;n.uniformBlockBinding(S,M,s[S.id])}function o(S,E){let M=s[S.id];M===void 0&&(g(S),M=l(S),s[S.id]=M,S.addEventListener("dispose",x));let R=E.program;n.updateUBOMapping(S,R);let w=e.render.frame;r[S.id]!==w&&(c(S),r[S.id]=w)}function l(S){let E=i.createBuffer(),M=S.__size,R=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,M,R),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(S){let E=s[S.id],M=S.uniforms,R=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let w=0,_=M.length;w<_;w++){let b=M[w];if(Array.isArray(b))for(let U=0,L=b.length;U<L;U++)h(b[U],w,U,R);else h(b,w,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(S,E,M,R){if(d(S,E,M,R)===!0){let w=S.__offset,_=S.value;if(Array.isArray(_)){let b=0;for(let U=0;U<_.length;U++){let L=_[U],F=v(L,!0);u(L,S.__data,b),b+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,S.__data)}}function u(S,E,M){typeof S=="number"||typeof S=="boolean"?E[M]=S:S.isMatrix3?(E[M]=S.elements[0],E[M+1]=S.elements[1],E[M+2]=S.elements[2],E[M+3]=0,E[M+4]=S.elements[3],E[M+5]=S.elements[4],E[M+6]=S.elements[5],E[M+7]=0,E[M+8]=S.elements[6],E[M+9]=S.elements[7],E[M+10]=S.elements[8],E[M+11]=0):ArrayBuffer.isView(S)?E.set(S.subarray(0,E.length-M),M):S.toArray(E,M)}function d(S,E,M,R){let w=S.value,_=E+"_"+M;if(Array.isArray(w)){R[_]===void 0&&(R[_]=[]);let b=R[_],U=!1;for(let L=0;L<w.length;L++)p(w[L],b,L)===!0&&(U=!0);return U}return p(w,R,_)}function p(S,E,M){if(E[M]===void 0)return typeof S=="number"||typeof S=="boolean"?E[M]=S:ArrayBuffer.isView(S)?E[M]=S.slice():E[M]=S.clone(),!0;{let R=E[M];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return E[M]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(R.equals(S)===!1)return R.copy(S),!0}}return!1}function g(S){let E=S.uniforms,M=0,R=16;for(let _=0,b=E.length;_<b;_++){let U=Array.isArray(E[_])?E[_]:[E[_]];for(let L=0,F=U.length;L<F;L++){let z=U[L],H=Array.isArray(z.value)?z.value:[z.value],N=Array.isArray(E[_])||Array.isArray(z.value),G=M;for(let V=0,W=H.length;V<W;V++){let q=H[V],ee=v(q,N),ie=M%R,Ae=ie%ee.boundary,Le=ie+Ae;M+=Ae,Le!==0&&R-Le<ee.storage&&(M+=R-Le),V===0&&(G=M),M+=ee.storage}let Y=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new Y((M-G)/Float32Array.BYTES_PER_ELEMENT),z.__offset=G}}let w=M%R;return w>0&&(M+=R-w),S.__size=M,S.__cache={},this}function v(S,E){let M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=16,M.storage=48):S.isMatrix4?(M.boundary=16,M.storage=64):S.isTexture?ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(M.boundary=16,M.storage=S.byteLength):ze("WebGLRenderer: Unsupported uniform value type.",S),E===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function x(S){let E=S.target;E.removeEventListener("dispose",x),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function f(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:f}}function N1(){return Hn===null&&(Hn=new Ps(L1,16,16,Ci,Pn),Hn.name="DFG_LUT",Hn.minFilter=Ut,Hn.magFilter=Ut,Hn.wrapS=yn,Hn.wrapT=yn,Hn.generateMipmaps=!1,Hn.needsUpdate=!0),Hn}var Jp,$p,jp,Qp,em,tm,nm,im,sm,rm,am,om,lm,cm,hm,um,dm,fm,pm,mm,gm,xm,_m,vm,ym,Mm,Sm,bm,Tm,Em,Am,wm,Rm,Cm,Im,Pm,Lm,Nm,Dm,Um,Fm,Om,Bm,zm,km,Hm,Gm,Vm,Wm,Xm,qm,Ym,Zm,Km,Jm,$m,jm,Qm,e0,t0,n0,i0,s0,r0,a0,o0,l0,c0,h0,u0,d0,f0,p0,m0,g0,x0,_0,v0,y0,M0,S0,b0,T0,E0,A0,w0,R0,C0,I0,P0,L0,N0,D0,U0,F0,O0,B0,z0,k0,H0,G0,V0,W0,X0,q0,Y0,Z0,K0,J0,$0,j0,Q0,e5,t5,n5,i5,s5,r5,a5,o5,l5,c5,h5,u5,d5,f5,p5,m5,g5,x5,_5,v5,y5,M5,S5,b5,T5,E5,A5,w5,R5,it,we,Gn,ol,C5,Wd,Qr,Sd,U5,F5,Xd,qd,O5,B5,z5,cl,J5,Yd,Zd,Kd,Jd,$d,jd,Ad,wd,Rd,Cd,Id,Jc,$c,jc,Zc,Zs,z3,k3,Nd,W3,ll,J3,j3,e1,n1,s1,o1,eh,th,m1,v1,y1,M1,S1,Gd,$r,Kc,w1,R1,nh,ih,C1,Qd,L1,Hn,hl,fl=Ni(()=>{Yc();Yc();Jp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$p=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,jp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,em=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,im=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,rm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,am=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,om=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,cm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,hm=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,um=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,vm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,ym=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Mm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Em="gl_FragColor = linearToOutputTexel( gl_FragColor );",Am=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Rm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Cm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Im=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Lm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Nm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Um=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Om=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,km=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Hm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Gm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Ym=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Zm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Km=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Jm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$m=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,jm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,n0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,i0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,s0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,r0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,a0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,o0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,l0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,c0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,h0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,d0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,p0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,m0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,v0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,y0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,M0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,S0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,b0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,T0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,E0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,A0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,w0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,R0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,C0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,I0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,P0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,L0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,N0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,D0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,U0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,F0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,O0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,B0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,z0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,k0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,H0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,G0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,V0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,W0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,X0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Z0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,K0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,J0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e5=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t5=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,n5=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,i5=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,s5=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,r5=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,a5=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o5=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,l5=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,c5=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,h5=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,u5=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,d5=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,f5=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,p5=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,m5=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,g5=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,x5=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_5=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,v5=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,y5=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,M5=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,S5=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,b5=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,T5=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,E5=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,A5=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,w5=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,R5=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,it={alphahash_fragment:Jp,alphahash_pars_fragment:$p,alphamap_fragment:jp,alphamap_pars_fragment:Qp,alphatest_fragment:em,alphatest_pars_fragment:tm,aomap_fragment:nm,aomap_pars_fragment:im,batching_pars_vertex:sm,batching_vertex:rm,begin_vertex:am,beginnormal_vertex:om,bsdfs:lm,iridescence_fragment:cm,bumpmap_pars_fragment:hm,clipping_planes_fragment:um,clipping_planes_pars_fragment:dm,clipping_planes_pars_vertex:fm,clipping_planes_vertex:pm,color_fragment:mm,color_pars_fragment:gm,color_pars_vertex:xm,color_vertex:_m,common:vm,defaultnormal_vertex:ym,displacementmap_pars_vertex:Mm,displacementmap_vertex:Sm,emissivemap_fragment:bm,emissivemap_pars_fragment:Tm,colorspace_fragment:Em,colorspace_pars_fragment:Am,envmap_fragment:wm,envmap_common_pars_fragment:Rm,envmap_pars_fragment:Cm,envmap_pars_vertex:Im,envmap_physical_pars_fragment:Hm,envmap_vertex:Pm,fog_vertex:Lm,fog_pars_vertex:Nm,fog_fragment:Dm,fog_pars_fragment:Um,gradientmap_pars_fragment:Fm,lightmap_pars_fragment:Om,lights_lambert_fragment:Bm,lights_lambert_pars_fragment:zm,lights_pars_begin:km,lights_toon_fragment:Gm,lights_toon_pars_fragment:Vm,lights_phong_fragment:Wm,lights_phong_pars_fragment:Xm,lights_physical_fragment:qm,lights_physical_pars_fragment:Ym,lights_fragment_begin:Zm,lights_fragment_maps:Km,lights_fragment_end:Jm,lightprobes_pars_fragment:$m,logdepthbuf_fragment:jm,logdepthbuf_pars_fragment:Qm,logdepthbuf_pars_vertex:e0,logdepthbuf_vertex:t0,map_fragment:n0,map_pars_fragment:i0,map_particle_fragment:s0,map_particle_pars_fragment:r0,metalnessmap_fragment:a0,metalnessmap_pars_fragment:o0,morphinstance_vertex:l0,morphcolor_vertex:c0,morphnormal_vertex:h0,morphtarget_pars_vertex:u0,morphtarget_vertex:d0,normal_fragment_begin:f0,normal_fragment_maps:p0,normal_pars_fragment:m0,normal_pars_vertex:g0,normal_vertex:x0,normalmap_pars_fragment:_0,clearcoat_normal_fragment_begin:v0,clearcoat_normal_fragment_maps:y0,clearcoat_pars_fragment:M0,iridescence_pars_fragment:S0,opaque_fragment:b0,packing:T0,premultiplied_alpha_fragment:E0,project_vertex:A0,dithering_fragment:w0,dithering_pars_fragment:R0,roughnessmap_fragment:C0,roughnessmap_pars_fragment:I0,shadowmap_pars_fragment:P0,shadowmap_pars_vertex:L0,shadowmap_vertex:N0,shadowmask_pars_fragment:D0,skinbase_vertex:U0,skinning_pars_vertex:F0,skinning_vertex:O0,skinnormal_vertex:B0,specularmap_fragment:z0,specularmap_pars_fragment:k0,tonemapping_fragment:H0,tonemapping_pars_fragment:G0,transmission_fragment:V0,transmission_pars_fragment:W0,uv_pars_fragment:X0,uv_pars_vertex:q0,uv_vertex:Y0,worldpos_vertex:Z0,background_vert:K0,background_frag:J0,backgroundCube_vert:$0,backgroundCube_frag:j0,cube_vert:Q0,cube_frag:e5,depth_vert:t5,depth_frag:n5,distance_vert:i5,distance_frag:s5,equirect_vert:r5,equirect_frag:a5,linedashed_vert:o5,linedashed_frag:l5,meshbasic_vert:c5,meshbasic_frag:h5,meshlambert_vert:u5,meshlambert_frag:d5,meshmatcap_vert:f5,meshmatcap_frag:p5,meshnormal_vert:m5,meshnormal_frag:g5,meshphong_vert:x5,meshphong_frag:_5,meshphysical_vert:v5,meshphysical_frag:y5,meshtoon_vert:M5,meshtoon_frag:S5,points_vert:b5,points_frag:T5,shadow_vert:E5,shadow_frag:A5,sprite_vert:w5,sprite_frag:R5},we={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Gn={basic:{uniforms:Zt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:Zt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:Zt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:Zt([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:Zt([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Ze(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:Zt([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:Zt([we.points,we.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:Zt([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:Zt([we.common,we.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:Zt([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:Zt([we.sprite,we.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:Zt([we.common,we.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:Zt([we.lights,we.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Gn.physical={uniforms:Zt([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};ol={r:0,b:0,g:0},C5=new Ye,Wd=new Je;Wd.set(-1,0,0,0,1,0,0,0,1);Qr=class extends un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new br(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ri(5,5,5),r=new Qt({name:"CubemapFromEquirect",uniforms:es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gt,blending:Ki});r.uniforms.tEquirect.value=t;let a=new Rt(s,r),o=t.minFilter;return t.minFilter===Sn&&(t.minFilter=Ut),new Hs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Sd=256,U5=3,F5=20,Xd=256,qd=16,O5=3,B5=new D,z5=new Ze,cl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Hs(1,10,null),this._boxMesh=new Rt(new ri(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=B5}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(z5));let x=new Hs(n,s,h);return x.position.copy(o),x.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=g,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ed(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Td(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Sd,zc(e))}_fromTexture(e,t){e.mapping===$i||e.mapping===Ws?this._setSize(e.image.length===0?Sd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=bd(e,!1,!1),n=Math.log2(e)-U5;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=bd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===$i||e.mapping===Ws?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ed()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Td()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=k5(),this._integrationMaterial=H5());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/qd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-O5)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Xd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=G5());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};J5={[_c]:"LINEAR_TONE_MAPPING",[vc]:"REINHARD_TONE_MAPPING",[yc]:"CINEON_TONE_MAPPING",[Mc]:"ACES_FILMIC_TONE_MAPPING",[bc]:"AGX_TONE_MAPPING",[Tc]:"NEUTRAL_TONE_MAPPING",[Sc]:"CUSTOM_TONE_MAPPING"};Yd=new Ot,Zd=new si(1,1),Kd=new Er(1),Jd=new mr,$d=new $a,jd=new br,Ad=[],wd=[],Rd=new Float32Array(16),Cd=new Float32Array(9),Id=new Float32Array(4);Jc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=x3(t.type)}},$c=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=O3(t.type)}},jc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Zc=/(\w+)(\])?(\[|\.)?/g;Zs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);B3(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};z3=37297,k3=0;Nd=new Je;W3={[_c]:"Linear",[vc]:"Reinhard",[yc]:"Cineon",[Mc]:"ACESFilmic",[bc]:"AgX",[Tc]:"Neutral",[Sc]:"Custom"};ll=new D;J3=/^[ \t]*#include +<([\w\d./]+)>/gm;j3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;e1={[Vr]:"SHADOWMAP_TYPE_PCF",[Gs]:"SHADOWMAP_TYPE_VSM"};n1={[Ws]:"ENVMAP_MODE_REFRACTION"};s1={[xc]:"ENVMAP_BLENDING_MULTIPLY",[ju]:"ENVMAP_BLENDING_MIX",[Qu]:"ENVMAP_BLENDING_ADD"};o1=0,eh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new th(e),t.set(e,n)),n}},th=class{constructor(e){this.id=o1++,this.code=e,this.usedTimes=0}};m1=0;v1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,y1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,M1=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],S1=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Gd=new Ye,$r=new D,Kc=new D;w1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,R1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,nh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ar(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Qt({vertexShader:w1,fragmentShader:R1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Rt(new wi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ih=class extends Un{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null,v=typeof XRWebGLBinding<"u",x=new nh,f={},S=t.getContextAttributes(),E=null,M=null,R=[],w=[],_=new Me,b=null,U=null,L=new Vt;L.viewport=new mt;let F=new Vt;F.viewport=new mt;let z=[L,F],H=new _o,N=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Te=R[X];return Te===void 0&&(Te=new ws,R[X]=Te),Te.getTargetRaySpace()},this.getControllerGrip=function(X){let Te=R[X];return Te===void 0&&(Te=new ws,R[X]=Te),Te.getGripSpace()},this.getHand=function(X){let Te=R[X];return Te===void 0&&(Te=new ws,R[X]=Te),Te.getHandSpace()};function Y(X){let Te=w.indexOf(X.inputSource);if(Te===-1)return;let Ce=R[Te];Ce!==void 0&&(Ce.update(X.inputSource,X.frame,c||a),Ce.dispatchEvent({type:X.type,data:X.inputSource}))}function V(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",W);for(let X=0;X<R.length;X++){let Te=w[X];Te!==null&&(w[X]=null,R[X].disconnect(Te))}N=null,G=null,x.reset();for(let X in f)delete f[X];if(e.setRenderTarget(E),p=null,d=null,u=null,s=null,M=null,Le.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(_.width,_.height,!1),U!==null){let X=U.camera;X.fov=U.fov,X.zoom=U.zoom,X.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",V),s.addEventListener("inputsourceschange",W),S.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ce=null,Oe=null,Se=null;S.depth&&(Se=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ce=S.stencil?di:ei,Oe=S.stencil?Qi:In);let Ge={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ge),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new un(d.textureWidth,d.textureHeight,{format:bn,type:an,depthTexture:new si(d.textureWidth,d.textureHeight,Oe,void 0,void 0,void 0,void 0,void 0,void 0,Ce),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ce={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Ce),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new un(p.framebufferWidth,p.framebufferHeight,{format:bn,type:an,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Le.setContext(s),Le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function W(X){for(let Te=0;Te<X.removed.length;Te++){let Ce=X.removed[Te],Oe=w.indexOf(Ce);Oe>=0&&(w[Oe]=null,R[Oe].disconnect(Ce))}for(let Te=0;Te<X.added.length;Te++){let Ce=X.added[Te],Oe=w.indexOf(Ce);if(Oe===-1){for(let Ge=0;Ge<R.length;Ge++)if(Ge>=w.length){w.push(Ce),Oe=Ge;break}else if(w[Ge]===null){w[Ge]=Ce,Oe=Ge;break}if(Oe===-1)break}let Se=R[Oe];Se&&Se.connect(Ce)}}function q(X,Te){Te===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Te.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let Te=X.near,Ce=X.far;x.texture!==null&&(x.depthNear>0&&(Te=x.depthNear),x.depthFar>0&&(Ce=x.depthFar)),H.near=F.near=L.near=Te,H.far=F.far=L.far=Ce,(N!==H.near||G!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),N=H.near,G=H.far),H.layers.mask=X.layers.mask|6,L.layers.mask=H.layers.mask&-5,F.layers.mask=H.layers.mask&-3;let Oe=X.parent,Se=H.cameras;q(H,Oe);for(let Ge=0;Ge<Se.length;Ge++)q(Se[Ge],Oe);H.projectionMatrix.copy(L.projectionMatrix),H.projectionMatrixInverse.copy(L.projectionMatrixInverse),U===null&&X.isPerspectiveCamera&&(U={camera:X,fov:X.fov,zoom:X.zoom}),ee(X,H,Oe)};function ee(X,Te,Ce){Ce===null?X.matrix.copy(Te.matrixWorld):(X.matrix.copy(Ce.matrixWorld),X.matrix.invert(),X.matrix.multiply(Te.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(Te.projectionMatrix),X.projectionMatrixInverse.copy(Te.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Hi*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(H)},this.getCameraTexture=function(X){return f[X]};let ie=null;function Ae(X,Te){if(h=Te.getViewerPose(c||a),g=Te,h!==null){let Ce=h.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let Oe=!1;Ce.length!==H.cameras.length&&(H.cameras.length=0,Oe=!0);for(let Ve=0;Ve<Ce.length;Ve++){let je=Ce[Ve],st=null;if(p!==null)st=p.getViewport(je);else{let ge=u.getViewSubImage(d,je);st=ge.viewport,Ve===0&&(e.setRenderTargetTextures(M,ge.colorTexture,ge.depthStencilTexture),e.setRenderTarget(M))}let te=z[Ve];te===void 0&&(te=new Vt,te.layers.enable(Ve),te.viewport=new mt,z[Ve]=te),te.matrix.fromArray(je.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(je.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(st.x,st.y,st.width,st.height),Ve===0&&(H.matrix.copy(te.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Oe===!0&&H.cameras.push(te)}let Se=s.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let Ve=u.getDepthInformation(Ce[0]);Ve&&Ve.isValid&&Ve.texture&&x.init(Ve,s.renderState)}if(Se&&Se.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let Ve=0;Ve<Ce.length;Ve++){let je=Ce[Ve].camera;if(je){let st=f[je];st||(st=new Ar,f[je]=st);let te=u.getCameraImage(je);st.sourceTexture=te}}}}for(let Ce=0;Ce<R.length;Ce++){let Oe=w[Ce],Se=R[Ce];Oe!==null&&Se!==void 0&&Se.update(Oe,Te,c||a)}ie&&ie(X,Te),Te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Te}),g=null}let Le=new Vd;Le.setAnimationLoop(Ae),this.setAnimationLoop=function(X){ie=X},this.dispose=function(){}}},C1=new Ye,Qd=new Je;Qd.set(-1,0,0,0,1,0,0,0,1);L1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Hn=null;hl=class{constructor(e={}){let{canvas:t=hd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=an}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let v=p,x=new Set([Ro,wo,Ao]),f=new Set([an,In,qs,Qi,bo,To]),S=new Uint32Array(4),E=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},R=null,w=null,_=[],b=[],U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,F=!1,z=null,H=null,N=null,G=null;this._outputColorSpace=Ct;let Y=0,V=0,W=null,q=-1,ee=null,ie=new mt,Ae=new mt,Le=null,X=new Ze(0),Te=0,Ce=t.width,Oe=t.height,Se=1,Ge=null,pt=null,Ve=new mt(0,0,Ce,Oe),je=new mt(0,0,Ce,Oe),st=!1,te=new Ei,ge=new ja,_e=!1,Ie=!1,he=new Ye,We=new D,Be=new mt,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nt=!1;function ht(){return W===null?Se:1}let O=n;function yt(m,T){return t.getContext(m,T)}let $e,ut,pe,vt,Ne,Xe,A,y,k,oe,Q,fe,ve,J,K,ye,P,j,Z,xe,ce,me,Ue;try{let m={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",ke,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",be,!1),O===null){let T="webgl2";if(O=yt(T,m),O===null)throw yt(T)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}et()}catch(m){throw t.removeEventListener("webglcontextlost",ke,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",be,!1),qe("WebGLRenderer: "+m.message),m}function et(){$e=new W5(O),$e.init(),ce=new A1(O,$e),ut=new N5(O,$e,e,ce),pe=new T1(O,$e),ut.reversedDepthBuffer&&d&&pe.buffers.depth.setReversed(!0),H=O.createFramebuffer(),N=O.createFramebuffer(),G=O.createFramebuffer(),vt=new Y5(O),Ne=new h1,Xe=new E1(O,$e,pe,Ne,ut,ce,vt),A=new V5(L),y=new Kp(O),me=new P5(O,y),k=new X5(O,y,vt,me),oe=new K5(O,k,y,me,vt),j=new Z5(O,ut,Xe),K=new D5(Ne),Q=new c1(L,A,$e,ut,me,K),fe=new I1(L,Ne),ve=new d1,J=new _1($e),P=new I5(L,A,pe,oe,g,l),ye=new b1(L,oe,ut),Ue=new P1(O,vt,ut,pe),Z=new L5(O,$e,vt),xe=new q5(O,$e,vt),vt.programs=Q.programs,L.capabilities=ut,L.extensions=$e,L.properties=Ne,L.renderLists=ve,L.shadowMap=ye,L.state=pe,L.info=vt}v!==an&&(U=new $5(v,t.width,t.height,o,s,r));let re=new ih(L,O);this.xr=re,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let m=$e.get("WEBGL_lose_context");m&&m.loseContext()},this.forceContextRestore=function(){let m=$e.get("WEBGL_lose_context");m&&m.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(m){m!==void 0&&(Se=m,this.setSize(Ce,Oe,!1))},this.getSize=function(m){return m.set(Ce,Oe)},this.setSize=function(m,T,I=!0){if(re.isPresenting){ze("WebGLRenderer: Can't change size while VR device is presenting.");return}Ce=m,Oe=T,t.width=Math.floor(m*Se),t.height=Math.floor(T*Se),I===!0&&(t.style.width=m+"px",t.style.height=T+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,m,T)},this.getDrawingBufferSize=function(m){return m.set(Ce*Se,Oe*Se).floor()},this.setDrawingBufferSize=function(m,T,I){Ce=m,Oe=T,Se=I,t.width=Math.floor(m*I),t.height=Math.floor(T*I),this.setViewport(0,0,m,T)},this.setEffects=function(m){if(v===an){qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(m){for(let T=0;T<m.length;T++)if(m[T].isOutputPass===!0){ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(m||[])},this.getCurrentViewport=function(m){return m.copy(ie)},this.getViewport=function(m){return m.copy(Ve)},this.setViewport=function(m,T,I,C){m.isVector4?Ve.set(m.x,m.y,m.z,m.w):Ve.set(m,T,I,C),pe.viewport(ie.copy(Ve).multiplyScalar(ht()).round())},this.getScissor=function(m){return m.copy(je)},this.setScissor=function(m,T,I,C){m.isVector4?je.set(m.x,m.y,m.z,m.w):je.set(m,T,I,C),pe.scissor(Ae.copy(je).multiplyScalar(ht()).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(m){pe.setScissorTest(st=m)},this.setOpaqueSort=function(m){Ge=m},this.setTransparentSort=function(m){pt=m},this.getClearColor=function(m){return m.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(m=!0,T=!0,I=!0){let C=0;if(m){let B=!1;if(W!==null){let ne=W.texture.format;B=x.has(ne)}if(B){let ne=W.texture.type,le=f.has(ne),se=P.getClearColor(),$=P.getClearAlpha(),ue=se.r,De=se.g,Re=se.b;le?(S[0]=ue,S[1]=De,S[2]=Re,S[3]=$,O.clearBufferuiv(O.COLOR,0,S)):(E[0]=ue,E[1]=De,E[2]=Re,E[3]=$,O.clearBufferiv(O.COLOR,0,E))}else C|=O.COLOR_BUFFER_BIT}T&&(C|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),I&&(C|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C!==0&&O.clear(C)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(m){m.setRenderer(this),z=m},this.dispose=function(){t.removeEventListener("webglcontextlost",ke,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",be,!1),P.dispose(),ve.dispose(),J.dispose(),Xe.dispose(),Ne.dispose(),A.dispose(),oe.dispose(),k.dispose(),me.dispose(),Ue.dispose(),Q.dispose(),re.dispose(),re.removeEventListener("sessionstart",ia),re.removeEventListener("sessionend",gn),xn.stop()};function ke(m){m.preventDefault(),pr("WebGLRenderer: Context Lost."),F=!0}function Pe(){pr("WebGLRenderer: Context Restored."),F=!1;let m=vt.autoReset,T=ye.enabled,I=ye.autoUpdate,C=ye.needsUpdate,B=ye.type;et(),vt.autoReset=m,ye.enabled=T,ye.autoUpdate=I,ye.needsUpdate=C,ye.type=B}function be(m){qe("WebGLRenderer: A WebGL context could not be created. Reason: ",m.statusMessage)}function ct(m){let T=m.target;T.removeEventListener("dispose",ct),Et(T)}function Et(m){Kt(m),Ne.remove(m)}function Kt(m){let T=Ne.get(m).programs;T!==void 0&&(T.forEach(function(I){Q.releaseProgram(I)}),m.isShaderMaterial&&Q.releaseShaderCache(m))}this.renderBufferDirect=function(m,T,I,C,B,ne){T===null&&(T=tt);let le=B.isMesh&&B.matrixWorld.determinantAffine()<0,se=gi(m,T,I,C,B);pe.setMaterial(C,le);let $=I.index,ue=1;if(C.wireframe===!0){if($=k.getWireframeAttribute(I),$===void 0)return;ue=2}let De=I.drawRange,Re=I.attributes.position,ae=De.start*ue,de=(De.start+De.count)*ue;ne!==null&&(ae=Math.max(ae,ne.start*ue),de=Math.min(de,(ne.start+ne.count)*ue)),$!==null?(ae=Math.max(ae,0),de=Math.min(de,$.count)):Re!=null&&(ae=Math.max(ae,0),de=Math.min(de,Re.count));let Qe=de-ae;if(Qe<0||Qe===1/0)return;me.setup(B,C,se,I,$);let Fe,He=Z;if($!==null&&(Fe=y.get($),He=xe,He.setIndex(Fe)),B.isMesh)C.wireframe===!0?(pe.setLineWidth(C.wireframeLinewidth*ht()),He.setMode(O.LINES)):He.setMode(O.TRIANGLES);else if(B.isLine){let dt=C.linewidth;dt===void 0&&(dt=1),pe.setLineWidth(dt*ht()),B.isLineSegments?He.setMode(O.LINES):B.isLineLoop?He.setMode(O.LINE_LOOP):He.setMode(O.LINE_STRIP)}else B.isPoints?He.setMode(O.POINTS):B.isSprite&&He.setMode(O.TRIANGLES);if(B.isBatchedMesh)if($e.get("WEBGL_multi_draw"))He.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let dt=B._multiDrawStarts,Ee=B._multiDrawCounts,gt=B._multiDrawCount,Ke=$?y.get($).bytesPerElement:1,Dt=Ne.get(C).currentProgram.getUniforms();for(let Mt=0;Mt<gt;Mt++)Dt.setValue(O,"_gl_DrawID",Mt),He.render(dt[Mt]/Ke,Ee[Mt])}else if(B.isInstancedMesh)He.renderInstances(ae,Qe,B.count);else if(I.isInstancedBufferGeometry){let dt=I._maxInstanceCount!==void 0?I._maxInstanceCount:1/0,Ee=Math.min(I.instanceCount,dt);He.renderInstances(ae,Qe,Ee)}else He.render(ae,Qe)};function na(m,T,I,C){z!==null&&m.isNodeMaterial&&z.setObject(C,m),_e===!0&&K.setState(m,I,!1),m.transparent===!0&&m.side===rn&&m.forceSinglePass===!1?(m.side=Gt,m.needsUpdate=!0,mi(m,T,C),m.side=Bn,m.needsUpdate=!0,mi(m,T,C),m.side=rn):mi(m,T,C)}this.compile=function(m,T,I=null){I===null&&(I=m),z!==null&&z.renderStart(m,T,I),w=J.get(I),w.init(T),b.push(w),I.traverseVisible(function(B){B.isLight&&B.layers.test(T.layers)&&(w.pushLight(B),B.castShadow&&w.pushShadow(B))}),m!==I&&m.traverseVisible(function(B){B.isLight&&B.layers.test(T.layers)&&(w.pushLight(B),B.castShadow&&w.pushShadow(B))}),w.setupLights(),z!==null&&z.updateLights(w.state.lightsArray),Ie=this.localClippingEnabled,_e=K.init(this.clippingPlanes,Ie),_e===!0&&K.setGlobalState(this.clippingPlanes,T),z!==null&&ye.render(w.state.shadowsArray,I,T);let C=new Set;return m.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ne=B.material;if(ne)if(Array.isArray(ne))for(let le=0;le<ne.length;le++){let se=ne[le];na(se,I,T,B),C.add(se)}else na(ne,I,T,B),C.add(ne)}),w=b.pop(),z!==null&&z.renderEnd(),C},this.compileAsync=function(m,T,I=null){let C=this.compile(m,T,I);return new Promise(B=>{function ne(){if(C.forEach(function(le){let $=Ne.get(le).currentProgram;($===void 0||$.isReady())&&C.delete(le)}),C.size===0){B(m);return}setTimeout(ne,10)}$e.get("KHR_parallel_shader_compile")!==null?ne():setTimeout(ne,10)})};let pi=null;function _l(m){pi&&pi(m)}function ia(){xn.stop()}function gn(){xn.start()}let xn=new Vd;xn.setAnimationLoop(_l),typeof self<"u"&&xn.setContext(self),this.setAnimationLoop=function(m){pi=m,re.setAnimationLoop(m),m===null?xn.stop():xn.start()},re.addEventListener("sessionstart",ia),re.addEventListener("sessionend",gn),this.render=function(m,T){if(T!==void 0&&T.isCamera!==!0){qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;z!==null&&z.renderStart(m,T);let I=re.enabled===!0&&re.isPresenting===!0,C=U!==null&&(W===null||I)&&U.begin(L,W);if(m.matrixWorldAutoUpdate===!0&&m.updateMatrixWorld(),T.parent===null&&T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(T),T=re.getCamera()),m.isScene===!0&&m.onBeforeRender(L,m,T,W),w=J.get(m,b.length),w.init(T),w.state.textureUnits=Xe.getTextureUnits(),b.push(w),he.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse),T.isArrayCamera?ge.setFromArrayCamera(T):te.setFromProjectionMatrix(he,Mn,T.reversedDepth),Ie=this.localClippingEnabled,_e=K.init(this.clippingPlanes,Ie),R=ve.get(m,_.length),R.init(),_.push(R),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){let le=L.xr.getDepthSensingMesh();le!==null&&Pi(le,T,-1/0,L.sortObjects)}Pi(m,T,0,L.sortObjects),R.finish(),z!==null&&z.updateLights(w.state.lightsArray),L.sortObjects===!0&&R.sort(Ge,pt),nt=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,nt&&P.addToRenderList(R,m),this.info.autoReset===!0&&this.info.reset(),_e===!0&&K.beginShadows();let B=w.state.shadowsArray;if(ye.render(B,m,T),_e===!0&&K.endShadows(),(C&&U.hasRenderPass())===!1){let le=R.opaque,se=R.transmissive;if(w.setupLights(),T.isArrayCamera){let $=T.cameras;if(se.length>0)for(let ue=0,De=$.length;ue<De;ue++){let Re=$[ue];sa(le,se,m,Re)}nt&&P.render(m);for(let ue=0,De=$.length;ue<De;ue++){let Re=$[ue];js(R,m,Re,Re.viewport)}}else se.length>0&&sa(le,se,m,T),nt&&P.render(m),js(R,m,T)}W!==null&&V===0&&(Xe.updateMultisampleRenderTarget(W),Xe.updateRenderTargetMipmap(W)),C&&U.end(L),m.isScene===!0&&m.onAfterRender(L,m,T),me.resetDefaultState(),q=-1,ee=null,b.pop(),b.length>0?(w=b[b.length-1],Xe.setTextureUnits(w.state.textureUnits),_e===!0&&K.setGlobalState(L.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?R=_[_.length-1]:R=null,z!==null&&z.renderEnd()};function Pi(m,T,I,C){if(m.visible===!1)return;if(m.layers.test(T.layers)){if(m.isGroup)I=m.renderOrder;else if(m.isLOD)m.autoUpdate===!0&&m.update(T);else if(m.isLight)w.pushLight(m),m.castShadow&&w.pushShadow(m);else if(m.isSprite){let le=T.isArrayCamera?ge:te;if(!m.frustumCulled||m.intersectsFrustum(le)){C&&Be.setFromMatrixPosition(m.matrixWorld).applyMatrix4(he);let se=oe.update(m),$=m.material;$.visible&&R.push(m,se,$,I,Be.z,null,T)}}else if(m.isMesh||m.isLine||m.isPoints){let le=T.isArrayCamera?ge:te;if(!m.frustumCulled||m.intersectsFrustum(le)){let se=oe.update(m),$=m.material;if(C&&(m.boundingSphere!==void 0?(m.boundingSphere===null&&m.computeBoundingSphere(),Be.copy(m.boundingSphere.center)):(se.boundingSphere===null&&se.computeBoundingSphere(),Be.copy(se.boundingSphere.center)),Be.applyMatrix4(m.matrixWorld).applyMatrix4(he)),Array.isArray($)){let ue=se.groups;for(let De=0,Re=ue.length;De<Re;De++){let ae=ue[De],de=$[ae.materialIndex];de&&de.visible&&R.push(m,se,de,I,Be.z,ae,T)}}else $.visible&&R.push(m,se,$,I,Be.z,null,T)}}}let ne=m.children;for(let le=0,se=ne.length;le<se;le++)Pi(ne[le],T,I,C)}function js(m,T,I,C){let{opaque:B,transmissive:ne,transparent:le}=m;w.setupLightsView(I),_e===!0&&K.setGlobalState(L.clippingPlanes,I),C&&pe.viewport(ie.copy(C)),B.length>0&&_n(B,T,I),ne.length>0&&_n(ne,T,I),le.length>0&&_n(le,T,I),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function sa(m,T,I,C){if((I.isScene===!0?I.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[C.id]===void 0){let ae=$e.has("EXT_color_buffer_half_float")||$e.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[C.id]=new un(1,1,{generateMipmaps:!0,type:ae?Pn:an,minFilter:Sn,samples:Math.max(4,ut.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:rt.workingColorSpace})}let ne=w.state.transmissionRenderTarget[C.id],le=C.viewport||ie;ne.setSize(le.z*L.transmissionResolutionScale,le.w*L.transmissionResolutionScale);let se=L.getRenderTarget(),$=L.getActiveCubeFace(),ue=L.getActiveMipmapLevel();L.setRenderTarget(ne),L.getClearColor(X),Te=L.getClearAlpha(),Te<1&&L.setClearColor(16777215,.5),L.clear(),nt&&P.render(I);let De=L.toneMapping;L.toneMapping=zn;let Re=C.viewport;if(C.viewport!==void 0&&(C.viewport=void 0),w.setupLightsView(C),_e===!0&&K.setGlobalState(L.clippingPlanes,C),_n(m,I,C),Xe.updateMultisampleRenderTarget(ne),Xe.updateRenderTargetMipmap(ne),$e.has("WEBGL_multisampled_render_to_texture")===!1){let ae=!1;for(let de=0,Qe=T.length;de<Qe;de++){let Fe=T[de],{object:He,geometry:dt,material:Ee,group:gt}=Fe;if(Ee.side===rn&&He.layers.test(C.layers)){let Ke=Ee.side;Ee.side=Gt,Ee.needsUpdate=!0,ra(He,I,C,dt,Ee,gt),Ee.side=Ke,Ee.needsUpdate=!0,ae=!0}}ae===!0&&(Xe.updateMultisampleRenderTarget(ne),Xe.updateRenderTargetMipmap(ne))}L.setRenderTarget(se,$,ue),L.setClearColor(X,Te),Re!==void 0&&(C.viewport=Re),L.toneMapping=De}function _n(m,T,I){let C=T.isScene===!0?T.overrideMaterial:null;for(let B=0,ne=m.length;B<ne;B++){let le=m[B],{object:se,geometry:$,group:ue}=le,De=le.material;De.allowOverride===!0&&C!==null&&(De=C),se.layers.test(I.layers)&&ra(se,T,I,$,De,ue)}}function ra(m,T,I,C,B,ne){z!==null&&B.isNodeMaterial&&z.setObject(m,B),m.onBeforeRender(L,T,I,C,B,ne),m.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,m.matrixWorld),m.normalMatrix.getNormalMatrix(m.modelViewMatrix),B.onBeforeRender(L,T,I,C,m,ne),B.transparent===!0&&B.side===rn&&B.forceSinglePass===!1?(B.side=Gt,B.needsUpdate=!0,L.renderBufferDirect(I,T,C,B,m,ne),B.side=Bn,B.needsUpdate=!0,L.renderBufferDirect(I,T,C,B,m,ne),B.side=rn):L.renderBufferDirect(I,T,C,B,m,ne),m.onAfterRender(L,T,I,C,B,ne)}function aa(m){let T=0;for(let I of m)I.texture!==null&&T++;return T}function mi(m,T,I){T.isScene!==!0&&(T=tt);let C=Ne.get(m),B=w.state.lights,ne=w.state.shadowsArray,le=B.state.version,se=Q.getParameters(m,B.state,ne,T,I,w.state.lightProbeGridArray),$=Q.getProgramCacheKey(se),ue=C.programs;C.environment=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?T.environment:null,C.fog=T.fog;let De=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap;C.envMap=A.get(m.envMap||C.environment,De),C.envMapRotation=C.environment!==null&&m.envMap===null?T.environmentRotation:m.envMapRotation,ue===void 0&&(m.addEventListener("dispose",ct),ue=new Map,C.programs=ue,C.programVariants=new Map);let Re=ue.get($);if(Re!==void 0){if(C.currentProgram===Re&&C.lightsStateVersion===le)return Qs(m,se),Re}else se.uniforms=Q.getUniforms(m),z!==null&&m.isNodeMaterial&&z.build(m,I,se),m.onBeforeCompile(se,L),Re=Q.acquireProgram(se,$),ue.set($,Re),C.uniforms=se.uniforms;let ae=C.uniforms;return(!m.isShaderMaterial&&!m.isRawShaderMaterial||m.clipping===!0)&&(ae.clippingPlanes=K.uniform),Qs(m,se),C.needsLights=is(m),C.lightsStateVersion=le,C.needsLights&&(ae.ambientLightColor.value=B.state.ambient,ae.lightProbe.value=B.state.probe,ae.sunLights.value=B.state.sun,ae.sunLightShadows.value=B.state.sunShadow,ae.directionalLights.value=B.state.directional,ae.directionalLightShadows.value=B.state.directionalShadow,ae.spotLights.value=B.state.spot,ae.spotLightShadows.value=B.state.spotShadow,ae.rectAreaLights.value=B.state.rectArea,ae.ltc_1.value=B.state.rectAreaLTC1,ae.ltc_2.value=B.state.rectAreaLTC2,ae.pointLights.value=B.state.point,ae.pointLightShadows.value=B.state.pointShadow,ae.hemisphereLights.value=B.state.hemi,ae.sunShadowMatrix.value=B.state.sunShadowMatrix,ae.sunShadowCascade.value=B.state.sunShadowCascade,ae.directionalShadowMatrix.value=B.state.directionalShadowMatrix,ae.spotLightMatrix.value=B.state.spotLightMatrix,ae.spotLightMap.value=B.state.spotLightMap,ae.pointShadowMatrix.value=B.state.pointShadowMatrix),C.numLightProbeGrids=aa(w.state.lightProbeGridArray),C.currentProgram=Re,C.uniformsList=null,Re}function vl(m,T,I,C,B){let ne=Ne.get(m),le=ne.currentProgram.id+","+C+","+B,se=ne.programVariants.get(le);return se===void 0?(se=mi(m,T,I),ne.programVariants.set(le,se)):(ne.currentProgram=se,ne.uniformsList=null,ne.outputColorSpace=C,ne.toneMapping=B),se}function oa(m){if(m.uniformsList===null){let T=m.currentProgram.getUniforms();m.uniformsList=Zs.seqWithValue(T.seq,m.uniforms)}return m.uniformsList}function Qs(m,T){let I=Ne.get(m);I.outputColorSpace=T.outputColorSpace,I.batching=T.batching,I.batchingColor=T.batchingColor,I.instancing=T.instancing,I.instancingColor=T.instancingColor,I.instancingMorph=T.instancingMorph,I.skinning=T.skinning,I.morphTargets=T.morphTargets,I.morphNormals=T.morphNormals,I.morphColors=T.morphColors,I.morphTargetsCount=T.morphTargetsCount,I.numClippingPlanes=T.numClippingPlanes,I.numIntersection=T.numClipIntersection,I.vertexAlphas=T.vertexAlphas,I.vertexTangents=T.vertexTangents,I.toneMapping=T.toneMapping}function gi(m,T,I,C,B){T.isScene!==!0&&(T=tt),Xe.resetTextureUnits();let ne=T.fog,le=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?T.environment:null,se=W===null?L.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:rt.workingColorSpace,$=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap,ue=A.get(C.envMap||le,$),De=C.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,Re=!!I.attributes.tangent&&(!!C.normalMap||C.anisotropy>0),ae=!!I.morphAttributes.position,de=!!I.morphAttributes.normal,Qe=!!I.morphAttributes.color,Fe=zn;C.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Fe=L.toneMapping);let He=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,dt=He!==void 0?He.length:0,Ee=Ne.get(C),gt=w.state.lights;if(_e===!0&&(Ie===!0||m!==ee)){let xt=m===ee&&C.id===q;K.setState(C,m,xt)}let Ke=!1,Dt=!1;C.version===Ee.__version?Ee.needsLights&&Ee.lightsStateVersion!==gt.state.version||B.isBatchedMesh&&Ee.batching===!1||!B.isBatchedMesh&&Ee.batching===!0||B.isBatchedMesh&&Ee.batchingColor===!0&&B._colorsTexture===null||B.isBatchedMesh&&Ee.batchingColor===!1&&B._colorsTexture!==null||B.isInstancedMesh&&Ee.instancing===!1||!B.isInstancedMesh&&Ee.instancing===!0||B.isSkinnedMesh&&Ee.skinning===!1||!B.isSkinnedMesh&&Ee.skinning===!0||B.isInstancedMesh&&Ee.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ee.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ee.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ee.instancingMorph===!1&&B.morphTexture!==null||Ee.envMap!==ue||C.fog===!0&&Ee.fog!==ne||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==K.numPlanes||Ee.numIntersection!==K.numIntersection)||Ee.vertexAlphas!==De||Ee.vertexTangents!==Re||Ee.morphTargets!==ae||Ee.morphNormals!==de||Ee.morphColors!==Qe||Ee.morphTargetsCount!==dt||Ee.numLightProbeGrids!==aa(w.state.lightProbeGridArray)?Ke=!0:(Ee.outputColorSpace!==se||Ee.toneMapping!==Fe)&&(Dt=!0):(Ke=!0,Ee.__version=C.version);let Mt=Ee.currentProgram;(Ke===!0||Dt===!0)&&(Mt=Dt===!0?vl(C,T,B,se,Fe):mi(C,T,B),z&&C.isNodeMaterial&&z.onUpdateProgram(C,Mt,Ee));let Li=!1,An=!1,on=!1,lt=Mt.getUniforms(),At=Ee.uniforms;if(pe.useProgram(Mt.program)&&(Li=!0,An=!0,on=!0),C.id!==q&&(q=C.id,An=!0),Li||ee!==m){pe.buffers.depth.getReversed()&&m.reversedDepth!==!0&&(m._reversedDepth=!0,m.updateProjectionMatrix()),lt.setValue(O,"projectionMatrix",m.projectionMatrix),lt.setValue(O,"viewMatrix",m.matrixWorldInverse);let kt=lt.map.cameraPosition;kt!==void 0&&kt.setValue(O,We.setFromMatrixPosition(m.matrixWorld)),ut.logarithmicDepthBuffer&&lt.setValue(O,"logDepthBufFC",2/(Math.log(m.far+1)/Math.LN2)),(C.isMeshPhongMaterial||C.isMeshToonMaterial||C.isMeshLambertMaterial||C.isMeshBasicMaterial||C.isMeshStandardMaterial||C.isShaderMaterial)&&lt.setValue(O,"isOrthographic",m.isOrthographicCamera===!0),ee!==m&&(ee=m,An=!0,on=!0)}if(Ee.needsLights&&(gt.state.sunShadowMap.length>0&&lt.setValue(O,"sunShadowMap",gt.state.sunShadowMap,Xe),gt.state.directionalShadowMap.length>0&&lt.setValue(O,"directionalShadowMap",gt.state.directionalShadowMap,Xe),gt.state.spotShadowMap.length>0&&lt.setValue(O,"spotShadowMap",gt.state.spotShadowMap,Xe),gt.state.pointShadowMap.length>0&&lt.setValue(O,"pointShadowMap",gt.state.pointShadowMap,Xe)),B.isSkinnedMesh){lt.setOptional(O,B,"bindMatrix"),lt.setOptional(O,B,"bindMatrixInverse");let xt=B.skeleton;xt&&(xt.boneTexture===null&&xt.computeBoneTexture(),lt.setValue(O,"boneTexture",xt.boneTexture,Xe))}B.isBatchedMesh&&(lt.setOptional(O,B,"batchingTexture"),lt.setValue(O,"batchingTexture",B._matricesTexture,Xe),lt.setOptional(O,B,"batchingIdTexture"),lt.setValue(O,"batchingIdTexture",B._indirectTexture,Xe),lt.setOptional(O,B,"batchingColorTexture"),B._colorsTexture!==null&&lt.setValue(O,"batchingColorTexture",B._colorsTexture,Xe));let Xt=I.morphAttributes;if((Xt.position!==void 0||Xt.normal!==void 0||Xt.color!==void 0)&&j.update(B,I,Mt),(An||Ee.receiveShadow!==B.receiveShadow)&&(Ee.receiveShadow=B.receiveShadow,lt.setValue(O,"receiveShadow",B.receiveShadow)),(C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial)&&C.envMap===null&&T.environment!==null&&(At.envMapIntensity.value=T.environmentIntensity),At.dfgLUT!==void 0&&(At.dfgLUT.value=N1()),An){if(lt.setValue(O,"toneMappingExposure",L.toneMappingExposure),Ee.needsLights&&la(At,on),ne&&C.fog===!0&&fe.refreshFogUniforms(At,ne),fe.refreshMaterialUniforms(At,C,Se,Oe,w.state.transmissionRenderTarget[m.id]),Ee.needsLights&&Ee.numLightProbeGrids>0){let xt=M,kt=0;for(let Wn of w.state.lightProbeGridArray)Wn.texture!==null&&(xt.textures[kt]=Wn.texture,xt.min[kt]=Wn.boundingBox.min,xt.max[kt]=Wn.boundingBox.max,xt.resolution[kt]=Wn.resolution,kt++);for(let Wn in xt)xt[Wn].length=kt;At.probesSH.value=xt.textures,At.probesMin.value=xt.min,At.probesMax.value=xt.max,At.probesResolution.value=xt.resolution}Zs.upload(O,oa(Ee),At,Xe)}if(C.isShaderMaterial&&C.uniformsNeedUpdate===!0&&(Zs.upload(O,oa(Ee),At,Xe),C.uniformsNeedUpdate=!1),C.isSpriteMaterial&&lt.setValue(O,"center",B.center),lt.setValue(O,"modelViewMatrix",B.modelViewMatrix),lt.setValue(O,"normalMatrix",B.normalMatrix),lt.setValue(O,"modelMatrix",B.matrixWorld),C.uniformsGroups!==void 0){let xt=C.uniformsGroups;for(let kt=0,Wn=xt.length;kt<Wn;kt++){let Fh=xt[kt];Ue.update(Fh,Mt),Ue.bind(Fh,Mt)}}return Mt}function la(m,T){m.ambientLightColor.needsUpdate=T,m.lightProbe.needsUpdate=T,m.sunLights.needsUpdate=T,m.sunLightShadows.needsUpdate=T,m.directionalLights.needsUpdate=T,m.directionalLightShadows.needsUpdate=T,m.pointLights.needsUpdate=T,m.pointLightShadows.needsUpdate=T,m.spotLights.needsUpdate=T,m.spotLightShadows.needsUpdate=T,m.rectAreaLights.needsUpdate=T,m.hemisphereLights.needsUpdate=T}function is(m){return m.isMeshLambertMaterial||m.isMeshToonMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isShadowMaterial||m.isShaderMaterial&&m.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(m,T,I){let C=Ne.get(m);C.__autoAllocateDepthBuffer=m.resolveDepthBuffer===!1,C.__autoAllocateDepthBuffer===!1&&(C.__useRenderToTexture=!1),Ne.get(m.texture).__webglTexture=T,Ne.get(m.depthTexture).__webglTexture=C.__autoAllocateDepthBuffer?void 0:I,C.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(m,T){let I=Ne.get(m);I.__webglFramebuffer=T,I.__useDefaultFramebuffer=T===void 0},this.setRenderTarget=function(m,T=0,I=0){W=m,Y=T,V=I;let C=null,B=!1,ne=!1;if(m){let se=Ne.get(m);if(se.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(O.FRAMEBUFFER,se.__webglFramebuffer),ie.copy(m.viewport),Ae.copy(m.scissor),Le=m.scissorTest,pe.viewport(ie),pe.scissor(Ae),pe.setScissorTest(Le),q=-1;return}else if(se.__webglFramebuffer===void 0)Xe.setupRenderTarget(m);else if(se.__hasExternalTextures)Xe.rebindTextures(m,Ne.get(m.texture).__webglTexture,Ne.get(m.depthTexture).__webglTexture);else if(m.depthBuffer){let De=m.depthTexture;if(se.__boundDepthTexture!==De){if(De!==null&&Ne.has(De)&&(m.width!==De.image.width||m.height!==De.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(m)}}let $=m.texture;($.isData3DTexture||$.isDataArrayTexture||$.isCompressedArrayTexture)&&(ne=!0);let ue=Ne.get(m).__webglFramebuffer;m.isWebGLCubeRenderTarget?(Array.isArray(ue[T])?C=ue[T][I]:C=ue[T],B=!0):m.samples>0&&Xe.useMultisampledRTT(m)===!1?C=Ne.get(m).__webglMultisampledFramebuffer:Array.isArray(ue)?C=ue[I]:C=ue,ie.copy(m.viewport),Ae.copy(m.scissor),Le=m.scissorTest}else ie.copy(Ve).multiplyScalar(Se).floor(),Ae.copy(je).multiplyScalar(Se).floor(),Le=st;if(I!==0&&(C=H),pe.bindFramebuffer(O.FRAMEBUFFER,C)&&pe.drawBuffers(m,C),pe.viewport(ie),pe.scissor(Ae),pe.setScissorTest(Le),B){let se=Ne.get(m.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+T,se.__webglTexture,I)}else if(ne){let se=T;for(let $=0;$<m.textures.length;$++){let ue=Ne.get(m.textures[$]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+$,ue.__webglTexture,I,se)}}else if(m!==null&&I!==0){let se=Ne.get(m.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,se.__webglTexture,I)}q=-1};function ca(m){let T=Ne.get(m);return(T.__readFormat!==m.format||T.__readType!==m.type)&&(T.__readFormat=m.format,T.__readType=m.type,T.__formatReadable=ut.textureFormatReadable(m.format),T.__typeReadable=ut.textureTypeReadable(m.type)),T}this.readRenderTargetPixels=function(m,T,I,C,B,ne,le,se=0){if(!(m&&m.isWebGLRenderTarget)){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $=Ne.get(m).__webglFramebuffer;if(m.isWebGLCubeRenderTarget&&le!==void 0&&($=$[le],Array.isArray($)&&($=$[0])),$){pe.bindFramebuffer(O.FRAMEBUFFER,$);try{let ue=m.textures[se],De=ue.format,Re=ue.type;m.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+se);let ae=ca(ue);if(ae.__formatReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ae.__typeReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}T>=0&&T<=m.width-C&&I>=0&&I<=m.height-B&&O.readPixels(T,I,C,B,ce.convert(De),ce.convert(Re),ne)}finally{let ue=W!==null?Ne.get(W).__webglFramebuffer:null;pe.bindFramebuffer(O.FRAMEBUFFER,ue)}}},this.readRenderTargetPixelsAsync=async function(m,T,I,C,B,ne,le,se=0){if(!(m&&m.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $=Ne.get(m).__webglFramebuffer;if(m.isWebGLCubeRenderTarget&&le!==void 0&&($=$[le],Array.isArray($)&&($=$[0])),$)if(T>=0&&T<=m.width-C&&I>=0&&I<=m.height-B){pe.bindFramebuffer(O.FRAMEBUFFER,$);let ue=m.textures[se],De=ue.format,Re=ue.type;m.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+se);let ae=ca(ue);if(ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let de=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,de),O.bufferData(O.PIXEL_PACK_BUFFER,ne.byteLength,O.STREAM_READ),O.readPixels(T,I,C,B,ce.convert(De),ce.convert(Re),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let Qe=W!==null?Ne.get(W).__webglFramebuffer:null;pe.bindFramebuffer(O.FRAMEBUFFER,Qe);let Fe=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await dd(O,Fe,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,de),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ne),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(de),O.deleteSync(Fe),ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(m,T=null,I=0){let C=Math.pow(2,-I),B=Math.floor(m.image.width*C),ne=Math.floor(m.image.height*C),le=T!==null?T.x:0,se=T!==null?T.y:0;Xe.setTexture2D(m,0),O.copyTexSubImage2D(O.TEXTURE_2D,I,0,0,le,se,B,ne),pe.unbindTexture()},this.copyTextureToTexture=function(m,T,I=null,C=null,B=0,ne=0){let le,se,$,ue,De,Re,ae,de,Qe,Fe=m.isCompressedTexture?m.mipmaps[ne]:m.image;if(I!==null)le=I.max.x-I.min.x,se=I.max.y-I.min.y,$=I.isBox3?I.max.z-I.min.z:1,ue=I.min.x,De=I.min.y,Re=I.isBox3?I.min.z:0;else{let lt=Math.pow(2,-B);le=Math.floor(Fe.width*lt),se=Math.floor(Fe.height*lt),m.isDataArrayTexture?$=Fe.depth:m.isData3DTexture?$=Math.floor(Fe.depth*lt):$=1,ue=0,De=0,Re=0}C!==null?(ae=C.x,de=C.y,Qe=C.z):(ae=0,de=0,Qe=0);let He=ce.convert(T.format),dt=ce.convert(T.type),Ee;T.isData3DTexture?(Xe.setTexture3D(T,0),Ee=O.TEXTURE_3D):T.isDataArrayTexture||T.isCompressedArrayTexture?(Xe.setTexture2DArray(T,0),Ee=O.TEXTURE_2D_ARRAY):(Xe.setTexture2D(T,0),Ee=O.TEXTURE_2D),pe.activeTexture(O.TEXTURE0),pe.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,T.flipY),pe.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),pe.pixelStorei(O.UNPACK_ALIGNMENT,T.unpackAlignment);let gt=pe.getParameter(O.UNPACK_ROW_LENGTH),Ke=pe.getParameter(O.UNPACK_IMAGE_HEIGHT),Dt=pe.getParameter(O.UNPACK_SKIP_PIXELS),Mt=pe.getParameter(O.UNPACK_SKIP_ROWS),Li=pe.getParameter(O.UNPACK_SKIP_IMAGES);pe.pixelStorei(O.UNPACK_ROW_LENGTH,Fe.width),pe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Fe.height),pe.pixelStorei(O.UNPACK_SKIP_PIXELS,ue),pe.pixelStorei(O.UNPACK_SKIP_ROWS,De),pe.pixelStorei(O.UNPACK_SKIP_IMAGES,Re);let An=m.isDataArrayTexture||m.isData3DTexture,on=T.isDataArrayTexture||T.isData3DTexture;if(m.isDepthTexture){let lt=Ne.get(m),At=Ne.get(T),Xt=Ne.get(lt.__renderTarget),xt=Ne.get(At.__renderTarget);pe.bindFramebuffer(O.READ_FRAMEBUFFER,Xt.__webglFramebuffer),pe.bindFramebuffer(O.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let kt=0;kt<$;kt++)An&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ne.get(m).__webglTexture,B,Re+kt),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ne.get(T).__webglTexture,ne,Qe+kt)),O.blitFramebuffer(ue,De,ue+le,De+se,ae,de,ae+le,de+se,O.DEPTH_BUFFER_BIT,O.NEAREST);pe.bindFramebuffer(O.READ_FRAMEBUFFER,null),pe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(B!==0||m.isRenderTargetTexture||Ne.has(m)){let lt=Ne.get(m),At=Ne.get(T);pe.bindFramebuffer(O.READ_FRAMEBUFFER,N),pe.bindFramebuffer(O.DRAW_FRAMEBUFFER,G);for(let Xt=0;Xt<$;Xt++)An?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,lt.__webglTexture,B,Re+Xt):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,lt.__webglTexture,B),on?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,At.__webglTexture,ne,Qe+Xt):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,At.__webglTexture,ne),B!==0?O.blitFramebuffer(ue,De,ue+le,De+se,ae,de,ae+le,de+se,O.COLOR_BUFFER_BIT,O.NEAREST):on?O.copyTexSubImage3D(Ee,ne,ae,de,Qe+Xt,ue,De,le,se):O.copyTexSubImage2D(Ee,ne,ae,de,ue,De,le,se);pe.bindFramebuffer(O.READ_FRAMEBUFFER,null),pe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else on?m.isDataTexture||m.isData3DTexture?O.texSubImage3D(Ee,ne,ae,de,Qe,le,se,$,He,dt,Fe.data):T.isCompressedArrayTexture?O.compressedTexSubImage3D(Ee,ne,ae,de,Qe,le,se,$,He,Fe.data):O.texSubImage3D(Ee,ne,ae,de,Qe,le,se,$,He,dt,Fe):m.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ne,ae,de,le,se,He,dt,Fe.data):m.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ne,ae,de,Fe.width,Fe.height,He,Fe.data):O.texSubImage2D(O.TEXTURE_2D,ne,ae,de,le,se,He,dt,Fe);pe.pixelStorei(O.UNPACK_ROW_LENGTH,gt),pe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ke),pe.pixelStorei(O.UNPACK_SKIP_PIXELS,Dt),pe.pixelStorei(O.UNPACK_SKIP_ROWS,Mt),pe.pixelStorei(O.UNPACK_SKIP_IMAGES,Li),ne===0&&T.generateMipmaps===!0&&T.mipmapsAutoUpdate===!0&&O.generateMipmap(Ee),pe.unbindTexture()},this.initRenderTarget=function(m){Ne.get(m).__webglFramebuffer===void 0&&Xe.setupRenderTarget(m)},this.initTexture=function(m){m.isCubeTexture?Xe.setTextureCube(m,0):m.isData3DTexture?Xe.setTexture3D(m,0):m.isDataArrayTexture||m.isCompressedArrayTexture?Xe.setTexture2DArray(m,0):Xe.setTexture2D(m,0),pe.unbindTexture()},this.resetState=function(){Y=0,V=0,W=null,pe.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}}});function sh(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new wt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,p=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in u.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(u.attributes[g]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in u.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(u.morphAttributes[g]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let p=i[d].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=ef(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let p=[];for(let v=0;v<a[h].length;++v)p.push(a[h][v][d]);let g=ef(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function ef(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new It(a,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,p=h.count;d<p;d++)for(let g=0;g<t;g++){let v=h.getComponent(d,g);o.setComponent(d+u,g,v)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}function rh(i,e){if(e===Lc)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Ys||e===Jr){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Ys)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var ah=Ni(()=>{fl()});function tf(i){let e=new Map,t=new Map,n=i.clone();return nf(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function nf(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)nf(i.children[n],e.children[n],t)}var sf=Ni(()=>{});function U1(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Tt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}function B1(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Zi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Bn})),i.DefaultMaterial}function ts(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Vn(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function z1(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function k1(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function H1(i){let e,t=i.extensions&&i.extensions[ot.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ch(t.attributes):e=i.indices+":"+ch(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+ch(i.targets[n]);return e}function ch(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Dh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function G1(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}function W1(i,e,t){let n=e.attributes,s=new jt;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new D(l[0],l[1],l[2]),new D(c[0],c[1],c[2])),o.normalized){let h=Dh(Js[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new D,l=new D;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],p=d.min,g=d.max;if(p!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),d.normalized){let v=Dh(Js[d.componentType]);l.multiplyScalar(v)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new tn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function lf(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=Nh[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return rt.workingColorSpace!==$t&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${rt.workingColorSpace}" not supported.`),Vn(i,e),W1(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?z1(i,e.targets,t):i})}var pl,ot,hh,uh,dh,fh,ph,mh,gh,xh,_h,vh,yh,Mh,Sh,bh,Th,Eh,Ah,ml,wh,cf,ta,rf,Rh,Ch,Ih,Ph,gl,F1,Lh,Tn,Js,af,of,oh,Nh,Ii,O1,lh,V1,Uh,hf=Ni(()=>{fl();ah();sf();pl=class extends On{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new fh(t)}),this.register(function(t){return new ph(t)}),this.register(function(t){return new mh(t)}),this.register(function(t){return new Th(t)}),this.register(function(t){return new Eh(t)}),this.register(function(t){return new Ah(t)}),this.register(function(t){return new xh(t)}),this.register(function(t){return new _h(t)}),this.register(function(t){return new vh(t)}),this.register(function(t){return new yh(t)}),this.register(function(t){return new dh(t)}),this.register(function(t){return new Mh(t)}),this.register(function(t){return new gh(t)}),this.register(function(t){return new bh(t)}),this.register(function(t){return new Sh(t)}),this.register(function(t){return new hh(t)}),this.register(function(t){return new ml(t,ot.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new ml(t,ot.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new wh(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=ui.extractUrlBase(e);a=ui.resolveURL(c,this.path)}else a=ui.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Bs(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===cf){try{a[ot.KHR_BINARY_GLTF]=new Rh(e)}catch(u){s&&s(u);return}r=JSON.parse(a[ot.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Uh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case ot.KHR_MATERIALS_UNLIT:a[u]=new uh;break;case ot.KHR_DRACO_MESH_COMPRESSION:a[u]=new Ch(r,this.dracoLoader);break;case ot.KHR_TEXTURE_TRANSFORM:a[u]=new Ih;break;case ot.KHR_MESH_QUANTIZATION:a[u]=new Ph;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};ot={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},hh=class{constructor(e){this.parser=e,this.name=ot.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Ze(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],$t);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new kr(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new zr(h),c.distance=u;break;case"spot":c=new Br(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Vn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},uh=class{constructor(){this.name=ot.KHR_MATERIALS_UNLIT}getMaterialType(){return dn}extendParams(e,t,n){let s=[];e.color=new Ze(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],$t),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ct))}return Promise.all(s)}},dh=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Tt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},fh=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Tt(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=Tt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Me(r,r)}return Promise.all(s)}},ph=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Tt(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=Tt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},mh=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Tt(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=Tt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},gh=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Tt(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=Tt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},xh=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SHEEN}getMaterialType(e){return Tt(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=Tt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ze(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],$t)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Ct)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},_h=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Tt(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=Tt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},vh=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_VOLUME}getMaterialType(e){return Tt(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=Tt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ze().setRGB(r[0],r[1],r[2],$t),Promise.all(s)}},yh=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IOR}getMaterialType(e){return Tt(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=Tt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Mh=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Tt(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=Tt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ze().setRGB(r[0],r[1],r[2],$t),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Ct)),Promise.all(s)}},Sh=class{constructor(e){this.parser=e,this.name=ot.EXT_MATERIALS_BUMP}getMaterialType(e){return Tt(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=Tt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},bh=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Tt(this.parser,e,this.name)!==null?en:null}extendMaterialParams(e,t){let n=Tt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Th=class{constructor(e){this.parser=e,this.name=ot.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Eh=class{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Ah=class{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},ml=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(p),h,u,d,s.mode,s.filter),p})})}else return null}},wh=class{constructor(e){this.name=ot.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Tn.TRIANGLES&&c.mode!==Tn.TRIANGLE_STRIP&&c.mode!==Tn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,p=[];for(let g of u){let v=new Ye,x=new D,f=new Ft,S=new D(1,1,1),E=new Mr(g.geometry,g.material,d);for(let R=0;R<d;R++)l.TRANSLATION&&x.fromBufferAttribute(l.TRANSLATION,R),l.ROTATION&&f.fromBufferAttribute(l.ROTATION,R),l.SCALE&&S.fromBufferAttribute(l.SCALE,R),E.setMatrixAt(R,v.compose(x,f,S));let M=null;for(let R in l)if(R==="_COLOR_0"){let w=l[R];E.instanceColor=new ni(w.array,w.itemSize,w.normalized)}else if(R!=="TRANSLATION"&&R!=="ROTATION"&&R!=="SCALE"){if(M===null){let _=E.geometry;M=new wt,M.name=_.name;for(let b in _.attributes)M.setAttribute(b,_.attributes[b]);for(let b in _.morphAttributes)M.morphAttributes[b]=_.morphAttributes[b];_.index!==null&&M.setIndex(_.index),M.morphTargetsRelative=_.morphTargetsRelative;for(let b of _.groups)M.addGroup(b.start,b.count,b.materialIndex);_.boundingBox!==null&&(M.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(M.boundingSphere=_.boundingSphere.clone()),M.drawRange.start=_.drawRange.start,M.drawRange.count=_.drawRange.count,M.userData=Object.assign({},_.userData),E.geometry=M}let w=l[R];M.setAttribute(R,new ni(w.array,w.itemSize,w.normalized))}bt.prototype.copy.call(E,g),this.parser.assignFinalMaterial(E),p.push(E)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},cf="glTF",ta=12,rf={JSON:1313821514,BIN:5130562},Rh=class{constructor(e){this.name=ot.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ta),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==cf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ta,r=new DataView(e,ta),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===rf.JSON){let c=new Uint8Array(e,ta+a,o);this.content=n.decode(c)}else if(l===rf.BIN){let c=ta+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Ch=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ot.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=Nh[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Nh[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],p=Js[d.componentType];c[u]=p.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(p){for(let g in p.attributes){let v=p.attributes[g],x=l[g];x!==void 0&&(v.normalized=x)}u(p)},o,c,$t,d)})})}},Ih=class{constructor(){this.name=ot.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Ph=class{constructor(){this.name=ot.KHR_MESH_QUANTIZATION}},gl=class extends Fn{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,u=(n-t)/h,d=u*u,p=d*u,g=e*c,v=g-c,x=-2*p+3*d,f=p-d,S=1-x,E=f-d+u;for(let M=0;M!==o;M++){let R=a[v+M+o],w=a[v+M+l]*h,_=a[g+M+o],b=a[g+M]*h;r[M]=S*R+E*w+x*_+f*b}return r}},F1=new Ft,Lh=class extends gl{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return F1.fromArray(r).normalize().toArray(r),r}},Tn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Js={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},af={9728:Lt,9729:Ut,9984:Mo,9985:Xs,9986:ji,9987:Sn},of={33071:yn,33648:Ms,10497:bi},oh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Nh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ii={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},O1={CUBICSPLINE:void 0,LINEAR:ki,STEP:zi},lh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};V1=new Ye,Uh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new U1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new Fr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Hr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Bs(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return ts(r,o,s),Vn(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ot.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(ui.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=oh[s.type],o=Js[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new It(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=oh[s.type],c=Js[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=s.byteOffset||0,p=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,v,x;if(p&&p!==u){let f=Math.floor(d/p),S="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+f+":"+s.count,E=t.cache.get(S);E||(v=new c(o,f*p,s.count*p/h),E=new Rs(v,p/h),t.cache.add(S,E)),x=new Cs(E,l,d%p/h,g)}else o===null?v=new c(s.count*l):v=new c(o,d,s.count*l),x=new It(v,l,g);if(s.sparse!==void 0){let f=oh.SCALAR,S=Js[s.sparse.indices.componentType],E=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,R=new S(a[1],E,s.sparse.count*f),w=new c(a[2],M,s.sparse.count*l);o!==null&&(x=new It(x.array.slice(),x.itemSize,x.normalized)),x.normalized=!1;for(let _=0,b=R.length;_<b;_++){let U=R[_];if(x.setX(U,w[_*l]),l>=2&&x.setY(U,w[_*l+1]),l>=3&&x.setZ(U,w[_*l+2]),l>=4&&x.setW(U,w[_*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}x.normalized=g}return x})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=af[d.magFilter]||Ut,h.minFilter=af[d.minFilter]||Sn,h.wrapS=of[d.wrapS]||bi,h.wrapT=of[d.wrapT]||bi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Lt&&h.minFilter!==Ut,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(p,g){t.parse(d,p,g)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(d){c=!0;let p=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(p),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(d){return new Promise(function(p,g){let v=p;t.isImageBitmapLoader===!0&&(v=function(x){let f=new Ot(x);f.needsUpdate=!0,p(f)}),t.load(ui.resolveURL(d,r.path),v,void 0,g)})})}let u=h.then(function(d){return c===!0&&o.revokeObjectURL(l),Vn(d,a),d.userData.mimeType=a.mimeType||G1(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[ot.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[ot.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[ot.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ls,nn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new ii,nn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Zi}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[ot.KHR_MATERIALS_UNLIT]){let u=s[ot.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Ze(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],$t),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Ct)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=rn);let h=r.alphaMode||lh.OPAQUE;if(h===lh.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===lh.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==dn&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Me(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==dn&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==dn){let u=r.emissiveFactor;o.emissive=new Ze().setRGB(u[0],u[1],u[2],$t)}return r.emissiveTexture!==void 0&&a!==dn&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Ct)),Promise.all(c).then(function(){let u=new a(o);return r.name&&(u.name=r.name),Vn(u,r),t.associations.set(u,{materials:e}),r.extensions&&ts(s,u,r),u})}createUniqueName(e){let t=_t.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[ot.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return lf(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=H1(c),u=s[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[ot.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=lf(new wt,c,t),c.mode===Tn.TRIANGLE_STRIP?d=d.then(p=>rh(p,Jr)):c.mode===Tn.TRIANGLE_FAN&&(d=d.then(p=>rh(p,Ys))),s[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?B1(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let p=0,g=h.length;p<g;p++){let v=h[p],x=a[p],f,S=c[p];if(x.mode===Tn.TRIANGLES||x.mode===Tn.TRIANGLE_STRIP||x.mode===Tn.TRIANGLE_FAN||x.mode===void 0){let E=r.isSkinnedMesh===!0,M=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");E&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),f=E&&M?new vr(v,S):new Rt(v,S),f.isSkinnedMesh===!0&&f.normalizeSkinWeights()}else if(x.mode===Tn.LINES)f=new Ai(v,S);else if(x.mode===Tn.LINE_STRIP)f=new Gi(v,S);else if(x.mode===Tn.LINE_LOOP)f=new Vi(v,S);else if(x.mode===Tn.POINTS)f=new Sr(v,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+x.mode);Object.keys(f.geometry.morphAttributes).length>0&&k1(f,r),f.name=t.createUniqueName(r.name||"mesh_"+e),Vn(f,r),x.extensions&&ts(s,f,x),t.assignFinalMaterial(f),u.push(f)}for(let p=0,g=u.length;p<g;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return r.extensions&&ts(s,u[0],r),u[0];let d=new Wt;r.extensions&&ts(s,d,r),t.associations.set(d,{meshes:e});for(let p=0,g=u.length;p<g;p++)d.add(u[p]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Vt(kn.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new hi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Vn(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let d=new Ye;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new yr(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let p=s.channels[u],g=s.samplers[p.sampler],v=p.target,x=v.node,f=s.parameters!==void 0?s.parameters[g.input]:g.input,S=s.parameters!==void 0?s.parameters[g.output]:g.output;v.node!==void 0&&(a.push(this.getDependency("node",x)),o.push(this.getDependency("accessor",f)),l.push(this.getDependency("accessor",S)),c.push(g),h.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],p=u[1],g=u[2],v=u[3],x=u[4],f=[];for(let E=0,M=d.length;E<M;E++){let R=d[E],w=p[E],_=g[E],b=v[E],U=x[E];if(R===void 0)continue;R.updateMatrix&&R.updateMatrix();let L=n._createAnimationTracks(R,w,_,b,U);if(L)for(let F=0;F<L.length;F++)f.push(L[F])}let S=new Ur(r,void 0,f);return Vn(S,s),S})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(d,V1)});for(let p=0,g=u.length;p<g;p++)h.add(u[p]);if(h.userData.pivot!==void 0&&u.length>0){let p=h.userData.pivot,g=u[0];h.pivot=new D().fromArray(p),h.position.x-=p[0],h.position.y-=p[1],h.position.z-=p[2],g.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new Is:c.length>1?h=new Wt:c.length===1?h=c[0]:h=new bt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Vn(h,r),r.extensions&&ts(n,h,r),r.matrix!==void 0){let u=new Ye;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Wt;n.name&&(r.name=s.createUniqueName(n.name)),Vn(r,n),n.extensions&&ts(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){let d=l[h];d.parent!==null?r.add(tf(d)):r.add(d)}let c=h=>{let u=new Map;for(let[d,p]of s.associations)(d instanceof nn||d instanceof Ot)&&u.set(d,p);return h.traverse(d=>{let p=s.associations.get(d);p!=null&&u.set(d,p)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(p){p.morphTargetInfluences&&l.push(p.name?p.name:p.uuid)}Ii[r.path]===Ii.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(Ii[r.path]){case Ii.weights:h=oi;break;case Ii.rotation:h=li;break;case Ii.translation:case Ii.scale:h=Ri;break;default:n.itemSize===1?h=oi:h=Ri;break}let u=s.interpolation!==void 0?O1[s.interpolation]:ki,d=this._getArrayFromAccessor(n);for(let p=0,g=l.length;p<g;p++){let v=new h(l[p]+"."+Ii[r.path],t.array,d,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),a.push(v)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Dh(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof li?Lh:gl;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}});var df,uf=Ni(()=>{df=`.tcx{--mono:"JetBrains Mono",ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;--bg:#0a0a0a;--ln:#1e1f21;--ln2:#323438;--fg:#f2f2f2;--soft:#c9cacc;--mu:#8a8c90;--dim:#55575b;position:relative;background:var(--bg);color:var(--fg);font-family:Inter,"Helvetica Neue",Arial,system-ui,sans-serif;-webkit-font-smoothing:antialiased}
.tcx *{box-sizing:border-box}
.tcx-in{position:relative}
.tcx-frame{display:grid;grid-template-columns:minmax(0,1fr) clamp(340px,30vw,440px);height:clamp(620px,calc(100svh - 64px),920px)}
.tcx-stage{position:relative;overflow:hidden;user-select:none;-webkit-user-select:none}
.tcx-c{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;outline:none;cursor:grab}
.tcx-c.tcx-grabbing{cursor:grabbing}
.tcx-lines{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;opacity:0;transition:opacity .45s ease .05s}
.tcx-lines.on{opacity:1}
.tcx-lines line{stroke:#d0d0d0;stroke-width:.6;opacity:.38}
.tcx-lines circle{fill:#e6e6e6;stroke:var(--bg);stroke-width:1}
.tcx-labels{position:absolute;inset:0;pointer-events:none;opacity:0}
.tcx-labels.on{opacity:1;transition:opacity .45s ease .05s}
.tcx-lb{position:absolute;left:0;top:0;white-space:nowrap;font-size:12px;font-weight:400;letter-spacing:.005em;color:var(--soft);pointer-events:auto;cursor:pointer;padding:3px 0;transition:color .3s}
.tcx-labels:not(.on) .tcx-lb{pointer-events:none}
.tcx-lb span{font-family:var(--mono);font-size:10.5px;color:var(--dim);margin-right:.8em;transition:color .3s}
.tcx-lb b{font-weight:inherit}
.tcx-narrow .tcx-lb b{display:none}
.tcx-narrow .tcx-lb span{margin:0;color:var(--soft)}
.tcx-lb.hl,.tcx-lb.hl span{color:#fff}
.tcx-load{position:absolute;inset:0;display:grid;place-items:center;font-size:12px;letter-spacing:.02em;color:var(--dim)}
.tcx-ready .tcx-load{display:none}
.tcx-part{position:absolute;left:clamp(16px,3vw,40px);top:clamp(16px,3vw,36px);z-index:2;max-width:300px;animation:tcxin .4s ease}
.tcx-part[hidden]{display:none}
@keyframes tcxin{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
.tcx .tcx-pt{margin:0;display:flex;align-items:baseline;gap:12px}
.tcx-pn{font-family:var(--mono);font-size:11px;color:var(--dim)}
.tcx-pname{font-size:22px;font-weight:300;letter-spacing:-.015em;color:var(--fg)}
.tcx .tcx-pov{margin:8px 0 18px;font-size:13px;line-height:1.5;color:var(--mu)}
.tcx-nav{display:flex;align-items:center;gap:8px}
.tcx-nav button{height:36px;min-width:36px;display:inline-grid;place-items:center;background:transparent;color:var(--fg);border:1px solid var(--ln2);border-radius:999px;padding:0;font:400 12.5px/1 inherit;font-family:inherit;cursor:pointer;transition:border-color .3s,background .3s}

.tcx-nav button:focus-visible,.tcx-btn:focus-visible{outline:1px solid #fff;outline-offset:2px}
.tcx-nav svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:1.3;stroke-linecap:round;stroke-linejoin:round}
.tcx-nav .tcx-back{padding:0 16px;margin-left:6px}
.tcx-bar{position:absolute;left:50%;bottom:clamp(20px,3vw,36px);transform:translateX(-50%);width:min(520px,calc(100% - 40px));display:flex;align-items:center;gap:22px;z-index:2}
.tcx-btn{flex:none;background:transparent;color:var(--fg);border:1px solid var(--ln2);border-radius:999px;height:40px;min-width:118px;padding:0 20px;font:400 13px/1 inherit;font-family:inherit;cursor:pointer;transition:border-color .3s,background .3s}

.tcx-sl{position:relative;flex:1;height:44px;display:flex;align-items:center;touch-action:none}
.tcx-sl input{width:100%;margin:0;background:transparent;-webkit-appearance:none;appearance:none;height:44px;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent}
.tcx-sl input:focus-visible{outline:none}
.tcx-sl input::-webkit-slider-runnable-track{height:1px;background:linear-gradient(90deg,#e6e6e6 var(--p,0%),var(--ln2) var(--p,0%))}
.tcx-sl input::-moz-range-track{height:1px;background:var(--ln2)}
.tcx-sl input::-moz-range-progress{height:1px;background:#e6e6e6}
.tcx-sl input::-webkit-slider-thumb{-webkit-appearance:none;width:14px;height:14px;margin-top:-6.5px;background:#fff;border:0;border-radius:50%;box-shadow:0 0 0 6px rgba(255,255,255,.06);transition:box-shadow .3s}
.tcx-sl input:hover::-webkit-slider-thumb,.tcx-sl input:focus-visible::-webkit-slider-thumb{box-shadow:0 0 0 9px rgba(255,255,255,.1)}
.tcx-sl input::-moz-range-thumb{width:14px;height:14px;background:#fff;border:0;border-radius:50%}
.tcx-iso .tcx-bar{opacity:.35;transition:opacity .3s}.tcx-iso .tcx-bar:hover{opacity:1}
.tcx-panel{position:relative;display:flex;align-items:center;min-height:0;overflow:auto;padding:40px clamp(24px,3.6vw,64px) 40px 8px;scrollbar-width:thin;scrollbar-color:#2a2a2a transparent}
.tcx-slot{width:100%;margin:auto 0}
.tcx-nogl .tcx-stage{display:grid;place-items:center}
.tcx-nogl .tcx-bar{display:none}
@media (max-width:767px){
  .tcx-frame{display:block;height:auto}
  .tcx-stage{height:min(76svh,620px);min-height:440px}
  .tcx-part{left:20px;right:20px;top:14px;max-width:none}
  .tcx-pname{font-size:20px}
  .tcx .tcx-pov{margin:6px 0 14px}
  .tcx-bar{width:calc(100% - 40px);gap:16px;bottom:16px}
  .tcx-btn{min-width:0;height:40px;padding:0 18px}
  .tcx-panel{display:block;overflow:visible;padding:20px 22px 72px}
}
/* panel de compra (formulario Liquid que el tema mete en [data-tcx-config]) */
.tcx-config{font-family:inherit;color:var(--fg)}
.tcx-config fieldset{border:0;margin:0 0 28px;padding:0;min-width:0}
.tcx-config .tcx-ph{margin:0 0 36px}
.tcx-config .tcx-ph h2{margin:0;font-size:clamp(30px,2.6vw,40px);font-weight:200;letter-spacing:-.03em;line-height:1.05;color:var(--fg)}
.tcx-config .tcx-ph .tcx-pr{margin:14px 0 0;font-size:17px;font-weight:300;color:var(--fg);font-variant-numeric:tabular-nums}
.tcx-config .tcx-ph .tcx-pr small{margin-left:10px;font-size:12px;color:var(--mu);font-weight:300}
.tcx-config legend{display:block;margin:0 0 12px;padding:0;font-size:12px;font-weight:400;letter-spacing:0;color:var(--mu);text-transform:none}
.tcx-config .races{display:flex;flex-wrap:wrap;justify-content:center;gap:14px 0;margin:0 -4px}
.tcx-config .races label{position:relative;cursor:pointer;display:block;flex:0 0 25%;max-width:25%;padding:4px}
.tcx-config .races input{position:absolute;opacity:0;pointer-events:none}
.tcx-config .races .tcx-opt{display:flex;flex-direction:column;align-items:center;gap:6px;border:0;background:none;padding:0;margin:0;color:#6f7175;transition:color .25s}
.tcx-config .races .tcx-ruta{display:block;width:54px;height:54px;overflow:visible}
.tcx-config .races .tcx-ruta path{fill:none;stroke:currentColor;stroke-width:1.1;stroke-linejoin:round;stroke-linecap:round;vector-effect:non-scaling-stroke}
.tcx-config .races .tcx-city{display:block;border:0;background:none;padding:0;margin:0;font-size:11.5px;line-height:1.2;color:inherit;white-space:nowrap}
.tcx-config .races input:checked+.tcx-opt{color:#fff;background:none;border:0}
.tcx-config .races input:focus-visible+.tcx-opt{outline:1px solid #fff;outline-offset:3px;border-radius:4px}
.tcx-config .races input:disabled+.tcx-opt{opacity:.35;cursor:not-allowed}
.tcx-config .races span::after{content:none;display:none}
.tcx-config .f{display:block;margin:0 0 18px}
.tcx-config .f span{display:block;font-size:12px;color:var(--mu);margin-bottom:2px;letter-spacing:0;text-transform:none;font-weight:400}
.tcx-config .f input{width:100%;background:transparent;border:0;border-bottom:1px solid var(--ln2);color:var(--fg);font:300 18px/1.3 Inter,"Helvetica Neue",Arial,sans-serif;padding:8px 0;outline:none;border-radius:0;box-shadow:none;transition:border-color .3s}
.tcx-config .f input::placeholder{color:#4a4c50}
.tcx-config .f input:focus{border-color:var(--fg)}
.tcx-config .f input.bad{border-color:#e5484d}
.tcx-config .row{display:grid;grid-template-columns:1fr 1fr;gap:20px}
.tcx-config .row .f{margin-bottom:0}
.tcx-config .err{font-size:12.5px;line-height:1.45;color:#ff8a8a;margin:14px 0 0}
.tcx-config .err:empty{display:none}
.tcx-config .tcx-add{width:100%;height:52px;background:var(--fg);color:#0a0a0a;border:0;border-radius:999px;font:400 15px/1 Inter,"Helvetica Neue",Arial,sans-serif;letter-spacing:.005em;cursor:pointer;transition:background .3s,transform .3s}

.tcx-config .tcx-add:active{transform:scale(.99)}
.tcx-config .tcx-add[disabled]{opacity:.4;cursor:not-allowed}
.tcx-config .tcx-add:focus-visible{outline:1px solid #fff;outline-offset:3px}
.tcx h1,.tcx h2,.tcx h3,.tcx h4{text-transform:none}
@media (max-width:767px){.tcx-config .tcx-ph{margin-bottom:28px}}
@media (hover:hover){.tcx-nav button:hover{border-color:#6a6c70;background:rgba(255,255,255,.03)}.tcx-btn:hover{border-color:#6a6c70;background:rgba(255,255,255,.03)}.tcx-config .races label:hover input:not(:checked)+.tcx-opt{color:var(--soft)}.tcx-config .tcx-add:hover{background:#fff}}

/* FEAT v2 \xB7 identidad (29/12/2026). Zona 3D en modo oscuro. Ret\xEDcula de 1 px, sin sombras, radio 0 (999px solo botones). El grabado de la tapa (canvas) conserva JetBrains Mono. */
.tcx{--mono:"Space Mono",ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;--bg:#0A0A0A;--ln:#262629;--ln2:#262629;--fg:#F2F1EE;--soft:#C8C8CC;--mu:#C8C8CC;--dim:#8A8A8E;font-family:var(--mono);font-weight:400}
.tcx *{box-shadow:none}
.tcx-panel{border-left:1px solid var(--ln)}
.tcx-config .tcx-ph h2{font-family:"Space Grotesk","Space Mono",sans-serif;font-weight:500;letter-spacing:-.02em}
.tcx-config .tcx-ph .tcx-pr,.tcx-config .tcx-ph .tcx-pr small{font-family:var(--mono);font-weight:400}
.tcx-config legend,.tcx-config .f span{font-family:var(--mono);font-size:11px;letter-spacing:.12em;text-transform:uppercase}
.tcx-config .races .tcx-city{font-family:var(--mono)}
.tcx-config .races input:checked+.tcx-opt{color:#F2F1EE}
.tcx-config .races input:focus-visible+.tcx-opt{border-radius:0}
.tcx-config .f input{font-family:var(--mono);font-weight:400}
.tcx-config .f input:focus{border-color:#F2F1EE}
.tcx-config .f input.bad{border-color:#FF2B0A}
.tcx-config .err{color:#FF2B0A}
.tcx-config .tcx-add{font:700 14px/1 var(--mono);letter-spacing:.12em;text-transform:uppercase;border-radius:999px}
.tcx-btn,.tcx-nav button{font-family:var(--mono);letter-spacing:.12em;text-transform:uppercase;border-radius:999px}
.tcx-lb,.tcx-lb b,.tcx-pn,.tcx-pt b{font-family:var(--mono)}
.tcx-load{font-family:var(--mono);letter-spacing:.12em;text-transform:uppercase}
.tcx-sl input::-webkit-slider-thumb{box-shadow:none}
.tcx-sl input:hover::-webkit-slider-thumb,.tcx-sl input:focus-visible::-webkit-slider-thumb{box-shadow:none}
@media (max-width:767px){.tcx-panel{border-left:0;border-top:1px solid var(--ln)}}
`});var $s,ff=Ni(()=>{$s={BERLIN:{p:[[[10.5,22.13,11.01,21.81,11.29,21.69,11.57,21.6,11.86,21.53,21.05,18.85,21.82,19.41,22.64,18.74,29.28,22.93,33.92,22.69,34.24,22.73,34.33,22.11,36.85,19.9,44.81,30.72,44.89,39.92,52.82,41.3,53.12,41.37,53.26,41.43,53.53,41.59,53.76,41.8,53.94,42.05,54.01,42.18,54.12,42.47,54.17,42.78,54.29,44.79,63.25,42.21,67.04,44.31,80.7,39.87,89.21,38.2,91.52,37.14,92.74,39.36,88.61,49.91,88.6,50.46,88.55,50.68,88.46,50.88,88.26,51.15,87.98,51.35,87.77,51.43,87.55,51.47,87.32,51.46,86.87,51.4,83.11,53.34,83.57,54.34,83.48,54.54,83.48,54.71,83.51,54.8,83.55,54.88,83.68,55.01,83.8,55.07,83.93,55.09,86.79,61.21,89.57,60.11,90.96,62.7,93.33,66.41,93.4,66.82,93.51,67.21,93.66,67.6,93.83,67.97,93.96,68.13,94.63,68.7,94.79,68.9,94.91,69.13,94.98,69.38,95,69.64,94.94,70.02,94.84,70.26,94.69,70.48,94.51,70.66,94.4,70.74,94.17,70.86,93.93,70.93,93.67,70.96,93.25,70.93,92.66,70.79,87.93,73.13,89.89,76.09,85.01,79.31,79.26,81.26,75.11,80.76,68.35,78.25,68.69,75.04,65,74.11,62.74,73.5,62.33,73.34,61.94,73.14,61.57,72.9,61.22,72.63,60.9,72.33,59.63,72.29,58.2,73.8,40.57,77.23,34.89,75.31,34.62,75.18,34.47,75.04,34.35,74.89,34.27,74.71,34.21,74.42,34.22,74.04,34.17,73.88,34.11,73.78,33.99,73.65,30.23,66.24,30.07,65.88,29.99,65.5,29.97,65.3,29.98,65.1,30,64.91,30.38,62.87,52.4,65.11,52.49,64.88,52.61,64.68,52.69,64.59,52.87,64.44,53.08,64.32,53.31,64.25,53.55,64.22,53.78,64.24,53.9,64.27,54.22,64.42,54.32,64.49,54.49,64.66,54.62,64.86,54.74,65.2,54.76,65.43,54.75,65.55,54.66,65.9,54.55,66.1,54.47,66.2,54.3,66.37,54.21,66.43,53.88,66.58,53.76,66.61,53.53,66.62,53.18,66.56,53.07,66.52,52.86,66.4,52.6,66.15,52.43,65.84,52.37,65.61,30.78,63.41,30.47,65.14,30.48,65.44,30.6,65.87,34.39,73.34,34.52,73.5,34.63,73.68,34.71,73.98,34.71,74.44,34.74,74.54,34.81,74.67,34.91,74.77,35.05,74.84,40.61,76.72,57.95,73.34,59.42,71.78,61.12,71.84,61.65,72.34,61.95,72.56,62.26,72.74,62.59,72.9,62.93,73.03,63.28,73.14,65.26,73.66,69.23,74.66,68.89,77.91,75.23,80.27,79.21,80.75,84.79,78.85,89.2,75.95,87.2,72.93,92.51,70.31,92.73,70.29,93.2,70.41,93.57,70.46,93.82,70.45,94.05,70.37,94.19,70.28,94.35,70.1,94.43,69.96,94.48,69.8,94.5,69.64,94.49,69.48,94.41,69.25,94.27,69.05,93.6,68.48,93.39,68.22,93.21,67.83,93.06,67.43,92.94,67.01,92.85,66.59,90.53,62.95,89.34,60.74,86.53,61.84,83.57,55.52,83.41,55.43,83.26,55.31,83.09,55.08,82.99,54.81,82.98,54.71,82.98,54.52,83.02,54.33,82.45,53.11,86.78,50.88,87.39,50.97,87.64,50.95,87.81,50.87,87.91,50.79,88.03,50.64,88.11,50.4,88.11,49.81,92.19,39.4,91.31,37.79,89.37,38.68,80.83,40.35,66.99,44.86,63.19,42.75,53.83,45.44,53.66,42.7,53.61,42.5,53.51,42.3,53.38,42.13,53.14,41.93,52.95,41.84,52.74,41.79,44.39,40.34,44.31,30.89,36.77,20.63,34.81,22.35,34.74,22.79,34.63,23.22,34.47,23.63,34.42,23.46,34.3,23.31,34.14,23.22,34,23.19,29.15,23.44,22.68,19.36,21.84,20.03,20.95,19.4,11.98,22.02,11.73,22.07,11.48,22.15,11.03,22.37,10.62,22.68,10.44,22.86,5.68,28.69,17.28,39.52,17.65,39.8,17.95,39.98,18.17,40.05,18.4,40.09,18.63,40.08,18.86,40.03,19.21,39.92,19.71,39.86,20.22,39.88,20.72,39.99,21.34,40.21,25.27,41.91,23.11,45.1,23.62,46.8,24.08,48.52,24.5,50.25,24.87,52,27.45,52.62,30.01,53.32,32.56,54.08,35.08,54.91,37.69,55.84,37.8,55.87,38.02,55.89,38.24,55.87,38.56,55.76,39.46,55.3,40.33,54.79,41.18,54.23,41.99,53.63,42.02,53.53,42.12,53.34,42.25,53.18,42.33,53.1,42.6,52.94,42.7,52.9,43.01,52.85,43.23,52.87,43.43,52.93,47.96,51.41,48.05,51.45,48.33,51.5,48.62,51.46,54.04,49.44,54.79,51.9,58.77,59.74,58.9,59.92,59.16,60.14,59.36,60.24,59.57,60.3,74.65,62.06,74.57,63.38,72.82,63.35,72.54,66.04,68.39,65.62,68.18,67.49,60.21,66.68,60.18,66.74,60.04,66.9,59.87,67.01,59.6,67.07,59.39,67.04,59.2,66.95,59.1,66.87,59.01,66.76,58.94,66.64,58.9,66.5,58.89,66.3,58.97,66.03,59.09,65.87,59.2,65.78,59.32,65.72,59.39,65.69,59.53,65.67,59.73,65.68,59.87,65.72,59.99,65.79,60.14,65.93,60.24,66.11,60.26,66.18,67.74,66.94,67.94,65.07,72.1,65.49,72.37,62.84,74.1,62.87,74.12,62.5,59.63,60.81,59.48,60.79,59.17,60.7,58.89,60.56,58.64,60.37,58.34,60,54.33,52.09,53.72,50.09,48.76,51.94,48.36,52,47.95,51.94,43.38,53.48,43.28,53.41,43.18,53.37,43.01,53.35,42.89,53.37,42.73,53.43,42.56,53.58,42.5,53.68,42.44,53.9,41.58,54.56,40.68,55.16,39.75,55.71,38.78,56.21,38.49,56.32,38.18,56.38,37.86,56.38,37.55,56.32,34.85,55.36,32.28,54.52,29.69,53.75,27.07,53.04,24.44,52.41,24.05,50.54,23.61,48.69,23.11,46.84,22.56,45.02,24.52,42.12,21.16,40.67,20.56,40.47,20.33,40.41,19.85,40.35,19.37,40.4,18.67,40.58,18.51,40.59,18.2,40.57,17.89,40.49,17.74,40.43,17.37,40.22,16.95,39.9,5,28.73,10.06,22.54,10.27,22.32],[[53.24,66.05,53.37,66.1,53.51,66.12,53.72,66.11,53.97,65.99,54.12,65.85,54.16,65.79,54.24,65.6,54.26,65.39,54.24,65.25,54.22,65.18,54.12,65,53.91,64.82,53.72,64.74,53.58,64.72,53.44,64.73,53.3,64.77,53.12,64.88,53.02,64.97,52.94,65.09,52.86,65.35,52.87,65.56,52.91,65.7,53.02,65.87,53.12,65.97]]]],f:[[[0,0,100,0,100,100,0,100],[[11.01,21.81,10.5,22.13,10.27,22.32,10.06,22.54,5,28.73,16.95,39.9,17.37,40.22,17.74,40.43,17.89,40.49,18.2,40.57,18.51,40.59,18.67,40.58,19.37,40.4,19.85,40.35,20.33,40.41,20.56,40.47,21.16,40.67,24.52,42.12,22.56,45.02,23.11,46.84,23.61,48.69,24.05,50.54,24.44,52.41,27.07,53.04,29.69,53.75,32.28,54.52,34.85,55.36,37.55,56.32,37.86,56.38,38.18,56.38,38.49,56.32,38.78,56.21,39.75,55.71,40.68,55.16,41.58,54.56,42.44,53.9,42.5,53.68,42.56,53.58,42.73,53.43,42.89,53.37,43.01,53.35,43.18,53.37,43.28,53.41,43.38,53.48,47.95,51.94,48.36,52,48.76,51.94,53.72,50.09,54.33,52.09,58.34,60,58.64,60.37,58.89,60.56,59.17,60.7,59.48,60.79,59.63,60.81,74.12,62.5,74.1,62.87,72.37,62.84,72.1,65.49,67.94,65.07,67.74,66.94,60.26,66.18,60.24,66.11,60.14,65.93,59.99,65.79,59.87,65.72,59.73,65.68,59.53,65.67,59.39,65.69,59.32,65.72,59.2,65.78,59.09,65.87,58.97,66.03,58.89,66.3,58.9,66.5,58.94,66.64,59.01,66.76,59.1,66.87,59.2,66.95,59.39,67.04,59.6,67.07,59.87,67.01,60.04,66.9,60.18,66.74,60.21,66.68,68.18,67.49,68.39,65.62,72.54,66.04,72.82,63.35,74.57,63.38,74.65,62.06,59.57,60.3,59.36,60.24,59.16,60.14,58.9,59.92,58.77,59.74,54.79,51.9,54.04,49.44,48.62,51.46,48.33,51.5,48.05,51.45,47.96,51.41,43.43,52.93,43.23,52.87,43.01,52.85,42.7,52.9,42.6,52.94,42.33,53.1,42.25,53.18,42.12,53.34,42.02,53.53,41.99,53.63,41.18,54.23,40.33,54.79,39.46,55.3,38.56,55.76,38.24,55.87,38.02,55.89,37.8,55.87,37.69,55.84,35.08,54.91,32.56,54.08,30.01,53.32,27.45,52.62,24.87,52,24.5,50.25,24.08,48.52,23.62,46.8,23.11,45.1,25.27,41.91,21.34,40.21,20.72,39.99,20.22,39.88,19.71,39.86,19.21,39.92,18.86,40.03,18.63,40.08,18.4,40.09,18.17,40.05,17.95,39.98,17.65,39.8,17.28,39.52,5.68,28.69,10.44,22.86,10.62,22.68,11.03,22.37,11.48,22.15,11.73,22.07,11.98,22.02,20.95,19.4,21.84,20.03,22.68,19.36,29.15,23.44,34,23.19,34.14,23.22,34.3,23.31,34.42,23.46,34.47,23.63,34.63,23.22,34.74,22.79,34.81,22.35,36.77,20.63,44.31,30.89,44.39,40.34,52.74,41.79,52.95,41.84,53.14,41.93,53.38,42.13,53.51,42.3,53.61,42.5,53.66,42.7,53.83,45.44,63.19,42.75,66.99,44.86,80.83,40.35,89.37,38.68,91.31,37.79,92.19,39.4,88.11,49.81,88.11,50.4,88.03,50.64,87.91,50.79,87.81,50.87,87.64,50.95,87.39,50.97,86.78,50.88,82.45,53.11,83.02,54.33,82.98,54.52,82.98,54.71,82.99,54.81,83.09,55.08,83.26,55.31,83.41,55.43,83.57,55.52,86.53,61.84,89.34,60.74,90.53,62.95,92.85,66.59,92.94,67.01,93.06,67.43,93.21,67.83,93.39,68.22,93.6,68.48,94.27,69.05,94.41,69.25,94.49,69.48,94.5,69.64,94.48,69.8,94.43,69.96,94.35,70.1,94.19,70.28,94.05,70.37,93.82,70.45,93.57,70.46,93.2,70.41,92.73,70.29,92.51,70.31,87.2,72.93,89.2,75.95,84.79,78.85,79.21,80.75,75.23,80.27,68.89,77.91,69.23,74.66,65.26,73.66,63.28,73.14,62.93,73.03,62.59,72.9,62.26,72.74,61.95,72.56,61.65,72.34,61.12,71.84,59.42,71.78,57.95,73.34,40.61,76.72,35.05,74.84,34.91,74.77,34.81,74.67,34.74,74.54,34.71,74.44,34.71,73.98,34.63,73.68,34.52,73.5,34.39,73.34,30.6,65.87,30.48,65.44,30.47,65.14,30.78,63.41,52.37,65.61,52.43,65.84,52.6,66.15,52.86,66.4,53.07,66.52,53.18,66.56,53.53,66.62,53.76,66.61,53.88,66.58,54.21,66.43,54.3,66.37,54.47,66.2,54.55,66.1,54.66,65.9,54.75,65.55,54.76,65.43,54.74,65.2,54.62,64.86,54.49,64.66,54.32,64.49,54.22,64.42,53.9,64.27,53.78,64.24,53.55,64.22,53.31,64.25,53.08,64.32,52.87,64.44,52.69,64.59,52.61,64.68,52.49,64.88,52.4,65.11,30.38,62.87,30,64.91,29.98,65.1,29.97,65.3,29.99,65.5,30.07,65.88,30.23,66.24,33.99,73.65,34.11,73.78,34.17,73.88,34.22,74.04,34.21,74.42,34.27,74.71,34.35,74.89,34.47,75.04,34.62,75.18,34.89,75.31,40.57,77.23,58.2,73.8,59.63,72.29,60.9,72.33,61.22,72.63,61.57,72.9,61.94,73.14,62.33,73.34,62.74,73.5,65,74.11,68.69,75.04,68.35,78.25,75.11,80.76,79.26,81.26,85.01,79.31,89.89,76.09,87.93,73.13,92.66,70.79,93.25,70.93,93.67,70.96,93.93,70.93,94.17,70.86,94.4,70.74,94.51,70.66,94.69,70.48,94.84,70.26,94.94,70.02,95,69.64,94.98,69.38,94.91,69.13,94.79,68.9,94.63,68.7,93.96,68.13,93.83,67.97,93.66,67.6,93.51,67.21,93.4,66.82,93.33,66.41,90.96,62.7,89.57,60.11,86.79,61.21,83.93,55.09,83.8,55.07,83.68,55.01,83.55,54.88,83.51,54.8,83.48,54.71,83.48,54.54,83.57,54.34,83.11,53.34,86.87,51.4,87.32,51.46,87.55,51.47,87.77,51.43,87.98,51.35,88.26,51.15,88.46,50.88,88.55,50.68,88.6,50.46,88.61,49.91,92.74,39.36,91.52,37.14,89.21,38.2,80.7,39.87,67.04,44.31,63.25,42.21,54.29,44.79,54.17,42.78,54.12,42.47,54.01,42.18,53.94,42.05,53.76,41.8,53.53,41.59,53.26,41.43,53.12,41.37,52.82,41.3,44.89,39.92,44.81,30.72,36.85,19.9,34.33,22.11,34.24,22.73,33.92,22.69,29.28,22.93,22.64,18.74,21.82,19.41,21.05,18.85,11.86,21.53,11.57,21.6,11.29,21.69]]],[[53.37,66.1,53.24,66.05,53.12,65.97,53.02,65.87,52.91,65.7,52.87,65.56,52.86,65.35,52.94,65.09,53.02,64.97,53.12,64.88,53.3,64.77,53.44,64.73,53.58,64.72,53.72,64.74,53.91,64.82,54.12,65,54.22,65.18,54.24,65.25,54.26,65.39,54.24,65.6,54.16,65.79,54.12,65.85,53.97,65.99,53.72,66.11,53.51,66.12],[]]]},CHICAGO:{p:[[[69.15,63.14,69.07,63.25,68.95,63.29,67.34,63.5,67.28,63.01,68.64,62.83,68.46,61.43,68.47,61.31,68.55,61.21,68.67,61.16,88.19,58.05,88.29,58.06,88.38,58.1,89.35,58.85,94.46,58.03,94.07,55.55,91.73,55.92,91.6,55.91,91.5,55.83,91.44,55.71,91.1,53.31,78.4,55.18,78.28,55.16,78.17,55.09,78.12,54.97,76.63,45.14,75.42,47.6,75.34,47.69,75.23,47.74,72.04,48.23,71.92,48.21,71.81,48.13,71.76,48.01,70.67,40.58,63.77,41.34,64.82,48.9,64.8,49.02,64.72,49.13,64.61,49.18,59.3,49.95,59.17,49.94,59.07,49.86,59.02,49.74,56.74,34.53,55.76,34.68,58.35,52.45,58.33,52.57,58.25,52.68,58.14,52.73,57.41,52.83,57.96,56.57,57.95,56.7,57.87,56.8,57.75,56.86,53.67,57.46,53.74,57.96,53.72,58.09,53.65,58.19,53.53,58.24,36.79,60.62,36.67,60.61,36.57,60.54,36.51,60.43,36.08,58.48,28.4,59.97,28.28,59.97,19.85,57.71,19.18,58.3,19.04,58.36,12.87,59.18,12.77,59.18,6.58,57.53,5.52,57.64,5.78,60.34,6.81,60.16,6.91,60.16,14.55,61.76,20.36,61.02,20.48,61.04,26.07,63.11,26.08,62.1,26.11,61.99,26.19,61.9,26.3,61.86,30,61.32,30.14,61.34,30.94,61.72,32.46,61.62,32.57,61.64,35.15,62.77,35.27,61.99,35.34,61.86,35.48,61.79,59.86,58.21,59.99,58.22,60.1,58.3,60.15,58.42,60.42,60.25,60.4,60.38,60.33,60.48,60.21,60.53,50.86,61.91,51.44,65.46,58.94,64.25,58.98,63.99,59.03,63.85,59.18,63.57,59.29,63.46,59.41,63.35,59.68,63.2,59.83,63.15,60.14,63.1,60.45,63.15,60.6,63.2,60.87,63.35,61.09,63.57,61.18,63.7,61.3,63.99,61.34,64.3,61.33,64.46,61.3,64.62,61.25,64.76,61.09,65.04,60.99,65.15,60.87,65.26,60.6,65.41,60.45,65.46,60.14,65.5,59.98,65.49,59.68,65.41,59.41,65.26,59.18,65.04,59.02,64.74,51.27,66,51.15,65.99,51.04,65.91,50.99,65.79,50.33,61.74,50.34,61.61,50.42,61.5,50.54,61.45,59.89,60.07,59.69,58.74,35.74,62.26,35.59,63.17,35.52,63.3,35.39,63.37,35.24,63.36,32.43,62.12,30.91,62.22,30.79,62.2,30,61.83,26.58,62.32,26.57,63.47,26.54,63.59,26.46,63.68,26.35,63.72,26.23,63.71,20.36,61.53,14.57,62.27,6.85,60.66,5.6,60.88,5.47,60.86,5.36,60.78,5.31,60.65,5,57.44,5.02,57.32,5.1,57.22,5.22,57.17,6.57,57.03,6.66,57.04,12.85,58.68,18.9,57.87,19.63,57.24,19.73,57.19,19.86,57.19,28.36,59.47,36.22,57.95,36.35,57.96,36.46,58.03,36.52,58.14,36.95,60.09,53.21,57.78,53.15,57.28,53.16,57.15,53.24,57.05,53.36,57,57.43,56.4,56.88,52.66,56.9,52.53,56.98,52.43,57.09,52.38,57.82,52.27,55.23,34.51,55.25,34.38,55.32,34.27,55.44,34.22,56.92,34,57.05,34.02,57.15,34.09,57.2,34.21,59.48,49.42,64.29,48.72,63.24,41.15,63.25,41.02,63.33,40.92,63.46,40.87,70.85,40.06,70.98,40.08,71.08,40.15,71.13,40.27,72.22,47.69,75.03,47.26,76.53,44.2,76.62,44.11,76.73,44.07,76.86,44.08,76.96,44.16,77.01,44.28,78.58,54.65,91.28,52.78,91.41,52.79,91.51,52.87,91.56,52.99,91.9,55.39,94.24,55.02,94.37,55.03,94.47,55.11,94.53,55.23,95,58.2,94.98,58.33,94.91,58.43,94.79,58.48,89.32,59.36,89.22,59.35,89.13,59.31,88.16,58.56,68.98,61.61,69.17,63.01],[[60.78,64.57,60.84,64.3,60.81,64.12,60.74,63.95,60.69,63.88,60.49,63.7,60.23,63.61,60.14,63.6,59.96,63.63,59.71,63.75,59.53,63.95,59.44,64.21,59.44,64.4,59.46,64.49,59.53,64.65,59.64,64.8,59.71,64.86,59.87,64.95,60.05,65,60.23,65,60.4,64.95,60.49,64.91,60.63,64.8,60.69,64.73]]]],f:[[[0,0,100,0,100,100,0,100],[[69.07,63.25,69.15,63.14,69.17,63.01,68.98,61.61,88.16,58.56,89.13,59.31,89.22,59.35,89.32,59.36,94.79,58.48,94.91,58.43,94.98,58.33,95,58.2,94.53,55.23,94.47,55.11,94.37,55.03,94.24,55.02,91.9,55.39,91.56,52.99,91.51,52.87,91.41,52.79,91.28,52.78,78.58,54.65,77.01,44.28,76.96,44.16,76.86,44.08,76.73,44.07,76.62,44.11,76.53,44.2,75.03,47.26,72.22,47.69,71.13,40.27,71.08,40.15,70.98,40.08,70.85,40.06,63.46,40.87,63.33,40.92,63.25,41.02,63.24,41.15,64.29,48.72,59.48,49.42,57.2,34.21,57.15,34.09,57.05,34.02,56.92,34,55.44,34.22,55.32,34.27,55.25,34.38,55.23,34.51,57.82,52.27,57.09,52.38,56.98,52.43,56.9,52.53,56.88,52.66,57.43,56.4,53.36,57,53.24,57.05,53.16,57.15,53.15,57.28,53.21,57.78,36.95,60.09,36.52,58.14,36.46,58.03,36.35,57.96,36.22,57.95,28.36,59.47,19.86,57.19,19.73,57.19,19.63,57.24,18.9,57.87,12.85,58.68,6.66,57.04,6.57,57.03,5.22,57.17,5.1,57.22,5.02,57.32,5,57.44,5.31,60.65,5.36,60.78,5.47,60.86,5.6,60.88,6.85,60.66,14.57,62.27,20.36,61.53,26.23,63.71,26.35,63.72,26.46,63.68,26.54,63.59,26.57,63.47,26.58,62.32,30,61.83,30.79,62.2,30.91,62.22,32.43,62.12,35.24,63.36,35.39,63.37,35.52,63.3,35.59,63.17,35.74,62.26,59.69,58.74,59.89,60.07,50.54,61.45,50.42,61.5,50.34,61.61,50.33,61.74,50.99,65.79,51.04,65.91,51.15,65.99,51.27,66,59.02,64.74,59.18,65.04,59.41,65.26,59.68,65.41,59.98,65.49,60.14,65.5,60.45,65.46,60.6,65.41,60.87,65.26,60.99,65.15,61.09,65.04,61.25,64.76,61.3,64.62,61.33,64.46,61.34,64.3,61.3,63.99,61.18,63.7,61.09,63.57,60.87,63.35,60.6,63.2,60.45,63.15,60.14,63.1,59.83,63.15,59.68,63.2,59.41,63.35,59.29,63.46,59.18,63.57,59.03,63.85,58.98,63.99,58.94,64.25,51.44,65.46,50.86,61.91,60.21,60.53,60.33,60.48,60.4,60.38,60.42,60.25,60.15,58.42,60.1,58.3,59.99,58.22,59.86,58.21,35.48,61.79,35.34,61.86,35.27,61.99,35.15,62.77,32.57,61.64,32.46,61.62,30.94,61.72,30.14,61.34,30,61.32,26.3,61.86,26.19,61.9,26.11,61.99,26.08,62.1,26.07,63.11,20.48,61.04,20.36,61.02,14.55,61.76,6.91,60.16,6.81,60.16,5.78,60.34,5.52,57.64,6.58,57.53,12.77,59.18,12.87,59.18,19.04,58.36,19.18,58.3,19.85,57.71,28.28,59.97,28.4,59.97,36.08,58.48,36.51,60.43,36.57,60.54,36.67,60.61,36.79,60.62,53.53,58.24,53.65,58.19,53.72,58.09,53.74,57.96,53.67,57.46,57.75,56.86,57.87,56.8,57.95,56.7,57.96,56.57,57.41,52.83,58.14,52.73,58.25,52.68,58.33,52.57,58.35,52.45,55.76,34.68,56.74,34.53,59.02,49.74,59.07,49.86,59.17,49.94,59.3,49.95,64.61,49.18,64.72,49.13,64.8,49.02,64.82,48.9,63.77,41.34,70.67,40.58,71.76,48.01,71.81,48.13,71.92,48.21,72.04,48.23,75.23,47.74,75.34,47.69,75.42,47.6,76.63,45.14,78.12,54.97,78.17,55.09,78.28,55.16,78.4,55.18,91.1,53.31,91.44,55.71,91.5,55.83,91.6,55.91,91.73,55.92,94.07,55.55,94.46,58.03,89.35,58.85,88.38,58.1,88.29,58.06,88.19,58.05,68.67,61.16,68.55,61.21,68.47,61.31,68.46,61.43,68.64,62.83,67.28,63.01,67.34,63.5,68.95,63.29]]],[[60.84,64.3,60.78,64.57,60.69,64.73,60.63,64.8,60.49,64.91,60.4,64.95,60.23,65,60.05,65,59.87,64.95,59.71,64.86,59.64,64.8,59.53,64.65,59.46,64.49,59.44,64.4,59.44,64.21,59.53,63.95,59.71,63.75,59.96,63.63,60.14,63.6,60.23,63.61,60.49,63.7,60.69,63.88,60.74,63.95,60.81,64.12],[]]]},TOKYO:{p:[[[8.8,70.56,7.06,71.01,6.94,71.01,5.2,70.64,5.09,70.58,5.02,70.49,5,70.37,5.25,67.92,5.16,67.89,4.89,67.74,4.67,67.51,4.58,67.38,4.46,67.09,4.42,66.78,4.46,66.47,4.58,66.18,4.67,66.05,4.89,65.83,5.16,65.67,5.47,65.59,5.78,65.59,6.08,65.67,6.35,65.83,6.58,66.05,6.73,66.32,6.81,66.63,6.81,66.94,6.78,67.09,6.73,67.24,6.58,67.51,6.35,67.74,6.22,67.82,5.93,67.94,5.75,67.97,5.52,70.2,6.99,70.51,8.9,70.02,9.03,70.02,9.14,70.08,9.2,70.19,9.34,70.57,9.53,70.92,9.76,71.24,9.97,71.47,12.08,71.55,18.11,69.94,18.47,69.87,19,69.81,19.27,69.8,25.23,69.28,25.75,69.28,26.04,69.32,29.69,70.27,30.16,70.33,30.63,70.36,31.43,70.33,31.91,70.27,32.62,70.12,33,70,33.63,69.74,33.87,69.62,34.41,69.29,34.56,69.22,34.88,69.11,35.2,69.06,36.1,69.06,37.2,69.14,37.86,69.24,38.51,69.38,39.05,69.52,39.43,69.65,39.79,69.81,40.25,70.09,40.55,70.33,41.34,71.07,42.5,72.23,43.06,72.82,44.16,74.04,44.69,74.67,45.72,75.94,46.22,76.6,47.18,77.92,47.64,78.6,48.09,79.28,48.81,80.44,50.67,79.1,52.72,76.52,52.87,76.43,56.24,75.77,57.08,74.35,57.17,74.26,57.28,74.23,61.8,73.98,62.18,73.59,62.71,73.2,63.02,73.02,63.32,72.88,63.95,72.68,64.26,72.62,64.61,72.58,65.25,72.59,65.6,72.64,65.91,72.71,66.54,72.93,68.68,73.86,69.44,73.86,72.93,63.26,72.5,61.73,72.49,61.62,72.54,61.51,72.63,61.44,77.58,59.14,77.74,59.12,77.88,59.2,79.52,61.11,83.98,63.87,84.07,63.96,84.1,64.08,84.06,64.2,81.19,69.12,81.77,74.53,90.32,87.78,90.36,87.91,90.39,90.07,92.57,89.22,91.09,87.37,90.65,86.54,89.54,84.6,88.59,83.08,87.85,81.97,87.33,81.23,87.29,81.13,87.3,81.01,87.36,80.91,87.46,80.85,92.82,79.16,94.5,58.01,93.63,56.32,92.79,54.53,92.19,53.18,91.81,52.27,91.27,50.89,91.26,50.78,91.29,50.67,91.38,50.59,93.98,49.1,93.82,48.76,93.72,48.6,93.37,48.15,90.01,50.29,90.52,51.64,91.36,53.68,92.49,56.18,93.47,58.14,93.5,58.28,91.81,78.03,91.76,78.16,91.64,78.25,86.66,79.88,86.55,79.89,86.44,79.85,86.37,79.78,82.79,74.23,82.75,74.13,82.25,69.43,82.28,69.27,85.57,63.65,80.22,60.34,78.06,57.97,72.2,60.77,72.07,60.79,71.95,60.75,71.87,60.65,70.83,58.49,70.09,57.08,68.91,55,68.07,53.64,67.21,52.3,66.76,51.64,65.51,49.89,61.61,52.51,61.48,52.56,61.35,52.53,61.26,52.43,60.41,50.96,58.58,47.07,54.97,37.07,53.48,26.87,53.37,26.29,53.2,25.74,52.95,25.21,52.81,24.96,52.47,24.49,52.28,24.27,51.86,23.86,51.63,23.68,51.14,23.37,50.73,23.15,50.31,22.89,49.77,22.5,49.39,22.17,49.04,21.82,48.6,21.34,47.97,20.58,47.58,20.04,47.05,19.2,46.74,18.62,46.33,17.72,45.93,16.64,45.33,14.8,45.05,13.87,44.54,11.99,44.2,10.58,44.04,9.82,43.74,9.82,43.25,9.86,42.89,9.92,42.52,10.01,43.04,12.27,43.43,13.74,43.71,14.71,44.16,16.16,44.78,17.95,45.06,18.63,45.21,18.97,45.72,19.94,46.31,20.88,46.74,21.48,47.44,22.33,48.11,23.05,48.7,23.59,49.17,23.96,49.85,24.4,50.54,24.78,50.85,25.01,51,25.14,51.27,25.43,51.51,25.76,51.7,26.11,51.84,26.48,51.94,26.88,53.49,37.47,57.17,47.66,59.06,51.69,60.81,54.48,62.75,53.36,62.86,53.32,62.98,53.34,63.07,53.41,63.12,53.51,64.93,60.49,64.93,60.61,64.88,60.71,64.79,60.78,64,61.15,63.79,60.69,64.39,60.42,62.72,53.95,60.85,55.03,60.73,55.07,60.6,55.04,60.51,54.95,58.63,51.94,56.7,47.85,53.01,37.62,51.47,27.14,51.41,26.8,51.31,26.48,51.24,26.32,51.09,26.03,50.99,25.89,50.78,25.63,50.54,25.4,50.27,25.2,49.41,24.72,48.71,24.24,48.22,23.84,47.9,23.55,47.6,23.25,46.82,22.38,46.57,22.08,46.11,21.47,45.89,21.16,45.48,20.52,45.1,19.86,44.76,19.18,44.45,18.48,44.18,17.77,43.85,16.81,43.23,14.85,42.81,13.38,42.55,12.39,41.98,9.89,41.99,9.77,42.05,9.67,42.28,9.56,42.53,9.49,43.06,9.38,43.72,9.32,44.26,9.33,44.4,9.39,44.49,9.53,44.8,10.94,45.27,12.8,45.53,13.73,45.95,15.11,46.25,16.02,46.79,17.53,47.05,18.11,47.49,18.95,48,19.76,48.37,20.27,48.77,20.77,49.51,21.59,49.85,21.91,50.33,22.29,50.84,22.63,51.66,23.09,52.19,23.49,52.43,23.7,52.65,23.93,53.06,24.43,53.4,24.98,53.54,25.27,53.77,25.86,53.86,26.17,53.93,26.5,55.47,36.98,59.04,46.89,60.85,50.72,61.56,51.95,65.43,49.34,65.55,49.3,65.67,49.32,65.77,49.4,66.24,50.04,67.62,52.02,68.5,53.37,69.34,54.74,70.53,56.84,71.63,58.99,72.21,60.21,78.01,57.44,78.16,57.42,78.3,57.49,80.51,59.94,86.04,63.35,86.12,63.45,86.16,63.57,86.12,63.69,82.75,69.45,83.24,74.01,86.68,79.34,91.33,77.82,93,58.31,91.8,55.9,90.9,53.88,90.06,51.83,89.66,50.79,89.48,50.27,89.46,50.16,89.5,50.06,89.58,49.98,93.27,47.62,93.38,47.58,93.49,47.59,93.66,47.72,94.02,48.15,94.31,48.62,94.45,48.92,94.52,49.12,94.54,49.23,94.5,49.34,94.41,49.42,91.81,50.91,92.46,52.53,93.25,54.33,94.08,56.1,94.97,57.84,95,57.98,93.31,79.36,93.26,79.5,93.14,79.58,87.94,81.23,89.01,82.81,89.73,83.96,90.65,85.51,91.5,87.08,93.17,89.17,93.22,89.28,93.22,89.39,93.17,89.49,93.07,89.56,90.24,90.66,90.12,90.68,90.01,90.64,89.93,90.55,89.9,90.43,89.86,87.99,81.32,74.75,81.28,74.65,80.68,69.09,80.72,68.94,83.51,64.16,79.22,61.51,79.16,61.46,77.62,59.67,73.03,61.8,73.44,63.2,73.43,63.34,69.86,74.19,69.77,74.31,69.62,74.36,68.63,74.36,68.53,74.34,66.07,73.28,65.5,73.13,65.21,73.09,64.63,73.08,64.06,73.17,63.5,73.35,63.24,73.47,62.75,73.78,62.52,73.96,62.31,74.16,62.11,74.39,62.03,74.45,61.94,74.47,57.44,74.72,56.61,76.12,56.54,76.19,56.45,76.23,53.05,76.9,50.99,79.48,48.88,81.01,48.76,81.05,48.62,81.03,48.52,80.94,48.1,80.24,47.22,78.88,46.77,78.21,45.82,76.89,44.31,74.99,43.78,74.37,42.7,73.17,41.57,72,40.23,70.71,39.86,70.43,39.46,70.21,39.03,70.04,38.59,69.92,37.77,69.74,37.14,69.64,36.51,69.58,36.08,69.56,35.24,69.56,35,69.6,34.76,69.68,34.65,69.73,34.11,70.06,33.71,70.26,33.03,70.52,32.61,70.64,31.82,70.79,31.48,70.83,30.97,70.86,30.62,70.86,30.11,70.83,29.6,70.76,25.95,69.81,25.52,69.77,25.27,69.78,19.3,70.3,18.79,70.33,18.46,70.38,17.98,70.49,12.1,72.05,9.86,71.96,9.7,71.89,9.62,71.82,9.3,71.46,9.05,71.09],[[6.27,67.05,6.32,66.87,6.32,66.69,6.27,66.52,6.23,66.43,6.12,66.29,6.05,66.23,5.89,66.14,5.62,66.08,5.44,66.11,5.27,66.18,5.2,66.23,5.02,66.43,4.93,66.69,4.92,66.78,4.95,66.96,5.07,67.21,5.27,67.39,5.53,67.48,5.72,67.48,5.89,67.43,6.05,67.34,6.12,67.28,6.18,67.21]]]],f:[[[0,0,100,0,100,100,0,100],[[7.06,71.01,8.8,70.56,9.05,71.09,9.3,71.46,9.62,71.82,9.7,71.89,9.86,71.96,12.1,72.05,17.98,70.49,18.46,70.38,18.79,70.33,19.3,70.3,25.27,69.78,25.52,69.77,25.95,69.81,29.6,70.76,30.11,70.83,30.62,70.86,30.97,70.86,31.48,70.83,31.82,70.79,32.61,70.64,33.03,70.52,33.71,70.26,34.11,70.06,34.65,69.73,34.76,69.68,35,69.6,35.24,69.56,36.08,69.56,36.51,69.58,37.14,69.64,37.77,69.74,38.59,69.92,39.03,70.04,39.46,70.21,39.86,70.43,40.23,70.71,41.57,72,42.7,73.17,43.78,74.37,44.31,74.99,45.82,76.89,46.77,78.21,47.22,78.88,48.1,80.24,48.52,80.94,48.62,81.03,48.76,81.05,48.88,81.01,50.99,79.48,53.05,76.9,56.45,76.23,56.54,76.19,56.61,76.12,57.44,74.72,61.94,74.47,62.03,74.45,62.11,74.39,62.31,74.16,62.52,73.96,62.75,73.78,63.24,73.47,63.5,73.35,64.06,73.17,64.63,73.08,65.21,73.09,65.5,73.13,66.07,73.28,68.53,74.34,68.63,74.36,69.62,74.36,69.77,74.31,69.86,74.19,73.43,63.34,73.44,63.2,73.03,61.8,77.62,59.67,79.16,61.46,79.22,61.51,83.51,64.16,80.72,68.94,80.68,69.09,81.28,74.65,81.32,74.75,89.86,87.99,89.9,90.43,89.93,90.55,90.01,90.64,90.12,90.68,90.24,90.66,93.07,89.56,93.17,89.49,93.22,89.39,93.22,89.28,93.17,89.17,91.5,87.08,90.65,85.51,89.73,83.96,89.01,82.81,87.94,81.23,93.14,79.58,93.26,79.5,93.31,79.36,95,57.98,94.97,57.84,94.08,56.1,93.25,54.33,92.46,52.53,91.81,50.91,94.41,49.42,94.5,49.34,94.54,49.23,94.52,49.12,94.45,48.92,94.31,48.62,94.02,48.15,93.66,47.72,93.49,47.59,93.38,47.58,93.27,47.62,89.58,49.98,89.5,50.06,89.46,50.16,89.48,50.27,89.66,50.79,90.06,51.83,90.9,53.88,91.8,55.9,93,58.31,91.33,77.82,86.68,79.34,83.24,74.01,82.75,69.45,86.12,63.69,86.16,63.57,86.12,63.45,86.04,63.35,80.51,59.94,78.3,57.49,78.16,57.42,78.01,57.44,72.21,60.21,71.63,58.99,70.53,56.84,69.34,54.74,68.5,53.37,67.62,52.02,66.24,50.04,65.77,49.4,65.67,49.32,65.55,49.3,65.43,49.34,61.56,51.95,60.85,50.72,59.04,46.89,55.47,36.98,53.93,26.5,53.86,26.17,53.77,25.86,53.54,25.27,53.4,24.98,53.06,24.43,52.65,23.93,52.43,23.7,52.19,23.49,51.66,23.09,50.84,22.63,50.33,22.29,49.85,21.91,49.51,21.59,48.77,20.77,48.37,20.27,48,19.76,47.49,18.95,47.05,18.11,46.79,17.53,46.25,16.02,45.95,15.11,45.53,13.73,45.27,12.8,44.8,10.94,44.49,9.53,44.4,9.39,44.26,9.33,43.72,9.32,43.06,9.38,42.53,9.49,42.28,9.56,42.05,9.67,41.99,9.77,41.98,9.89,42.55,12.39,42.81,13.38,43.23,14.85,43.85,16.81,44.18,17.77,44.45,18.48,44.76,19.18,45.1,19.86,45.48,20.52,45.89,21.16,46.11,21.47,46.57,22.08,46.82,22.38,47.6,23.25,47.9,23.55,48.22,23.84,48.71,24.24,49.41,24.72,50.27,25.2,50.54,25.4,50.78,25.63,50.99,25.89,51.09,26.03,51.24,26.32,51.31,26.48,51.41,26.8,51.47,27.14,53.01,37.62,56.7,47.85,58.63,51.94,60.51,54.95,60.6,55.04,60.73,55.07,60.85,55.03,62.72,53.95,64.39,60.42,63.79,60.69,64,61.15,64.79,60.78,64.88,60.71,64.93,60.61,64.93,60.49,63.12,53.51,63.07,53.41,62.98,53.34,62.86,53.32,62.75,53.36,60.81,54.48,59.06,51.69,57.17,47.66,53.49,37.47,51.94,26.88,51.84,26.48,51.7,26.11,51.51,25.76,51.27,25.43,51,25.14,50.85,25.01,50.54,24.78,49.85,24.4,49.17,23.96,48.7,23.59,48.11,23.05,47.44,22.33,46.74,21.48,46.31,20.88,45.72,19.94,45.21,18.97,45.06,18.63,44.78,17.95,44.16,16.16,43.71,14.71,43.43,13.74,43.04,12.27,42.52,10.01,42.89,9.92,43.25,9.86,43.74,9.82,44.04,9.82,44.2,10.58,44.54,11.99,45.05,13.87,45.33,14.8,45.93,16.64,46.33,17.72,46.74,18.62,47.05,19.2,47.58,20.04,47.97,20.58,48.6,21.34,49.04,21.82,49.39,22.17,49.77,22.5,50.31,22.89,50.73,23.15,51.14,23.37,51.63,23.68,51.86,23.86,52.28,24.27,52.47,24.49,52.81,24.96,52.95,25.21,53.2,25.74,53.37,26.29,53.48,26.87,54.97,37.07,58.58,47.07,60.41,50.96,61.26,52.43,61.35,52.53,61.48,52.56,61.61,52.51,65.51,49.89,66.76,51.64,67.21,52.3,68.07,53.64,68.91,55,70.09,57.08,70.83,58.49,71.87,60.65,71.95,60.75,72.07,60.79,72.2,60.77,78.06,57.97,80.22,60.34,85.57,63.65,82.28,69.27,82.25,69.43,82.75,74.13,82.79,74.23,86.37,79.78,86.44,79.85,86.55,79.89,86.66,79.88,91.64,78.25,91.76,78.16,91.81,78.03,93.5,58.28,93.47,58.14,92.49,56.18,91.36,53.68,90.52,51.64,90.01,50.29,93.37,48.15,93.72,48.6,93.82,48.76,93.98,49.1,91.38,50.59,91.29,50.67,91.26,50.78,91.27,50.89,91.81,52.27,92.19,53.18,92.79,54.53,93.63,56.32,94.5,58.01,92.82,79.16,87.46,80.85,87.36,80.91,87.3,81.01,87.29,81.13,87.33,81.23,87.85,81.97,88.59,83.08,89.54,84.6,90.65,86.54,91.09,87.37,92.57,89.22,90.39,90.07,90.36,87.91,90.32,87.78,81.77,74.53,81.19,69.12,84.06,64.2,84.1,64.08,84.07,63.96,83.98,63.87,79.52,61.11,77.88,59.2,77.74,59.12,77.58,59.14,72.63,61.44,72.54,61.51,72.49,61.62,72.5,61.73,72.93,63.26,69.44,73.86,68.68,73.86,66.54,72.93,65.91,72.71,65.6,72.64,65.25,72.59,64.61,72.58,64.26,72.62,63.95,72.68,63.32,72.88,63.02,73.02,62.71,73.2,62.18,73.59,61.8,73.98,57.28,74.23,57.17,74.26,57.08,74.35,56.24,75.77,52.87,76.43,52.72,76.52,50.67,79.1,48.81,80.44,48.09,79.28,47.64,78.6,47.18,77.92,46.22,76.6,45.72,75.94,44.69,74.67,44.16,74.04,43.06,72.82,42.5,72.23,41.34,71.07,40.55,70.33,40.25,70.09,39.79,69.81,39.43,69.65,39.05,69.52,38.51,69.38,37.86,69.24,37.2,69.14,36.1,69.06,35.2,69.06,34.88,69.11,34.56,69.22,34.41,69.29,33.87,69.62,33.63,69.74,33,70,32.62,70.12,31.91,70.27,31.43,70.33,30.63,70.36,30.16,70.33,29.69,70.27,26.04,69.32,25.75,69.28,25.23,69.28,19.27,69.8,19,69.81,18.47,69.87,18.11,69.94,12.08,71.55,9.97,71.47,9.76,71.24,9.53,70.92,9.34,70.57,9.2,70.19,9.14,70.08,9.03,70.02,8.9,70.02,6.99,70.51,5.52,70.2,5.75,67.97,5.93,67.94,6.22,67.82,6.35,67.74,6.58,67.51,6.73,67.24,6.78,67.09,6.81,66.94,6.81,66.63,6.73,66.32,6.58,66.05,6.35,65.83,6.08,65.67,5.78,65.59,5.47,65.59,5.16,65.67,4.89,65.83,4.67,66.05,4.58,66.18,4.46,66.47,4.42,66.78,4.46,67.09,4.58,67.38,4.67,67.51,4.89,67.74,5.16,67.89,5.25,67.92,5,70.37,5.02,70.49,5.09,70.58,5.2,70.64,6.94,71.01]]],[[6.32,66.87,6.27,67.05,6.18,67.21,6.12,67.28,6.05,67.34,5.89,67.43,5.72,67.48,5.53,67.48,5.27,67.39,5.07,67.21,4.95,66.96,4.92,66.78,4.93,66.69,5.02,66.43,5.2,66.23,5.27,66.18,5.44,66.11,5.62,66.08,5.89,66.14,6.05,66.23,6.12,66.29,6.23,66.43,6.27,66.52,6.32,66.69],[]]]},BOSTON:{p:[[[5.47,32.57,5.52,32.71,5.56,33.03,5.52,33.34,5.45,33.52,5.87,33.85,6.61,34.33,7.34,34.71,8.34,34.65,8.66,34.65,9.06,34.71,9.47,34.84,9.92,35.07,12.59,36.86,12.7,36.9,12.99,36.89,13.09,36.91,13.2,36.95,13.37,37.05,13.53,37.2,15.16,39.85,15.26,39.95,18.22,40.94,18.33,40.99,18.49,41.1,18.61,41.22,18.68,41.31,19.65,43.09,19.68,43.19,19.69,43.34,19.79,43.75,19.98,44.14,20.16,44.37,20.36,44.57,20.47,44.65,20.72,44.8,21.19,45,21.42,45.15,21.56,45.16,21.86,45.06,22.24,44.87,22.51,44.67,22.59,44.63,22.74,44.58,22.89,44.57,23.02,44.59,23.28,44.71,23.45,44.86,23.64,44.99,23.99,45.17,25.27,45.71,26.74,46.26,27.94,46.65,29.13,47,29.71,47.14,30.44,47.28,31.03,47.35,31.7,47.39,32.91,47.43,33.96,47.44,34.97,47.71,35.03,47.74,35.31,47.79,35.51,47.78,35.69,47.74,36.09,47.57,36.34,47.5,36.74,47.44,37,47.44,37.87,47.51,38.52,47.59,39.81,47.82,40.88,48.06,41.21,48.17,41.63,48.36,41.93,48.53,43.55,49.64,44.85,50.46,45.35,50.73,46.04,51,46.58,51.14,47.13,51.23,47.5,51.25,50.48,51.25,50.86,51.3,51.02,51.34,51.17,51.38,51.47,51.5,51.67,51.63,51.86,51.83,51.98,52.04,52.26,52.65,52.5,53.06,52.86,53.58,53.06,53.83,54.6,55.51,55.34,56.29,56.66,57.55,56.77,57.68,56.92,57.89,57.07,58.2,57.18,58.6,57.2,58.85,57.23,58.96,57.35,59.15,57.44,59.23,57.6,59.3,57.71,59.32,58.03,59.31,58.22,59.34,58.33,59.37,58.56,59.48,58.76,59.63,58.9,59.78,59.16,60,59.48,60.24,59.93,60.41,60.12,60.55,60.25,60.7,60.33,60.84,60.44,61.24,60.62,61.56,60.9,61.8,61.03,61.87,61.25,61.94,61.35,62,61.44,62.07,61.53,62.19,62.09,63.59,62.13,63.59,62.24,63.48,62.5,63.31,62.69,63.23,62.84,63.19,63.06,63.16,63.89,63.16,64.01,63.15,64.17,63.1,64.31,63.01,64.51,62.77,64.69,62.63,64.9,62.54,65.06,62.51,65.7,62.5,65.92,62.56,66.1,62.67,66.36,62.58,66.61,62.58,66.78,62.64,66.92,62.73,67.08,62.88,67.23,62.93,67.39,62.92,67.54,62.86,67.69,62.84,67.79,62.85,67.99,62.92,68.18,63.07,68.32,63.11,68.41,63.11,68.89,62.91,69.3,62.81,69.73,62.78,70.14,62.83,70.28,62.82,70.35,62.78,70.46,62.57,70.55,62.46,70.7,62.35,70.91,62.28,71.05,62.27,73.49,62.38,73.76,62.33,73.9,62.27,74.07,62.23,74.29,62.23,74.43,62.26,74.68,62.39,74.76,62.47,74.91,62.57,75.04,62.61,75.22,62.62,75.36,62.59,75.51,62.59,75.82,62.66,76.04,62.79,76.53,63.31,76.7,63.41,76.95,63.48,77.2,63.52,77.68,63.53,78.17,63.46,78.52,63.35,79.45,62.84,79.56,62.74,79.68,62.53,79.85,62.38,80.07,62.29,80.26,62.28,80.41,62.31,83.51,63.27,84.34,63.34,84.41,63.36,90.8,65.85,92.76,65.91,92.98,65.96,93.17,66.05,93.21,66.04,93.37,65.85,93.49,65.77,93.65,65.71,93.85,65.71,94.84,66.09,94.66,66.55,93.78,66.21,93.7,66.22,93.59,66.37,93.44,66.48,93.31,66.53,93.19,66.55,92.95,66.51,92.83,66.44,92.73,66.41,90.65,66.33,84.26,63.84,83.39,63.76,80.23,62.78,80.12,62.8,79.91,63.1,79.75,63.24,78.83,63.76,78.42,63.91,78.01,64,77.72,64.03,77.27,64.03,76.86,63.97,76.5,63.87,76.39,63.82,76.18,63.67,75.75,63.2,75.62,63.12,75.5,63.09,75.07,63.12,74.88,63.09,74.59,62.97,74.34,62.77,74.25,62.73,74.11,62.73,73.87,62.82,73.48,62.88,71,62.77,70.94,62.79,70.88,62.85,70.77,63.06,70.67,63.16,70.52,63.26,70.42,63.3,70.28,63.33,70.1,63.33,69.89,63.29,69.47,63.29,69.13,63.36,68.98,63.41,68.66,63.56,68.42,63.61,68.29,63.61,68.09,63.57,67.95,63.51,67.78,63.4,67.75,63.36,67.69,63.34,67.6,63.38,67.39,63.43,67.18,63.43,67.04,63.4,66.9,63.35,66.76,63.27,66.57,63.09,66.51,63.07,66.43,63.08,66.28,63.15,66.08,63.17,65.85,63.11,65.74,63.03,65.66,63,65.09,63.01,64.99,63.04,64.89,63.1,64.76,63.27,64.57,63.44,64.43,63.53,64.27,63.6,64.04,63.65,63.77,63.67,62.99,63.67,62.81,63.72,62.68,63.78,62.35,64.04,62.19,64.09,62.01,64.09,61.92,64.06,61.74,63.95,61.62,63.79,61.09,62.43,61.05,62.4,60.84,62.33,60.63,62.22,60.47,62.11,60.23,61.87,60.01,61.51,59.86,61.02,59.8,60.93,59.63,60.82,59.41,60.76,59.13,60.61,58.81,60.36,58.39,59.97,58.27,59.89,58.07,59.82,57.66,59.82,57.47,59.79,57.27,59.71,57.15,59.64,56.98,59.49,56.86,59.34,56.76,59.12,56.71,58.93,56.66,58.56,56.55,58.26,56.41,58.04,56.22,57.82,54.85,56.51,52.9,54.41,52.46,53.88,52.17,53.47,51.9,53.03,51.74,52.73,51.52,52.23,51.46,52.13,51.33,52,51.25,51.95,50.89,51.82,50.45,51.75,47.28,51.74,46.68,51.67,46.29,51.59,45.89,51.48,45.5,51.34,45.13,51.18,44.59,50.89,43.12,49.95,42.47,49.52,41.84,49.07,41.49,48.85,41.13,48.68,40.84,48.57,39.91,48.35,38.87,48.15,37.82,48.01,37.18,47.95,36.78,47.94,36.44,47.99,36.12,48.09,35.93,48.18,35.71,48.25,35.43,48.29,35.3,48.29,35.01,48.25,33.92,47.94,32.9,47.93,31.67,47.89,30.99,47.85,30.21,47.75,29.45,47.6,28.85,47.44,27.79,47.13,26.57,46.73,25.38,46.29,23.79,45.63,23.32,45.38,22.92,45.08,22.8,45.08,22.32,45.4,21.92,45.57,21.59,45.66,21.41,45.66,21.22,45.61,21.1,45.55,20.9,45.41,20.66,45.33,20.19,45.07,19.91,44.83,19.66,44.55,19.47,44.25,19.32,43.92,19.22,43.57,19.19,43.28,18.26,41.58,18.17,41.49,18.02,41.4,15.17,40.46,14.93,40.33,14.82,40.23,14.74,40.12,13.14,37.52,13.07,37.45,12.94,37.39,12.6,37.39,12.39,37.32,9.58,35.45,9.28,35.3,9.04,35.22,8.62,35.15,7.31,35.21,7.19,35.19,6.5,34.84,5.96,34.52,5.33,34.07,5.16,33.92,5.1,33.98,4.96,34.06,4.68,34.18,4.52,34.22,4.21,34.22,3.91,34.13,3.63,33.98,3.41,33.76,3.26,33.48,3.21,33.34,3.16,33.03,3.21,32.71,3.26,32.57,3.41,32.3,3.52,32.18,3.63,32.07,3.91,31.92,4.05,31.87,4.36,31.83,4.68,31.87,4.82,31.92,5.1,32.07,5.21,32.18,5.32,32.3],[[5.06,33.12,5.06,32.93,5.01,32.76,4.92,32.6,4.86,32.53,4.79,32.47,4.63,32.38,4.46,32.33,4.27,32.33,4.1,32.38,4.01,32.42,3.87,32.53,3.81,32.6,3.72,32.76,3.66,33.03,3.72,33.29,3.76,33.38,3.87,33.52,4.01,33.63,4.1,33.67,4.36,33.73,4.63,33.67,4.79,33.58,4.86,33.52,4.97,33.38]]]],f:[[[0,0,100,0,100,100,0,100],[[5.52,32.71,5.47,32.57,5.32,32.3,5.21,32.18,5.1,32.07,4.82,31.92,4.68,31.87,4.36,31.83,4.05,31.87,3.91,31.92,3.63,32.07,3.52,32.18,3.41,32.3,3.26,32.57,3.21,32.71,3.16,33.03,3.21,33.34,3.26,33.48,3.41,33.76,3.63,33.98,3.91,34.13,4.21,34.22,4.52,34.22,4.68,34.18,4.96,34.06,5.1,33.98,5.16,33.92,5.33,34.07,5.96,34.52,6.5,34.84,7.19,35.19,7.31,35.21,8.62,35.15,9.04,35.22,9.28,35.3,9.58,35.45,12.39,37.32,12.6,37.39,12.94,37.39,13.07,37.45,13.14,37.52,14.74,40.12,14.82,40.23,14.93,40.33,15.17,40.46,18.02,41.4,18.17,41.49,18.26,41.58,19.19,43.28,19.22,43.57,19.32,43.92,19.47,44.25,19.66,44.55,19.91,44.83,20.19,45.07,20.66,45.33,20.9,45.41,21.1,45.55,21.22,45.61,21.41,45.66,21.59,45.66,21.92,45.57,22.32,45.4,22.8,45.08,22.92,45.08,23.32,45.38,23.79,45.63,25.38,46.29,26.57,46.73,27.79,47.13,28.85,47.44,29.45,47.6,30.21,47.75,30.99,47.85,31.67,47.89,32.9,47.93,33.92,47.94,35.01,48.25,35.3,48.29,35.43,48.29,35.71,48.25,35.93,48.18,36.12,48.09,36.44,47.99,36.78,47.94,37.18,47.95,37.82,48.01,38.87,48.15,39.91,48.35,40.84,48.57,41.13,48.68,41.49,48.85,41.84,49.07,42.47,49.52,43.12,49.95,44.59,50.89,45.13,51.18,45.5,51.34,45.89,51.48,46.29,51.59,46.68,51.67,47.28,51.74,50.45,51.75,50.89,51.82,51.25,51.95,51.33,52,51.46,52.13,51.52,52.23,51.74,52.73,51.9,53.03,52.17,53.47,52.46,53.88,52.9,54.41,54.85,56.51,56.22,57.82,56.41,58.04,56.55,58.26,56.66,58.56,56.71,58.93,56.76,59.12,56.86,59.34,56.98,59.49,57.15,59.64,57.27,59.71,57.47,59.79,57.66,59.82,58.07,59.82,58.27,59.89,58.39,59.97,58.81,60.36,59.13,60.61,59.41,60.76,59.63,60.82,59.8,60.93,59.86,61.02,60.01,61.51,60.23,61.87,60.47,62.11,60.63,62.22,60.84,62.33,61.05,62.4,61.09,62.43,61.62,63.79,61.74,63.95,61.92,64.06,62.01,64.09,62.19,64.09,62.35,64.04,62.68,63.78,62.81,63.72,62.99,63.67,63.77,63.67,64.04,63.65,64.27,63.6,64.43,63.53,64.57,63.44,64.76,63.27,64.89,63.1,64.99,63.04,65.09,63.01,65.66,63,65.74,63.03,65.85,63.11,66.08,63.17,66.28,63.15,66.43,63.08,66.51,63.07,66.57,63.09,66.76,63.27,66.9,63.35,67.04,63.4,67.18,63.43,67.39,63.43,67.6,63.38,67.69,63.34,67.75,63.36,67.78,63.4,67.95,63.51,68.09,63.57,68.29,63.61,68.42,63.61,68.66,63.56,68.98,63.41,69.13,63.36,69.47,63.29,69.89,63.29,70.1,63.33,70.28,63.33,70.42,63.3,70.52,63.26,70.67,63.16,70.77,63.06,70.88,62.85,70.94,62.79,71,62.77,73.48,62.88,73.87,62.82,74.11,62.73,74.25,62.73,74.34,62.77,74.59,62.97,74.88,63.09,75.07,63.12,75.5,63.09,75.62,63.12,75.75,63.2,76.18,63.67,76.39,63.82,76.5,63.87,76.86,63.97,77.27,64.03,77.72,64.03,78.01,64,78.42,63.91,78.83,63.76,79.75,63.24,79.91,63.1,80.12,62.8,80.23,62.78,83.39,63.76,84.26,63.84,90.65,66.33,92.73,66.41,92.83,66.44,92.95,66.51,93.19,66.55,93.31,66.53,93.44,66.48,93.59,66.37,93.7,66.22,93.78,66.21,94.66,66.55,94.84,66.09,93.85,65.71,93.65,65.71,93.49,65.77,93.37,65.85,93.21,66.04,93.17,66.05,92.98,65.96,92.76,65.91,90.8,65.85,84.41,63.36,84.34,63.34,83.51,63.27,80.41,62.31,80.26,62.28,80.07,62.29,79.85,62.38,79.68,62.53,79.56,62.74,79.45,62.84,78.52,63.35,78.17,63.46,77.68,63.53,77.2,63.52,76.95,63.48,76.7,63.41,76.53,63.31,76.04,62.79,75.82,62.66,75.51,62.59,75.36,62.59,75.22,62.62,75.04,62.61,74.91,62.57,74.76,62.47,74.68,62.39,74.43,62.26,74.29,62.23,74.07,62.23,73.9,62.27,73.76,62.33,73.49,62.38,71.05,62.27,70.91,62.28,70.7,62.35,70.55,62.46,70.46,62.57,70.35,62.78,70.28,62.82,70.14,62.83,69.73,62.78,69.3,62.81,68.89,62.91,68.41,63.11,68.32,63.11,68.18,63.07,67.99,62.92,67.79,62.85,67.69,62.84,67.54,62.86,67.39,62.92,67.23,62.93,67.08,62.88,66.92,62.73,66.78,62.64,66.61,62.58,66.36,62.58,66.1,62.67,65.92,62.56,65.7,62.5,65.06,62.51,64.9,62.54,64.69,62.63,64.51,62.77,64.31,63.01,64.17,63.1,64.01,63.15,63.89,63.16,63.06,63.16,62.84,63.19,62.69,63.23,62.5,63.31,62.24,63.48,62.13,63.59,62.09,63.59,61.53,62.19,61.44,62.07,61.35,62,61.25,61.94,61.03,61.87,60.9,61.8,60.62,61.56,60.44,61.24,60.33,60.84,60.25,60.7,60.12,60.55,59.93,60.41,59.48,60.24,59.16,60,58.9,59.78,58.76,59.63,58.56,59.48,58.33,59.37,58.22,59.34,58.03,59.31,57.71,59.32,57.6,59.3,57.44,59.23,57.35,59.15,57.23,58.96,57.2,58.85,57.18,58.6,57.07,58.2,56.92,57.89,56.77,57.68,56.66,57.55,55.34,56.29,54.6,55.51,53.06,53.83,52.86,53.58,52.5,53.06,52.26,52.65,51.98,52.04,51.86,51.83,51.67,51.63,51.47,51.5,51.17,51.38,51.02,51.34,50.86,51.3,50.48,51.25,47.5,51.25,47.13,51.23,46.58,51.14,46.04,51,45.35,50.73,44.85,50.46,43.55,49.64,41.93,48.53,41.63,48.36,41.21,48.17,40.88,48.06,39.81,47.82,38.52,47.59,37.87,47.51,37,47.44,36.74,47.44,36.34,47.5,36.09,47.57,35.69,47.74,35.51,47.78,35.31,47.79,35.03,47.74,34.97,47.71,33.96,47.44,32.91,47.43,31.7,47.39,31.03,47.35,30.44,47.28,29.71,47.14,29.13,47,27.94,46.65,26.74,46.26,25.27,45.71,23.99,45.17,23.64,44.99,23.45,44.86,23.28,44.71,23.02,44.59,22.89,44.57,22.74,44.58,22.59,44.63,22.51,44.67,22.24,44.87,21.86,45.06,21.56,45.16,21.42,45.15,21.19,45,20.72,44.8,20.47,44.65,20.36,44.57,20.16,44.37,19.98,44.14,19.79,43.75,19.69,43.34,19.68,43.19,19.65,43.09,18.68,41.31,18.61,41.22,18.49,41.1,18.33,40.99,18.22,40.94,15.26,39.95,15.16,39.85,13.53,37.2,13.37,37.05,13.2,36.95,13.09,36.91,12.99,36.89,12.7,36.9,12.59,36.86,9.92,35.07,9.47,34.84,9.06,34.71,8.66,34.65,8.34,34.65,7.34,34.71,6.61,34.33,5.87,33.85,5.45,33.52,5.52,33.34,5.56,33.03]]],[[5.06,32.93,5.06,33.12,4.97,33.38,4.86,33.52,4.79,33.58,4.63,33.67,4.36,33.73,4.1,33.67,4.01,33.63,3.87,33.52,3.76,33.38,3.72,33.29,3.66,33.03,3.72,32.76,3.81,32.6,3.87,32.53,4.01,32.42,4.1,32.38,4.27,32.33,4.46,32.33,4.63,32.38,4.79,32.47,4.86,32.53,4.92,32.6,5.01,32.76],[]]]},"NEW YORK":{p:[[[5.56,49.53,5.57,49.69,5.53,50,5.48,50.15,5.41,50.29,5.22,50.54,4.97,50.73,4.83,50.8,4.53,50.88,4.37,50.89,4.21,50.88,3.91,50.8,3.77,50.73,3.52,50.54,3.33,50.29,3.26,50.15,3.21,50,3.17,49.69,3.21,49.38,3.33,49.09,3.52,48.84,3.64,48.74,3.91,48.58,4.21,48.5,4.37,48.49,4.53,48.5,4.83,48.58,4.97,48.65,5.16,48.78,11.39,44.07,11.76,43.83,12.29,43.56,12.85,43.35,13.06,43.3,17.62,43.15,17.94,43.11,18.24,43.03,18.71,42.8,18.91,42.79,19.01,42.82,19.17,42.94,19.21,43,19.27,43.17,19.54,45.81,21.55,46.35,28.05,45.43,35.2,44.39,36.83,44.23,38.45,44.15,39.54,44.13,40.63,44.14,41.71,44.18,43.87,44.36,43.96,44.39,44.04,44.45,44.3,44.77,49.11,38.76,49.21,38.68,49.34,38.67,49.46,38.72,52.34,40.97,52.42,41.06,52.89,42.2,53.42,43.59,53.74,44.53,53.83,44.84,53.84,44.94,54.42,45.07,55.01,45.16,55.41,45.2,56,45.22,56.8,45.18,57.58,45.07,58.16,44.95,58.93,44.74,59.94,44.38,60.09,44.37,60.26,44.41,60.41,44.49,60.49,44.56,62.2,46.77,62.64,46.42,62.74,46.37,62.85,46.37,62.95,46.42,65.15,48.19,66.83,48.72,66.94,48.79,67,48.9,67,49.03,66.89,49.44,68.57,49.89,69.17,47.47,69.27,47.33,70.59,46.43,70.72,46.39,70.81,46.39,70.97,46.46,71.05,46.55,71.1,46.72,71.18,54.44,71.2,54.46,88.86,54.77,89.29,54.72,89.72,54.6,90.27,54.34,90.57,54.16,90.73,54.11,90.86,54.09,91.69,54.09,91.77,54.1,91.89,54.15,91.94,54.18,92.04,54.29,92.1,54.45,92.1,54.8,92.54,54.8,92.69,54.85,92.8,54.95,92.86,55.04,92.94,55.34,93.47,55.38,94.09,55.46,94.56,55.54,94.69,55.59,94.86,55.73,94.94,55.85,94.99,56.01,95,56.25,94.95,56.46,94.86,56.62,94.71,56.75,94.53,56.82,94.26,56.82,93.46,56.61,93.41,56.61,93.35,56.65,93.33,56.68,93.19,58.6,93.13,58.74,93.04,58.84,92.92,58.91,92.82,58.93,88.91,58.86,88.73,59.15,88.63,59.23,88.54,59.27,88.45,59.29,87.8,59.29,87.66,59.25,87.58,59.2,87.47,59.08,87.33,58.84,80.06,58.71,79.95,58.86,79.84,58.93,79.75,58.96,78.86,58.96,78.35,59.54,78.18,59.65,78.12,59.67,77.88,59.71,77.73,59.69,77.51,59.63,77.35,59.63,77.22,59.66,77.07,59.73,76.87,59.79,76.58,59.83,76.37,59.83,76.06,59.77,75.78,59.66,75.54,59.52,75.45,59.53,75.32,59.62,75.17,59.69,75.05,59.71,74.84,59.7,74.74,59.67,74.58,59.57,74.38,59.34,74.18,59.24,74.07,59.22,73.91,59.23,73.75,59.29,73.51,59.48,73.38,59.56,73.2,59.65,73.05,59.7,72.7,59.76,72.35,59.74,72.01,59.64,71.68,59.45,71.42,59.2,71.26,58.98,71,58.98,71,60.83,71.94,60.83,72.82,60.65,72.92,61.14,72.02,61.33,70.84,61.33,70.74,61.3,70.67,61.26,70.56,61.14,70.5,60.95,70.5,58.86,70.52,58.76,70.6,58.62,70.67,58.55,70.84,58.48,71.39,58.48,71.52,58.53,71.63,58.62,71.81,58.89,71.98,59.05,72.19,59.17,72.55,59.26,72.67,59.26,72.91,59.22,73.02,59.18,73.13,59.13,73.48,58.87,73.7,58.77,73.91,58.72,74.13,58.72,74.34,58.76,74.54,58.85,74.69,58.95,74.92,59.2,74.95,59.21,75.03,59.21,75.15,59.12,75.27,59.06,75.37,59.03,75.58,59.02,75.69,59.04,75.83,59.1,76.01,59.21,76.2,59.29,76.41,59.33,76.55,59.33,76.76,59.3,77.11,59.17,77.33,59.13,77.57,59.13,77.89,59.21,77.96,59.2,78.03,59.16,78.52,58.58,78.68,58.48,78.76,58.46,79.63,58.46,79.68,58.38,79.8,58.27,80,58.21,87.43,58.34,87.58,58.39,87.68,58.47,87.88,58.79,88.37,58.79,88.5,58.56,88.57,58.48,88.69,58.4,88.84,58.36,92.7,58.43,92.83,56.64,92.87,56.48,92.95,56.35,93.02,56.27,93.15,56.18,93.24,56.14,93.39,56.11,93.55,56.12,94.43,56.33,94.49,56.28,94.5,56.11,94.47,56.04,94.32,56,93.62,55.9,92.77,55.83,92.66,55.79,92.56,55.71,92.5,55.62,92.42,55.3,91.93,55.29,91.81,55.24,91.72,55.17,91.66,55.09,91.61,54.97,91.6,54.59,90.83,54.6,90.3,54.89,89.75,55.12,89.39,55.21,88.88,55.27,71.19,54.96,71.04,54.93,70.93,54.88,70.8,54.77,70.74,54.67,70.68,54.5,70.6,47.03,69.63,47.69,69.02,50.16,68.97,50.24,68.82,50.37,68.67,50.42,68.54,50.42,68.36,50.35,66.52,49.86,66.41,49.8,66.34,49.69,66.34,49.56,66.45,49.13,64.95,48.66,62.79,46.93,62.31,47.32,62.19,47.37,62.06,47.35,61.96,47.28,60.09,44.88,60.03,44.87,59.47,45.09,58.88,45.28,58.08,45.48,57.06,45.65,56.43,45.71,55.79,45.72,54.95,45.66,54.12,45.52,53.51,45.36,53.38,45.27,53.33,45.12,53.33,44.88,53.03,43.99,52.61,42.85,51.99,41.32,49.34,39.27,44.49,45.33,44.37,45.41,44.22,45.41,44.1,45.33,43.72,44.85,43.28,44.8,41.68,44.68,40.08,44.63,38.47,44.65,36.87,44.73,35.27,44.89,21.57,46.86,21.47,46.85,19.24,46.24,19.12,46.16,19.06,46.03,18.78,43.32,18.53,43.45,18.29,43.54,18.1,43.59,17.78,43.64,13.11,43.8,12.88,43.87,12.37,44.08,12.13,44.2,11.67,44.48,11.25,44.82,5.46,49.18],[[5.07,49.78,5.07,49.6,5.02,49.42,4.93,49.26,4.87,49.19,4.8,49.13,4.64,49.04,4.46,48.99,4.28,48.99,4.1,49.04,4.02,49.08,3.88,49.19,3.72,49.42,3.67,49.69,3.72,49.96,3.88,50.18,4.02,50.29,4.1,50.33,4.37,50.39,4.64,50.33,4.8,50.24,4.87,50.18,4.98,50.04]]]],f:[[[0,0,100,0,100,100,0,100],[[5.57,49.69,5.56,49.53,5.46,49.18,11.25,44.82,11.67,44.48,12.13,44.2,12.37,44.08,12.88,43.87,13.11,43.8,17.78,43.64,18.1,43.59,18.29,43.54,18.53,43.45,18.78,43.32,19.06,46.03,19.12,46.16,19.24,46.24,21.47,46.85,21.57,46.86,35.27,44.89,36.87,44.73,38.47,44.65,40.08,44.63,41.68,44.68,43.28,44.8,43.72,44.85,44.1,45.33,44.22,45.41,44.37,45.41,44.49,45.33,49.34,39.27,51.99,41.32,52.61,42.85,53.03,43.99,53.33,44.88,53.33,45.12,53.38,45.27,53.51,45.36,54.12,45.52,54.95,45.66,55.79,45.72,56.43,45.71,57.06,45.65,58.08,45.48,58.88,45.28,59.47,45.09,60.03,44.87,60.09,44.88,61.96,47.28,62.06,47.35,62.19,47.37,62.31,47.32,62.79,46.93,64.95,48.66,66.45,49.13,66.34,49.56,66.34,49.69,66.41,49.8,66.52,49.86,68.36,50.35,68.54,50.42,68.67,50.42,68.82,50.37,68.97,50.24,69.02,50.16,69.63,47.69,70.6,47.03,70.68,54.5,70.74,54.67,70.8,54.77,70.93,54.88,71.04,54.93,71.19,54.96,88.88,55.27,89.39,55.21,89.75,55.12,90.3,54.89,90.83,54.6,91.6,54.59,91.61,54.97,91.66,55.09,91.72,55.17,91.81,55.24,91.93,55.29,92.42,55.3,92.5,55.62,92.56,55.71,92.66,55.79,92.77,55.83,93.62,55.9,94.32,56,94.47,56.04,94.5,56.11,94.49,56.28,94.43,56.33,93.55,56.12,93.39,56.11,93.24,56.14,93.15,56.18,93.02,56.27,92.95,56.35,92.87,56.48,92.83,56.64,92.7,58.43,88.84,58.36,88.69,58.4,88.57,58.48,88.5,58.56,88.37,58.79,87.88,58.79,87.68,58.47,87.58,58.39,87.43,58.34,80,58.21,79.8,58.27,79.68,58.38,79.63,58.46,78.76,58.46,78.68,58.48,78.52,58.58,78.03,59.16,77.96,59.2,77.89,59.21,77.57,59.13,77.33,59.13,77.11,59.17,76.76,59.3,76.55,59.33,76.41,59.33,76.2,59.29,76.01,59.21,75.83,59.1,75.69,59.04,75.58,59.02,75.37,59.03,75.27,59.06,75.15,59.12,75.03,59.21,74.95,59.21,74.92,59.2,74.69,58.95,74.54,58.85,74.34,58.76,74.13,58.72,73.91,58.72,73.7,58.77,73.48,58.87,73.13,59.13,73.02,59.18,72.91,59.22,72.67,59.26,72.55,59.26,72.19,59.17,71.98,59.05,71.81,58.89,71.63,58.62,71.52,58.53,71.39,58.48,70.84,58.48,70.67,58.55,70.6,58.62,70.52,58.76,70.5,58.86,70.5,60.95,70.56,61.14,70.67,61.26,70.74,61.3,70.84,61.33,72.02,61.33,72.92,61.14,72.82,60.65,71.94,60.83,71,60.83,71,58.98,71.26,58.98,71.42,59.2,71.68,59.45,72.01,59.64,72.35,59.74,72.7,59.76,73.05,59.7,73.2,59.65,73.38,59.56,73.51,59.48,73.75,59.29,73.91,59.23,74.07,59.22,74.18,59.24,74.38,59.34,74.58,59.57,74.74,59.67,74.84,59.7,75.05,59.71,75.17,59.69,75.32,59.62,75.45,59.53,75.54,59.52,75.78,59.66,76.06,59.77,76.37,59.83,76.58,59.83,76.87,59.79,77.07,59.73,77.22,59.66,77.35,59.63,77.51,59.63,77.73,59.69,77.88,59.71,78.12,59.67,78.18,59.65,78.35,59.54,78.86,58.96,79.75,58.96,79.84,58.93,79.95,58.86,80.06,58.71,87.33,58.84,87.47,59.08,87.58,59.2,87.66,59.25,87.8,59.29,88.45,59.29,88.54,59.27,88.63,59.23,88.73,59.15,88.91,58.86,92.82,58.93,92.92,58.91,93.04,58.84,93.13,58.74,93.19,58.6,93.33,56.68,93.35,56.65,93.41,56.61,93.46,56.61,94.26,56.82,94.53,56.82,94.71,56.75,94.86,56.62,94.95,56.46,95,56.25,94.99,56.01,94.94,55.85,94.86,55.73,94.69,55.59,94.56,55.54,94.09,55.46,93.47,55.38,92.94,55.34,92.86,55.04,92.8,54.95,92.69,54.85,92.54,54.8,92.1,54.8,92.1,54.45,92.04,54.29,91.94,54.18,91.89,54.15,91.77,54.1,91.69,54.09,90.86,54.09,90.73,54.11,90.57,54.16,90.27,54.34,89.72,54.6,89.29,54.72,88.86,54.77,71.2,54.46,71.18,54.44,71.1,46.72,71.05,46.55,70.97,46.46,70.81,46.39,70.72,46.39,70.59,46.43,69.27,47.33,69.17,47.47,68.57,49.89,66.89,49.44,67,49.03,67,48.9,66.94,48.79,66.83,48.72,65.15,48.19,62.95,46.42,62.85,46.37,62.74,46.37,62.64,46.42,62.2,46.77,60.49,44.56,60.41,44.49,60.26,44.41,60.09,44.37,59.94,44.38,58.93,44.74,58.16,44.95,57.58,45.07,56.8,45.18,56,45.22,55.41,45.2,55.01,45.16,54.42,45.07,53.84,44.94,53.83,44.84,53.74,44.53,53.42,43.59,52.89,42.2,52.42,41.06,52.34,40.97,49.46,38.72,49.34,38.67,49.21,38.68,49.11,38.76,44.3,44.77,44.04,44.45,43.96,44.39,43.87,44.36,41.71,44.18,40.63,44.14,39.54,44.13,38.45,44.15,36.83,44.23,35.2,44.39,28.05,45.43,21.55,46.35,19.54,45.81,19.27,43.17,19.21,43,19.17,42.94,19.01,42.82,18.91,42.79,18.71,42.8,18.24,43.03,17.94,43.11,17.62,43.15,13.06,43.3,12.85,43.35,12.29,43.56,11.76,43.83,11.39,44.07,5.16,48.78,4.97,48.65,4.83,48.58,4.53,48.5,4.37,48.49,4.21,48.5,3.91,48.58,3.64,48.74,3.52,48.84,3.33,49.09,3.21,49.38,3.17,49.69,3.21,50,3.26,50.15,3.33,50.29,3.52,50.54,3.77,50.73,3.91,50.8,4.21,50.88,4.37,50.89,4.53,50.88,4.83,50.8,4.97,50.73,5.22,50.54,5.41,50.29,5.48,50.15,5.53,50]]],[[5.07,49.6,5.07,49.78,4.98,50.04,4.87,50.18,4.8,50.24,4.64,50.33,4.37,50.39,4.1,50.33,4.02,50.29,3.88,50.18,3.72,49.96,3.67,49.69,3.72,49.42,3.88,49.19,4.02,49.08,4.1,49.04,4.28,48.99,4.46,48.99,4.64,49.04,4.8,49.13,4.87,49.19,4.93,49.26,5.02,49.42],[]]]},LONDON:{p:[[[68.67,34.8,68.75,35.1,68.76,35.26,68.73,35.56,72.6,37.51,73.45,38.17,75.29,38.09,75.39,38.11,75.48,38.16,75.85,38.51,76.51,39.05,77.07,39.45,77.59,39.78,79.47,39.9,80.98,40.07,81.55,40.18,82.49,40.44,82.68,40.53,82.82,40.66,82.91,40.78,82.99,40.99,83.01,41.3,83.05,41.44,83.14,41.57,83.33,41.7,83.67,41.76,83.83,41.84,84.18,41.84,84.26,41.78,84.35,41.75,85.26,41.72,85.87,41.73,86.77,41.79,86.94,41.88,88.64,43.77,90.68,45.23,91.16,45.22,92.01,45.29,92.84,45.46,93.38,45.63,93.9,45.84,94.16,45.96,94.65,46.23,94.88,46.38,94.98,46.5,94.99,46.65,94.41,49.03,94.19,49.6,93.87,50.17,93.83,50.56,93.77,50.7,93.62,50.78,92.46,50.98,92.36,50.97,92.27,50.93,92.01,50.75,91.73,50.61,91.2,50.45,90.94,50.41,90.68,50.42,90.44,50.47,90.15,50.44,90.01,50.39,89.39,50,88.2,50,88.05,50.09,87.84,50.18,87.47,50.28,87.1,50.3,86.73,50.25,86.39,50.13,85.87,49.87,85.47,49.63,85.09,49.37,84.83,49.16,83.95,48.59,82.8,47.95,81.84,47.5,81.36,47.3,80.87,47.11,80.25,46.92,79.74,46.79,78.64,46.58,78.01,46.52,77.44,46.52,77.2,46.48,77.07,46.44,76.74,46.27,76.41,46,76.18,45.93,76.04,45.93,75.73,46.02,75.56,46.05,75.2,46.05,74.97,46,74.63,45.87,74.05,45.69,73.57,45.59,73.27,45.56,72.87,45.55,72.27,45.6,72.02,45.64,71.34,45.68,70.51,45.66,69.96,45.6,69.82,45.53,69.59,45.31,69.42,45.19,69.06,44.98,68.67,44.85,68.27,44.77,66.19,43.64,65.8,43.57,63.61,42.55,63.57,42.69,63.46,42.91,63.31,43.14,63.2,43.26,63.02,43.39,62.9,43.44,62.74,43.48,62.52,43.49,62.36,43.46,62.16,43.38,62.05,43.31,61.85,43.09,61.79,42.98,61.71,42.73,61.7,42.49,61.73,42.29,60.28,42.29,59.36,42.24,58.25,42.13,57.34,41.99,56.68,41.97,56.35,42.01,55.87,42.12,55.55,42.23,55.25,42.37,54.97,42.54,54.23,43.06,53.47,43.67,53.11,43.99,52.41,44.67,51.92,45.21,50.88,46.28,46.94,50.12,47.59,50.99,47.64,51.14,47.66,51.3,47.64,51.48,47.6,51.6,47.52,51.74,47.29,51.95,47.16,52.01,47.11,52.09,47.12,53.63,47.16,53.83,47.26,54.07,47.45,54.32,47.66,54.13,47.94,53.81,48.03,53.7,48.13,53.52,48.17,53.37,48.19,52.86,48.22,52.59,48.24,52.46,48.3,52.29,48.41,52.15,48.59,52.03,48.73,51.99,48.91,51.99,49.31,52.12,49.63,52.28,49.92,52.47,50.2,52.7,50.74,53.28,51.25,53.87,51.45,54.17,51.54,54.37,51.61,54.6,51.65,54.88,51.67,55.58,51.66,56,51.63,56.62,51.57,57.24,51.4,58.27,51.28,58.62,51.1,58.95,50.86,59.24,50.57,59.48,50.4,59.59,50.05,59.74,49.87,59.79,49.53,59.84,49.14,59.83,48.81,59.78,47.99,59.59,47.74,59.51,47.38,59.35,46.94,59.09,46.54,58.76,42.62,54.95,42.24,54.91,38.63,54.13,37.94,54.07,37.33,54.08,37.06,54.1,36.75,54.24,36.43,54.42,36.13,54.63,35.85,54.87,35.51,55.23,35.43,55.29,34.41,55.82,33.27,56.89,34.53,59.75,34.55,59.84,34.6,60.6,35.24,60.19,35.39,60.14,35.56,60.13,35.69,60.16,37.8,60.92,40.2,60.92,41.73,61.23,42.52,61.16,43.63,61.12,45.03,61.16,45.58,61.2,46.13,61.26,46.7,61.5,48.12,61.72,48.37,61.57,48.69,61.46,48.86,61.43,49.25,61.44,49.62,61.39,50.03,61.31,50.63,61.16,51.61,60.83,52.41,60.47,52.58,60.43,52.79,60.45,53.25,60.63,53.83,60.81,54.26,60.91,54.21,60.76,54.17,60.44,54.18,59.95,54.24,59.67,54.13,59.47,54.07,59.22,54.08,58.93,54.11,58.81,54.2,58.6,54.29,58.47,54.45,58.31,54.71,58.17,54.9,57.86,54.71,56.07,55.08,51.61,55.14,51.46,55.31,51.27,55.55,49.56,55.59,49.47,55.89,48.96,56.09,48.66,56.68,47.91,57.4,47.22,57.78,46.92,58.18,46.64,58.6,46.38,59.04,46.15,59.71,45.86,59.95,45.78,60.02,45.76,60.86,45.74,61.02,45.78,61.19,45.89,61.29,46.01,61.35,46.13,61.38,46.3,61.37,46.43,60.86,48.61,61.07,52.58,61.28,53.15,61.4,54.68,61.38,54.85,61.35,54.94,61.29,55.06,61.19,55.18,61.04,55.28,60.91,55.33,58.55,55.74,56.88,56.3,56.33,57.07,56.39,57.39,56.39,57.69,56.35,57.98,56.26,58.27,56.12,58.54,55.97,58.75,59.98,57.79,60.17,57.63,60.47,57.49,60.66,57.44,61.02,57.43,61.21,57.47,61.42,57.55,61.59,57.66,62.55,58.79,63.27,59.4,63.73,59.43,63.85,59.48,63.94,59.58,63.96,59.71,63.91,60.1,63.76,60.59,63.59,60.95,63.37,61.29,63.12,61.58,63.04,61.64,62.94,61.66,60.5,61.71,59.4,61.77,58.61,61.88,58.17,61.97,57.91,62.05,57.62,62.1,57.27,62.08,56.31,61.77,56.19,61.77,56.09,61.85,54.49,63.78,54.35,63.92,54.22,64.02,54.06,64.11,53.79,64.21,53.62,64.24,53.44,64.25,53.19,64.22,52.38,64.24,48.46,64.5,48.32,64.46,48.22,64.35,47.67,63.17,47.65,63.07,47.65,62.9,46.69,62.82,46.34,62.72,46.06,62.59,45.94,62.51,45.75,62.49,44.51,62.43,43.03,62.42,42.05,62.46,41.93,62.49,41.68,62.5,41.44,62.47,39.99,62.19,37.43,62.13,35.63,61.49,35.48,61.49,35.4,61.52,35.24,61.63,34.95,61.85,34.54,62.2,34.29,62.46,34.17,62.53,34.03,62.52,33.55,62.36,32.81,62.15,32.67,62.15,32.48,62.21,31.55,62.25,31.37,62.19,31.18,62.01,31.05,61.95,30.94,61.94,30.19,62.04,29.59,62.15,28.39,62.42,27.19,62.74,25.36,63.33,23.04,63.41,22.41,63.24,17.89,63.29,16.45,63.2,16.07,63.13,15.7,63.03,15.34,62.9,14.99,62.74,14.68,62.56,14.34,62.33,14.06,62.1,13.77,61.81,13.52,61.52,13.31,61.23,13.11,60.9,12.93,60.54,12.8,60.2,12.69,59.83,12.61,59.45,12.4,58.2,12.15,56.33,9.46,56.34,5.64,55.82,5.53,55.85,5.5,55.92,5.51,55.99,5.82,56.28,6.31,56.69,7.13,57.29,6.86,57.7,6.31,57.32,5.69,56.83,5.18,56.37,5.04,56.16,5.01,56.06,5,55.87,5.05,55.68,5.12,55.57,5.23,55.45,5.35,55.38,5.53,55.32,5.69,55.32,9.51,55.84,12.37,55.83,12.49,55.86,12.58,55.94,12.62,56.05,12.72,56.88,12.96,58.54,13.18,59.7,13.27,60.03,13.4,60.35,13.72,60.94,13.92,61.22,14.39,61.72,14.93,62.13,15.23,62.3,15.54,62.44,16.19,62.64,16.52,62.7,17.91,62.79,22.44,62.74,23.13,62.91,25.3,62.84,26.45,62.44,27.36,62.17,28.27,61.93,29.8,61.6,30.9,61.44,31.1,61.45,31.3,61.51,31.45,61.59,31.63,61.75,32.41,61.71,32.63,61.65,32.85,61.65,33.62,61.86,34.04,62,34.49,61.58,34.87,61.28,35.12,61.11,35.25,61.04,35.36,61.01,35.46,60.99,35.64,60.99,35.85,61.04,37.48,61.63,40.06,61.69,41.67,62,41.81,62,42.02,61.96,43.02,61.92,44.03,61.92,45.28,61.96,46.03,62.01,46.46,62.23,46.78,62.33,47.42,62.37,47.94,62.43,48.05,62.48,48.12,62.57,48.15,62.68,48.15,63.01,48.6,63.99,52.35,63.74,53.26,63.72,53.56,63.74,53.73,63.7,53.94,63.6,54.11,63.45,55.73,61.5,55.93,61.34,56.13,61.27,56.26,61.26,56.41,61.28,57.28,61.57,57.59,61.6,58.61,61.37,59.36,61.27,61.15,61.19,62.83,61.16,63.09,60.81,63.25,60.51,63.33,60.31,63.43,59.92,63.15,59.9,63,59.84,62.18,59.13,61.24,58.02,61.02,57.94,60.75,57.93,60.56,57.99,60.39,58.09,60.28,58.19,60.16,58.26,55.62,59.35,55.49,59.35,55.37,59.31,55.31,59.27,55.25,59.21,55.18,59.05,55.18,58.9,55.25,58.75,55.42,58.61,55.57,58.45,55.7,58.27,55.8,58.07,55.86,57.86,55.89,57.65,55.89,57.43,55.85,57.21,55.81,57.1,55.81,56.98,55.85,56.88,56.52,55.94,56.65,55.85,58.44,55.25,60.8,54.84,60.85,54.81,60.89,54.75,60.9,54.69,60.78,53.22,60.59,52.73,60.58,52.65,60.36,48.6,60.88,46.33,60.87,46.28,60.82,46.24,60.08,46.26,59.68,46.41,59.26,46.6,58.85,46.82,58.08,47.32,57.55,47.76,57.06,48.24,56.5,48.95,56.04,49.68,55.8,51.42,55.73,51.55,55.57,51.73,55.21,56.09,55.41,57.9,55.37,58.06,55.08,58.51,54.96,58.61,54.82,58.66,54.68,58.79,54.61,58.9,54.57,59.09,54.58,59.22,54.62,59.34,54.71,59.46,54.76,59.57,54.67,60.07,54.67,60.4,54.69,60.6,54.72,60.71,54.79,60.83,55,60.97,55.06,61.06,55.09,61.15,55.05,61.35,54.98,61.43,54.89,61.48,54.78,61.5,54.57,61.48,53.8,61.32,53.19,61.14,52.66,60.93,52.61,60.93,52.19,61.13,51.59,61.37,50.97,61.58,50.34,61.75,49.71,61.88,49.28,61.94,48.92,61.93,48.75,61.96,48.59,62.02,48.25,62.23,48.15,62.24,46.53,61.97,46.04,61.76,45.54,61.7,44.99,61.66,43.64,61.62,42.56,61.66,41.74,61.73,40.13,61.42,37.75,61.42,35.53,60.63,35.46,60.64,35.07,60.91,34.75,61.09,34.61,61.14,34.49,61.14,34.41,61.12,34.26,61.04,34.18,60.95,34.13,60.86,34.1,60.74,34.06,59.91,32.8,57.07,32.77,56.96,32.77,56.81,32.8,56.7,32.87,56.58,34.1,55.43,35.16,54.87,35.61,54.41,35.83,54.23,36.16,54,36.53,53.79,36.98,53.61,37.52,53.57,37.95,53.57,38.6,53.62,42.34,54.42,42.75,54.46,42.9,54.53,46.97,58.47,47.41,58.8,47.91,59.04,48.66,59.24,49.2,59.33,49.63,59.33,49.9,59.26,50.16,59.15,50.39,58.99,50.5,58.89,50.68,58.67,50.82,58.43,50.91,58.16,50.95,57.97,51.07,57.18,51.13,56.58,51.16,55.98,51.17,55.58,51.15,54.86,51.07,54.55,50.93,54.27,50.68,53.97,49.86,53.07,49.75,52.97,49.51,52.79,49.18,52.61,48.9,52.5,48.79,52.49,48.73,52.56,48.71,52.7,48.68,53,48.67,53.42,48.58,53.74,48.44,53.99,48.05,54.44,47.85,54.64,47.69,54.77,47.59,54.81,47.44,54.83,47.28,54.8,47.13,54.71,46.98,54.55,46.82,54.31,46.7,54.03,46.63,53.75,46.61,52.04,46.65,51.89,46.76,51.7,46.91,51.58,47.08,51.49,47.14,51.41,47.16,51.28,47.14,51.21,46.41,50.24,46.36,50.13,46.37,50.01,46.43,49.91,50.53,45.92,51.55,44.88,51.71,44.69,52.4,43.97,53.14,43.29,53.93,42.66,54.7,42.12,55.02,41.93,55.36,41.77,55.71,41.64,56.28,41.51,56.64,41.47,57.22,41.48,58.13,41.61,59.39,41.74,60.3,41.79,62,41.79,62.14,41.82,62.23,41.93,62.25,42.06,62.2,42.51,62.22,42.72,62.31,42.87,62.4,42.94,62.56,42.99,62.67,42.99,62.77,42.95,62.87,42.89,62.95,42.79,63.12,42.48,63.12,42.37,63.15,42.25,63.25,42.08,63.34,41.99,63.46,41.96,63.58,41.98,65.98,43.1,66.3,43.15,66.39,43.18,68.47,44.31,68.78,44.36,69.26,44.52,69.49,44.64,69.8,44.84,70,45,70.11,45.12,70.94,45.18,71.33,45.18,72.1,45.13,72.31,45.09,72.64,45.06,73.31,45.06,73.87,45.13,74.56,45.32,75.12,45.52,75.34,45.56,75.53,45.55,75.83,45.46,76,45.43,76.17,45.43,76.42,45.47,76.56,45.52,76.73,45.61,77.07,45.88,77.15,45.93,77.29,45.98,77.48,46.02,78.03,46.02,78.52,46.06,79.45,46.22,80.25,46.4,80.64,46.51,81.16,46.68,81.55,46.83,82.54,47.27,83.27,47.63,83.74,47.89,84.44,48.31,85.12,48.75,85.48,49.03,86.02,49.38,86.5,49.63,86.77,49.74,87.13,49.8,87.4,49.78,87.75,49.68,87.99,49.54,88.13,49.5,89.46,49.5,89.59,49.54,90.23,49.94,90.29,49.96,90.43,49.97,90.74,49.91,90.98,49.91,91.48,50,91.93,50.15,92.26,50.32,92.48,50.47,93.35,50.32,93.38,50.05,93.42,49.94,93.57,49.71,93.73,49.39,93.81,49.22,93.93,48.88,94.46,46.71,94.39,46.66,93.93,46.41,93.45,46.19,92.95,46.02,92.45,45.88,91.93,45.79,91.41,45.73,90.61,45.73,90.46,45.69,88.32,44.16,86.63,42.28,85.85,42.23,85.26,42.22,84.48,42.25,84.4,42.31,84.29,42.34,83.73,42.34,83.57,42.28,83.53,42.24,83.22,42.19,83.08,42.13,82.88,42.01,82.68,41.8,82.54,41.5,82.49,41.06,82.43,40.97,82.35,40.92,81.89,40.78,81.17,40.61,80.48,40.51,79.21,40.38,77.51,40.28,77.39,40.24,77.09,40.06,76.35,39.56,75.79,39.12,75.21,38.6,73.38,38.67,73.22,38.62,72.31,37.92,68.5,36.01,68.3,36.21,68.02,36.37,67.88,36.42,67.72,36.45,67.41,36.45,67.25,36.42,67.11,36.37,66.96,36.3,66.83,36.21,66.61,35.99,66.46,35.72,66.37,35.41,66.36,35.26,66.37,35.1,66.46,34.8,66.61,34.53,66.72,34.41,66.96,34.22,67.11,34.15,67.25,34.1,67.56,34.06,67.88,34.1,68.02,34.15,68.3,34.31,68.41,34.41,68.52,34.53],[[68.26,35.35,68.26,35.17,68.21,34.99,68.12,34.83,68.06,34.76,67.99,34.7,67.83,34.61,67.66,34.56,67.47,34.56,67.3,34.61,67.21,34.65,67.07,34.76,67.01,34.83,66.92,34.99,66.86,35.26,66.92,35.53,66.96,35.61,67.07,35.75,67.21,35.86,67.3,35.9,67.56,35.96,67.83,35.9,67.99,35.81,68.06,35.75,68.17,35.61]]]],f:[[[0,0,100,0,100,100,0,100],[[68.75,35.1,68.67,34.8,68.52,34.53,68.41,34.41,68.3,34.31,68.02,34.15,67.88,34.1,67.56,34.06,67.25,34.1,67.11,34.15,66.96,34.22,66.72,34.41,66.61,34.53,66.46,34.8,66.37,35.1,66.36,35.26,66.37,35.41,66.46,35.72,66.61,35.99,66.83,36.21,66.96,36.3,67.11,36.37,67.25,36.42,67.41,36.45,67.72,36.45,67.88,36.42,68.02,36.37,68.3,36.21,68.5,36.01,72.31,37.92,73.22,38.62,73.38,38.67,75.21,38.6,75.79,39.12,76.35,39.56,77.09,40.06,77.39,40.24,77.51,40.28,79.21,40.38,80.48,40.51,81.17,40.61,81.89,40.78,82.35,40.92,82.43,40.97,82.49,41.06,82.54,41.5,82.68,41.8,82.88,42.01,83.08,42.13,83.22,42.19,83.53,42.24,83.57,42.28,83.73,42.34,84.29,42.34,84.4,42.31,84.48,42.25,85.26,42.22,85.85,42.23,86.63,42.28,88.32,44.16,90.46,45.69,90.61,45.73,91.41,45.73,91.93,45.79,92.45,45.88,92.95,46.02,93.45,46.19,93.93,46.41,94.39,46.66,94.46,46.71,93.93,48.88,93.81,49.22,93.73,49.39,93.57,49.71,93.42,49.94,93.38,50.05,93.35,50.32,92.48,50.47,92.26,50.32,91.93,50.15,91.48,50,90.98,49.91,90.74,49.91,90.43,49.97,90.29,49.96,90.23,49.94,89.59,49.54,89.46,49.5,88.13,49.5,87.99,49.54,87.75,49.68,87.4,49.78,87.13,49.8,86.77,49.74,86.5,49.63,86.02,49.38,85.48,49.03,85.12,48.75,84.44,48.31,83.74,47.89,83.27,47.63,82.54,47.27,81.55,46.83,81.16,46.68,80.64,46.51,80.25,46.4,79.45,46.22,78.52,46.06,78.03,46.02,77.48,46.02,77.29,45.98,77.15,45.93,77.07,45.88,76.73,45.61,76.56,45.52,76.42,45.47,76.17,45.43,76,45.43,75.83,45.46,75.53,45.55,75.34,45.56,75.12,45.52,74.56,45.32,73.87,45.13,73.31,45.06,72.64,45.06,72.31,45.09,72.1,45.13,71.33,45.18,70.94,45.18,70.11,45.12,70,45,69.8,44.84,69.49,44.64,69.26,44.52,68.78,44.36,68.47,44.31,66.39,43.18,66.3,43.15,65.98,43.1,63.58,41.98,63.46,41.96,63.34,41.99,63.25,42.08,63.15,42.25,63.12,42.37,63.12,42.48,62.95,42.79,62.87,42.89,62.77,42.95,62.67,42.99,62.56,42.99,62.4,42.94,62.31,42.87,62.22,42.72,62.2,42.51,62.25,42.06,62.23,41.93,62.14,41.82,62,41.79,60.3,41.79,59.39,41.74,58.13,41.61,57.22,41.48,56.64,41.47,56.28,41.51,55.71,41.64,55.36,41.77,55.02,41.93,54.7,42.12,53.93,42.66,53.14,43.29,52.4,43.97,51.71,44.69,51.55,44.88,50.53,45.92,46.43,49.91,46.37,50.01,46.36,50.13,46.41,50.24,47.14,51.21,47.16,51.28,47.14,51.41,47.08,51.49,46.91,51.58,46.76,51.7,46.65,51.89,46.61,52.04,46.63,53.75,46.7,54.03,46.82,54.31,46.98,54.55,47.13,54.71,47.28,54.8,47.44,54.83,47.59,54.81,47.69,54.77,47.85,54.64,48.05,54.44,48.44,53.99,48.58,53.74,48.67,53.42,48.68,53,48.71,52.7,48.73,52.56,48.79,52.49,48.9,52.5,49.18,52.61,49.51,52.79,49.75,52.97,49.86,53.07,50.68,53.97,50.93,54.27,51.07,54.55,51.15,54.86,51.17,55.58,51.16,55.98,51.13,56.58,51.07,57.18,50.95,57.97,50.91,58.16,50.82,58.43,50.68,58.67,50.5,58.89,50.39,58.99,50.16,59.15,49.9,59.26,49.63,59.33,49.2,59.33,48.66,59.24,47.91,59.04,47.41,58.8,46.97,58.47,42.9,54.53,42.75,54.46,42.34,54.42,38.6,53.62,37.95,53.57,37.52,53.57,36.98,53.61,36.53,53.79,36.16,54,35.83,54.23,35.61,54.41,35.16,54.87,34.1,55.43,32.87,56.58,32.8,56.7,32.77,56.81,32.77,56.96,32.8,57.07,34.06,59.91,34.1,60.74,34.13,60.86,34.18,60.95,34.26,61.04,34.41,61.12,34.49,61.14,34.61,61.14,34.75,61.09,35.07,60.91,35.46,60.64,35.53,60.63,37.75,61.42,40.13,61.42,41.74,61.73,42.56,61.66,43.64,61.62,44.99,61.66,45.54,61.7,46.04,61.76,46.53,61.97,48.15,62.24,48.25,62.23,48.59,62.02,48.75,61.96,48.92,61.93,49.28,61.94,49.71,61.88,50.34,61.75,50.97,61.58,51.59,61.37,52.19,61.13,52.61,60.93,52.66,60.93,53.19,61.14,53.8,61.32,54.57,61.48,54.78,61.5,54.89,61.48,54.98,61.43,55.05,61.35,55.09,61.15,55.06,61.06,55,60.97,54.79,60.83,54.72,60.71,54.69,60.6,54.67,60.4,54.67,60.07,54.76,59.57,54.71,59.46,54.62,59.34,54.58,59.22,54.57,59.09,54.61,58.9,54.68,58.79,54.82,58.66,54.96,58.61,55.08,58.51,55.37,58.06,55.41,57.9,55.21,56.09,55.57,51.73,55.73,51.55,55.8,51.42,56.04,49.68,56.5,48.95,57.06,48.24,57.55,47.76,58.08,47.32,58.85,46.82,59.26,46.6,59.68,46.41,60.08,46.26,60.82,46.24,60.87,46.28,60.88,46.33,60.36,48.6,60.58,52.65,60.59,52.73,60.78,53.22,60.9,54.69,60.89,54.75,60.85,54.81,60.8,54.84,58.44,55.25,56.65,55.85,56.52,55.94,55.85,56.88,55.81,56.98,55.81,57.1,55.85,57.21,55.89,57.43,55.89,57.65,55.86,57.86,55.8,58.07,55.7,58.27,55.57,58.45,55.42,58.61,55.25,58.75,55.18,58.9,55.18,59.05,55.25,59.21,55.31,59.27,55.37,59.31,55.49,59.35,55.62,59.35,60.16,58.26,60.28,58.19,60.39,58.09,60.56,57.99,60.75,57.93,61.02,57.94,61.24,58.02,62.18,59.13,63,59.84,63.15,59.9,63.43,59.92,63.33,60.31,63.25,60.51,63.09,60.81,62.83,61.16,61.15,61.19,59.36,61.27,58.61,61.37,57.59,61.6,57.28,61.57,56.41,61.28,56.26,61.26,56.13,61.27,55.93,61.34,55.73,61.5,54.11,63.45,53.94,63.6,53.73,63.7,53.56,63.74,53.26,63.72,52.35,63.74,48.6,63.99,48.15,63.01,48.15,62.68,48.12,62.57,48.05,62.48,47.94,62.43,47.42,62.37,46.78,62.33,46.46,62.23,46.03,62.01,45.28,61.96,44.03,61.92,43.02,61.92,42.02,61.96,41.81,62,41.67,62,40.06,61.69,37.48,61.63,35.85,61.04,35.64,60.99,35.46,60.99,35.36,61.01,35.25,61.04,35.12,61.11,34.87,61.28,34.49,61.58,34.04,62,33.62,61.86,32.85,61.65,32.63,61.65,32.41,61.71,31.63,61.75,31.45,61.59,31.3,61.51,31.1,61.45,30.9,61.44,29.8,61.6,28.27,61.93,27.36,62.17,26.45,62.44,25.3,62.84,23.13,62.91,22.44,62.74,17.91,62.79,16.52,62.7,16.19,62.64,15.54,62.44,15.23,62.3,14.93,62.13,14.39,61.72,13.92,61.22,13.72,60.94,13.4,60.35,13.27,60.03,13.18,59.7,12.96,58.54,12.72,56.88,12.62,56.05,12.58,55.94,12.49,55.86,12.37,55.83,9.51,55.84,5.69,55.32,5.53,55.32,5.35,55.38,5.23,55.45,5.12,55.57,5.05,55.68,5,55.87,5.01,56.06,5.04,56.16,5.18,56.37,5.69,56.83,6.31,57.32,6.86,57.7,7.13,57.29,6.31,56.69,5.82,56.28,5.51,55.99,5.5,55.92,5.53,55.85,5.64,55.82,9.46,56.34,12.15,56.33,12.4,58.2,12.61,59.45,12.69,59.83,12.8,60.2,12.93,60.54,13.11,60.9,13.31,61.23,13.52,61.52,13.77,61.81,14.06,62.1,14.34,62.33,14.68,62.56,14.99,62.74,15.34,62.9,15.7,63.03,16.07,63.13,16.45,63.2,17.89,63.29,22.41,63.24,23.04,63.41,25.36,63.33,27.19,62.74,28.39,62.42,29.59,62.15,30.19,62.04,30.94,61.94,31.05,61.95,31.18,62.01,31.37,62.19,31.55,62.25,32.48,62.21,32.67,62.15,32.81,62.15,33.55,62.36,34.03,62.52,34.17,62.53,34.29,62.46,34.54,62.2,34.95,61.85,35.24,61.63,35.4,61.52,35.48,61.49,35.63,61.49,37.43,62.13,39.99,62.19,41.44,62.47,41.68,62.5,41.93,62.49,42.05,62.46,43.03,62.42,44.51,62.43,45.75,62.49,45.94,62.51,46.06,62.59,46.34,62.72,46.69,62.82,47.65,62.9,47.65,63.07,47.67,63.17,48.22,64.35,48.32,64.46,48.46,64.5,52.38,64.24,53.19,64.22,53.44,64.25,53.62,64.24,53.79,64.21,54.06,64.11,54.22,64.02,54.35,63.92,54.49,63.78,56.09,61.85,56.19,61.77,56.31,61.77,57.27,62.08,57.62,62.1,57.91,62.05,58.17,61.97,58.61,61.88,59.4,61.77,60.5,61.71,62.94,61.66,63.04,61.64,63.12,61.58,63.37,61.29,63.59,60.95,63.76,60.59,63.91,60.1,63.96,59.71,63.94,59.58,63.85,59.48,63.73,59.43,63.27,59.4,62.55,58.79,61.59,57.66,61.42,57.55,61.21,57.47,61.02,57.43,60.66,57.44,60.47,57.49,60.17,57.63,59.98,57.79,55.97,58.75,56.12,58.54,56.26,58.27,56.35,57.98,56.39,57.69,56.39,57.39,56.33,57.07,56.88,56.3,58.55,55.74,60.91,55.33,61.04,55.28,61.19,55.18,61.29,55.06,61.35,54.94,61.38,54.85,61.4,54.68,61.28,53.15,61.07,52.58,60.86,48.61,61.37,46.43,61.38,46.3,61.35,46.13,61.29,46.01,61.19,45.89,61.02,45.78,60.86,45.74,60.02,45.76,59.95,45.78,59.71,45.86,59.04,46.15,58.6,46.38,58.18,46.64,57.78,46.92,57.4,47.22,56.68,47.91,56.09,48.66,55.89,48.96,55.59,49.47,55.55,49.56,55.31,51.27,55.14,51.46,55.08,51.61,54.71,56.07,54.9,57.86,54.71,58.17,54.45,58.31,54.29,58.47,54.2,58.6,54.11,58.81,54.08,58.93,54.07,59.22,54.13,59.47,54.24,59.67,54.18,59.95,54.17,60.44,54.21,60.76,54.26,60.91,53.83,60.81,53.25,60.63,52.79,60.45,52.58,60.43,52.41,60.47,51.61,60.83,50.63,61.16,50.03,61.31,49.62,61.39,49.25,61.44,48.86,61.43,48.69,61.46,48.37,61.57,48.12,61.72,46.7,61.5,46.13,61.26,45.58,61.2,45.03,61.16,43.63,61.12,42.52,61.16,41.73,61.23,40.2,60.92,37.8,60.92,35.69,60.16,35.56,60.13,35.39,60.14,35.24,60.19,34.6,60.6,34.55,59.84,34.53,59.75,33.27,56.89,34.41,55.82,35.43,55.29,35.51,55.23,35.85,54.87,36.13,54.63,36.43,54.42,36.75,54.24,37.06,54.1,37.33,54.08,37.94,54.07,38.63,54.13,42.24,54.91,42.62,54.95,46.54,58.76,46.94,59.09,47.38,59.35,47.74,59.51,47.99,59.59,48.81,59.78,49.14,59.83,49.53,59.84,49.87,59.79,50.05,59.74,50.4,59.59,50.57,59.48,50.86,59.24,51.1,58.95,51.28,58.62,51.4,58.27,51.57,57.24,51.63,56.62,51.66,56,51.67,55.58,51.65,54.88,51.61,54.6,51.54,54.37,51.45,54.17,51.25,53.87,50.74,53.28,50.2,52.7,49.92,52.47,49.63,52.28,49.31,52.12,48.91,51.99,48.73,51.99,48.59,52.03,48.41,52.15,48.3,52.29,48.24,52.46,48.22,52.59,48.19,52.86,48.17,53.37,48.13,53.52,48.03,53.7,47.94,53.81,47.66,54.13,47.45,54.32,47.26,54.07,47.16,53.83,47.12,53.63,47.11,52.09,47.16,52.01,47.29,51.95,47.52,51.74,47.6,51.6,47.64,51.48,47.66,51.3,47.64,51.14,47.59,50.99,46.94,50.12,50.88,46.28,51.92,45.21,52.41,44.67,53.11,43.99,53.47,43.67,54.23,43.06,54.97,42.54,55.25,42.37,55.55,42.23,55.87,42.12,56.35,42.01,56.68,41.97,57.34,41.99,58.25,42.13,59.36,42.24,60.28,42.29,61.73,42.29,61.7,42.49,61.71,42.73,61.79,42.98,61.85,43.09,62.05,43.31,62.16,43.38,62.36,43.46,62.52,43.49,62.74,43.48,62.9,43.44,63.02,43.39,63.2,43.26,63.31,43.14,63.46,42.91,63.57,42.69,63.61,42.55,65.8,43.57,66.19,43.64,68.27,44.77,68.67,44.85,69.06,44.98,69.42,45.19,69.59,45.31,69.82,45.53,69.96,45.6,70.51,45.66,71.34,45.68,72.02,45.64,72.27,45.6,72.87,45.55,73.27,45.56,73.57,45.59,74.05,45.69,74.63,45.87,74.97,46,75.2,46.05,75.56,46.05,75.73,46.02,76.04,45.93,76.18,45.93,76.41,46,76.74,46.27,77.07,46.44,77.2,46.48,77.44,46.52,78.01,46.52,78.64,46.58,79.74,46.79,80.25,46.92,80.87,47.11,81.36,47.3,81.84,47.5,82.8,47.95,83.95,48.59,84.83,49.16,85.09,49.37,85.47,49.63,85.87,49.87,86.39,50.13,86.73,50.25,87.1,50.3,87.47,50.28,87.84,50.18,88.05,50.09,88.2,50,89.39,50,90.01,50.39,90.15,50.44,90.44,50.47,90.68,50.42,90.94,50.41,91.2,50.45,91.73,50.61,92.01,50.75,92.27,50.93,92.36,50.97,92.46,50.98,93.62,50.78,93.77,50.7,93.83,50.56,93.87,50.17,94.19,49.6,94.41,49.03,94.99,46.65,94.98,46.5,94.88,46.38,94.65,46.23,94.16,45.96,93.9,45.84,93.38,45.63,92.84,45.46,92.01,45.29,91.16,45.22,90.68,45.23,88.64,43.77,86.94,41.88,86.77,41.79,85.87,41.73,85.26,41.72,84.35,41.75,84.26,41.78,84.18,41.84,83.83,41.84,83.67,41.76,83.33,41.7,83.14,41.57,83.05,41.44,83.01,41.3,82.99,40.99,82.91,40.78,82.82,40.66,82.68,40.53,82.49,40.44,81.55,40.18,80.98,40.07,79.47,39.9,77.59,39.78,77.07,39.45,76.51,39.05,75.85,38.51,75.48,38.16,75.39,38.11,75.29,38.09,73.45,38.17,72.6,37.51,68.73,35.56,68.76,35.26]]],[[68.26,35.17,68.26,35.35,68.17,35.61,68.06,35.75,67.99,35.81,67.83,35.9,67.56,35.96,67.3,35.9,67.21,35.86,67.07,35.75,66.96,35.61,66.92,35.53,66.86,35.26,66.92,34.99,67.01,34.83,67.07,34.76,67.21,34.65,67.3,34.61,67.47,34.56,67.66,34.56,67.83,34.61,67.99,34.7,68.06,34.76,68.12,34.83,68.21,34.99],[]]]},SYDNEY:{p:[[[78.35,19.17,78.43,19.07,78.46,18.96,78.45,18.84,78.4,18.74,78.3,18.66,78.19,18.62,78.07,18.63,77.97,18.69,78.58,18.17,78.93,17.82,78.99,17.72,79.01,17.61,78.99,17.49,78.93,17.39,78.64,17.09,78.28,16.64,78.04,16.28,77.76,15.76,76.7,14.3,76.76,14.35,76.87,14.39,76.98,14.39,77.09,14.34,77.17,14.27,77.22,14.17,77.23,14.03,77.34,13.93,77.39,13.81,77.38,13.68,77.32,13.56,77.21,13.48,77.13,13.46,77.55,13.44,77.96,13.38,78.37,13.28,78.78,13.14,78.96,13.06,79.33,12.87,81.62,11.4,81.7,11.33,81.65,11.43,81.63,11.55,81.66,11.67,81.74,11.76,81.84,11.82,82.01,11.84,82.09,11.93,82.19,11.99,82.3,12,82.41,11.97,82.51,11.9,82.57,11.8,82.59,11.69,82.56,12.19,82.49,12.5,82.5,12.39,82.46,12.28,82.39,12.2,82.29,12.14,82.18,12.12,82.07,12.15,81.96,12.23,81.91,12.17,81.8,12.1,81.66,12.09,81.54,12.14,79.7,13.32,79.21,13.58,79.03,13.66,78.51,13.84,78.15,13.93,77.77,13.99,77.65,14.03,77.55,14.12,77.5,14.24,77.5,14.36,77.56,14.48,78.21,15.39,78.45,15.84,78.81,16.39,79.23,16.88,79.38,16.99,79.51,17.01,79.63,16.98,79.74,16.88,79.96,16.6,80.36,16.01,80.64,15.55,81.04,14.78,81.09,14.92,81.18,15.01,81.3,15.06,81.43,15.05,81.55,14.99,81.63,14.89,81.31,15.52,81.03,16.02,80.73,16.5,80.41,16.96,79.87,17.64,79.92,17.54,79.94,17.43,79.92,17.32,79.86,17.23,79.77,17.16,79.66,17.13,79.52,17.15,79.45,17.13,79.33,17.14,79.22,17.19,79.14,17.28,79.1,17.39,79.1,17.51,79.13,17.57,79.13,17.73,79.18,17.83,79.25,17.91,79.35,17.96,79.47,17.97,79.57,17.94,79.66,17.87,79.3,18.26],[]],[[55.55,30.54,55.48,30.65,55.77,29.92,56.11,28.98,56.72,27.08,56.99,26.12,57.23,25.15,57.38,24.69,57.69,23.53,57.89,22.59,58.08,21.41,58.14,20.93,58.22,19.97,58.24,19.44,58.26,19.3,58.32,19.15,58.7,18.78,58.77,18.77,58.83,18.81,58.85,18.85,58.84,19.12,58.73,20.48,58.51,22.12,58.32,23.15,58.04,24.31,57.86,24.91,57.85,25.02,57.88,25.14,57.95,25.23,58.05,25.29,58.17,25.31,58.33,25.27,58.23,25.31,58.14,25.41,58.09,25.53,58.1,25.7,58.16,25.82,58.26,25.89,58.38,25.92,58.48,25.92,58.41,25.95,58.31,26.05,58.26,26.13,57.7,27.9,56.91,30.12,56.9,30.24,56.93,30.36,57,30.45,57.11,30.52,57.23,30.53,57.53,30.51,58.51,30.39,59.26,30.26,59.36,30.22,59.45,30.14,59.5,30.04,59.51,29.93,59.49,29.83,59.06,28.86,59.04,28.75,59.04,28.55,59.07,28.44,59.14,28.29,59.22,28.18,59.31,28.1,60.25,27.42,60.36,27.29,60.45,27.09,61.09,18.82,61.08,18.7,61.01,18.59,60.91,18.52,60.79,18.49,60.66,18.52,60.14,18.74,60.03,18.75,59.87,18.71,59.75,18.63,59.44,18.21,59.42,18.18,59.43,18.06,59.47,18.01,59.53,17.98,65.39,15.66,65.56,15.57,65.79,15.38,65.91,15.22,66.01,15.03,66.07,14.84,66.09,14.67,66.09,14.45,65.75,12.45,65.75,12.07,65.8,11.7,65.9,11.34,66.05,11,66.63,10.12,67.21,9.3,67.83,8.51,68.71,7.48,69.17,6.99,69.91,6.25,70.18,6.02,70.48,5.8,70.79,5.61,71.11,5.45,71.46,5.3,71.79,5.19,72.15,5.1,72.51,5.04,72.87,5.01,73.25,5,73.61,5.02,73.97,5.07,74.68,5.25,75.28,5.49,75.92,5.83,76.41,6.15,77.32,6.88,77.93,7.28,78.57,7.64,79.35,8.02,80.25,8.55,80.6,8.79,81.1,9.17,81.73,9.71,81.8,9.79,81.7,9.72,81.59,9.69,81.47,9.71,81.37,9.77,81.3,9.86,81.27,9.98,81.28,10.09,81.34,10.2,81.02,9.83,80.76,9.58,80.35,9.24,79.91,8.93,78.92,8.44,77.54,7.67,76.89,7.23,76.4,6.82,76.04,6.57,75.93,6.52,75.81,6.52,75.7,6.57,75.61,6.66,75.57,6.77,75.57,6.96,75.55,7.02,74.47,8.98,74.09,9.78,73.85,10.38,73.63,11,72.6,14.55,72.61,14.44,72.58,14.33,72.51,14.24,72.42,14.18,72.3,14.16,72.19,14.18,72.1,14.24,72.04,14.31,72.46,13.25,72.64,12.7,72.9,11.77,73.05,11.11,73.22,10.56,73.45,10.03,74.01,8.95,75.19,6.8,75.27,6.73,75.42,6.66,75.5,6.57,75.54,6.45,75.53,6.33,75.47,6.22,75.37,6.14,75.07,5.99,74.71,5.84,74.34,5.73,73.99,5.65,73.61,5.59,73.22,5.57,72.81,5.58,72.43,5.62,72.07,5.69,71.68,5.8,71.31,5.94,70.97,6.1,70.65,6.28,70.33,6.5,70.03,6.74,69.14,7.61,68.38,8.45,67.84,9.11,67.18,10.03,66.88,10.51,66.72,10.73,66.47,11.2,66.37,11.46,66.26,11.86,66.19,12.38,66.21,12.71,66.44,14.26,66.44,14.6,66.38,15.02,66.31,15.26,66.24,15.41,66.11,15.6,65.88,15.83,65.61,16,61.69,17.48,61.59,17.54,61.52,17.63,61.49,17.74,61.5,17.85,61.56,17.97,61.56,18.03,60.83,27.35,60.79,27.44,60.7,27.55,59.52,28.41,59.43,28.61,59.44,28.8,59.9,29.84,59.96,29.93,60.06,29.99,60.17,30.02,60.36,29.98,61.05,29.74,62.41,29.21,64.07,28.46,65.41,27.77,65.49,27.78,65.57,27.84,65.58,27.92,65.55,27.99,65.51,28.03,65.25,28.18,64.13,28.78,62.41,29.59,60.94,30.18,59.8,30.5,59.22,30.63,58.35,30.79,57.18,30.94,56.25,31,56.1,31.04,56,31.1,56.06,31.03,56.1,30.93,56.11,30.82,56.08,30.71,56.01,30.57,55.91,30.49,55.79,30.46,55.66,30.47],[]],[[72.48,20.04,72.55,19.93,72.56,19.81,72.54,19.71,72.62,19.81,72.84,19.91,73.08,19.98,73.59,20.08,74.1,20.13,74.89,20.1,75.4,20.01,75.89,19.87,76.14,19.78,76.77,19.47,76.72,19.52,76.66,19.63,76.65,19.75,76.68,19.86,76.75,19.95,76.85,20.01,76.97,20.03,77.08,20,76.52,20.24,75.91,20.43,75.28,20.55,74.65,20.61,73.94,20.59,73.56,20.55,72.83,20.38,72.46,20.25,72.14,20.11,72.26,20.13,72.38,20.11],[]],[[71.6,16.07,71.68,16.21,71.79,16.28,71.91,16.3,72.04,16.27,72.14,16.19,72.2,16.07,72.12,16.36,72.04,16.83,72.01,17.56,72.07,18.26,72.17,18.73,72.3,19.16,72.24,19.05,72.14,18.98,72.01,18.95,71.89,18.98,71.78,19.05,71.71,19.2,71.57,19.23,71.47,19.29,71.41,19.38,71.38,19.49,71.39,19.6,71.44,19.7,71.53,19.78,71.15,19.52,70.85,19.28,70.57,19.02,70.31,18.74,69.85,18.13,69.66,17.82,69.51,17.53,69.58,17.62,69.68,17.68,69.79,17.7,69.9,17.68,70,17.62,70.06,17.53,70.1,17.41,70.24,17.67,70.49,18.05,70.89,18.52,71.08,18.68,71.21,18.7,71.33,18.67,71.44,18.58,71.49,18.47,71.5,18.34,71.43,17.65,71.43,17.24,71.48,16.65],[]],[[47.93,54,47.84,54.09,47.93,53.93,48.01,53.69,48.03,53.57,48.03,53.69,48.08,53.8,48.16,53.88,48.27,53.93,48.38,53.93,48.6,53.84,48.69,53.76,48.74,53.64,48.74,53.52,48.69,53.41,48.6,53.32,48.5,53.25,48.38,53.21,48.26,53.22,48.15,53.28,48.07,53.37,48.04,53.49,48.04,53.29,47.14,44.64,47.19,44.55,52.91,39.41,52.98,39.3,53.01,39.16,53,38.6,53.02,38.21,53.09,37.63,53.16,37.25,53.23,36.99,53.35,36.23,53.47,35.67,53.61,35.13,53.78,34.59,54.12,33.7,54.89,32.08,55.41,30.83,55.39,30.95,55.41,31.06,55.48,31.16,55.58,31.23,55.69,31.25,55.81,31.23,55.87,31.2,55.76,31.37,55.44,32.15,55.1,32.91,54.84,33.4,54.54,34.07,54.17,35.11,54.02,35.65,53.86,36.37,53.75,37.1,53.61,37.73,53.55,38.2,53.52,38.66,53.53,39.43,53.48,39.56,53.4,39.66,47.79,44.71,47.71,44.83,47.69,44.97,48.53,53.03,48.56,53.14,48.63,53.22,48.72,53.28,48.82,53.31,49.13,53.32,49.27,53.35,49.41,53.4,49.58,53.5,50.25,54.16,50.83,54.64,51.28,54.96,51.76,55.26,52.09,55.43,52.52,55.69,53.06,56.09,53.68,56.67,54.01,57.06,54.43,57.61,55.99,59.71,57.21,61.41,58.99,63.98,59.12,64.13,59.44,64.4,59.97,64.71,60.16,64.89,60.31,65.09,60.43,65.32,60.5,65.55,60.53,65.79,60.52,66.06,60.44,66.42,60.35,66.71,60.22,67.05,60.11,67.27,60.1,67.44,60.35,69.56,60.33,69.7,60.27,69.89,60.19,70.04,60.08,70.17,59.97,70.26,59.8,70.35,59.64,70.4,59.5,70.42,59.33,70.41,59.16,70.37,59.01,70.3,58.87,70.2,58.76,70.08,58.66,69.93,58.59,69.75,58.57,69.61,58.53,68.39,57.84,65.04,57.79,64.92,52.82,58.01,52.55,57.7,52.26,57.41,51.85,57.06,51.3,56.67,50.87,56.42,50.39,56.11,49.94,55.78,49.64,55.55,49.22,55.18,48.89,54.86,48.8,54.8,48.7,54.77,48.22,54.73,48.35,54.72,48.46,54.65,48.53,54.54,48.55,54.41,48.52,54.29,48.29,54,48.17,53.95,48.05,53.94],[[58.57,64.7,58.48,64.79,58.43,64.9,58.43,65.03,58.91,67.37,58.96,67.49,59.06,67.57,59.18,67.61,59.3,67.61,59.41,67.55,59.49,67.45,59.56,67.1,59.81,66.51,59.94,66.06,59.96,65.85,59.94,65.7,59.86,65.46,59.78,65.33,59.58,65.14,59.23,64.95,58.93,64.73,58.82,64.67,58.69,64.66]]],[[58.56,25.89,58.64,25.84,58.71,25.76,58.75,25.65,58.75,25.53,58.77,25.64,58.73,25.78,58.64,25.86],[]],[[58.74,25.48,58.74,25.49,58.73,25.46],[]],[[17.44,56.81,17.42,55.88,18.36,54.76,18.45,54.68,18.6,54.6,18.77,54.55,19.02,54.56,19.11,54.58,19.25,54.65,19.4,54.77,19.49,54.89,19.56,55.05,19.59,55.31,19.55,55.5,19.46,55.67,18.97,56.25,18.92,56.35,18.9,56.51,18.92,56.62,18.99,56.71,19.08,56.77,23.41,58.84,23.52,58.91,23.75,59.13,23.82,59.23,23.9,59.4,23.94,59.52,23.97,59.71,23.95,60.1,23.98,60.19,24.04,60.28,24.48,60.68,24.58,60.74,24.69,60.75,24.8,60.73,24.9,60.66,24.96,60.57,25.14,60.19,25.24,60.03,25.38,59.86,25.61,59.65,26.65,58.88,26.72,58.8,26.94,58.14,27.16,57.66,27.46,57.17,27.81,56.71,27.98,56.56,28.25,56.37,28.68,56.19,29.33,56.02,29.46,55.93,29.55,55.8,29.57,55.72,29.57,55.47,29.55,55.36,29.5,55.26,29.41,55.19,27.61,54.24,27.49,54.12,27.36,53.92,27.31,53.81,27.26,53.58,27.27,53.33,27.34,53.1,28.83,49.98,28.94,49.8,29.26,49.4,29.56,49.12,29.72,49,30.08,48.79,30.26,48.71,30.55,48.6,30.83,48.53,30.94,48.48,31.02,48.38,31.06,48.27,31.16,47.77,31.35,47.27,32.73,44.41,32.95,44.14,33.12,44.01,33.44,43.87,33.76,43.81,34.09,43.8,34.42,43.85,34.98,44.16,34.88,44.12,34.77,44.13,34.67,44.17,34.59,44.25,34.54,44.35,34.53,44.46,34.54,44.55,34.6,44.71,34.59,44.82,34.65,44.94,34.74,45.02,34.86,45.06,34.99,45.05,35.1,44.99,35.18,44.88,33.69,48.16,33.67,48.27,33.68,48.37,33.73,48.47,33.81,48.55,34.34,48.7,34.82,48.88,35.21,49.09,35.66,49.43,35.97,49.76,36.16,50.03,36.38,50.43,36.61,51.01,36.82,51.64,36.98,52.29,37.09,52.95,37.15,53.61,37.15,53.76,36.82,57.39,36.82,58.03,36.84,58.34,36.9,58.81,37.07,59.58,37.33,60.32,38.34,62.64,39.53,65.67,41.41,70.56,42.06,72.01,42.64,73.22,42.76,73.39,42.86,73.45,42.97,73.47,43.08,73.44,43.17,73.38,43.57,72.76,43.66,72.57,43.76,72.24,43.8,71.89,43.78,71.54,43.01,67.32,43.06,67.43,43.15,67.52,43.26,67.57,43.38,67.57,43.5,67.51,43.66,67.32,43.73,67.22,43.75,67.1,43.72,66.98,43.65,66.88,43.55,66.81,43.43,66.79,44.92,66.71,45.03,66.68,45.13,66.61,45.19,66.5,45.21,66.39,45.13,64.48,45.16,64.6,45.23,64.7,45.34,64.76,45.46,64.78,45.58,64.74,45.68,64.67,45.7,64.62,45.78,64.57,45.86,64.48,45.9,64.36,45.89,64.24,45.84,64.13,45.74,64.05,45.62,64.01,47.57,64.2,47.68,64.19,47.78,64.15,47.85,64.07,47.9,63.97,47.9,63.86,46.85,54.78,46.9,54.73,47.14,54.67,47.39,54.55,47.59,54.4,47.74,54.24,47.7,54.33,47.69,54.45,47.73,54.56,47.8,54.66,47.91,54.71,48.14,54.73,48.02,54.74,47.9,54.8,47.84,54.86,47.6,54.99,47.5,55.07,47.44,55.18,47.43,55.31,48.45,64.1,49.07,69.64,49.08,69.87,49.11,70.03,49.22,70.34,49.39,70.63,49.82,71.15,50.45,71.79,50.69,72.14,50.82,72.44,50.89,72.55,50.98,72.62,51.32,72.72,51.47,72.81,51.63,72.96,51.75,73.14,51.83,73.37,51.84,73.58,51.82,73.76,51.75,73.96,51.61,74.16,51.45,74.3,51.29,74.39,51.05,74.45,50.84,74.45,50.66,74.41,50.47,74.33,50.3,74.2,50.15,74,50.07,73.81,50.03,73.63,50.04,73.38,50.09,73.21,50.29,72.89,50.31,72.78,50.29,72.66,50.24,72.53,50.12,72.31,49.99,72.14,49.46,71.62,48.9,70.94,48.75,70.7,48.66,70.51,48.55,70.17,48.5,69.88,48.49,69.66,47.98,65.07,47.93,64.93,47.83,64.84,47.7,64.79,46.06,64.64,45.94,64.65,45.82,64.72,45.75,64.83,45.73,64.96,45.79,66.53,45.72,66.79,45.58,67.01,45.42,67.15,45.12,67.27,43.95,67.34,43.83,67.38,43.73,67.46,43.67,67.57,43.67,67.7,44.35,71.45,44.38,71.82,44.34,72.27,44.28,72.54,44.15,72.88,44.03,73.12,43.82,73.42,43.71,73.65,43.64,73.96,43.64,74.12,43.61,74.01,43.53,73.92,43.42,73.86,43.3,73.85,43.18,73.89,43.06,74.01,43,73.97,42.88,73.94,42.75,73.96,42.64,74.03,42.57,74.14,42.56,74.26,42.59,74.39,41.91,73.04,40.88,70.78,39,65.88,37.81,62.86,36.77,60.47,36.59,59.98,36.45,59.49,36.35,59,36.28,58.49,36.24,57.98,36.24,57.46,36.57,53.75,36.57,53.54,36.51,52.99,36.42,52.44,36.24,51.72,36.06,51.19,35.82,50.6,35.6,50.23,35.33,49.92,35.13,49.77,35,49.75,34.88,49.79,34.78,49.88,34.73,50,34.73,50.13,35.62,54.07,35.58,53.96,35.5,53.88,35.4,53.84,35.29,53.83,35.18,53.86,35.09,53.93,34.96,54.2,34.97,54.33,35.04,54.45,35.14,54.52,35.27,54.55,35.39,54.53,34.56,54.9,34.46,54.96,34.4,55.06,34.37,55.17,34.39,55.28,34.62,55.97,34.67,56.27,34.68,56.47,34.12,63.78,34.05,64.37,33.99,64.71,33.75,65.65,33.73,65.8,33.55,69.07,33.59,69.2,33.65,69.29,33.82,69.42,34.46,69.64,34.85,69.72,34.99,69.77,35.08,69.83,35.14,69.9,35.21,70.01,35.28,70.2,35.21,70.12,35.1,70.06,34.98,70.05,34.87,70.08,34.77,70.16,34.7,70.33,34.57,70.44,34.52,70.55,34.52,70.67,34.56,70.79,34.65,70.87,34.73,70.91,34.42,70.9,34.29,70.92,34.13,70.96,33.88,71.07,33.69,71.21,33.6,71.31,33.44,71.53,33.37,71.68,33.31,71.91,33.29,72.17,33.36,72.55,33.52,73.04,33.59,73.58,33.58,73.81,33.5,74.48,33.51,74.97,33.62,75.2,33.79,75.34,33.97,75.4,34.14,75.4,34.23,75.38,34.38,75.32,34.69,75.13,34.78,75.06,35.13,74.69,35.34,74.52,35.52,74.41,36.08,74.14,36.38,73.97,36.73,73.73,36.94,73.56,37.16,73.42,37.53,73.29,37.78,73.26,38.41,73.27,38.91,73.34,39.29,73.47,39.48,73.56,39.75,73.72,39.99,73.9,42.06,75.82,42.32,76.11,42.49,76.38,42.63,76.74,42.75,77.28,42.81,77.39,42.97,77.56,43.25,77.65,43.38,77.64,43.73,77.5,43.89,77.41,43.98,77.33,44.03,77.23,44.04,77.11,44.01,76.99,43.08,75.31,43.15,75.41,43.26,75.46,43.38,75.47,43.5,75.44,43.59,75.36,43.66,75.18,43.74,75.17,43.85,75.11,43.93,75.01,43.96,74.88,43.94,74.76,43.87,74.66,43.79,74.59,43.74,74.49,43.86,74.59,43.97,74.62,44.32,74.64,44.54,74.68,44.8,74.79,45.03,74.96,45.15,75.08,45.28,75.27,45.36,75.46,45.44,75.79,45.46,76.22,45.44,76.42,45.37,76.74,45.28,76.95,44.98,77.37,44.97,77.49,45,77.62,46.01,79.51,47.27,81.97,47.91,83.05,48.1,83.41,48.4,84.17,48.55,84.77,48.63,85.38,48.65,85.99,48.63,86.4,48.57,86.81,48.44,87.4,48.31,87.79,47.52,89.88,46.76,92.28,46.68,92.64,46.6,92.89,46.5,93.13,46.34,93.44,46.05,93.87,45.13,94.85,44.93,94.96,44.75,95,44.56,94.99,44.38,94.93,44.22,94.82,43.89,94.46,43.79,94.24,43.77,94.06,43.82,93.82,43.88,93.71,44.69,92.85,44.89,92.56,45.03,92.27,45.05,92.17,45.04,91.61,45.12,91.17,45.25,90.84,45.67,90,45.81,89.6,45.89,89.26,46.03,88.32,46.2,87.44,46.29,86.72,46.29,86.48,46.25,86.38,46.18,86.31,46.31,86.39,46.34,86.46,46.43,86.55,46.55,86.6,46.68,86.59,46.79,86.54,46.88,86.44,46.89,86.4,47,86.34,46.92,86.44,46.88,86.57,46.8,87.34,46.69,88.01,46.6,88.42,46.46,89.3,46.46,89.45,46.5,89.55,46.58,89.63,46.68,89.68,46.79,89.69,46.9,89.66,46.99,89.59,47.05,89.49,47.83,87.42,47.93,87.07,48.03,86.53,48.07,85.98,48.07,85.61,48.04,85.24,47.9,84.52,47.66,83.84,47.5,83.5,46.81,82.33,46.53,81.81,45.44,79.66,44.58,78.04,44.5,77.95,44.39,77.89,44.27,77.88,44.16,77.91,43.69,78.15,43.42,78.22,43.26,78.23,42.92,78.17,42.68,78.06,42.47,77.89,42.27,77.62,42.2,77.45,42.03,76.77,41.93,76.56,41.73,76.3,39.56,74.29,39.23,74.08,38.98,73.97,38.76,73.9,38.27,73.84,37.74,73.84,37.59,73.87,37.43,73.93,37.3,74.01,36.89,74.33,36.67,74.47,36.34,74.66,35.86,74.88,35.65,75.01,35.44,75.19,35.23,75.43,34.96,75.65,34.71,75.8,34.43,75.92,34.25,75.97,33.99,75.98,33.82,75.96,33.65,75.91,33.5,75.84,33.29,75.69,33.16,75.55,33.07,75.42,32.97,75.18,32.92,74.92,32.92,74.53,32.96,74.06,33.01,73.75,33.01,73.51,32.99,73.32,32.78,72.61,32.72,72.31,32.72,72.04,32.75,71.77,32.81,71.53,32.86,71.41,33.06,71.05,33.33,70.76,33.76,70.46,33.82,70.36,33.84,70.24,33.82,70.13,33.75,70.03,33.53,69.92,33.31,69.77,33.13,69.56,33.02,69.32,32.97,69.06,33.15,65.79,33.21,65.42,33.33,65.02,33.44,64.52,33.53,63.87,34.1,56.46,34.07,56.15,33.78,55.28,33.77,55.03,33.83,54.8,34,54.56,34.16,54.44,34.8,54.16,34.89,54.1,34.95,54.02,34.98,53.91,34.97,53.81,34.19,50.37,34.15,50.27,34.08,50.19,33.99,50.14,33.12,49.85,32.92,49.72,32.81,49.6,32.76,49.51,32.72,49.37,32.69,49.12,32.62,49.03,32.52,48.96,32.34,48.93,31.9,48.95,31.79,48.98,31.7,49.05,31.64,49.14,31.62,49.25,31.61,53.06,31.57,53.51,31.5,53.84,31.39,54.17,31.07,54.77,30.99,54.87,30.94,54.97,30.92,55.07,30.93,54.78,30.88,54.67,30.79,54.59,30.67,54.55,30.55,54.56,30.44,54.61,30.57,54.48,30.89,53.86,30.95,53.66,31.02,53.26,31.03,49.48,31.01,49.37,30.95,49.27,30.85,49.2,30.74,49.17,30.55,49.21,30.3,49.33,30.05,49.48,29.82,49.66,29.52,49.98,29.28,50.37,27.86,53.35,27.84,53.42,27.84,53.56,27.91,53.72,28.02,53.81,29.69,54.69,29.85,54.75,29.74,54.75,29.63,54.79,29.54,54.88,29.49,54.99,29.49,55.11,29.57,55.28,29.69,55.39,29.8,55.44,29.92,55.43,30.03,55.38,30.2,55.23,30.21,55.19,30.23,55.22,30.37,55.29,30.19,55.37,30.1,55.48,30.07,55.61,30.07,55.88,30.1,56.01,30.18,56.12,30.3,56.18,30.38,56.19,30.47,56.29,30.57,56.34,30.69,56.34,30.8,56.31,30.88,56.24,30.94,56.14,30.96,56.03,30.96,56.29,30.92,56.49,30.84,56.67,30.71,56.84,30.51,57,30.33,57.08,29.04,57.47,28.91,57.59,28.62,58.05,28.38,58.51,28.2,59,28.12,59.37,28.06,59.53,27.96,59.69,27.77,59.88,26.52,60.8,26.41,60.92,25.03,64.05,24.85,64.27,24.62,64.41,24.46,64.46,24.19,64.47,23.93,64.4,22.84,63.86,22.72,63.78,22.59,63.65,22.51,63.52,22.46,63.4,22.42,63.21,22.43,63.01,22.97,61.56,22.99,61.44,22.97,61.32,22.89,61.21,22.52,60.87,22.39,60.68,22.32,60.43,22.33,60.08,22.27,59.96,22.16,59.88,18.02,57.88,17.84,57.73,17.62,57.44,17.5,57.16,17.46,57],[[34.56,44.71,34.53,44.58,34.45,44.47,34.33,44.41,34.1,44.38,33.86,44.38,33.52,44.45,33.36,44.55,33.29,44.62,33.19,44.78,31.8,47.68,31.71,47.97,31.7,48.09,31.73,48.2,31.8,48.29,31.9,48.35,32.74,48.37,32.86,48.36,32.97,48.29,33.04,48.19,34.54,44.84]]],[[43.72,74.46,43.73,74.48,43.72,74.47],[]],[[43.27,66.8,43.14,66.84,43.05,66.92,42.99,67.04,42.98,67.16,42.96,67.04,42.99,66.94,43.03,66.88,43.1,66.83],[]],[[35.65,54.19,35.66,54.3,35.63,54.38,35.56,54.45,35.51,54.47,35.62,54.35],[]],[[35.65,54.19,35.64,54.14,35.65,54.17],[]],[[35.24,44.32,35.15,44.25,35.29,44.33,35.34,44.42,35.34,44.53,35.28,44.65,35.31,44.54,35.3,44.42],[]],[[30.92,55.08,30.94,55.46,30.91,55.34,30.86,55.27,30.91,55.19],[]]],f:[[[0,0,100,0,100,100,0,100],[[78.43,19.07,78.35,19.17,79.3,18.26,79.66,17.87,79.57,17.94,79.47,17.97,79.35,17.96,79.25,17.91,79.18,17.83,79.13,17.73,79.13,17.57,79.1,17.51,79.1,17.39,79.14,17.28,79.22,17.19,79.33,17.14,79.45,17.13,79.52,17.15,79.66,17.13,79.77,17.16,79.86,17.23,79.92,17.32,79.94,17.43,79.92,17.54,79.87,17.64,80.41,16.96,80.73,16.5,81.03,16.02,81.31,15.52,81.63,14.89,81.55,14.99,81.43,15.05,81.3,15.06,81.18,15.01,81.09,14.92,81.04,14.78,80.64,15.55,80.36,16.01,79.96,16.6,79.74,16.88,79.63,16.98,79.51,17.01,79.38,16.99,79.23,16.88,78.81,16.39,78.45,15.84,78.21,15.39,77.56,14.48,77.5,14.36,77.5,14.24,77.55,14.12,77.65,14.03,77.77,13.99,78.15,13.93,78.51,13.84,79.03,13.66,79.21,13.58,79.7,13.32,81.54,12.14,81.66,12.09,81.8,12.1,81.91,12.17,81.96,12.23,82.07,12.15,82.18,12.12,82.29,12.14,82.39,12.2,82.46,12.28,82.5,12.39,82.49,12.5,82.56,12.19,82.59,11.69,82.57,11.8,82.51,11.9,82.41,11.97,82.3,12,82.19,11.99,82.09,11.93,82.01,11.84,81.84,11.82,81.74,11.76,81.66,11.67,81.63,11.55,81.65,11.43,81.7,11.33,81.62,11.4,79.33,12.87,78.96,13.06,78.78,13.14,78.37,13.28,77.96,13.38,77.55,13.44,77.13,13.46,77.21,13.48,77.32,13.56,77.38,13.68,77.39,13.81,77.34,13.93,77.23,14.03,77.22,14.17,77.17,14.27,77.09,14.34,76.98,14.39,76.87,14.39,76.76,14.35,76.7,14.3,77.76,15.76,78.04,16.28,78.28,16.64,78.64,17.09,78.93,17.39,78.99,17.49,79.01,17.61,78.99,17.72,78.93,17.82,78.58,18.17,77.97,18.69,78.07,18.63,78.19,18.62,78.3,18.66,78.4,18.74,78.45,18.84,78.46,18.96],[55.48,30.65,55.55,30.54,55.66,30.47,55.79,30.46,55.91,30.49,56.01,30.57,56.08,30.71,56.11,30.82,56.1,30.93,56.06,31.03,56,31.1,56.1,31.04,56.25,31,57.18,30.94,58.35,30.79,59.22,30.63,59.8,30.5,60.94,30.18,62.41,29.59,64.13,28.78,65.25,28.18,65.51,28.03,65.55,27.99,65.58,27.92,65.57,27.84,65.49,27.78,65.41,27.77,64.07,28.46,62.41,29.21,61.05,29.74,60.36,29.98,60.17,30.02,60.06,29.99,59.96,29.93,59.9,29.84,59.44,28.8,59.43,28.61,59.52,28.41,60.7,27.55,60.79,27.44,60.83,27.35,61.56,18.03,61.56,17.97,61.5,17.85,61.49,17.74,61.52,17.63,61.59,17.54,61.69,17.48,65.61,16,65.88,15.83,66.11,15.6,66.24,15.41,66.31,15.26,66.38,15.02,66.44,14.6,66.44,14.26,66.21,12.71,66.19,12.38,66.26,11.86,66.37,11.46,66.47,11.2,66.72,10.73,66.88,10.51,67.18,10.03,67.84,9.11,68.38,8.45,69.14,7.61,70.03,6.74,70.33,6.5,70.65,6.28,70.97,6.1,71.31,5.94,71.68,5.8,72.07,5.69,72.43,5.62,72.81,5.58,73.22,5.57,73.61,5.59,73.99,5.65,74.34,5.73,74.71,5.84,75.07,5.99,75.37,6.14,75.47,6.22,75.53,6.33,75.54,6.45,75.5,6.57,75.42,6.66,75.27,6.73,75.19,6.8,74.01,8.95,73.45,10.03,73.22,10.56,73.05,11.11,72.9,11.77,72.64,12.7,72.46,13.25,72.04,14.31,72.1,14.24,72.19,14.18,72.3,14.16,72.42,14.18,72.51,14.24,72.58,14.33,72.61,14.44,72.6,14.55,73.63,11,73.85,10.38,74.09,9.78,74.47,8.98,75.55,7.02,75.57,6.96,75.57,6.77,75.61,6.66,75.7,6.57,75.81,6.52,75.93,6.52,76.04,6.57,76.4,6.82,76.89,7.23,77.54,7.67,78.92,8.44,79.91,8.93,80.35,9.24,80.76,9.58,81.02,9.83,81.34,10.2,81.28,10.09,81.27,9.98,81.3,9.86,81.37,9.77,81.47,9.71,81.59,9.69,81.7,9.72,81.8,9.79,81.73,9.71,81.1,9.17,80.6,8.79,80.25,8.55,79.35,8.02,78.57,7.64,77.93,7.28,77.32,6.88,76.41,6.15,75.92,5.83,75.28,5.49,74.68,5.25,73.97,5.07,73.61,5.02,73.25,5,72.87,5.01,72.51,5.04,72.15,5.1,71.79,5.19,71.46,5.3,71.11,5.45,70.79,5.61,70.48,5.8,70.18,6.02,69.91,6.25,69.17,6.99,68.71,7.48,67.83,8.51,67.21,9.3,66.63,10.12,66.05,11,65.9,11.34,65.8,11.7,65.75,12.07,65.75,12.45,66.09,14.45,66.09,14.67,66.07,14.84,66.01,15.03,65.91,15.22,65.79,15.38,65.56,15.57,65.39,15.66,59.53,17.98,59.47,18.01,59.43,18.06,59.42,18.18,59.44,18.21,59.75,18.63,59.87,18.71,60.03,18.75,60.14,18.74,60.66,18.52,60.79,18.49,60.91,18.52,61.01,18.59,61.08,18.7,61.09,18.82,60.45,27.09,60.36,27.29,60.25,27.42,59.31,28.1,59.22,28.18,59.14,28.29,59.07,28.44,59.04,28.55,59.04,28.75,59.06,28.86,59.49,29.83,59.51,29.93,59.5,30.04,59.45,30.14,59.36,30.22,59.26,30.26,58.51,30.39,57.53,30.51,57.23,30.53,57.11,30.52,57,30.45,56.93,30.36,56.9,30.24,56.91,30.12,57.7,27.9,58.26,26.13,58.31,26.05,58.41,25.95,58.48,25.92,58.38,25.92,58.26,25.89,58.16,25.82,58.1,25.7,58.09,25.53,58.14,25.41,58.23,25.31,58.33,25.27,58.17,25.31,58.05,25.29,57.95,25.23,57.88,25.14,57.85,25.02,57.86,24.91,58.04,24.31,58.32,23.15,58.51,22.12,58.73,20.48,58.84,19.12,58.85,18.85,58.83,18.81,58.77,18.77,58.7,18.78,58.32,19.15,58.26,19.3,58.24,19.44,58.22,19.97,58.14,20.93,58.08,21.41,57.89,22.59,57.69,23.53,57.38,24.69,57.23,25.15,56.99,26.12,56.72,27.08,56.11,28.98,55.77,29.92],[72.55,19.93,72.48,20.04,72.38,20.11,72.26,20.13,72.14,20.11,72.46,20.25,72.83,20.38,73.56,20.55,73.94,20.59,74.65,20.61,75.28,20.55,75.91,20.43,76.52,20.24,77.08,20,76.97,20.03,76.85,20.01,76.75,19.95,76.68,19.86,76.65,19.75,76.66,19.63,76.72,19.52,76.77,19.47,76.14,19.78,75.89,19.87,75.4,20.01,74.89,20.1,74.1,20.13,73.59,20.08,73.08,19.98,72.84,19.91,72.62,19.81,72.54,19.71,72.56,19.81],[71.68,16.21,71.6,16.07,71.48,16.65,71.43,17.24,71.43,17.65,71.5,18.34,71.49,18.47,71.44,18.58,71.33,18.67,71.21,18.7,71.08,18.68,70.89,18.52,70.49,18.05,70.24,17.67,70.1,17.41,70.06,17.53,70,17.62,69.9,17.68,69.79,17.7,69.68,17.68,69.58,17.62,69.51,17.53,69.66,17.82,69.85,18.13,70.31,18.74,70.57,19.02,70.85,19.28,71.15,19.52,71.53,19.78,71.44,19.7,71.39,19.6,71.38,19.49,71.41,19.38,71.47,19.29,71.57,19.23,71.71,19.2,71.78,19.05,71.89,18.98,72.01,18.95,72.14,18.98,72.24,19.05,72.3,19.16,72.17,18.73,72.07,18.26,72.01,17.56,72.04,16.83,72.12,16.36,72.2,16.07,72.14,16.19,72.04,16.27,71.91,16.3,71.79,16.28],[47.84,54.09,47.93,54,48.05,53.94,48.17,53.95,48.29,54,48.52,54.29,48.55,54.41,48.53,54.54,48.46,54.65,48.35,54.72,48.22,54.73,48.7,54.77,48.8,54.8,48.89,54.86,49.22,55.18,49.64,55.55,49.94,55.78,50.39,56.11,50.87,56.42,51.3,56.67,51.85,57.06,52.26,57.41,52.55,57.7,52.82,58.01,57.79,64.92,57.84,65.04,58.53,68.39,58.57,69.61,58.59,69.75,58.66,69.93,58.76,70.08,58.87,70.2,59.01,70.3,59.16,70.37,59.33,70.41,59.5,70.42,59.64,70.4,59.8,70.35,59.97,70.26,60.08,70.17,60.19,70.04,60.27,69.89,60.33,69.7,60.35,69.56,60.1,67.44,60.11,67.27,60.22,67.05,60.35,66.71,60.44,66.42,60.52,66.06,60.53,65.79,60.5,65.55,60.43,65.32,60.31,65.09,60.16,64.89,59.97,64.71,59.44,64.4,59.12,64.13,58.99,63.98,57.21,61.41,55.99,59.71,54.43,57.61,54.01,57.06,53.68,56.67,53.06,56.09,52.52,55.69,52.09,55.43,51.76,55.26,51.28,54.96,50.83,54.64,50.25,54.16,49.58,53.5,49.41,53.4,49.27,53.35,49.13,53.32,48.82,53.31,48.72,53.28,48.63,53.22,48.56,53.14,48.53,53.03,47.69,44.97,47.71,44.83,47.79,44.71,53.4,39.66,53.48,39.56,53.53,39.43,53.52,38.66,53.55,38.2,53.61,37.73,53.75,37.1,53.86,36.37,54.02,35.65,54.17,35.11,54.54,34.07,54.84,33.4,55.1,32.91,55.44,32.15,55.76,31.37,55.87,31.2,55.81,31.23,55.69,31.25,55.58,31.23,55.48,31.16,55.41,31.06,55.39,30.95,55.41,30.83,54.89,32.08,54.12,33.7,53.78,34.59,53.61,35.13,53.47,35.67,53.35,36.23,53.23,36.99,53.16,37.25,53.09,37.63,53.02,38.21,53,38.6,53.01,39.16,52.98,39.3,52.91,39.41,47.19,44.55,47.14,44.64,48.04,53.29,48.04,53.49,48.07,53.37,48.15,53.28,48.26,53.22,48.38,53.21,48.5,53.25,48.6,53.32,48.69,53.41,48.74,53.52,48.74,53.64,48.69,53.76,48.6,53.84,48.38,53.93,48.27,53.93,48.16,53.88,48.08,53.8,48.03,53.69,48.03,53.57,48.01,53.69,47.93,53.93],[58.64,25.84,58.56,25.89,58.64,25.86,58.73,25.78,58.77,25.64,58.75,25.53,58.75,25.65,58.71,25.76],[58.74,25.49,58.74,25.48,58.73,25.46],[17.42,55.88,17.44,56.81,17.46,57,17.5,57.16,17.62,57.44,17.84,57.73,18.02,57.88,22.16,59.88,22.27,59.96,22.33,60.08,22.32,60.43,22.39,60.68,22.52,60.87,22.89,61.21,22.97,61.32,22.99,61.44,22.97,61.56,22.43,63.01,22.42,63.21,22.46,63.4,22.51,63.52,22.59,63.65,22.72,63.78,22.84,63.86,23.93,64.4,24.19,64.47,24.46,64.46,24.62,64.41,24.85,64.27,25.03,64.05,26.41,60.92,26.52,60.8,27.77,59.88,27.96,59.69,28.06,59.53,28.12,59.37,28.2,59,28.38,58.51,28.62,58.05,28.91,57.59,29.04,57.47,30.33,57.08,30.51,57,30.71,56.84,30.84,56.67,30.92,56.49,30.96,56.29,30.96,56.03,30.94,56.14,30.88,56.24,30.8,56.31,30.69,56.34,30.57,56.34,30.47,56.29,30.38,56.19,30.3,56.18,30.18,56.12,30.1,56.01,30.07,55.88,30.07,55.61,30.1,55.48,30.19,55.37,30.37,55.29,30.23,55.22,30.21,55.19,30.2,55.23,30.03,55.38,29.92,55.43,29.8,55.44,29.69,55.39,29.57,55.28,29.49,55.11,29.49,54.99,29.54,54.88,29.63,54.79,29.74,54.75,29.85,54.75,29.69,54.69,28.02,53.81,27.91,53.72,27.84,53.56,27.84,53.42,27.86,53.35,29.28,50.37,29.52,49.98,29.82,49.66,30.05,49.48,30.3,49.33,30.55,49.21,30.74,49.17,30.85,49.2,30.95,49.27,31.01,49.37,31.03,49.48,31.02,53.26,30.95,53.66,30.89,53.86,30.57,54.48,30.44,54.61,30.55,54.56,30.67,54.55,30.79,54.59,30.88,54.67,30.93,54.78,30.92,55.07,30.94,54.97,30.99,54.87,31.07,54.77,31.39,54.17,31.5,53.84,31.57,53.51,31.61,53.06,31.62,49.25,31.64,49.14,31.7,49.05,31.79,48.98,31.9,48.95,32.34,48.93,32.52,48.96,32.62,49.03,32.69,49.12,32.72,49.37,32.76,49.51,32.81,49.6,32.92,49.72,33.12,49.85,33.99,50.14,34.08,50.19,34.15,50.27,34.19,50.37,34.97,53.81,34.98,53.91,34.95,54.02,34.89,54.1,34.8,54.16,34.16,54.44,34,54.56,33.83,54.8,33.77,55.03,33.78,55.28,34.07,56.15,34.1,56.46,33.53,63.87,33.44,64.52,33.33,65.02,33.21,65.42,33.15,65.79,32.97,69.06,33.02,69.32,33.13,69.56,33.31,69.77,33.53,69.92,33.75,70.03,33.82,70.13,33.84,70.24,33.82,70.36,33.76,70.46,33.33,70.76,33.06,71.05,32.86,71.41,32.81,71.53,32.75,71.77,32.72,72.04,32.72,72.31,32.78,72.61,32.99,73.32,33.01,73.51,33.01,73.75,32.96,74.06,32.92,74.53,32.92,74.92,32.97,75.18,33.07,75.42,33.16,75.55,33.29,75.69,33.5,75.84,33.65,75.91,33.82,75.96,33.99,75.98,34.25,75.97,34.43,75.92,34.71,75.8,34.96,75.65,35.23,75.43,35.44,75.19,35.65,75.01,35.86,74.88,36.34,74.66,36.67,74.47,36.89,74.33,37.3,74.01,37.43,73.93,37.59,73.87,37.74,73.84,38.27,73.84,38.76,73.9,38.98,73.97,39.23,74.08,39.56,74.29,41.73,76.3,41.93,76.56,42.03,76.77,42.2,77.45,42.27,77.62,42.47,77.89,42.68,78.06,42.92,78.17,43.26,78.23,43.42,78.22,43.69,78.15,44.16,77.91,44.27,77.88,44.39,77.89,44.5,77.95,44.58,78.04,45.44,79.66,46.53,81.81,46.81,82.33,47.5,83.5,47.66,83.84,47.9,84.52,48.04,85.24,48.07,85.61,48.07,85.98,48.03,86.53,47.93,87.07,47.83,87.42,47.05,89.49,46.99,89.59,46.9,89.66,46.79,89.69,46.68,89.68,46.58,89.63,46.5,89.55,46.46,89.45,46.46,89.3,46.6,88.42,46.69,88.01,46.8,87.34,46.88,86.57,46.92,86.44,47,86.34,46.89,86.4,46.88,86.44,46.79,86.54,46.68,86.59,46.55,86.6,46.43,86.55,46.34,86.46,46.31,86.39,46.18,86.31,46.25,86.38,46.29,86.48,46.29,86.72,46.2,87.44,46.03,88.32,45.89,89.26,45.81,89.6,45.67,90,45.25,90.84,45.12,91.17,45.04,91.61,45.05,92.17,45.03,92.27,44.89,92.56,44.69,92.85,43.88,93.71,43.82,93.82,43.77,94.06,43.79,94.24,43.89,94.46,44.22,94.82,44.38,94.93,44.56,94.99,44.75,95,44.93,94.96,45.13,94.85,46.05,93.87,46.34,93.44,46.5,93.13,46.6,92.89,46.68,92.64,46.76,92.28,47.52,89.88,48.31,87.79,48.44,87.4,48.57,86.81,48.63,86.4,48.65,85.99,48.63,85.38,48.55,84.77,48.4,84.17,48.1,83.41,47.91,83.05,47.27,81.97,46.01,79.51,45,77.62,44.97,77.49,44.98,77.37,45.28,76.95,45.37,76.74,45.44,76.42,45.46,76.22,45.44,75.79,45.36,75.46,45.28,75.27,45.15,75.08,45.03,74.96,44.8,74.79,44.54,74.68,44.32,74.64,43.97,74.62,43.86,74.59,43.74,74.49,43.79,74.59,43.87,74.66,43.94,74.76,43.96,74.88,43.93,75.01,43.85,75.11,43.74,75.17,43.66,75.18,43.59,75.36,43.5,75.44,43.38,75.47,43.26,75.46,43.15,75.41,43.08,75.31,44.01,76.99,44.04,77.11,44.03,77.23,43.98,77.33,43.89,77.41,43.73,77.5,43.38,77.64,43.25,77.65,42.97,77.56,42.81,77.39,42.75,77.28,42.63,76.74,42.49,76.38,42.32,76.11,42.06,75.82,39.99,73.9,39.75,73.72,39.48,73.56,39.29,73.47,38.91,73.34,38.41,73.27,37.78,73.26,37.53,73.29,37.16,73.42,36.94,73.56,36.73,73.73,36.38,73.97,36.08,74.14,35.52,74.41,35.34,74.52,35.13,74.69,34.78,75.06,34.69,75.13,34.38,75.32,34.23,75.38,34.14,75.4,33.97,75.4,33.79,75.34,33.62,75.2,33.51,74.97,33.5,74.48,33.58,73.81,33.59,73.58,33.52,73.04,33.36,72.55,33.29,72.17,33.31,71.91,33.37,71.68,33.44,71.53,33.6,71.31,33.69,71.21,33.88,71.07,34.13,70.96,34.29,70.92,34.42,70.9,34.73,70.91,34.65,70.87,34.56,70.79,34.52,70.67,34.52,70.55,34.57,70.44,34.7,70.33,34.77,70.16,34.87,70.08,34.98,70.05,35.1,70.06,35.21,70.12,35.28,70.2,35.21,70.01,35.14,69.9,35.08,69.83,34.99,69.77,34.85,69.72,34.46,69.64,33.82,69.42,33.65,69.29,33.59,69.2,33.55,69.07,33.73,65.8,33.75,65.65,33.99,64.71,34.05,64.37,34.12,63.78,34.68,56.47,34.67,56.27,34.62,55.97,34.39,55.28,34.37,55.17,34.4,55.06,34.46,54.96,34.56,54.9,35.39,54.53,35.27,54.55,35.14,54.52,35.04,54.45,34.97,54.33,34.96,54.2,35.09,53.93,35.18,53.86,35.29,53.83,35.4,53.84,35.5,53.88,35.58,53.96,35.62,54.07,34.73,50.13,34.73,50,34.78,49.88,34.88,49.79,35,49.75,35.13,49.77,35.33,49.92,35.6,50.23,35.82,50.6,36.06,51.19,36.24,51.72,36.42,52.44,36.51,52.99,36.57,53.54,36.57,53.75,36.24,57.46,36.24,57.98,36.28,58.49,36.35,59,36.45,59.49,36.59,59.98,36.77,60.47,37.81,62.86,39,65.88,40.88,70.78,41.91,73.04,42.59,74.39,42.56,74.26,42.57,74.14,42.64,74.03,42.75,73.96,42.88,73.94,43,73.97,43.06,74.01,43.18,73.89,43.3,73.85,43.42,73.86,43.53,73.92,43.61,74.01,43.64,74.12,43.64,73.96,43.71,73.65,43.82,73.42,44.03,73.12,44.15,72.88,44.28,72.54,44.34,72.27,44.38,71.82,44.35,71.45,43.67,67.7,43.67,67.57,43.73,67.46,43.83,67.38,43.95,67.34,45.12,67.27,45.42,67.15,45.58,67.01,45.72,66.79,45.79,66.53,45.73,64.96,45.75,64.83,45.82,64.72,45.94,64.65,46.06,64.64,47.7,64.79,47.83,64.84,47.93,64.93,47.98,65.07,48.49,69.66,48.5,69.88,48.55,70.17,48.66,70.51,48.75,70.7,48.9,70.94,49.46,71.62,49.99,72.14,50.12,72.31,50.24,72.53,50.29,72.66,50.31,72.78,50.29,72.89,50.09,73.21,50.04,73.38,50.03,73.63,50.07,73.81,50.15,74,50.3,74.2,50.47,74.33,50.66,74.41,50.84,74.45,51.05,74.45,51.29,74.39,51.45,74.3,51.61,74.16,51.75,73.96,51.82,73.76,51.84,73.58,51.83,73.37,51.75,73.14,51.63,72.96,51.47,72.81,51.32,72.72,50.98,72.62,50.89,72.55,50.82,72.44,50.69,72.14,50.45,71.79,49.82,71.15,49.39,70.63,49.22,70.34,49.11,70.03,49.08,69.87,49.07,69.64,48.45,64.1,47.43,55.31,47.44,55.18,47.5,55.07,47.6,54.99,47.84,54.86,47.9,54.8,48.02,54.74,48.14,54.73,47.91,54.71,47.8,54.66,47.73,54.56,47.69,54.45,47.7,54.33,47.74,54.24,47.59,54.4,47.39,54.55,47.14,54.67,46.9,54.73,46.85,54.78,47.9,63.86,47.9,63.97,47.85,64.07,47.78,64.15,47.68,64.19,47.57,64.2,45.62,64.01,45.74,64.05,45.84,64.13,45.89,64.24,45.9,64.36,45.86,64.48,45.78,64.57,45.7,64.62,45.68,64.67,45.58,64.74,45.46,64.78,45.34,64.76,45.23,64.7,45.16,64.6,45.13,64.48,45.21,66.39,45.19,66.5,45.13,66.61,45.03,66.68,44.92,66.71,43.43,66.79,43.55,66.81,43.65,66.88,43.72,66.98,43.75,67.1,43.73,67.22,43.66,67.32,43.5,67.51,43.38,67.57,43.26,67.57,43.15,67.52,43.06,67.43,43.01,67.32,43.78,71.54,43.8,71.89,43.76,72.24,43.66,72.57,43.57,72.76,43.17,73.38,43.08,73.44,42.97,73.47,42.86,73.45,42.76,73.39,42.64,73.22,42.06,72.01,41.41,70.56,39.53,65.67,38.34,62.64,37.33,60.32,37.07,59.58,36.9,58.81,36.84,58.34,36.82,58.03,36.82,57.39,37.15,53.76,37.15,53.61,37.09,52.95,36.98,52.29,36.82,51.64,36.61,51.01,36.38,50.43,36.16,50.03,35.97,49.76,35.66,49.43,35.21,49.09,34.82,48.88,34.34,48.7,33.81,48.55,33.73,48.47,33.68,48.37,33.67,48.27,33.69,48.16,35.18,44.88,35.1,44.99,34.99,45.05,34.86,45.06,34.74,45.02,34.65,44.94,34.59,44.82,34.6,44.71,34.54,44.55,34.53,44.46,34.54,44.35,34.59,44.25,34.67,44.17,34.77,44.13,34.88,44.12,34.98,44.16,34.42,43.85,34.09,43.8,33.76,43.81,33.44,43.87,33.12,44.01,32.95,44.14,32.73,44.41,31.35,47.27,31.16,47.77,31.06,48.27,31.02,48.38,30.94,48.48,30.83,48.53,30.55,48.6,30.26,48.71,30.08,48.79,29.72,49,29.56,49.12,29.26,49.4,28.94,49.8,28.83,49.98,27.34,53.1,27.27,53.33,27.26,53.58,27.31,53.81,27.36,53.92,27.49,54.12,27.61,54.24,29.41,55.19,29.5,55.26,29.55,55.36,29.57,55.47,29.57,55.72,29.55,55.8,29.46,55.93,29.33,56.02,28.68,56.19,28.25,56.37,27.98,56.56,27.81,56.71,27.46,57.17,27.16,57.66,26.94,58.14,26.72,58.8,26.65,58.88,25.61,59.65,25.38,59.86,25.24,60.03,25.14,60.19,24.96,60.57,24.9,60.66,24.8,60.73,24.69,60.75,24.58,60.74,24.48,60.68,24.04,60.28,23.98,60.19,23.95,60.1,23.97,59.71,23.94,59.52,23.9,59.4,23.82,59.23,23.75,59.13,23.52,58.91,23.41,58.84,19.08,56.77,18.99,56.71,18.92,56.62,18.9,56.51,18.92,56.35,18.97,56.25,19.46,55.67,19.55,55.5,19.59,55.31,19.56,55.05,19.49,54.89,19.4,54.77,19.25,54.65,19.11,54.58,19.02,54.56,18.77,54.55,18.6,54.6,18.45,54.68,18.36,54.76],[43.73,74.48,43.72,74.46,43.72,74.47],[43.14,66.84,43.27,66.8,43.1,66.83,43.03,66.88,42.99,66.94,42.96,67.04,42.98,67.16,42.99,67.04,43.05,66.92],[35.66,54.3,35.65,54.19,35.62,54.35,35.51,54.47,35.56,54.45,35.63,54.38],[35.64,54.14,35.65,54.19,35.65,54.17],[35.15,44.25,35.24,44.32,35.3,44.42,35.31,44.54,35.28,44.65,35.34,44.53,35.34,44.42,35.29,44.33],[30.94,55.46,30.92,55.08,30.91,55.19,30.86,55.27,30.91,55.34]]],[[58.48,64.79,58.57,64.7,58.69,64.66,58.82,64.67,58.93,64.73,59.23,64.95,59.58,65.14,59.78,65.33,59.86,65.46,59.94,65.7,59.96,65.85,59.94,66.06,59.81,66.51,59.56,67.1,59.49,67.45,59.41,67.55,59.3,67.61,59.18,67.61,59.06,67.57,58.96,67.49,58.91,67.37,58.43,65.03,58.43,64.9],[]],[[34.53,44.58,34.56,44.71,34.54,44.84,33.04,48.19,32.97,48.29,32.86,48.36,32.74,48.37,31.9,48.35,31.8,48.29,31.73,48.2,31.7,48.09,31.71,47.97,31.8,47.68,33.19,44.78,33.29,44.62,33.36,44.55,33.52,44.45,33.86,44.38,34.1,44.38,34.33,44.41,34.45,44.47],[]]]}}});var t4=vf(()=>{fl();hf();ah();uf();ff();var Y1=(()=>{try{return new URL(".",document.currentScript.src).href}catch{return"./"}})(),En="Not defined",mn=[{id:"TAPA",nombre:"Lid",sub:"Engraved top lid",spec:"95,9 \xD7 95,9 \xD7 3 mm",overview:"Carries your name, marathon, year and time.",specs:[["Dimensions","95,9 \xD7 95,9 \xD7 3 mm"],["Material","Aluminium 6061 \xB7 CNC"],["Engraving","0.5 mm \xB7 letter \u22484 mm"]],proc:"tapa",rot:90,at:[50,50,97],off:228,mat:"alu"},{id:"CUERPO",nombre:"Body",sub:"Hollow cube",spec:"Aluminium 6061",overview:"100 \xD7 100 \xD7 100 mm. Route on the front, MAJOR SERIES on the back.",specs:[["Dimensions","100 \xD7 100 \xD7 100 mm"],["Front face","Route"],["Back face","MAJOR SERIES"]],file:"cuerpo",rot:0,at:[50,50,0],off:186,mat:"alu"},{id:"MEDALLA",nombre:"Medal",sub:"Not included",spec:"yours",overview:"Yours. Not included.",specs:[["Included","No, it is yours"],["Max. size",En],["U-piece slot","5,4 mm"]],proc:"medalla",rot:0,at:[50,50,15],off:78,mat:"alu"},{id:"TORNILLO",nombre:"Screw",sub:"Flat-point set screw",spec:"\xD86.35 mm hole",overview:"Fixes the medal to the U-piece.",specs:[["Hole","\xD86.35 mm (drawing)"],["Point","Flat"],["Thread / length",En]],proc:"tornillo",rot:0,at:[50,50,20],off:62,mat:"acero"},{id:"IMAN_U",nombre:"U-piece magnet",sub:"Magnet inside the U-piece channel",spec:En,overview:"Joins the U-piece to the base.",specs:[["Dimensions",En],["Type",En],["Strength",En]],proc:"imanU",rot:90,at:[50,50,12],off:55,mat:"acero"},{id:"U",nombre:"U-piece",sub:"Medal holder",spec:"30 \xD7 7,4 \xD7 14 mm",overview:"Holds the medal upright.",specs:[["Dimensions","30 \xD7 7,4 \xD7 14 mm"],["Finish","Matte black"],["Material",En]],file:"pieza-u",dedup:!0,rot:90,at:[50,50,11],off:36,mat:"negro"},{id:"BASE",nombre:"Base",sub:"Black base \xB7 smooth top face",spec:"93,7 \xD7 93,7 \xD7 15,1 mm",overview:"Closes the cube at the bottom.",specs:[["Dimensions","93,7 \xD7 93,7 \xD7 15,1 mm"],["Finish","Matte black"],["Material",En]],file:"base",rot:90,at:[50,50,-4.1],off:22,mat:"negro"},{id:"IMAN_BASE",nombre:"Base magnet",sub:"In the central slot of the base",spec:"slot 30.4 \xD7 5.4 \xD7 13",overview:"Attracts the U-piece magnet.",specs:[["Slot","30,4 \xD7 5,4 \xD7 13 mm"],["Magnet",En],["Strength",En]],proc:"imanBase",rot:90,at:[50,50,-4],off:2,mat:"acero"},{id:"GOMAS",nombre:"Feet",sub:"4 anti-slip feet",spec:"4 \xD7 \xD817 mm",overview:"Four anti-slip supports.",specs:[["Recess","4 \xD7 \xD817 mm"],["Thickness",En],["Material",En]],proc:"gomas",rot:0,at:[50,50,-5.1],off:0,mat:"goma"}],ns=new D(50,50,50),pf=i=>String(i).padStart(2,"0"),Z1=i=>i.toLocaleUpperCase("es");function K1(i){let e=i.attributes.position,t=i.index?i.index.array:null,n=(t?t.length:e.count)/3,s=new Set,r=[],a=l=>Math.round(l*1e3),o=l=>a(e.getX(l))+","+a(e.getY(l))+","+a(e.getZ(l));for(let l=0;l<n;l++){let c=t?t[3*l]:3*l,h=t?t[3*l+1]:3*l+1,u=t?t[3*l+2]:3*l+2,d=[o(c),o(h),o(u)].sort().join("|");s.has(d)||(s.add(d),r.push(c,h,u))}return i.setIndex(r),i}function J1(i,e){let t=new qi,n=i/2;return t.moveTo(-n+e,-n),t.lineTo(n-e,-n),t.absarc(n-e,-n+e,e,-Math.PI/2,0),t.lineTo(n,n-e),t.absarc(n-e,n-e,e,0,Math.PI/2),t.lineTo(-n+e,n),t.absarc(-n+e,n-e,e,Math.PI/2,Math.PI),t.lineTo(-n,-n+e),t.absarc(-n+e,-n+e,e,Math.PI,Math.PI*1.5),t}function $1(i){if(i==="tapa")return new Fs(J1(95.9,.5),{depth:3,bevelEnabled:!1,curveSegments:4});if(i==="medalla"){let s=new qi;s.absarc(0,0,40-.6,0,Math.PI*2,!1);let r=new Xi,a=12,o=1.8,l=33;r.moveTo(-a,l-o),r.lineTo(a,l-o),r.absarc(a,l,o,-Math.PI/2,Math.PI/2,!1),r.lineTo(-a,l+o),r.absarc(-a,l,o,Math.PI/2,Math.PI*1.5,!1),s.holes.push(r);let c=new Fs(s,{depth:4-2*.6,bevelEnabled:!0,bevelThickness:.6,bevelSize:.6,bevelSegments:2,curveSegments:72});return c.translate(0,0,.6),c.applyMatrix4(new Ye().set(0,0,1,0,1,0,0,0,0,1,0,0,0,0,0,1)),c.translate(-1.3,0,40),c}if(i==="gomas")return sh([[-1,-1],[1,-1],[1,1],[-1,1]].map(([e,t])=>{let n=new Wi(8.5,8.5,1.2,48);return n.rotateX(Math.PI/2),n.translate(e*32.5,t*32.5,.6),n}));if(i==="imanBase"){let e=new ri(30.2,5.2,12.8);return e.translate(0,0,6.4),e}if(i==="imanU"){let e=new ri(28,5.2,3);return e.translate(0,0,1.5),e}if(i==="tornillo"){let e=new Wi(3,3,6,40);e.rotateZ(Math.PI/2),e.translate(-4.3,0,0);let t=new Wi(1.6,1.6,.4,6);return t.rotateZ(Math.PI/2),t.translate(-7.45,0,0),sh([e.toNonIndexed(),t.toNonIndexed()])}}var xl="BERLIN";function mf(i){let e=[];for(let t=0;t<i.length;t+=2)e.push(new Me(i[t],i[t+1]));return e}function j1(i){let e=i.index?i.toNonIndexed():i,t=e.attributes.position,n=i.boundingBox.max.x,s=(i.boundingBox.min.y+i.boundingBox.max.y)/2,r=i.boundingBox.min.z,a=.02,o=[];for(let u=0;u<t.count;u+=3){let d=0,p=0;for(let g=0;g<3;g++){let v=t.getX(u+g);Math.abs(v-n)<a?d++:Math.abs(v-(n-1))<a&&p++}if(!(d===3||p>0))for(let g=0;g<3;g++)o.push(t.getX(u+g),t.getY(u+g),t.getZ(u+g))}let l=new Float32Array(o),c={};function h(u){let d=$s[u];if(!d)return null;let p=[],g=(f,S,E)=>[f,s+S-50,r+E],v=(f,S,E)=>p.push(...f,...S,...E),x=(f,S)=>{for(let[E,M]of f){let R=mf(E),w=M.map(mf),_=R.concat(...w);for(let[b,U,L]of jn.triangulateShape(R,w)){let F=_[b],z=_[U],H=_[L];if((z.x-F.x)*(H.y-F.y)-(z.y-F.y)*(H.x-F.x)<0){let N=z;z=H,H=N}v(g(S,F.x,F.y),g(S,z.x,z.y),g(S,H.x,H.y))}}};x(d.f,n),x(d.p,n-1);for(let[f,S]of d.p)for(let E of[f,...S])for(let M=0;M<E.length;M+=2){let R=(M+2)%E.length,w=E[M],_=E[M+1],b=E[R],U=E[R+1];if(w===b&&_===U)continue;let L=g(n,w,_),F=g(n,b,U),z=g(n-1,b,U),H=g(n-1,w,_);v(L,F,z),v(L,z,H)}return p}return{keys:Object.keys($s),build(u){if($s[u]||(u=xl),c[u])return c[u];let d=h(u),p=new Float32Array(l.length+d.length);p.set(l),p.set(d,l.length);let g=new wt;return g.setAttribute("position",new It(p,3)),g.computeVertexNormals(),g.computeBoundingBox(),c[u]=g}}}var xf={value:0};function Q1(){return new Qt({transparent:!0,side:rn,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1,clipping:!0,uniforms:{opacity:{value:1},uTime:xf},vertexShader:`varying vec3 vN; varying vec3 vV; varying vec3 vW;
      #include <clipping_planes_pars_vertex>
      void main(){ vec4 w = modelMatrix*vec4(position,1.0); vW=w.xyz; vec4 mvPosition=viewMatrix*w; vV=-mvPosition.xyz; vN=normalize(normalMatrix*normal); gl_Position=projectionMatrix*mvPosition;
        #include <clipping_planes_vertex>
      }`,fragmentShader:`uniform float opacity; uniform float uTime; varying vec3 vN; varying vec3 vV; varying vec3 vW;
      #include <clipping_planes_pars_fragment>
      vec3 pal(float t){ vec3 c0=vec3(1.0,0.62,0.86), c1=vec3(0.55,0.68,1.0), c2=vec3(1.0,0.9,0.58), c3=vec3(0.56,1.0,0.86);
        t=fract(t)*4.0; if(t<1.0) return mix(c0,c1,t); if(t<2.0) return mix(c1,c2,t-1.0); if(t<3.0) return mix(c2,c3,t-2.0); return mix(c3,c0,t-3.0); }
      void main(){
        #include <clipping_planes_fragment>
        vec3 N=normalize(vN); vec3 V=normalize(vV); if(!gl_FrontFacing) N=-N; float ndv=clamp(dot(N,V),0.0,1.0);
        float t=(1.0-ndv)*0.8 + dot(vW, vec3(0.004,0.006,0.003)) + dot(N, vec3(0.16,0.3,0.1)) + uTime*0.04;
        vec3 col=pal(t); vec3 L=normalize(vec3(0.4,0.8,0.6)); float dif=0.62+0.38*max(dot(N,L),0.0);
        float spec=pow(max(dot(reflect(-L,N),V),0.0),40.0); float fres=pow(1.0-ndv,3.0);
        gl_FragColor=vec4(col*dif + vec3(1.0)*spec*0.5 + col*fres*0.3, opacity); }`})}function e4(){let e=document.createElement("canvas");e.width=e.height=1024;let t=e.getContext("2d"),n=new Tr(e);n.anisotropy=4,n.colorSpace=Ct;let s=1024/95.9,r=h=>(h+1.05)*s,a=h=>(94.85-h)*s,o={name:"Thomas Weber",race:"BERLIN",year:"2026",time:"2:58:34"},l="line";function c(h,u){o=h||o,l=u||l,t.clearRect(0,0,1024,1024),t.font=`400 ${5.2*s}px "JetBrains Mono", "DejaVu Sans Mono", Menlo, Consolas, monospace`,t.textBaseline="alphabetic",t.fillStyle=l==="iri"?"rgba(28,28,40,.82)":"rgba(255,255,255,.92)";let d=(g,v)=>{let x=t.measureText(g).width;return x>v?v/x:1},p=(g,v,x,f,S)=>{t.save();let E=d(g,S);t.translate(r(v),a(x)),t.scale(E,1),t.textAlign=f,t.fillText(g,0,0),t.restore()};p(o.name,3.5,86.5,"left",86*s),p(`${Z1(o.race)} ${o.year}`,3.5,3.5,"left",52*s),p(o.time,90.3,3.5,"right",30*s),n.needsUpdate=!0}return{tex:n,draw:c,get:()=>o}}function _f(i,e={}){if(i.__tcx)return i.__tcx;if(!document.getElementById("tcx-css")){let m=document.createElement("style");m.id="tcx-css",m.textContent=df,document.head.appendChild(m)}let t=e.base||i.dataset.tcxBase||Y1,n=i.querySelector("[data-tcx-config]"),s=i.dataset.tcxProduct||"Cubo";i.classList.add("tcx");let r=document.createElement("div");r.className="tcx-in",r.innerHTML=`
  <div class="tcx-frame">
    <div class="tcx-stage">
      <canvas class="tcx-c" aria-label="Exploded view of the cube"></canvas>
      <svg class="tcx-lines" aria-hidden="true"></svg>
      <div class="tcx-labels"></div>
      <div class="tcx-load">Loading</div>
      <div class="tcx-part" hidden>
        <p class="tcx-pt"><span class="tcx-pn"></span><b class="tcx-pname"></b></p>
        <p class="tcx-pov"></p>
        <div class="tcx-nav">
          <button type="button" class="tcx-prev" aria-label="Previous part"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5"/></svg></button>
          <button type="button" class="tcx-next" aria-label="Next part"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3 5 5-5 5"/></svg></button>
          <button type="button" class="tcx-back">Back</button>
        </div>
      </div>
      <div class="tcx-bar">
        <button type="button" class="tcx-btn"><span>Explode</span></button>
        <div class="tcx-sl"><input type="range" min="0" max="100" step="1" value="0" aria-label="Explode"></div>
      </div>
    </div>
    <aside class="tcx-panel"><div class="tcx-slot"></div></aside>
  </div>`,i.appendChild(r);let a=m=>r.querySelector(m),o=a(".tcx-stage"),l=a(".tcx-c"),c=a(".tcx-lines"),h=a(".tcx-labels"),u=a(".tcx-sl input"),d=a(".tcx-btn"),p=a(".tcx-btn span"),g=a(".tcx-panel"),v=a(".tcx-slot");n&&(v.appendChild(n),n.hidden=!1,n.classList.add("tcx-config"));function x(m){i.classList.add("tcx-nogl"),a(".tcx-load").textContent=m}let f={ex:0,tween:null,focus:-1,fT:0,fTarget:0,hover:-1,labelsOn:!1,ready:!1,dragging:!1,cutOn:!1,cutT:0};i.__tcx=f;let S;try{S=new hl({canvas:l,antialias:!0,alpha:!0,preserveDrawingBuffer:!0})}catch{return x("Tu navegador no puede mostrar el 3D."),f}S.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),S.setClearColor(0,0),S.localClippingEnabled=!0;let E=3.4,M=80,R=new hn(new D(-1,0,0),M),w=[R],_=new Qt({side:Gt,clipping:!0,clippingPlanes:w,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1,uniforms:{dpr:{value:S.getPixelRatio()}},vertexShader:`#include <clipping_planes_pars_vertex>
void main(){ vec4 mvPosition = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mvPosition;
#include <clipping_planes_vertex>
}`,fragmentShader:`uniform float dpr;
#include <clipping_planes_pars_fragment>
void main(){
#include <clipping_planes_fragment>
float s = mod(gl_FragCoord.x + gl_FragCoord.y, 6.0 * dpr); vec3 c = s < 1.0 * dpr ? vec3(0.62) : vec3(0.085); gl_FragColor = vec4(c, 1.0); }`}),b=new gr,U=new hi(-1,1,1,-1,-3e3,3e3),L=new URLSearchParams(location.search),F=parseFloat(L.get("az")||i.dataset.tcxAz||"0.78"),z=parseFloat(L.get("roll")||i.dataset.tcxRoll||"0"),H=new D(1,parseFloat(L.get("el")||"0.62"),F).normalize(),N=Math.atan2(H.z,H.x),G=Math.asin(H.y),Y=kn.degToRad(-62),V=kn.degToRad(76),W={az:N,el:G,vAz:0,vEl:0,active:!1,moved:!1},q=H.clone();function ee(){if(W.az===N&&W.el===G){q.copy(H);return}let m=Math.cos(W.el);q.set(m*Math.cos(W.az),Math.sin(W.el),m*Math.sin(W.az))}function ie(){W.el<Y?(W.el=Y,W.vEl=0):W.el>V&&(W.el=V,W.vEl=0)}U.up.set(0,1,0).applyAxisAngle(H,-kn.degToRad(z));let Ae=new Wt;Ae.rotation.x=-Math.PI/2,b.add(Ae);let Le=e4(),X=[],Te=855309,Ce=new Os({color:12434877,dashSize:2.2,gapSize:2.6,transparent:!0,opacity:0}),Oe=new wt;Oe.setAttribute("position",new It(new Float32Array(96),3)),Ce.clippingPlanes=w;let Se=new Ai(Oe,Ce);Ae.add(Se);let Ge=-5.1-ns.z,pt=new Rt(new wi(240,240),new Qt({transparent:!0,depthWrite:!1,uniforms:{opacity:{value:1}},vertexShader:"varying vec2 vU; void main(){ vU = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float opacity; varying vec2 vU;
      void main(){ vec2 q = abs(vU) * 240.0 / 2.0; vec2 d = max(q - vec2(44.0), 0.0); float r = length(d) + min(max(q.x - 44.0, q.y - 44.0), 0.0);
        float core = 1.0 - smoothstep(-30.0, 10.0, r); float halo = 1.0 - smoothstep(0.0, 70.0, r);
        gl_FragColor = vec4(0.0, 0.0, 0.0, opacity * (core * 0.55 + halo * 0.35)); }`}));pt.renderOrder=-2;let Ve=new Vi(new wt().setFromPoints(Array.from({length:128},(m,T)=>new D(Math.cos(T/128*Math.PI*2)*105,Math.sin(T/128*Math.PI*2)*105,0))),new Os({color:12434877,dashSize:2,gapSize:3,transparent:!0,opacity:.16,depthWrite:!1}));Ve.computeLineDistances(),Ve.renderOrder=-1;let je=new Wt;je.add(pt),Ae.add(je);async function st(){let m=new pl;for(let[T,I]of mn.entries()){let C;if(I.proc)C=$1(I.proc);else{let Ke=await m.loadAsync(t+"modelos/"+I.file+".glb");Ke.scene.updateMatrixWorld(!0),Ke.scene.traverse(Mt=>{Mt.isMesh&&!C&&(C=Mt.geometry.clone(),C.applyMatrix4(Mt.matrixWorld))}),C.scale(1e3,1e3,1e3),C.attributes.uv&&C.deleteAttribute("uv"),C.computeBoundingBox();let Dt=C.boundingBox;C.translate(-(Dt.min.x+Dt.max.x)/2,-(Dt.min.y+Dt.max.y)/2,-Dt.min.z)}I.proc==="tapa"&&C.computeBoundingBox(),I.dedup&&K1(C),C.computeVertexNormals(),C.computeBoundingBox();let B=null,ne=null;I.id==="CUERPO"&&(B=j1(C),ne=(js().race||xl).toUpperCase(),$s[ne]||(ne=xl),C=B.build(ne));let le=new dn({color:Te,transparent:!0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1,clippingPlanes:w}),se=new Rt(C,le),$=new Ai(new Ns(C,30),new ii({color:15921906,transparent:!0,clippingPlanes:w})),ue=new Rt(C,Q1());ue.visible=!1,ue.material.clippingPlanes=w;let De=new Rt(C,_);De.visible=!1;let Re=new Wt;Re.rotation.z=kn.degToRad(I.rot),Re.add(De,se,$,ue);let ae=null;I.proc==="tapa"&&(ae=new Rt(new wi(95.9,95.9),new dn({map:Le.tex,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,clippingPlanes:w})),ae.position.z=3.01,Re.add(ae));let de=null;["medalla","gomas","tornillo"].includes(I.proc)&&(de=new Rt(C,new Qt({side:Gt,transparent:!0,clipping:!0,clippingPlanes:w,uniforms:{opacity:{value:1},w:{value:.5}},vertexShader:`uniform float w;
#include <clipping_planes_pars_vertex>
void main(){ vec3 p = position + normal * w; vec4 mvPosition = modelViewMatrix * vec4(p,1.0); gl_Position = projectionMatrix * mvPosition;
#include <clipping_planes_vertex>
}`,fragmentShader:`uniform float opacity;
#include <clipping_planes_pars_fragment>
void main(){
#include <clipping_planes_fragment>
gl_FragColor = vec4(vec3(0.95), opacity); }`})),Re.add(de));let Fe=C.boundingBox.getCenter(new D).clone().applyAxisAngle(new D(0,0,1),Re.rotation.z);Re.position.copy(Fe).negate();let He=new Wt;He.position.copy(Fe),He.add(Re);let dt=new Wt;dt.add(He),Ae.add(dt),se.userData.idx=T,ue.userData.idx=T;let Ee=C.boundingBox,gt=[];for(let Ke=0;Ke<8;Ke++)gt.push(new D(Ke&1?Ee.max.x:Ee.min.x,Ke&2?Ee.max.y:Ee.min.y,Ke&4?Ee.max.z:Ee.min.z).applyAxisAngle(new D(0,0,1),Re.rotation.z));X.push({...I,route:B,routeKey:ne,idx:T,g:dt,spinner:He,pivot:Re,fill:se,edges:$,iri:ue,cap:De,cRoot:gt,decal:ae,hull:de,bb:C.boundingBox.clone(),cR:Fe,size:C.boundingBox.getSize(new D).length(),vis:1,hov:0})}}let te=new D(0,0,1);function ge(m,T){return new D(m.at[0]-ns.x,m.at[1]-ns.y,m.at[2]-ns.z+m.off*T)}function _e(m){let T=1e9,I=-1e9;for(let C of X){let B=C.at[2]-ns.z+C.off*m,ne=(Math.abs(C.rot)===90,0);T=Math.min(T,B+C.bb.min.z),I=Math.max(I,B+C.bb.max.z)}return(T+I)/2+Ie()}let Ie=()=>0,he=1,We=1,Be=1,tt=1,nt=new D,ht=new D,O=!1,yt=!1,$e=1,ut=0,pe=0;function vt(){let m=o.getBoundingClientRect();he=Math.max(1,m.width),We=Math.max(1,m.height),S.setSize(he,We,!1),U.left=-he/2,U.right=he/2,U.top=We/2,U.bottom=-We/2,U.updateProjectionMatrix(),c.setAttribute("viewBox",`0 0 ${he} ${We}`),O=!1,yt=!1}new ResizeObserver(vt).observe(o);let Ne=()=>he<640;function Xe(){let m=a(".tcx-bar").getBoundingClientRect().height||56;return Ne()?{t:40,b:m+40,l:40,r:40}:{t:56,b:m+64,l:170,r:170}}U.position.copy(H).multiplyScalar(1e3),U.lookAt(0,0,0),U.updateMatrixWorld();let A=new D,y=new jt;function k(m){U.updateMatrixWorld(),Ae.updateMatrixWorld(!0);let T=1e9,I=-1e9,C=1e9,B=-1e9,ne=U.matrixWorldInverse;for(let le of X){if(!m(le))continue;let se=le.bb,$=le.pivot.matrixWorld;for(let ue=0;ue<8;ue++)A.set(ue&1?se.max.x:se.min.x,ue&2?se.max.y:se.min.y,ue&4?se.max.z:se.min.z).applyMatrix4($).applyMatrix4(ne),T=Math.min(T,A.x),I=Math.max(I,A.x),C=Math.min(C,A.y),B=Math.max(B,A.y)}return{x0:T,x1:I,y0:C,y1:B}}function oe(m,T){let I=Xe(),C=he-I.l-I.r,B=We-I.t-I.b,ne=Math.min(C/Math.max(1,m.x1-m.x0),B/Math.max(1,m.y1-m.y0))*T,le=(m.x0+m.x1)/2,se=(m.y0+m.y1)/2,$=(I.b-I.t)/2/ne;return{z:ne,cx:le,cy:se-$}}let Q=m=>1-Math.pow(1-m,3),fe=m=>m<.5?4*m*m*m:1-Math.pow(-2*m+2,3)/2;function ve(m,T){f.ex=Math.max(0,Math.min(1,m)),f.ex<1&&f.labelsOn&&Z()}function J(m,T=1100){f.tween={from:f.ex,to:m,t0:performance.now(),dur:T}}u.addEventListener("input",()=>{f.tween=null,ve(u.value/100,!0)});let K=null,ye=m=>{let T=u.getBoundingClientRect(),I=14,C=Math.max(1,T.width-I);return Math.round(Math.max(0,Math.min(1,(m-T.left-I/2)/C))*100)},P=m=>{let T=ye(m);(String(T)!==u.value||f.tween)&&(u.value=T,f.tween=null,ve(T/100,!0)),u.style.setProperty("--p",T+"%")};u.addEventListener("pointerdown",m=>{if(!(m.pointerType==="mouse"&&m.button!==0)){K=m.pointerId,f.dragging=!0;try{u.setPointerCapture(m.pointerId)}catch{}P(m.clientX),m.preventDefault()}}),u.addEventListener("pointermove",m=>{K!==null&&m.pointerId===K&&(P(m.clientX),m.preventDefault())});let j=m=>{K!==null&&(!m||m.pointerId===void 0||m.pointerId===K)&&(K=null,f.dragging=!1)};u.addEventListener("pointerup",j),u.addEventListener("pointercancel",j),u.addEventListener("lostpointercapture",j),addEventListener("pointerup",()=>{K===null&&(f.dragging=!1)}),d.addEventListener("click",()=>{f.focus>=0&&xn();let m=(f.tween?f.tween.to:f.ex)>.5?0:1;m===0&&Z(),J(m)});function Z(){f.labelsOn=!1,h.classList.remove("on"),c.classList.remove("on")}function xe(m){f.cutOn=!!m,i.classList.toggle("tcx-cut",f.cutOn)}f.setCut=xe;let ce=new Gr,me=new Me;function Ue(m){let T=l.getBoundingClientRect();me.set((m.clientX-T.left)/T.width*2-1,-((m.clientY-T.top)/T.height)*2+1),ce.setFromCamera(me,U);let I=ce.intersectObjects(X.filter(C=>C.g.visible).map(C=>C.fill),!1);return I.length?I[0].object.userData.idx:-1}let et=()=>f.focus<0&&f.fT<.01&&f.ex>.6&&!f.tween,re=null,ke=.011,Pe=null,be=!1;function ct(){l.classList.toggle("tcx-grabbing",!!Pe&&Pe.moved||!!re)}l.addEventListener("pointermove",m=>{if(re){let I=m.clientX-re.x,C=m.clientY-re.y;re.x=m.clientX,re.y=m.clientY,f.userSpun=!0,_l(I,C);return}if(Pe&&m.pointerId===Pe.id){let I=m.clientX-Pe.x,C=m.clientY-Pe.y;if(Pe.travel+=Math.hypot(I,C),!Pe.moved&&Pe.travel>(m.pointerType==="touch"?7:4)&&(Pe.moved=!0,W.moved=!0,W.vAz=0,W.vEl=0,Kt(-1),ct()),Pe.moved){let B=-I*ke,ne=C*ke,le=performance.now(),se=Math.max(8,le-Pe.t)/1e3;W.az+=B,W.el+=ne,ie(),W.vAz=W.vAz*.25+B/se*.75,W.vEl=W.vEl*.25+ne/se*.75,Pe.x=m.clientX,Pe.y=m.clientY,Pe.t=le,m.cancelable&&m.preventDefault()}return}if(m.pointerType==="touch")return;let T=et()?Ue(m):-1;Kt(T)}),l.addEventListener("pointerleave",()=>{re||Kt(-1)}),l.addEventListener("pointerdown",m=>{if(!(m.pointerType==="mouse"&&m.button!==0)){if(be=!1,f.focus>=0){re={x:m.clientX,y:m.clientY,moved:0};try{l.setPointerCapture(m.pointerId)}catch{}ct();return}if(re=null,f.down={x:m.clientX,y:m.clientY},!Pe){Pe={id:m.pointerId,x:m.clientX,y:m.clientY,sx:m.clientX,sy:m.clientY,t:performance.now(),travel:0,moved:!1},W.active=!0,W.vAz=0,W.vEl=0;try{l.setPointerCapture(m.pointerId)}catch{}}}});let Et=(m,T)=>{if(!Pe||m&&m.pointerId!==void 0&&m.pointerId!==Pe.id)return;if(Pe.moved){(T||performance.now()-Pe.t>90)&&(W.vAz=0,W.vEl=0);let C=7;W.vAz=Math.max(-C,Math.min(C,W.vAz)),W.vEl=Math.max(-C,Math.min(C,W.vEl)),be=!0}Pe=null,W.active=!1,ct()};l.addEventListener("pointerup",m=>{if(re){re=null,ct();return}Et(m,!1)}),l.addEventListener("pointercancel",m=>{re&&(re=null,ct()),Et(m,!0)}),l.addEventListener("lostpointercapture",m=>{Et(m,!1)}),l.addEventListener("pointerup",m=>{if(be){be=!1;return}if(!(!f.down||Math.hypot(m.clientX-f.down.x,m.clientY-f.down.y)>6)&&!(f.focus>=0))if(f.ex>.6&&!f.tween){let T=Ue(m);T>=0&&gn(T)}else f.ex<.05&&Ue(m)>=0&&J(1)});function Kt(m){f.hover!==m&&(f.hover=m,l.style.cursor=m>=0?"pointer":"",h.querySelectorAll(".tcx-lb").forEach((T,I)=>T.classList.toggle("hl",I===m)))}a(".tcx-back").addEventListener("click",()=>xn()),a(".tcx-prev").addEventListener("click",()=>gn((f.focus-1+mn.length)%mn.length)),a(".tcx-next").addEventListener("click",()=>gn((f.focus+1)%mn.length)),addEventListener("keydown",m=>{if(f.focus<0)return;let T=m.target&&m.target.tagName||"";if(/INPUT|SELECT|TEXTAREA/.test(T)){m.key==="Escape"&&m.target.blur();return}m.key==="Escape"?xn():m.key==="ArrowRight"?gn((f.focus+1)%mn.length):m.key==="ArrowLeft"&&gn((f.focus-1+mn.length)%mn.length)});let na=new Ft,pi=new Ft;function _l(m,T){let I=X[f.focus];if(!I)return;U.updateMatrixWorld();let C=new D().setFromMatrixColumn(U.matrixWorld,0),B=new D().setFromMatrixColumn(U.matrixWorld,1),ne=new Ft;I.g.getWorldQuaternion(ne).invert();let le=B.applyQuaternion(ne).normalize(),se=C.applyQuaternion(ne).normalize();pi.setFromAxisAngle(le,m*.012),I.spinner.quaternion.premultiply(pi),pi.setFromAxisAngle(se,T*.012),I.spinner.quaternion.premultiply(pi)}function ia(m){if(m.id!=="TAPA")return new Ft;U.updateMatrixWorld();let T=Ae.quaternion.clone().invert(),I=new D().setFromMatrixColumn(U.matrixWorld,0).applyQuaternion(T),C=new D().setFromMatrixColumn(U.matrixWorld,1).applyQuaternion(T),ne=new D().setFromMatrixColumn(U.matrixWorld,2).applyQuaternion(T).clone().multiplyScalar(.84).addScaledVector(C,.54).normalize(),le=new D().crossVectors(ne,I).normalize(),se=new D().crossVectors(le,ne).normalize(),$=new D(0,1,0),ue=new D(-1,0,0),De=new D(0,0,1),Re=new Ye().makeBasis(se,le,ne),ae=new Ye().makeBasis($,ue,De);return new Ft().setFromRotationMatrix(Re.multiply(ae.invert()))}function gn(m){if(f.userSpun=!1,m<0||m>=mn.length)return;let T=f.focus;T>=0&&T!==m&&X[T]&&X[T].spinner.quaternion.identity(),f.focus=m,f.fTarget=1,T<0&&(f.fT=Math.min(f.fT,1e-4)),xe(!1),f.ex<1&&(f.tween=null,f.ex=1),Z(),Kt(-1),i.classList.add("tcx-iso");let I=mn[m];a(".tcx-part").hidden=!1,a(".tcx-pn").textContent=pf(m+1),a(".tcx-pname").textContent=I.nombre,a(".tcx-pov").textContent=I.overview,i.classList.toggle("tcx-lid",m===0),l.style.cursor="grab",l.style.touchAction="none",Le.draw(null,"iri"),Pi("tcx:part",{index:m,id:I.id})}function xn(){f.focus<0||(f.fTarget=0,i.classList.remove("tcx-iso","tcx-lid"),a(".tcx-part").hidden=!0,l.style.cursor="",l.style.touchAction="",f.ex=1,f.tween=null,Le.draw(null,"line"),Pi("tcx:part",{index:-1}))}function Pi(m,T){i.dispatchEvent(new CustomEvent(m,{detail:T,bubbles:!0}))}function js(){let m=B=>n&&n.querySelector(B),T=(B,ne)=>B&&B.value.trim()||B&&B.placeholder||ne,I=n&&(n.querySelector("[data-tcx-race]:checked")||n.querySelector("[data-tcx-race]")),C=Le.get();return{name:T(m("[data-tcx-name]"),C.name),year:T(m("[data-tcx-year]"),C.year),time:T(m("[data-tcx-time]"),C.time),race:I?I.dataset.race||I.value:C.race}}function sa(m){let T=X.find(B=>B.id==="CUERPO");if(!T||!T.route||(m=String(m||"").toUpperCase(),$s[m]||(m=xl),T.routeKey===m))return;let I=T.route.build(m),C=T.fill.geometry;T.fill.geometry=I,T.iri.geometry=I,T.cap.geometry=I,T.edges.geometry.dispose(),T.edges.geometry=new Ns(I,30),T.routeKey=m,Pi("tcx:ruta",{race:m})}function _n(){let m=js();sa(m.race),Le.draw(m,f.focus>=0?"iri":"line")}n&&(n.addEventListener("input",()=>setTimeout(_n,0)),n.addEventListener("change",_n),n.addEventListener("focusin",m=>{f.ready&&!Ne()&&f.focus!==0&&m.target.matches&&m.target.matches("[data-tcx-name],[data-tcx-time],[data-tcx-year]")&&gn(0)})),["load","pageshow"].forEach(m=>window.addEventListener(m,()=>{_n(),setTimeout(_n,250),setTimeout(_n,1e3)})),f.setEngraving=m=>{Le.draw(Object.assign({},Le.get(),m))},document.fonts&&document.fonts.load&&document.fonts.load('400 20px "JetBrains Mono"').then(_n).catch(()=>{});let ra=mn.map((m,T)=>{let I=document.createElement("div");return I.className="tcx-lb",I.innerHTML=`<span>${pf(T+1)}</span><b>${m.nombre}</b>`,I.addEventListener("click",()=>gn(T)),I.addEventListener("pointerenter",()=>et()&&Kt(T)),I.addEventListener("pointerleave",()=>Kt(-1)),h.appendChild(I),I}),aa=mn.map(()=>{let m=document.createElementNS("http://www.w3.org/2000/svg","line");return c.appendChild(m),m}),mi=mn.map(()=>{let m=document.createElementNS("http://www.w3.org/2000/svg","circle");return m.setAttribute("r","2"),c.appendChild(m),m});function vl(m){return m.project(U),[(m.x+1)/2*he,(1-m.y)/2*We]}function oa(){let m=Xe(),T=Ne(),I=[],C=1e9,B=-1e9;X.forEach((Re,ae)=>{let de=Re.bb,Qe=Re.pivot.matrixWorld,Fe=1e9,He=-1e9,dt=1e9,Ee=-1e9;for(let gt=0;gt<8;gt++){A.set(gt&1?de.max.x:de.min.x,gt&2?de.max.y:de.min.y,gt&4?de.max.z:de.min.z).applyMatrix4(Qe);let[Ke,Dt]=vl(A);Fe=Math.min(Fe,Ke),He=Math.max(He,Ke),dt=Math.min(dt,Dt),Ee=Math.max(Ee,Dt)}C=Math.min(C,Fe),B=Math.max(B,He),I.push({i:ae,x0:Fe,x1:He,ay:(dt+Ee)/2,right:ae%2===0})}),i.classList.toggle("tcx-narrow",T);let ne=T?16:46,le=T?20:24,se=Math.min(he-(T?6:24),B+ne),$=Math.max(T?6:24,C-ne),ue=T?40:46,De=We-m.b+(T?24:30);for(let Re of[!0,!1]){let ae=I.filter(de=>de.right===Re).sort((de,Qe)=>de.ay-Qe.ay);ae.forEach(de=>{de.ly=Math.max(ue,de.ay)});for(let de=1;de<ae.length;de++)ae[de].ly=Math.max(ae[de].ly,ae[de-1].ly+le);for(let de=ae.length-1;de>=0;de--){let Qe=de===ae.length-1?De:ae[de+1].ly-le;ae[de].ly>Qe&&(ae[de].ly=Qe)}for(let de of ae){let Qe=ra[de.i],Fe=aa[de.i],He=Re?se:$;Qe.style.transform=`translate(${He}px, ${de.ly}px) translate(${Re?"0":"-100%"}, -50%)`;let dt=Math.min(8,(de.x1-de.x0)*.2),Ee=Re?de.x1-dt:de.x0+dt;Fe.setAttribute("x1",Re?He-6:He+6),Fe.setAttribute("y1",de.ly),Fe.setAttribute("x2",Ee),Fe.setAttribute("y2",de.ay),mi[de.i].setAttribute("cx",Ee),mi[de.i].setAttribute("cy",de.ay)}}}let Qs=performance.now();function gi(m,T,I,C){return m+(T-m)*(1-Math.exp(-I*C))}function la(m){let T=Math.min(.05,(m-Qs)/1e3);if(Qs=m,xf.value=m/1e3,f.tween){let $=Math.min(1,(m-f.tween.t0)/f.tween.dur);f.ex=f.tween.from+(f.tween.to-f.tween.from)*Q($),$>=1&&(f.ex=f.tween.to,f.tween=null)}let I=f.ex;u.value=Math.round(I*100),u.style.setProperty("--p",I*100+"%");let C=f.tween?f.tween.to:I;p.textContent=C>.5?"Assemble":"Explode",d.classList.toggle("on",C>.5);let B=I>=.999&&!f.tween&&f.focus<0&&f.fT<.02&&!f.dragging;B&&!f.labelsOn&&(f.labelsOn=!0,h.classList.add("on"),c.classList.add("on")),!B&&f.labelsOn&&(I<.999||f.focus>=0||f.tween)&&Z(),f.cutT=gi(f.cutT,f.cutOn?1:0,6,T),Math.abs(f.cutT-(f.cutOn?1:0))<.002&&(f.cutT=f.cutOn?1:0);let ne=fe(f.cutT);R.constant=M+(E-M)*ne,f.fT=gi(f.fT,f.fTarget,5,T),Math.abs(f.fT-f.fTarget)<.002&&(f.fT=f.fTarget),f.fT===0&&f.fTarget===0&&f.focus>=0&&(X[f.focus].spinner.quaternion.identity(),f.focus=-1);let le=fe(f.fT),se=ca();if(je.position.set(0,0,Ge-se-.05),pt.material.uniforms.opacity.value=1-fe(f.fT),je.visible=f.fT<.995,X.forEach(($,ue)=>{let De=ge($,I);De.z-=se;let Re=ue===f.focus;if(Re){let Fe=new D(0,0,0).sub($.cR);$.g.position.copy(De).lerp(Fe,le),f.fTarget===0?$.spinner.quaternion.slerp(na.identity(),1-Math.exp(-6*T)):f.userSpun||$.spinner.quaternion.slerp(ia($),1-Math.exp(-5*T))}else $.g.position.copy(De);let ae=f.focus<0||Re?1:1-le;$.vis=ae,$.g.visible=ae>.01;let de=f.hover===ue;$.hov=gi($.hov,de?1:0,10,T);let Qe=Re?Math.max(le,$.hov):$.hov;$.iri.visible=Qe>.01&&ae>.01,$.iri.material.uniforms.opacity.value=Qe*ae,$.fill.material.opacity=ae*(1-Qe*.999),$.fill.visible=$.fill.material.opacity>.01,$.edges.material.opacity=ae*(.88-Qe*.55),$.hull&&($.hull.material.uniforms.opacity.value=ae*(1-Qe)*.9,$.hull.visible=ae*(1-Qe)>.02,$.hull.material.uniforms.w.value=.9/Math.max(.2,tt)),$.decal&&($.decal.material.opacity=ae),$.cap.visible=ne>.001&&ae>.5}),f.focus>=0&&le>.5&&is!=="iri"&&(is="iri",Le.draw(null,"iri")),(f.focus<0||le<.5)&&is!=="line"&&f.fTarget===0&&(is="line",Le.draw(null,"line")),X.length){let $=Oe.attributes.position.array,ue=0,De=(Fe,He)=>{$[ue++]=Fe[0],$[ue++]=Fe[1],$[ue++]=Fe[2],$[ue++]=He[0],$[ue++]=He[1],$[ue++]=He[2]},Re=Fe=>{let He=X.find(dt=>dt.id===Fe);return He.at[2]-ns.z+He.off*I-se},ae=Re("TAPA"),de=Re("CUERPO"),Qe=Re("BASE");for(let[Fe,He]of[[-1,-1],[1,-1],[1,1],[-1,1]])De([Fe*50,He*50,ae],[Fe*50,He*50,de+100]),De([Fe*50,He*50,de],[Fe*50,He*50,Qe+15.1]);De([0,0,Re("GOMAS")],[0,0,ae+18]),Oe.attributes.position.needsUpdate=!0,Oe.setDrawRange(0,ue/3),Se.computeLineDistances(),Ce.opacity=Math.max(0,Math.min(1,(I-.15)/.5))*.32*(1-le),Se.visible=Ce.opacity>.01}if(!W.active&&(Math.abs(W.vAz)>.001||Math.abs(W.vEl)>.001)){W.az+=W.vAz*T,W.el+=W.vEl*T,ie();let $=Math.exp(-3.4*T);W.vAz*=$,W.vEl*=$,Math.abs(W.vAz)<=.001&&(W.vAz=0),Math.abs(W.vEl)<=.001&&(W.vEl=0)}if(ee(),Ae.updateMatrixWorld(!0),X.length){U.up.set(0,1,0),z&&U.up.applyAxisAngle(q,-kn.degToRad(z)),U.position.copy(q).multiplyScalar(1e3),U.lookAt(0,0,0),U.updateMatrixWorld();let $=new D().setFromMatrixColumn(U.matrixWorld,0),ue=new D().setFromMatrixColumn(U.matrixWorld,1),De=Ae.matrixWorld,Re=1e9,ae=-1e9,de=1e9,Qe=-1e9;for(let on of X){let lt=ge(on,I);lt.z-=se;for(let At of on.cRoot){A.copy(At).add(lt).applyMatrix4(De);let Xt=A.dot($),xt=A.dot(ue);Xt<Re&&(Re=Xt),Xt>ae&&(ae=Xt),xt<de&&(de=xt),xt>Qe&&(Qe=xt)}}let Fe=Xe(),He=he-Fe.l-Fe.r,dt=We-Fe.t-Fe.b,Ee=(Ne()?.8:.74)+((Ne()?.9:.94)-(Ne()?.8:.74))*I,gt=Math.min(He/Math.max(1,ae-Re),dt/Math.max(1,Qe-de))*Ee,Ke=(Re+ae)/2,Dt=(de+Qe)/2-(Fe.b-Fe.t)/2/gt;yt?($e=gi($e,gt,9,T),ut=gi(ut,Ke,9,T),pe=gi(pe,Dt,9,T)):($e=gt,ut=Ke,pe=Dt,yt=!0);let Mt=$e,Li=ut,An=pe;if(f.focus>=0){let on=X[f.focus],lt=Math.max(30,on.size),At=Math.min(He,dt)/lt*(Ne()?.9:.78);Mt=$e+(At-$e)*le,Li=ut*(1-le),An=pe*(1-le)+-(Ne()?20:30)/At*le}tt=Mt,U.zoom=tt,U.updateProjectionMatrix(),nt.copy($).multiplyScalar(Li).addScaledVector(ue,An),U.position.copy(nt).addScaledVector(q,1e3),U.lookAt(nt),U.updateMatrixWorld()}S.render(b,U),(f.labelsOn||h.classList.contains("on"))&&oa(),requestAnimationFrame(la)}let is="line";function ca(){let m=1e9,T=-1e9;for(let I of X){let C=I.at[2]-ns.z+I.off;m=Math.min(m,C+I.bb.min.z),T=Math.max(T,C+I.bb.max.z)}return X.length?(m+T)/2:0}return(async()=>{vt();try{await st()}catch(T){console.error(T),x("Could not load the parts.");return}_n(),i.classList.add("tcx-ready"),f.ready=!0;let m=new URLSearchParams(location.search);m.has("x")&&(f.ex=Math.max(0,Math.min(1,parseFloat(m.get("x"))/100))),m.has("pieza")&&gn(parseInt(m.get("pieza"),10)-1),requestAnimationFrame(la)})(),f.isolate=gn,f.unisolate=xn,f.animateTo=J,f.orbit=()=>({az:W.az,el:W.el,az0:N,el0:G,vAz:W.vAz,vEl:W.vEl}),f.setOrbit=(m,T)=>{W.az=N+m,W.el=Math.max(Y,Math.min(V,G+T)),W.vAz=0,W.vEl=0},f.setX=m=>{f.tween=null,ve(m)},f}window.TCX={mount:_f,PIEZAS:mn};function gf(){document.querySelectorAll("[data-tcx-mount]").forEach(i=>_f(i))}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",gf):gf()});t4();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
