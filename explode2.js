(()=>{var zi=(i,e,t)=>()=>{if(t)throw t[0];try{return i&&(e=i(i=0)),e}catch(n){throw t=[n],n}};var vf=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function yf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Mf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Cs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ud(){let i=Cs("canvas");return i.style.display="block",i}function Mr(...i){let e="THREE."+i.shift();Is?Is("log",e,...i):console.log(e,...i)}function hd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Fe(...i){i=hd(i);let e="THREE."+i.shift();if(Is)Is("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Xe(...i){i=hd(i);let e="THREE."+i.shift();if(Is)Is("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Wi(...i){let e=i.join(" ");e in Ou||(Ou[e]=!0,Fe(...i))}function dd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function kn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]+"-"+nn[e&255]+nn[e>>8&255]+"-"+nn[e>>16&15|64]+nn[e>>24&255]+"-"+nn[t&63|128]+nn[t>>8&255]+"-"+nn[t>>16&255]+nn[t>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function lt(i,e,t){return Math.max(e,Math.min(t,i))}function Bc(i,e){return(i%e+e)%e}function Sf(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function bf(i,e,t){return i!==e?(t-i)/(e-i):0}function xr(i,e,t){return(1-t)*i+t*e}function Tf(i,e,t,n){return xr(i,e,1-Math.exp(-t*n))}function Ef(i,e=1){return e-Math.abs(Bc(i,e*2)-e)}function Af(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function wf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Rf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Cf(i,e){return i+Math.random()*(e-i)}function If(i){return i*(.5-Math.random())}function Pf(i){i!==void 0&&(Bu=i);let e=Bu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Lf(i){return i*Ts}function Nf(i){return i*Yi}function Df(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Uf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function zc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ff(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),d=a((e-n)/2),p=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*h,l*d,o*c);break;case"YZY":i.set(l*d,o*u,l*h,o*c);break;case"ZXZ":i.set(l*h,l*d,o*u,o*c);break;case"XZX":i.set(o*u,l*m,l*p,o*c);break;case"YXY":i.set(l*p,o*u,l*m,o*c);break;case"ZYZ":i.set(l*m,l*p,o*u,o*c);break;default:Fe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ll(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function kc(i,e){if(e.constructor===Float32Array)return i;let t=ll(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Hc(i,e){if(e.constructor===Float32Array)return i;let t=ll(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}function Of(){let i={enabled:!0,workingColorSpace:ln,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Mt&&(s.r=oi(s.r),s.g=oi(s.g),s.b=oi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Mt&&(s.r=Es(s.r),s.g=Es(s.g),s.b=Es(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Mi?yr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ln]:{primaries:e,whitePoint:n,transfer:yr,toXYZ:ku,fromXYZ:Hu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:e,whitePoint:n,transfer:Mt,toXYZ:ku,fromXYZ:Hu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),i}function oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Es(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Sl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?$a.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Fe("Texture: Unable to serialize Texture."),{})}function El(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function Nl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Hi.fromArray(i,r);let o=s.x*Math.abs(Hi.x)+s.y*Math.abs(Hi.y)+s.z*Math.abs(Hi.z),l=e.dot(Hi),c=t.dot(Hi),u=n.dot(Hi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}function Ju(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=kn()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}function Qf(i,e,t,n,s,r,a,o){let l;if(e.side===Jt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===qn,o),l===null)return null;Aa.copy(o),Aa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Aa);return c<t.near||c>t.far?null:{distance:c,point:Aa.clone(),object:i}}function wa(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Sa),i.getVertexPosition(l,ba),i.getVertexPosition(c,Ta);let u=Qf(i,e,t,n,Sa,ba,Ta,Qu);if(u){let h=new L;ri.getBarycoord(Qu,Sa,ba,Ta,h),s&&(u.uv=ri.getInterpolatedAttribute(s,o,l,c,h,new ve)),r&&(u.uv1=ri.getInterpolatedAttribute(r,o,l,c,h,new ve)),a&&(u.normal=ri.getInterpolatedAttribute(a,o,l,c,h,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new L,materialIndex:0};ri.getNormal(Sa,ba,Ta,d.normal),u.face=d,u.barycoord=h}return u}function La(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(to.fromBufferAttribute(o,s),no.fromBufferAttribute(o,r),t.distanceSqToSegment(to,no,Hl,ch)>n)return;Hl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Hl);if(!(c<e.near||c>e.far))return{distance:c,point:ch.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}function fh(i,e,t,n,s,r,a){let o=Ql.distanceSqToPoint(i);if(o<t){let l=new L;Ql.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}function Gc(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,p=(o-a)/u-(l-a)/(u+h)+(l-o)/h;d*=u,p*=u,s(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}function gh(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function sp(i,e){let t=1-i;return t*t*e}function rp(i,e){return 2*(1-i)*i*e}function ap(i,e){return i*i*e}function _r(i,e,t,n){return sp(i,e)+rp(i,t)+ap(i,n)}function op(i,e){let t=1-i;return t*t*t*e}function lp(i,e){let t=1-i;return 3*t*t*i*e}function cp(i,e){return 3*(1-i)*i*i*e}function up(i,e){return i*i*i*e}function vr(i,e,t,n,s){return op(i,e)+lp(i,t)+cp(i,n)+up(i,s)}function hp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=md(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=gp(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let u=o,h=l;for(let d=t;d<s;d+=t){let p=i[d],m=i[d+1];p<o&&(o=p),m<l&&(l=m),p>u&&(u=p),m>h&&(h=m)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return Br(r,a,t,o,l,c,0),a}function md(i,e,t,n,s){let r;if(s===wp(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=xh(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=xh(a/n|0,i[a],i[a+1],r);return r&&Hs(r,r.next)&&(kr(r),r=r.next),r}function Qi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Hs(t,t.next)||It(t.prev,t,t.next)===0)){if(kr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Br(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Mp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?fp(i,n,s,r):dp(i)){e.push(l.i,i.i,c.i),kr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=pp(Qi(i),e),Br(i,e,t,n,s,r,2)):a===2&&mp(i,e,t,n,s,r):Br(Qi(i),e,t,n,s,r,1);break}}}function dp(i){let e=i.prev,t=i,n=i.next;if(It(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(s,r,a),h=Math.min(o,l,c),d=Math.max(s,r,a),p=Math.max(o,l,c),m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=d&&m.y>=h&&m.y<=p&&mr(s,o,r,l,a,c,m.x,m.y)&&It(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function fp(i,e,t,n){let s=i.prev,r=i,a=i.next;if(It(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,d=a.y,p=Math.min(o,l,c),m=Math.min(u,h,d),v=Math.max(o,l,c),g=Math.max(u,h,d),f=tc(p,m,e,t,n),S=tc(v,g,e,t,n),T=i.prevZ,M=i.nextZ;for(;T&&T.z>=f&&M&&M.z<=S;){if(T.x>=p&&T.x<=v&&T.y>=m&&T.y<=g&&T!==s&&T!==a&&mr(o,u,l,h,c,d,T.x,T.y)&&It(T.prev,T,T.next)>=0||(T=T.prevZ,M.x>=p&&M.x<=v&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&mr(o,u,l,h,c,d,M.x,M.y)&&It(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;T&&T.z>=f;){if(T.x>=p&&T.x<=v&&T.y>=m&&T.y<=g&&T!==s&&T!==a&&mr(o,u,l,h,c,d,T.x,T.y)&&It(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;M&&M.z<=S;){if(M.x>=p&&M.x<=v&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&mr(o,u,l,h,c,d,M.x,M.y)&&It(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function pp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Hs(n,s)&&xd(n,t,t.next,s)&&zr(n,s)&&zr(s,n)&&(e.push(n.i,t.i,s.i),kr(t),kr(t.next),t=i=s),t=t.next}while(t!==i);return Qi(t)}function mp(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Tp(a,o)){let l=_d(a,o);a=Qi(a,a.next),l=Qi(l,l.next),Br(a,e,t,n,s,r,0),Br(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function gp(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=md(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(bp(c))}s.sort(xp);for(let r=0;r<s.length;r++)t=_p(s[r],t);return t}function xp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function _p(i,e){let t=vp(i,e);if(!t)return e;let n=_d(t,i);return Qi(n,n.next),Qi(t,t.next)}function vp(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Hs(i,t))return t;do{if(Hs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&gd(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);zr(t,i)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&yp(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function yp(i,e){return It(i.prev,i,e.prev)<0&&It(e.next,i,i.next)<0}function Mp(i,e,t,n){let s=i;do s.z===0&&(s.z=tc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Sp(s)}function Sp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function tc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function bp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function gd(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function mr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&gd(i,e,t,n,s,r,a,o)}function Tp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Ep(i,e)&&(zr(i,e)&&zr(e,i)&&Ap(i,e)&&(It(i.prev,i,e.prev)||It(i,e.prev,e))||Hs(i,e)&&It(i.prev,i,i.next)>0&&It(e.prev,e,e.next)>0)}function It(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Hs(i,e){return i.x===e.x&&i.y===e.y}function xd(i,e,t,n){let s=za(It(i,e,t)),r=za(It(i,e,n)),a=za(It(t,n,i)),o=za(It(t,n,e));return!!(s!==r&&a!==o||s===0&&Ba(i,t,e)||r===0&&Ba(i,n,e)||a===0&&Ba(t,i,n)||o===0&&Ba(t,e,n))}function Ba(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function za(i){return i>0?1:i<0?-1:0}function Ep(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&xd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function zr(i,e){return It(i.prev,i,i.next)<0?It(i,e,i.next)>=0&&It(i,i.prev,e)>=0:It(i,e,i.prev)<0||It(i,i.next,e)<0}function Ap(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function _d(i,e){let t=nc(i.i,i.x,i.y),n=nc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function xh(i,e,t,n){let s=nc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function kr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function nc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function wp(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}function _h(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function vh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}function Cp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function os(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(yh(s))s.isRenderTargetTexture?(Fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(yh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function rn(i){let e={};for(let t=0;t<i.length;t++){let n=os(i[t]);for(let s in n)e[s]=n[s]}return e}function yh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ip(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Vc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}function Ri(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function gr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Np(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Mh(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function Dp(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}function yd(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Up(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Fp(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=yd(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Up(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function Sh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function bh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}function Op(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return mi;case"vector":case"vector2":case"vector3":case"vector4":return Di;case"color":return Hr;case"quaternion":return gi;case"bool":case"boolean":return pi;case"string":return xi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Bp(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Op(i.type);if(i.times===void 0){let n=[],s=[];Dp(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),gr(i.settings)&&(t.settings={inTangents:Ri(i.settings.inTangents,Float32Array),outTangents:Ri(i.settings.outTangents,Float32Array)}),t}function Th(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}function Ih(i,e){return i.distance-e.distance}function cc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)cc(r[a],e,t,!0)}}function qc(i,e,t,n){let s=Yp(n);switch(t){case Ic:return i*e;case wo:return i*e/s.components*s.byteLength;case Ro:return i*e/s.components*s.byteLength;case Ui:return i*e*2/s.components*s.byteLength;case Co:return i*e*2/s.components*s.byteLength;case Pc:return i*e*3/s.components*s.byteLength;case In:return i*e*4/s.components*s.byteLength;case Io:return i*e*4/s.components*s.byteLength;case $r:case jr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Qr:case ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Lo:case Do:return Math.max(i,16)*Math.max(e,8)/4;case Po:case No:return Math.max(i,8)*Math.max(e,8)/2;case Uo:case Fo:case Bo:case zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Oo:case ta:case ko:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Go:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Vo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Wo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Xo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case qo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Yo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ko:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Zo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Jo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case $o:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case jo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Qo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case el:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case tl:case nl:case il:return Math.ceil(i/4)*Math.ceil(e/4)*16;case sl:case rl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case na:case al:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Yp(i){switch(i){case gn:case Ac:return{byteLength:1,components:1};case js:case wc:case zn:return{byteLength:2,components:1};case Eo:case Ao:return{byteLength:2,components:4};case Bn:case To:case bn:return{byteLength:4,components:1};case Rc:case Cc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var Ph,hc,Lh,Jr,Nh,Ks,qn,Jt,mn,ts,Zs,dc,fc,pc,Dh,ns,Uh,Fh,Oh,Bh,zh,kh,Hh,Gh,mc,gc,Vh,Wh,Xh,qh,Yh,Kh,Zh,Jh,$h,Wa,Xa,qa,As,Ya,Ka,Za,Ja,xc,jh,Qh,Yn,_c,vc,yc,Mc,Sc,bc,Tc,Kl,ed,Ec,is,Js,Mo,So,Ci,wn,ws,zt,bo,ss,Vt,$s,Cn,gn,Ac,wc,js,To,Bn,bn,zn,Eo,Ao,rs,Rc,Cc,Ic,Pc,In,li,yi,wo,Ro,Ui,Co,Io,$r,jr,Qr,ea,Po,Lo,No,Do,Uo,Fo,Oo,Bo,zo,ta,ko,Ho,Go,Vo,Wo,Xo,qo,Yo,Ko,Zo,Jo,$o,jo,Qo,el,tl,nl,il,sl,rl,na,al,Xi,qi,Ga,Zl,Jl,$l,jl,td,Lc,ia,Qs,nd,ol,id,Mi,Ft,ln,yr,Mt,Va,sd,rd,ad,od,Nc,ld,cd,Dc,Uc,Fc,Oc,Rn,Rs,Ou,Is,fd,Vn,nn,Bu,Ts,Yi,as,ve,Wt,L,yl,zu,Ze,Ml,ku,Hu,ot,us,$a,Bf,Ps,zf,bl,Xt,St,ja,yn,Sr,Qa,qe,hs,Un,kf,Hf,bi,da,xn,Gu,Vu,ci,Ls,Gf,Wu,ds,Qn,fa,or,Vf,Wf,Xu,qu,Yu,Ku,Xf,fs,Tl,Pt,Qt,qf,Ns,pd,Ti,pa,Ye,sn,br,Fn,ei,Al,ti,ps,ms,Zu,wl,Rl,Cl,Il,Pl,Ll,ri,cn,ni,On,ma,gs,xs,_s,Ei,Ai,ki,lr,ga,xa,Hi,Ht,_a,Yf,Ot,Tr,Er,Bt,Kf,cr,Dl,dn,Zf,An,Ul,vs,_n,ur,Zt,Nt,Ds,on,Us,Fl,Jf,$f,vn,jf,fn,ii,Ol,va,ya,Ii,Mn,$u,Gi,Ma,ju,Sa,ba,Ta,Bl,Ea,Qu,Aa,Dt,hr,eh,th,ep,nh,Ra,zl,ih,kl,Ar,Fs,Os,sh,tp,wr,ui,ys,rh,Ca,ah,np,dr,fr,Rr,Vi,ip,Ia,Pi,oh,eo,hi,to,no,lh,pr,Pa,Hl,ch,Ki,uh,hh,Li,Zi,Bs,dh,Ql,Na,Da,Cr,Ir,Pr,di,Lr,Nr,fi,Ji,Ua,Fa,Gl,Oa,zs,Sn,ks,io,ph,mh,Vl,Wl,Xl,so,Dr,ro,Ur,ao,Fr,oo,Or,ec,lo,$i,ji,ic,ai,Gs,Rp,Ni,vd,Pp,Lp,un,co,es,hn,uo,ho,Vs,Wn,fo,po,mo,go,pn,pi,Hr,mi,xo,gi,xi,Di,Gr,Gn,_o,Md,Xn,si,sc,Ws,Ms,vo,Vr,Xs,ql,Eh,Ah,qs,ka,Ha,Hn,Wr,wi,wh,Rh,jt,rc,Xr,ac,qr,_i,oc,Yr,vi,Yl,Kr,Ss,bs,Ys,yo,Wc,zp,Xc,kp,Hp,Gp,Vp,Wp,Xp,qp,lc,Et,i4,Ch,Zr,uc,Yc=zi(()=>{Ph=0,hc=1,Lh=2,Jr=1,Nh=2,Ks=3,qn=0,Jt=1,mn=2,ts=0,Zs=1,dc=2,fc=3,pc=4,Dh=5,ns=100,Uh=101,Fh=102,Oh=103,Bh=104,zh=200,kh=201,Hh=202,Gh=203,mc=204,gc=205,Vh=206,Wh=207,Xh=208,qh=209,Yh=210,Kh=211,Zh=212,Jh=213,$h=214,Wa=0,Xa=1,qa=2,As=3,Ya=4,Ka=5,Za=6,Ja=7,xc=0,jh=1,Qh=2,Yn=0,_c=1,vc=2,yc=3,Mc=4,Sc=5,bc=6,Tc=7,Kl="attached",ed="detached",Ec=300,is=301,Js=302,Mo=303,So=304,Ci=1e3,wn=1001,ws=1002,zt=1003,bo=1004,ss=1005,Vt=1006,$s=1007,Cn=1008,gn=1009,Ac=1010,wc=1011,js=1012,To=1013,Bn=1014,bn=1015,zn=1016,Eo=1017,Ao=1018,rs=1020,Rc=35902,Cc=35899,Ic=1021,Pc=1022,In=1023,li=1026,yi=1027,wo=1028,Ro=1029,Ui=1030,Co=1031,Io=1033,$r=33776,jr=33777,Qr=33778,ea=33779,Po=35840,Lo=35841,No=35842,Do=35843,Uo=36196,Fo=37492,Oo=37496,Bo=37488,zo=37489,ta=37490,ko=37491,Ho=37808,Go=37809,Vo=37810,Wo=37811,Xo=37812,qo=37813,Yo=37814,Ko=37815,Zo=37816,Jo=37817,$o=37818,jo=37819,Qo=37820,el=37821,tl=36492,nl=36494,il=36495,sl=36283,rl=36284,na=36285,al=36286,Xi=2300,qi=2301,Ga=2302,Zl=2303,Jl=2400,$l=2401,jl=2402,td=2500,Lc=0,ia=1,Qs=2,nd=3200,ol=0,id=1,Mi="",Ft="srgb",ln="srgb-linear",yr="linear",Mt="srgb",Va=7680,sd=519,rd=512,ad=513,od=514,Nc=515,ld=516,cd=517,Dc=518,Uc=519,Fc=35044,Oc="300 es",Rn=2e3,Rs=2001;Ou={},Is=null;fd={[Wa]:Wa,[qa]:Za,[Ya]:Ya,[As]:Ka,[Xa]:Xa,[Za]:qa,[Ja]:Ja,[Ka]:As},Vn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bu=1234567,Ts=Math.PI/180,Yi=180/Math.PI;as={DEG2RAD:Ts,RAD2DEG:Yi,generateUUID:kn,clamp:lt,euclideanModulo:Bc,mapLinear:Sf,inverseLerp:bf,lerp:xr,damp:Tf,pingpong:Ef,smoothstep:Af,smootherstep:wf,randInt:Rf,randFloat:Cf,randFloatSpread:If,seededRandom:Pf,degToRad:Lf,radToDeg:Nf,isPowerOfTwo:Df,ceilPowerOfTwo:Uf,floorPowerOfTwo:zc,setQuaternionFromProperEuler:Ff,normalize:Hc,denormalize:kc},ve=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Wt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[a+0],p=r[a+1],m=r[a+2],v=r[a+3];if(h!==v||l!==d||c!==p||u!==m){let g=l*d+c*p+u*m+h*v;g<0&&(d=-d,p=-p,m=-m,v=-v,g=-g);let f=1-o;if(g<.9995){let S=Math.acos(g),T=Math.sin(S);f=Math.sin(f*S)/T,o=Math.sin(o*S)/T,l=l*f+d*o,c=c*f+p*o,u=u*f+m*o,h=h*f+v*o}else{l=l*f+d*o,c=c*f+p*o,u=u*f+m*o,h=h*f+v*o;let S=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=S,c*=S,u*=S,h*=S}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],d=r[a+1],p=r[a+2],m=r[a+3];return e[t]=o*m+u*h+l*p-c*d,e[t+1]=l*m+u*d+c*h-o*p,e[t+2]=c*m+u*p+o*d-l*h,e[t+3]=u*m-o*h-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),d=l(n/2),p=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*p*m,this._y=c*p*h-d*u*m,this._z=c*u*m+d*p*h,this._w=c*u*h-d*p*m;break;case"YXZ":this._x=d*u*h+c*p*m,this._y=c*p*h-d*u*m,this._z=c*u*m-d*p*h,this._w=c*u*h+d*p*m;break;case"ZXY":this._x=d*u*h-c*p*m,this._y=c*p*h+d*u*m,this._z=c*u*m+d*p*h,this._w=c*u*h-d*p*m;break;case"ZYX":this._x=d*u*h-c*p*m,this._y=c*p*h+d*u*m,this._z=c*u*m-d*p*h,this._w=c*u*h+d*p*m;break;case"YZX":this._x=d*u*h+c*p*m,this._y=c*p*h+d*u*m,this._z=c*u*m-d*p*h,this._w=c*u*h-d*p*m;break;case"XZY":this._x=d*u*h-c*p*m,this._y=c*p*h-d*u*m,this._z=c*u*m+d*p*h,this._w=c*u*h+d*p*m;break;default:Fe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>h){let p=2*Math.sqrt(1+n-o-h);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>h){let p=2*Math.sqrt(1+o-n-h);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yl.copy(this).projectOnVector(e),this.sub(yl)}reflect(e){return this.sub(yl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yl=new L,zu=new Wt,Ze=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],p=n[5],m=n[8],v=s[0],g=s[3],f=s[6],S=s[1],T=s[4],M=s[7],w=s[2],E=s[5],x=s[8];return r[0]=a*v+o*S+l*w,r[3]=a*g+o*T+l*E,r[6]=a*f+o*M+l*x,r[1]=c*v+u*S+h*w,r[4]=c*g+u*T+h*E,r[7]=c*f+u*M+h*x,r[2]=d*v+p*S+m*w,r[5]=d*g+p*T+m*E,r[8]=d*f+p*M+m*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,d=o*l-u*r,p=c*r-a*l,m=t*h+n*d+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=h*v,e[1]=(s*c-u*n)*v,e[2]=(o*n-s*a)*v,e[3]=d*v,e[4]=(u*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=p*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Wi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ml.makeScale(e,t)),this}rotate(e){return Wi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ml.makeRotation(-e)),this}translate(e,t){return Wi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ml.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ml=new Ze,ku=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hu=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ot=Of();$a=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{us===void 0&&(us=Cs("canvas")),us.width=e.width,us.height=e.height;let s=us.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=us}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Cs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=oi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(oi(t[n]/255)*255):t[n]=oi(t[n]);return{data:t,width:e.width,height:e.height}}else return Fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Bf=0,Ps=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=kn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Sl(s[a].image)):r.push(Sl(s[a]))}else r=Sl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};zf=0,bl=new L,Xt=class i extends Vn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=wn,s=wn,r=Vt,a=Cn,o=In,l=gn,c=i.DEFAULT_ANISOTROPY,u=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=kn(),this.name="",this.source=new Ps(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bl).x}get height(){return this.source.getSize(bl).y}get depth(){return this.source.getSize(bl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Fe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Fe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ec)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ci:e.x=e.x-Math.floor(e.x);break;case wn:e.x=e.x<0?0:1;break;case ws:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ci:e.y=e.y-Math.floor(e.y);break;case wn:e.y=e.y<0?0:1;break;case ws:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xt.DEFAULT_IMAGE=null;Xt.DEFAULT_MAPPING=Ec;Xt.DEFAULT_ANISOTROPY=1;St=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],p=l[5],m=l[9],v=l[2],g=l[6],f=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,M=(p+1)/2,w=(f+1)/2,E=(u+d)/4,x=(h+v)/4,b=(m+g)/4;return T>M&&T>w?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=E/n,r=x/n):M>w?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=E/s,r=b/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=x/r,s=b/r),this.set(n,s,r,t),this}let S=Math.sqrt((g-m)*(g-m)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(S)<.001&&(S=1),this.x=(g-m)/S,this.y=(h-v)/S,this.z=(d-u)/S,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ja=class extends Vn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Xt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Vt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ps(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},yn=class extends ja{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Sr=class extends Xt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Qa=class extends Xt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},qe=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,u,h,d,p,m,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,h,d,p,m,v,g)}set(e,t,n,s,r,a,o,l,c,u,h,d,p,m,v,g){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=u,f[10]=h,f[14]=d,f[3]=p,f[7]=m,f[11]=v,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/hs.setFromMatrixColumn(e,0).length(),r=1/hs.setFromMatrixColumn(e,1).length(),a=1/hs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=a*u,p=a*h,m=o*u,v=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+m*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=m+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*u,p=l*h,m=c*u,v=c*h;t[0]=d+v*o,t[4]=m*o-p,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=p*o-m,t[6]=v+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*u,p=l*h,m=c*u,v=c*h;t[0]=d-v*o,t[4]=-a*h,t[8]=m+p*o,t[1]=p+m*o,t[5]=a*u,t[9]=v-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*u,p=a*h,m=o*u,v=o*h;t[0]=l*u,t[4]=m*c-p,t[8]=d*c+v,t[1]=l*h,t[5]=v*c+d,t[9]=p*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,m=o*l,v=o*c;t[0]=l*u,t[4]=v-d*h,t[8]=m*h+p,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*h+m,t[10]=d-v*h}else if(e.order==="XZY"){let d=a*l,p=a*c,m=o*l,v=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+v,t[5]=a*u,t[9]=p*h-m,t[2]=m*h-p,t[6]=o*u,t[10]=v*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(kf,e,Hf)}lookAt(e,t,n){let s=this.elements;return xn.subVectors(e,t),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),bi.crossVectors(n,xn),bi.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),bi.crossVectors(n,xn)),bi.normalize(),da.crossVectors(xn,bi),s[0]=bi.x,s[4]=da.x,s[8]=xn.x,s[1]=bi.y,s[5]=da.y,s[9]=xn.y,s[2]=bi.z,s[6]=da.z,s[10]=xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],p=n[13],m=n[2],v=n[6],g=n[10],f=n[14],S=n[3],T=n[7],M=n[11],w=n[15],E=s[0],x=s[4],b=s[8],N=s[12],I=s[1],U=s[5],k=s[9],W=s[13],P=s[2],G=s[6],V=s[10],X=s[14],ie=s[3],q=s[7],Q=s[11],te=s[15];return r[0]=a*E+o*I+l*P+c*ie,r[4]=a*x+o*U+l*G+c*q,r[8]=a*b+o*k+l*V+c*Q,r[12]=a*N+o*W+l*X+c*te,r[1]=u*E+h*I+d*P+p*ie,r[5]=u*x+h*U+d*G+p*q,r[9]=u*b+h*k+d*V+p*Q,r[13]=u*N+h*W+d*X+p*te,r[2]=m*E+v*I+g*P+f*ie,r[6]=m*x+v*U+g*G+f*q,r[10]=m*b+v*k+g*V+f*Q,r[14]=m*N+v*W+g*X+f*te,r[3]=S*E+T*I+M*P+w*ie,r[7]=S*x+T*U+M*G+w*q,r[11]=S*b+T*k+M*V+w*Q,r[15]=S*N+T*W+M*X+w*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],p=e[14],m=e[3],v=e[7],g=e[11],f=e[15],S=l*p-c*d,T=o*p-c*h,M=o*d-l*h,w=a*p-c*u,E=a*d-l*u,x=a*h-o*u;return t*(v*S-g*T+f*M)-n*(m*S-g*w+f*E)+s*(m*T-v*w+f*x)-r*(m*M-v*E+g*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],p=e[11],m=e[12],v=e[13],g=e[14],f=e[15],S=t*o-n*a,T=t*l-s*a,M=t*c-r*a,w=n*l-s*o,E=n*c-r*o,x=s*c-r*l,b=u*v-h*m,N=u*g-d*m,I=u*f-p*m,U=h*g-d*v,k=h*f-p*v,W=d*f-p*g,P=S*W-T*k+M*U+w*I-E*N+x*b;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/P;return e[0]=(o*W-l*k+c*U)*G,e[1]=(s*k-n*W-r*U)*G,e[2]=(v*x-g*E+f*w)*G,e[3]=(d*E-h*x-p*w)*G,e[4]=(l*I-a*W-c*N)*G,e[5]=(t*W-s*I+r*N)*G,e[6]=(g*M-m*x-f*T)*G,e[7]=(u*x-d*M+p*T)*G,e[8]=(a*k-o*I+c*b)*G,e[9]=(n*I-t*k-r*b)*G,e[10]=(m*E-v*M+f*S)*G,e[11]=(h*M-u*E-p*S)*G,e[12]=(o*N-a*U-l*b)*G,e[13]=(t*U-n*N+s*b)*G,e[14]=(v*T-m*w-g*S)*G,e[15]=(u*w-h*T+d*S)*G,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,d=r*c,p=r*u,m=r*h,v=a*u,g=a*h,f=o*h,S=l*c,T=l*u,M=l*h,w=n.x,E=n.y,x=n.z;return s[0]=(1-(v+f))*w,s[1]=(p+M)*w,s[2]=(m-T)*w,s[3]=0,s[4]=(p-M)*E,s[5]=(1-(d+f))*E,s[6]=(g+S)*E,s[7]=0,s[8]=(m+T)*x,s[9]=(g-S)*x,s[10]=(1-(d+v))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=hs.set(s[0],s[1],s[2]).length(),o=hs.set(s[4],s[5],s[6]).length(),l=hs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Un.copy(this);let c=1/a,u=1/o,h=1/l;return Un.elements[0]*=c,Un.elements[1]*=c,Un.elements[2]*=c,Un.elements[4]*=u,Un.elements[5]*=u,Un.elements[6]*=u,Un.elements[8]*=h,Un.elements[9]*=h,Un.elements[10]*=h,t.setFromRotationMatrix(Un),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Rn,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),p=(n+s)/(n-s),m,v;if(l)m=r/(a-r),v=a*r/(a-r);else if(o===Rn)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Rs)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Rn,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),p=-(n+s)/(n-s),m,v;if(l)m=1/(a-r),v=a/(a-r);else if(o===Rn)m=-2/(a-r),v=-(a+r)/(a-r);else if(o===Rs)m=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},hs=new L,Un=new qe,kf=new L(0,0,0),Hf=new L(1,1,1),bi=new L,da=new L,xn=new L,Gu=new qe,Vu=new Wt,ci=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(lt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-lt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Gu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Vu.setFromEuler(this),this.setFromQuaternion(Vu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ci.DEFAULT_ORDER="XYZ";Ls=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Gf=0,Wu=new L,ds=new Wt,Qn=new qe,fa=new L,or=new L,Vf=new L,Wf=new Wt,Xu=new L(1,0,0),qu=new L(0,1,0),Yu=new L(0,0,1),Ku={type:"added"},Xf={type:"removed"},fs={type:"childadded",child:null},Tl={type:"childremoved",child:null},Pt=class i extends Vn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gf++}),this.uuid=kn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new ci,n=new Wt,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qe},normalMatrix:{value:new Ze}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ls,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ds.setFromAxisAngle(e,t),this.quaternion.multiply(ds),this}rotateOnWorldAxis(e,t){return ds.setFromAxisAngle(e,t),this.quaternion.premultiply(ds),this}rotateX(e){return this.rotateOnAxis(Xu,e)}rotateY(e){return this.rotateOnAxis(qu,e)}rotateZ(e){return this.rotateOnAxis(Yu,e)}translateOnAxis(e,t){return Wu.copy(e).applyQuaternion(this.quaternion),this.position.add(Wu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Xu,e)}translateY(e){return this.translateOnAxis(qu,e)}translateZ(e){return this.translateOnAxis(Yu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?fa.copy(e):fa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qn.lookAt(or,fa,this.up):Qn.lookAt(fa,or,this.up),this.quaternion.setFromRotationMatrix(Qn),s&&(Qn.extractRotation(s.matrixWorld),ds.setFromRotationMatrix(Qn),this.quaternion.premultiply(ds.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Xe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ku),fs.child=e,this.dispatchEvent(fs),fs.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Xf),Tl.child=e,this.dispatchEvent(Tl),Tl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ku),fs.child=e,this.dispatchEvent(fs),fs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,e,Vf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,Wf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),p=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Pt.DEFAULT_UP=new L(0,1,0);Pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Qt=class extends Pt{constructor(){super(),this.isGroup=!0,this.type="Group"}},qf={type:"move"},Ns=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,n),f=this._getHandJoint(c,v);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,m=.005;c.inputState.pinching&&d>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(qf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Qt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},pd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},pa={h:0,s:0,l:0};Ye=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ot.workingColorSpace){if(e=Bc(e,1),t=lt(t,0,1),n=lt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=El(a,r,e+1/3),this.g=El(a,r,e),this.b=El(a,r,e-1/3)}return ot.colorSpaceToWorking(this,s),this}setStyle(e,t=Ft){function n(r){r!==void 0&&parseFloat(r)<1&&Fe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Fe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Fe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){let n=pd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Fe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=oi(e.r),this.g=oi(e.g),this.b=oi(e.b),this}copyLinearToSRGB(e){return this.r=Es(e.r),this.g=Es(e.g),this.b=Es(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return ot.workingToColorSpace(sn.copy(this),e),Math.round(lt(sn.r*255,0,255))*65536+Math.round(lt(sn.g*255,0,255))*256+Math.round(lt(sn.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(sn.copy(this),t);let n=sn.r,s=sn.g,r=sn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(sn.copy(this),t),e.r=sn.r,e.g=sn.g,e.b=sn.b,e}getStyle(e=Ft){ot.workingToColorSpace(sn.copy(this),e);let t=sn.r,n=sn.g,s=sn.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ti),this.setHSL(Ti.h+e,Ti.s+t,Ti.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ti),e.getHSL(pa);let n=xr(Ti.h,pa.h,t),s=xr(Ti.s,pa.s,t),r=xr(Ti.l,pa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new Ye;Ye.NAMES=pd;br=class extends Pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ci,this.environmentIntensity=1,this.environmentRotation=new ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Fn=new L,ei=new L,Al=new L,ti=new L,ps=new L,ms=new L,Zu=new L,wl=new L,Rl=new L,Cl=new L,Il=new St,Pl=new St,Ll=new St,ri=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Fn.subVectors(e,t),s.cross(Fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Fn.subVectors(s,t),ei.subVectors(n,t),Al.subVectors(e,t);let a=Fn.dot(Fn),o=Fn.dot(ei),l=Fn.dot(Al),c=ei.dot(ei),u=ei.dot(Al),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,p=(c*l-o*u)*d,m=(a*u-o*l)*d;return r.set(1-p-m,m,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ti.x),l.addScaledVector(a,ti.y),l.addScaledVector(o,ti.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Il.setScalar(0),Pl.setScalar(0),Ll.setScalar(0),Il.fromBufferAttribute(e,t),Pl.fromBufferAttribute(e,n),Ll.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Il,r.x),a.addScaledVector(Pl,r.y),a.addScaledVector(Ll,r.z),a}static isFrontFacing(e,t,n,s){return Fn.subVectors(n,t),ei.subVectors(e,t),Fn.cross(ei).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fn.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),Fn.cross(ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ps.subVectors(s,n),ms.subVectors(r,n),wl.subVectors(e,n);let l=ps.dot(wl),c=ms.dot(wl);if(l<=0&&c<=0)return t.copy(n);Rl.subVectors(e,s);let u=ps.dot(Rl),h=ms.dot(Rl);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(ps,a);Cl.subVectors(e,r);let p=ps.dot(Cl),m=ms.dot(Cl);if(m>=0&&p<=m)return t.copy(r);let v=p*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(ms,o);let g=u*m-p*h;if(g<=0&&h-u>=0&&p-m>=0)return Zu.subVectors(r,s),o=(h-u)/(h-u+(p-m)),t.copy(s).addScaledVector(Zu,o);let f=1/(g+v+d);return a=v*f,o=d*f,t.copy(n).addScaledVector(ps,a).addScaledVector(ms,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},cn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(On.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(On.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=On.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,On):On.fromBufferAttribute(r,a),On.applyMatrix4(e.matrixWorld),this.expandByPoint(On);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ma.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ma.copy(n.boundingBox)),ma.applyMatrix4(e.matrixWorld),this.union(ma)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,On),On.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(lr),ga.subVectors(this.max,lr),gs.subVectors(e.a,lr),xs.subVectors(e.b,lr),_s.subVectors(e.c,lr),Ei.subVectors(xs,gs),Ai.subVectors(_s,xs),ki.subVectors(gs,_s);let t=[0,-Ei.z,Ei.y,0,-Ai.z,Ai.y,0,-ki.z,ki.y,Ei.z,0,-Ei.x,Ai.z,0,-Ai.x,ki.z,0,-ki.x,-Ei.y,Ei.x,0,-Ai.y,Ai.x,0,-ki.y,ki.x,0];return!Nl(t,gs,xs,_s,ga)||(t=[1,0,0,0,1,0,0,0,1],!Nl(t,gs,xs,_s,ga))?!1:(xa.crossVectors(Ei,Ai),t=[xa.x,xa.y,xa.z],Nl(t,gs,xs,_s,ga))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,On).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(On).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ni=[new L,new L,new L,new L,new L,new L,new L,new L],On=new L,ma=new cn,gs=new L,xs=new L,_s=new L,Ei=new L,Ai=new L,ki=new L,lr=new L,ga=new L,xa=new L,Hi=new L;Ht=new L,_a=new ve,Yf=0,Ot=class extends Vn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Fc,this.updateRanges=[],this.gpuType=bn,this.version=0,this._normalizationScale=e!==void 0?ll(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_a.fromBufferAttribute(this,t),_a.applyMatrix3(e),this.setXY(t,_a.x,_a.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):kc(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Hc(e,this.array)}},Tr=class extends Ot{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Er=class extends Ot{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Bt=class extends Ot{constructor(e,t,n){super(new Float32Array(e),t,n)}},Kf=new cn,cr=new L,Dl=new L,dn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Kf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;cr.subVectors(e,this.center);let t=cr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(cr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Dl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(cr.copy(e.center).add(Dl)),this.expandByPoint(cr.copy(e.center).sub(Dl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Zf=0,An=new qe,Ul=new Pt,vs=new L,_n=new cn,ur=new cn,Zt=new L,Nt=class i extends Vn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=kn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(yf(e)?Er:Tr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return An.makeRotationFromQuaternion(e),this.applyMatrix4(An),this}rotateX(e){return An.makeRotationX(e),this.applyMatrix4(An),this}rotateY(e){return An.makeRotationY(e),this.applyMatrix4(An),this}rotateZ(e){return An.makeRotationZ(e),this.applyMatrix4(An),this}translate(e,t,n){return An.makeTranslation(e,t,n),this.applyMatrix4(An),this}scale(e,t,n){return An.makeScale(e,t,n),this.applyMatrix4(An),this}lookAt(e){return Ul.lookAt(e),Ul.updateMatrix(),this.applyMatrix4(Ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vs).negate(),this.translate(vs.x,vs.y,vs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Bt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];_n.setFromBufferAttribute(r),this.morphTargetsRelative?(Zt.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint(Zt),Zt.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(Zt)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(_n.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ur.setFromBufferAttribute(o),this.morphTargetsRelative?(Zt.addVectors(_n.min,ur.min),_n.expandByPoint(Zt),Zt.addVectors(_n.max,ur.max),_n.expandByPoint(Zt)):(_n.expandByPoint(ur.min),_n.expandByPoint(ur.max))}_n.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Zt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Zt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Zt.fromBufferAttribute(o,c),l&&(vs.fromBufferAttribute(e,c),Zt.add(vs)),s=Math.max(s,n.distanceToSquared(Zt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ot(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new L,l[N]=new L;let u=new L,h=new L,d=new L,p=new ve,m=new ve,v=new ve,g=new L,f=new L;function S(N,I,U){c[N]=c[I]=c[U]=1,u.fromBufferAttribute(n,N),h.fromBufferAttribute(n,I),d.fromBufferAttribute(n,U),p.fromBufferAttribute(r,N),m.fromBufferAttribute(r,I),v.fromBufferAttribute(r,U),h.sub(u),d.sub(u),m.sub(p),v.sub(p);let k=1/(m.x*v.y-v.x*m.y);isFinite(k)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(d,-m.y).multiplyScalar(k),f.copy(d).multiplyScalar(m.x).addScaledVector(h,-v.x).multiplyScalar(k),o[N].add(g),o[I].add(g),o[U].add(g),l[N].add(f),l[I].add(f),l[U].add(f))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let N=0,I=T.length;N<I;++N){let U=T[N],k=U.start,W=U.count;for(let P=k,G=k+W;P<G;P+=3)S(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let M=new L,w=new L,E=new L,x=new L;function b(N){E.fromBufferAttribute(s,N),x.copy(E);let I=o[N];M.copy(I),M.sub(E.multiplyScalar(E.dot(I))).normalize(),w.crossVectors(x,I);let k=w.dot(l[N])<0?-1:1;a.setXYZW(N,M.x,M.y,M.z,k)}for(let N=0,I=n.count;N<I;++N)c[N]&&b(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ot(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,u=new L,h=new L;if(e)for(let d=0,p=e.count;d<p;d+=3){let m=e.getX(d+0),v=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,g),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Zt.fromBufferAttribute(e,t),Zt.normalize(),e.setXYZ(t,Zt.x,Zt.y,Zt.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u),p=0,m=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*u;for(let f=0;f<u;f++)d[m++]=c[p++]}return new Ot(d,u,h)}if(this.index===null)return Fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let d=c[u],p=e(d,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ds=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Fc,this.updateRanges=[],this.version=0,this.uuid=kn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ju(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ju(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};on=new L,Us=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?ll(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Mr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ot(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Mr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):kc(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Hc(e,this.data.array)}},Fl=new L,Jf=new L,$f=new Ze,vn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Fl.subVectors(n,t).cross(Jf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Fl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||$f.getNormalMatrix(e),s=this.coplanarPoint(Fl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},jf=0,fn=class extends Vn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=kn(),this.name="",this.type="Material",this.blending=Zs,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mc,this.blendDst=gc,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=As,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Va,this.stencilZFail=Va,this.stencilZPass=Va,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Fe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Fe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ye().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new vn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ve().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ve().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ii=new L,Ol=new L,va=new L,ya=new L,Ii=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ii.copy(this.origin).addScaledVector(this.direction,t),ii.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ol.copy(e).add(t).multiplyScalar(.5),va.copy(t).sub(e).normalize(),ya.copy(this.origin).sub(Ol);let r=e.distanceTo(t)*.5,a=-this.direction.dot(va),o=ya.dot(this.direction),l=-ya.dot(va),c=ya.lengthSq(),u=Math.abs(1-a*a),h,d,p,m;if(u>0)if(h=a*l-o,d=a*o-l,m=r*u,h>=0)if(d>=-m)if(d<=m){let v=1/u;h*=v,d*=v,p=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;else d<=-m?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c):d<=m?(h=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Ol).addScaledVector(va,d),p}intersectSphere(e,t){if(e.radius<0)return null;ii.subVectors(e.center,this.origin);let n=ii.dot(this.direction),s=ii.dot(ii)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ii)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,d=e.y-a.y,p=e.z-a.z,m=t.x-a.x,v=t.y-a.y,g=t.z-a.z,f=n.x-a.x,S=n.y-a.y,T=n.z-a.z,M=Math.abs(l),w=Math.abs(c),E=Math.abs(u),x,b,N,I,U,k,W,P,G,V,X,ie;if(M>=w&&M>=E?(N=l,k=h,G=m,ie=f,l>=0?(x=c,b=u,I=d,U=p,W=v,P=g,V=S,X=T):(x=u,b=c,I=p,U=d,W=g,P=v,V=T,X=S)):w>=E?(N=c,k=d,G=v,ie=S,c>=0?(x=u,b=l,I=p,U=h,W=g,P=m,V=T,X=f):(x=l,b=u,I=h,U=p,W=m,P=g,V=f,X=T)):(N=u,k=p,G=g,ie=T,u>=0?(x=l,b=c,I=h,U=d,W=m,P=v,V=f,X=S):(x=c,b=l,I=d,U=h,W=v,P=m,V=S,X=f)),N===0)return null;let q=x/N,Q=b/N,te=1/N,Re=I-q*k,ke=U-Q*k,K=W-q*G,Se=P-Q*G,Le=V-q*ie,ze=X-Q*ie,be=Le*Se-ze*K,He=Re*ze-ke*Le,ut=K*ke-Se*Re;if(s){if(be<0||He<0||ut<0)return null}else if((be<0||He<0||ut<0)&&(be>0||He>0||ut>0))return null;let Ue=be+He+ut;if(Ue===0)return null;let nt=te*(be*k+He*G+ut*ie);return(Ue>0?nt<0:nt>0)?null:this.at(nt/Ue,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mn=class extends fn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=xc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},$u=new qe,Gi=new Ii,Ma=new dn,ju=new L,Sa=new L,ba=new L,Ta=new L,Bl=new L,Ea=new L,Qu=new L,Aa=new L,Dt=class extends Pt{constructor(e=new Nt,t=new Mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Ea.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(Bl.fromBufferAttribute(h,e),a?Ea.addScaledVector(Bl,u):Ea.addScaledVector(Bl.sub(t),u))}t.add(Ea)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ma.copy(n.boundingSphere),Ma.applyMatrix4(r),Gi.copy(e.ray).recast(e.near),!(Ma.containsPoint(Gi.origin)===!1&&(Gi.intersectSphere(Ma,ju)===null||Gi.origin.distanceToSquared(ju)>(e.far-e.near)**2))&&($u.copy(r).invert(),Gi.copy(e.ray).applyMatrix4($u),!(n.boundingBox!==null&&Gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Gi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){let g=d[m],f=a[g.materialIndex],S=Math.max(g.start,p.start),T=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let M=S,w=T;M<w;M+=3){let E=o.getX(M),x=o.getX(M+1),b=o.getX(M+2);s=wa(this,f,e,n,c,u,h,E,x,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let g=m,f=v;g<f;g+=3){let S=o.getX(g),T=o.getX(g+1),M=o.getX(g+2);s=wa(this,a,e,n,c,u,h,S,T,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){let g=d[m],f=a[g.materialIndex],S=Math.max(g.start,p.start),T=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let M=S,w=T;M<w;M+=3){let E=M,x=M+1,b=M+2;s=wa(this,f,e,n,c,u,h,E,x,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let g=m,f=v;g<f;g+=3){let S=g,T=g+1,M=g+2;s=wa(this,a,e,n,c,u,h,S,T,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};hr=new St,eh=new St,th=new St,ep=new St,nh=new qe,Ra=new L,zl=new dn,ih=new qe,kl=new Ii,Ar=class extends Dt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Kl,this.bindMatrix=new qe,this.bindMatrixInverse=new qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new cn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ra),this.boundingBox.expandByPoint(Ra)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new dn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ra),this.boundingSphere.expandByPoint(Ra)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zl.copy(this.boundingSphere),zl.applyMatrix4(s),e.ray.intersectsSphere(zl)!==!1&&(ih.copy(s).invert(),kl.copy(e.ray).applyMatrix4(ih),!(this.boundingBox!==null&&kl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,kl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new St,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Kl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ed?this.bindMatrixInverse.copy(this.bindMatrix).invert():Fe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;eh.fromBufferAttribute(s.attributes.skinIndex,e),th.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(hr.copy(t),t.set(0,0,0,0)):(hr.set(t.x,t.y,t.z,1),t.set(0,0,0)),hr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=th.getComponent(r);if(a!==0){let o=eh.getComponent(r);nh.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(ep.copy(hr).applyMatrix4(nh),a)}}return t.isVector4&&(t.w=hr.w),t.applyMatrix4(this.bindMatrixInverse)}},Fs=class extends Pt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Os=class extends Xt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=zt,u=zt,h,d){super(null,a,o,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},sh=new qe,tp=new qe,wr=class i{constructor(e=[],t=[]){this.uuid=kn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Fe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:tp;sh.multiplyMatrices(o,t[r]),sh.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Os(t,e,e,In,bn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Fe("Skeleton: No bone found with UUID:",r),a=new Fs),this.bones.push(a),this.boneInverses.push(new qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},ui=class extends Ot{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ys=new qe,rh=new qe,Ca=[],ah=new cn,np=new qe,dr=new Dt,fr=new dn,Rr=class extends Dt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ui(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,np)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new cn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ys),ah.copy(e.boundingBox).applyMatrix4(ys),this.boundingBox.union(ah)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new dn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ys),fr.copy(e.boundingSphere).applyMatrix4(ys),this.boundingSphere.union(fr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(dr.geometry=this.geometry,dr.material=this.material,dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fr.copy(this.boundingSphere),fr.applyMatrix4(n),e.ray.intersectsSphere(fr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ys),rh.multiplyMatrices(n,ys),dr.matrixWorld=rh,dr.raycast(e,Ca);for(let a=0,o=Ca.length;a<o;a++){let l=Ca[a];l.instanceId=r,l.object=this,t.push(l)}Ca.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ui(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Os(new Float32Array(s*this.count),s,this.count,wo,bn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Vi=new dn,ip=new ve(.5,.5),Ia=new L,Pi=class{constructor(e=new vn,t=new vn,n=new vn,s=new vn,r=new vn,a=new vn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Rn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],p=r[7],m=r[8],v=r[9],g=r[10],f=r[11],S=r[12],T=r[13],M=r[14],w=r[15];if(s[0].setComponents(c-a,p-u,f-m,w-S).normalize(),s[1].setComponents(c+a,p+u,f+m,w+S).normalize(),s[2].setComponents(c+o,p+h,f+v,w+T).normalize(),s[3].setComponents(c-o,p-h,f-v,w-T).normalize(),n)s[4].setComponents(l,d,g,M).normalize(),s[5].setComponents(c-l,p-d,f-g,w-M).normalize();else if(s[4].setComponents(c-l,p-d,f-g,w-M).normalize(),t===Rn)s[5].setComponents(c+l,p+d,f+g,w+M).normalize();else if(t===Rs)s[5].setComponents(l,d,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vi)}intersectsSprite(e){Vi.center.set(0,0,0);let t=ip.distanceTo(e.center);return Vi.radius=.7071067811865476+t,Vi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ia.x=s.normal.x>0?e.max.x:e.min.x,Ia.y=s.normal.y>0?e.max.y:e.min.y,Ia.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ia)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},oh=new qe,eo=class i{constructor(){this.coordinateSystem=Rn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];oh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Pi),n[s].setFromProjectionMatrix(oh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Pi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}},hi=class extends fn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},to=new L,no=new L,lh=new qe,pr=new Ii,Pa=new dn,Hl=new L,ch=new L,Ki=class extends Pt{constructor(e=new Nt,t=new hi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)to.fromBufferAttribute(t,s-1),no.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=to.distanceTo(no);e.setAttribute("lineDistance",new Bt(n,1))}else Fe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pa.copy(n.boundingSphere),Pa.applyMatrix4(s),Pa.radius+=r,e.ray.intersectsSphere(Pa)===!1)return;lh.copy(s).invert(),pr.copy(e.ray).applyMatrix4(lh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let p=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let v=p,g=m-1;v<g;v+=c){let f=u.getX(v),S=u.getX(v+1),T=La(this,e,pr,l,f,S,v);T&&t.push(T)}if(this.isLineLoop){let v=u.getX(m-1),g=u.getX(p),f=La(this,e,pr,l,v,g,m-1);f&&t.push(f)}}else{let p=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let v=p,g=m-1;v<g;v+=c){let f=La(this,e,pr,l,v,v+1,v);f&&t.push(f)}if(this.isLineLoop){let v=La(this,e,pr,l,m-1,p,m-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};uh=new L,hh=new L,Li=class extends Ki{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)uh.fromBufferAttribute(t,s),hh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+uh.distanceTo(hh);e.setAttribute("lineDistance",new Bt(n,1))}else Fe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Zi=class extends Ki{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Bs=class extends fn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},dh=new qe,Ql=new Ii,Na=new dn,Da=new L,Cr=class extends Pt{constructor(e=new Nt,t=new Bs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Na.copy(n.boundingSphere),Na.applyMatrix4(s),Na.radius+=r,e.ray.intersectsSphere(Na)===!1)return;dh.copy(s).invert(),Ql.copy(e.ray).applyMatrix4(dh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let m=d,v=p;m<v;m++){let g=c.getX(m);Da.fromBufferAttribute(h,g),fh(Da,g,l,s,e,t,this)}}else{let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let m=d,v=p;m<v;m++)Da.fromBufferAttribute(h,m),fh(Da,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};Ir=class extends Xt{constructor(e=[],t=is,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Pr=class extends Xt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},di=class extends Xt{constructor(e,t,n=Bn,s,r,a,o=zt,l=zt,c,u=li,h=1){if(u!==li&&u!==yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ps(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Lr=class extends di{constructor(e,t=Bn,n=is,s,r,a=zt,o=zt,l,c=li){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Nr=class extends Xt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},fi=class i extends Nt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],d=0,p=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(u,3)),this.setAttribute("uv",new Bt(h,2));function m(v,g,f,S,T,M,w,E,x,b,N){let I=M/x,U=w/b,k=M/2,W=w/2,P=E/2,G=x+1,V=b+1,X=0,ie=0,q=new L;for(let Q=0;Q<V;Q++){let te=Q*U-W;for(let Re=0;Re<G;Re++){let ke=Re*I-k;q[v]=ke*S,q[g]=te*T,q[f]=P,c.push(q.x,q.y,q.z),q[v]=0,q[g]=0,q[f]=E>0?1:-1,u.push(q.x,q.y,q.z),h.push(Re/x),h.push(1-Q/b),X+=1}}for(let Q=0;Q<b;Q++)for(let te=0;te<x;te++){let Re=d+te+G*Q,ke=d+te+G*(Q+1),K=d+(te+1)+G*(Q+1),Se=d+(te+1)+G*Q;l.push(Re,ke,Se),l.push(ke,K,Se),ie+=6}o.addGroup(p,ie,N),p+=ie,d+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Ji=class i extends Nt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],p=[],m=0,v=[],g=n/2,f=0;S(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new Bt(h,3)),this.setAttribute("normal",new Bt(d,3)),this.setAttribute("uv",new Bt(p,2));function S(){let M=new L,w=new L,E=0,x=(t-e)/n;for(let b=0;b<=r;b++){let N=[],I=b/r,U=I*(t-e)+e;for(let k=0;k<=s;k++){let W=k/s,P=W*l+o,G=Math.sin(P),V=Math.cos(P);w.x=U*G,w.y=-I*n+g,w.z=U*V,h.push(w.x,w.y,w.z),M.set(G,x,V).normalize(),d.push(M.x,M.y,M.z),p.push(W,1-I),N.push(m++)}v.push(N)}for(let b=0;b<s;b++)for(let N=0;N<r;N++){let I=v[N][b],U=v[N+1][b],k=v[N+1][b+1],W=v[N][b+1];(e>0||N!==0)&&(u.push(I,U,W),E+=3),(t>0||N!==r-1)&&(u.push(U,k,W),E+=3)}c.addGroup(f,E,0),f+=E}function T(M){let w=m,E=new ve,x=new L,b=0,N=M===!0?e:t,I=M===!0?1:-1;for(let k=1;k<=s;k++)h.push(0,g*I,0),d.push(0,I,0),p.push(.5,.5),m++;let U=m;for(let k=0;k<=s;k++){let P=k/s*l+o,G=Math.cos(P),V=Math.sin(P);x.x=N*V,x.y=g*I,x.z=N*G,h.push(x.x,x.y,x.z),d.push(0,I,0),E.x=G*.5+.5,E.y=V*.5*I+.5,p.push(E.x,E.y),m++}for(let k=0;k<s;k++){let W=w+k,P=U+k;M===!0?u.push(P,P+1,W):u.push(P+1,P,W),b+=3}c.addGroup(f,b,M===!0?1:2),f+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ua=new L,Fa=new L,Gl=new L,Oa=new ri,zs=class extends Nt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(Ts*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],u=["a","b","c"],h=new Array(3),d=new Map,p=[];for(let m=0;m<l;m+=3){a?(c[0]=a.getX(m),c[1]=a.getX(m+1),c[2]=a.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:v,b:g,c:f}=Oa;if(v.fromBufferAttribute(o,c[0]),g.fromBufferAttribute(o,c[1]),f.fromBufferAttribute(o,c[2]),Oa.getNormal(Gl),h[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,h[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,h[2]=`${Math.round(f.x*s)},${Math.round(f.y*s)},${Math.round(f.z*s)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let S=0;S<3;S++){let T=(S+1)%3,M=h[S],w=h[T],E=Oa[u[S]],x=Oa[u[T]],b=`${M}_${w}`,N=`${w}_${M}`,I=d.get(N);I?(Gl.dot(I.normal)<=r&&(p.push(E.x,E.y,E.z),p.push(x.x,x.y,x.z)),d.set(N,null)):d.has(b)||d.set(b,{index0:c[S],index1:c[T],normal:Gl.clone()})}}for(let m of d.values())if(m){let{index0:v,index1:g}=m;Ua.fromBufferAttribute(o,v),Fa.fromBufferAttribute(o,g),p.push(Ua.x,Ua.y,Ua.z),p.push(Fa.x,Fa.y,Fa.z)}this.setAttribute("position",new Bt(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Fe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],d=n[s+1]-u,p=(a-u)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ve:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,s=[],r=[],a=[],o=new L,l=new qe;for(let p=0;p<=e;p++){let m=p/e;s[p]=this.getTangentAt(m,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(lt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(lt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ks=class extends Sn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ve){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*u-p*h+this.aX,c=d*h+p*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},io=class extends ks{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};ph=new L,mh=new L,Vl=new Gc,Wl=new Gc,Xl=new Gc,so=class extends Sn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(mh.subVectors(s[0],s[1]).add(s[0]),c=mh);let h=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(ph.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=ph),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(h),p),v=Math.pow(h.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(u),p);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),Vl.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,m,v,g),Wl.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,m,v,g),Xl.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,m,v,g)}else this.curveType==="catmullrom"&&(Vl.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),Wl.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),Xl.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(Vl.calc(l),Wl.calc(l),Xl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Dr=class extends Sn{constructor(e=new ve,t=new ve,n=new ve,s=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ve){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(vr(e,s.x,r.x,a.x,o.x),vr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ro=class extends Sn{constructor(e=new L,t=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(vr(e,s.x,r.x,a.x,o.x),vr(e,s.y,r.y,a.y,o.y),vr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ur=class extends Sn{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ao=class extends Sn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fr=class extends Sn{constructor(e=new ve,t=new ve,n=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ve){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(_r(e,s.x,r.x,a.x),_r(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},oo=class extends Sn{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(_r(e,s.x,r.x,a.x),_r(e,s.y,r.y,a.y),_r(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Or=class extends Sn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(gh(o,l.x,c.x,u.x,h.x),gh(o,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ve().fromArray(s))}return this}},ec=Object.freeze({__proto__:null,ArcCurve:io,CatmullRomCurve3:so,CubicBezierCurve:Dr,CubicBezierCurve3:ro,EllipseCurve:ks,LineCurve:Ur,LineCurve3:ao,QuadraticBezierCurve:Fr,QuadraticBezierCurve3:oo,SplineCurve:Or}),lo=class extends Sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ec[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new ec[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},$i=class extends lo{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ur(this.currentPoint.clone(),new ve(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Fr(this.currentPoint.clone(),new ve(e,t),new ve(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Dr(this.currentPoint.clone(),new ve(e,t),new ve(n,s),new ve(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Or(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new ks(e,t,n,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ji=class extends $i{constructor(e){super(e),this.uuid=kn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new $i().fromJSON(s))}return this}};ic=class{static triangulate(e,t,n=2){return hp(e,t,n)}},ai=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];_h(e),vh(n,e);let a=e.length;t.forEach(_h);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,vh(n,t[l]);let o=ic.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};Gs=class i extends Nt{constructor(e=new ji([new ve(.5,.5),new ve(-.5,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Bt(s,3)),this.setAttribute("uv",new Bt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:Rp,T,M=!1,w,E,x,b;if(f){T=f.getSpacedPoints(u),M=!0,d=!1;let ee=f.isCatmullRomCurve3?f.closed:!1;w=f.computeFrenetFrames(u,ee),E=new L,x=new L,b=new L}d||(g=0,p=0,m=0,v=0);let N=o.extractPoints(c),I=N.shape,U=N.holes;if(!ai.isClockWise(I)){I=I.reverse();for(let ee=0,xe=U.length;ee<xe;ee++){let de=U[ee];ai.isClockWise(de)&&(U[ee]=de.reverse())}}function W(ee){let de=10000000000000001e-36,Ae=ee[0];for(let fe=1;fe<=ee.length;fe++){let We=fe%ee.length,Ne=ee[We],it=Ne.x-Ae.x,Je=Ne.y-Ae.y,ht=it*it+Je*Je,D=Math.max(Math.abs(Ne.x),Math.abs(Ne.y),Math.abs(Ae.x),Math.abs(Ae.y)),Ut=de*D*D;if(ht<=Ut){ee.splice(We,1),fe--;continue}Ae=Ne}}W(I),U.forEach(W);let P=U.length,G=I;for(let ee=0;ee<P;ee++){let xe=U[ee];I=I.concat(xe)}function V(ee,xe,de){return xe||Xe("ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(xe,de)}let X=I.length;function ie(ee,xe,de){let Ae,fe,We,Ne=ee.x-xe.x,it=ee.y-xe.y,Je=de.x-ee.x,ht=de.y-ee.y,D=Ne*Ne+it*it,Ut=Ne*ht-it*Je;if(Math.abs(Ut)>Number.EPSILON){let rt=Math.sqrt(D),bt=Math.sqrt(Je*Je+ht*ht),ye=xe.x-it/rt,At=xe.y+Ne/rt,Oe=de.x-ht/bt,Ve=de.y+Je/bt,A=((Oe-ye)*ht-(Ve-At)*Je)/(Ne*ht-it*Je);Ae=ye+Ne*A-ee.x,fe=At+it*A-ee.y;let y=Ae*Ae+fe*fe;if(y<=2)return new ve(Ae,fe);We=Math.sqrt(y/2)}else{let rt=!1;Ne>Number.EPSILON?Je>Number.EPSILON&&(rt=!0):Ne<-Number.EPSILON?Je<-Number.EPSILON&&(rt=!0):Math.sign(it)===Math.sign(ht)&&(rt=!0),rt?(Ae=-it,fe=Ne,We=Math.sqrt(D)):(Ae=Ne,fe=it,We=Math.sqrt(D/2))}return new ve(Ae/We,fe/We)}let q=[];for(let ee=0,xe=G.length,de=xe-1,Ae=ee+1;ee<xe;ee++,de++,Ae++)de===xe&&(de=0),Ae===xe&&(Ae=0),q[ee]=ie(G[ee],G[de],G[Ae]);let Q=[],te,Re=q.concat();for(let ee=0,xe=P;ee<xe;ee++){let de=U[ee];te=[];for(let Ae=0,fe=de.length,We=fe-1,Ne=Ae+1;Ae<fe;Ae++,We++,Ne++)We===fe&&(We=0),Ne===fe&&(Ne=0),te[Ae]=ie(de[Ae],de[We],de[Ne]);Q.push(te),Re=Re.concat(te)}let ke;if(g===0)ke=ai.triangulateShape(G,U);else{let ee=[],xe=[];for(let de=0;de<g;de++){let Ae=de/g,fe=p*Math.cos(Ae*Math.PI/2),We=m*Math.sin(Ae*Math.PI/2)+v;for(let Ne=0,it=G.length;Ne<it;Ne++){let Je=V(G[Ne],q[Ne],We);He(Je.x,Je.y,-fe),Ae===0&&ee.push(Je)}for(let Ne=0,it=P;Ne<it;Ne++){let Je=U[Ne];te=Q[Ne];let ht=[];for(let D=0,Ut=Je.length;D<Ut;D++){let rt=V(Je[D],te[D],We);He(rt.x,rt.y,-fe),Ae===0&&ht.push(rt)}Ae===0&&xe.push(ht)}}ke=ai.triangulateShape(ee,xe)}let K=ke.length,Se=m+v;for(let ee=0;ee<X;ee++){let xe=d?V(I[ee],Re[ee],Se):I[ee];M?(x.copy(w.normals[0]).multiplyScalar(xe.x),E.copy(w.binormals[0]).multiplyScalar(xe.y),b.copy(T[0]).add(x).add(E),He(b.x,b.y,b.z)):He(xe.x,xe.y,0)}for(let ee=1;ee<=u;ee++)for(let xe=0;xe<X;xe++){let de=d?V(I[xe],Re[xe],Se):I[xe];M?(x.copy(w.normals[ee]).multiplyScalar(de.x),E.copy(w.binormals[ee]).multiplyScalar(de.y),b.copy(T[ee]).add(x).add(E),He(b.x,b.y,b.z)):He(de.x,de.y,h/u*ee)}for(let ee=g-1;ee>=0;ee--){let xe=ee/g,de=p*Math.cos(xe*Math.PI/2),Ae=m*Math.sin(xe*Math.PI/2)+v;for(let fe=0,We=G.length;fe<We;fe++){let Ne=V(G[fe],q[fe],Ae);He(Ne.x,Ne.y,h+de)}for(let fe=0,We=U.length;fe<We;fe++){let Ne=U[fe];te=Q[fe];for(let it=0,Je=Ne.length;it<Je;it++){let ht=V(Ne[it],te[it],Ae);M?He(ht.x,ht.y+T[u-1].y,T[u-1].x+de):He(ht.x,ht.y,h+de)}}}Le(),ze();function Le(){let ee=s.length/3;if(d){let xe=0,de=X*xe;for(let Ae=0;Ae<K;Ae++){let fe=ke[Ae];ut(fe[2]+de,fe[1]+de,fe[0]+de)}xe=u+g*2,de=X*xe;for(let Ae=0;Ae<K;Ae++){let fe=ke[Ae];ut(fe[0]+de,fe[1]+de,fe[2]+de)}}else{for(let xe=0;xe<K;xe++){let de=ke[xe];ut(de[2],de[1],de[0])}for(let xe=0;xe<K;xe++){let de=ke[xe];ut(de[0]+X*u,de[1]+X*u,de[2]+X*u)}}n.addGroup(ee,s.length/3-ee,0)}function ze(){let ee=s.length/3,xe=0;be(G,xe),xe+=G.length;for(let de=0,Ae=U.length;de<Ae;de++){let fe=U[de];be(fe,xe),xe+=fe.length}n.addGroup(ee,s.length/3-ee,1)}function be(ee,xe){let de=ee.length;for(;--de>=0;){let Ae=de,fe=de-1;fe<0&&(fe=ee.length-1);for(let We=0,Ne=u+g*2;We<Ne;We++){let it=X*We,Je=X*(We+1),ht=xe+Ae+it,D=xe+fe+it,Ut=xe+fe+Je,rt=xe+Ae+Je;Ue(ht,D,Ut,rt)}}}function He(ee,xe,de){l.push(ee),l.push(xe),l.push(de)}function ut(ee,xe,de){nt(ee),nt(xe),nt(de);let Ae=s.length/3,fe=S.generateTopUV(n,s,Ae-3,Ae-2,Ae-1);et(fe[0]),et(fe[1]),et(fe[2])}function Ue(ee,xe,de,Ae){nt(ee),nt(xe),nt(Ae),nt(xe),nt(de),nt(Ae);let fe=s.length/3,We=S.generateSideWallUV(n,s,fe-6,fe-3,fe-2,fe-1);et(We[0]),et(We[1]),et(We[3]),et(We[1]),et(We[2]),et(We[3])}function nt(ee){s.push(l[ee*3+0]),s.push(l[ee*3+1]),s.push(l[ee*3+2])}function et(ee){r.push(ee.x),r.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Cp(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ec[s.type]().fromJSON(s)),new i(n,e.options)}},Rp={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new ve(r,a),new ve(o,l),new ve(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],d=e[s*3],p=e[s*3+1],m=e[s*3+2],v=e[r*3],g=e[r*3+1],f=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new ve(a,1-l),new ve(c,1-h),new ve(d,1-m),new ve(v,1-f)]:[new ve(o,1-l),new ve(u,1-h),new ve(p,1-m),new ve(g,1-f)]}};Ni=class i extends Nt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=e/o,d=t/l,p=[],m=[],v=[],g=[];for(let f=0;f<u;f++){let S=f*d-a;for(let T=0;T<c;T++){let M=T*h-r;m.push(M,-S,0),v.push(0,0,1),g.push(T/o),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let S=0;S<o;S++){let T=S+c*f,M=S+c*(f+1),w=S+1+c*(f+1),E=S+1+c*f;p.push(T,M,E),p.push(M,w,E)}this.setIndex(p),this.setAttribute("position",new Bt(m,3)),this.setAttribute("normal",new Bt(v,3)),this.setAttribute("uv",new Bt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};vd={clone:os,merge:rn},Pp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,un=class extends fn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pp,this.fragmentShader=Lp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=os(e.uniforms),this.uniformsGroups=Ip(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ye().setHex(s.value);break;case"v2":this.uniforms[n].value=new ve().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new St().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ze().fromArray(s.value);break;case"m4":this.uniforms[n].value=new qe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},co=class extends un{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},es=class extends fn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ol,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},hn=class extends es{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ve(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return lt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ye(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ye(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ye(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Wi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Wi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},uo=class extends fn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ho=class extends fn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Vs=class extends hi{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};Wn=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},fo=class extends Wn{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jl,endingEnd:Jl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case $l:r=e,o=2*t-n;break;case jl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case $l:a=e,l=2*n-t;break;case jl:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(n-t)/(s-t),v=m*m,g=v*m,f=-d*g+2*d*v-d*m,S=(1+d)*g+(-1.5-2*d)*v+(-.5+d)*m+1,T=(-1-p)*g+(1.5+p)*v+.5*m,M=p*g-p*v;for(let w=0;w!==o;++w)r[w]=f*a[u+w]+S*a[c+w]+T*a[l+w]+M*a[h+w];return r}},po=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*u;return r}},mo=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},go=class extends Wn{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let m=(n-t)/(s-t),v=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*v+a[l+g]*m;return r}let d=o*2,p=e-1;for(let m=0;m!==o;++m){let v=a[c+m],g=a[l+m],f=p*d+m*2,S=h[f],T=h[f+1],M=e*d+m*2,w=u[M],E=u[M+1],x=Fp(n,t,S,w,s);r[m]=yd(x,v,T,E,g)}return r}};pn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ri(t,this.TimeBufferType),this.values=Ri(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ri(e.times,Array),values:Ri(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),gr(e.settings)&&(n.settings={inTangents:Ri(e.settings.inTangents,Array),outTangents:Ri(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new mo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new po(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new go(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Xi:t=this.InterpolantFactoryMethodDiscrete;break;case qi:t=this.InterpolantFactoryMethodLinear;break;case Ga:t=this.InterpolantFactoryMethodSmooth;break;case Zl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Fe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xi;case this.InterpolantFactoryMethodLinear:return qi;case this.InterpolantFactoryMethodSmooth:return Ga;case this.InterpolantFactoryMethodBezier:return Zl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;gr(this.settings)&&(Sh(this.settings.inTangents,e),Sh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;gr(this.settings)&&(bh(this.settings.inTangents,e),bh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Xe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Xe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Xe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Xe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Mf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Xe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ga,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*n,d=h-n,p=h+n;for(let m=0;m!==n;++m){let v=t[h+m];if(v!==t[d+m]||v!==t[p+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,d=a*n;for(let p=0;p!==n;++p)t[d+p]=t[h+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,gr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};pn.prototype.ValueTypeName="";pn.prototype.TimeBufferType=Float32Array;pn.prototype.ValueBufferType=Float32Array;pn.prototype.DefaultInterpolation=qi;pi=class extends pn{constructor(e,t,n){super(e,t,n)}};pi.prototype.ValueTypeName="bool";pi.prototype.ValueBufferType=Array;pi.prototype.DefaultInterpolation=Xi;pi.prototype.InterpolantFactoryMethodLinear=void 0;pi.prototype.InterpolantFactoryMethodSmooth=void 0;Hr=class extends pn{constructor(e,t,n,s){super(e,t,n,s)}};Hr.prototype.ValueTypeName="color";mi=class extends pn{constructor(e,t,n,s){super(e,t,n,s)}};mi.prototype.ValueTypeName="number";xo=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)Wt.slerpFlat(r,0,a,c-o,a,c,l);return r}},gi=class extends pn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new xo(this.times,this.values,this.getValueSize(),e)}};gi.prototype.ValueTypeName="quaternion";gi.prototype.InterpolantFactoryMethodSmooth=void 0;xi=class extends pn{constructor(e,t,n){super(e,t,n)}};xi.prototype.ValueTypeName="string";xi.prototype.ValueBufferType=Array;xi.prototype.DefaultInterpolation=Xi;xi.prototype.InterpolantFactoryMethodLinear=void 0;xi.prototype.InterpolantFactoryMethodSmooth=void 0;Di=class extends pn{constructor(e,t,n,s){super(e,t,n,s)}};Di.prototype.ValueTypeName="vector";Gr=class{constructor(e="",t=-1,n=[],s=td){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=kn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Bp(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(pn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let u=Np(l);l=Mh(l,1,u),c=Mh(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new mi(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],u=c.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};Gn={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Th(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Th(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};_o=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let p=c[h],m=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Md=new _o,Xn=class{constructor(e){this.manager=e!==void 0?e:Md,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Xn.DEFAULT_MATERIAL_NAME="__DEFAULT";si={},sc=class extends Error{constructor(e,t){super(e),this.response=t}},Ws=class extends Xn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Gn.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(si[e]!==void 0){si[e].push({onLoad:t,onProgress:n,onError:s});return}si[e]=[],si[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Fe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=si[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=d?parseInt(d):0,m=p!==0,v=0,g=new ReadableStream({start(f){S();function S(){h.read().then(({done:T,value:M})=>{if(T)f.close();else{v+=M.byteLength;let w=new ProgressEvent("progress",{lengthComputable:m,loaded:v,total:p});for(let E=0,x=u.length;E<x;E++){let b=u[E];b.onProgress&&b.onProgress(w)}f.enqueue(M),S()}},T=>{f.error(T)})}}});return new Response(g)}else throw new sc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),d=h&&h[1]?h[1].toLowerCase():void 0,p=new TextDecoder(d);return c.arrayBuffer().then(m=>p.decode(m))}}}).then(c=>{Gn.add(`file:${e}`,c);let u=si[e];delete si[e];for(let h=0,d=u.length;h<d;h++){let p=u[h];p.onLoad&&p.onLoad(c)}}).catch(c=>{let u=si[e];if(u===void 0)throw this.manager.itemError(e),c;delete si[e];for(let h=0,d=u.length;h<d;h++){let p=u[h];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Ms=new WeakMap,vo=class extends Xn{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Gn.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=Ms.get(a);h===void 0&&(h=[],Ms.set(a,h)),h.push({onLoad:t,onError:s})}return a}let o=Cs("img");function l(){u(),t&&t(this);let h=Ms.get(this)||[];for(let d=0;d<h.length;d++){let p=h[d];p.onLoad&&p.onLoad(this)}Ms.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),Gn.remove(`image:${e}`);let d=Ms.get(this)||[];for(let p=0;p<d.length;p++){let m=d[p];m.onError&&m.onError(h)}Ms.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Gn.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},Vr=class extends Xn{constructor(e){super(e)}load(e,t,n,s){let r=new Xt,a=new vo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Xs=class extends Pt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ql=new qe,Eh=new L,Ah=new L,qs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.mapType=gn,this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pi,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Eh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Eh),Ah.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ah),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){ql.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ql,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Rs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ql)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ka=new L,Ha=new Wt,Hn=new L,Wr=class extends Pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=Rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ka,Ha,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ka,Ha,Hn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ka,Ha,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ka,Ha,Hn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},wi=new L,wh=new ve,Rh=new ve,jt=class extends Wr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Yi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ts*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Yi*2*Math.atan(Math.tan(Ts*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(wi.x,wi.y).multiplyScalar(-e/wi.z),wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wi.x,wi.y).multiplyScalar(-e/wi.z)}getViewSize(e,t){return this.getViewBounds(e,wh,Rh),t.subVectors(Rh,wh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ts*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},rc=class extends qs{constructor(){super(new jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Yi*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Xr=class extends Xs{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new rc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},ac=class extends qs{constructor(){super(new jt(90,1,.5,500)),this.isPointLightShadow=!0}},qr=class extends Xs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ac}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},_i=class extends Wr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},oc=class extends qs{constructor(){super(new _i(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Yr=class extends Xs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.shadow=new oc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},vi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Yl=new WeakMap,Kr=class extends Xn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Fe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Fe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Gn.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Yl.has(a)===!0?(s&&s(Yl.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Gn.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Yl.set(l,c),Gn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Gn.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Ss=-90,bs=1,Ys=class extends Pt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new jt(Ss,bs,e,t);s.layers=this.layers,this.add(s);let r=new jt(Ss,bs,e,t);r.layers=this.layers,this.add(r);let a=new jt(Ss,bs,e,t);a.layers=this.layers,this.add(a);let o=new jt(Ss,bs,e,t);o.layers=this.layers,this.add(o);let l=new jt(Ss,bs,e,t);l.layers=this.layers,this.add(l);let c=new jt(Ss,bs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Rn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Rs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,p),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},yo=class extends jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Wc="\\[\\]\\.:\\/",zp=new RegExp("["+Wc+"]","g"),Xc="[^"+Wc+"]",kp="[^"+Wc.replace("\\.","")+"]",Hp=/((?:WC+[\/:])*)/.source.replace("WC",Xc),Gp=/(WCOD+)?/.source.replace("WCOD",kp),Vp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xc),Wp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xc),Xp=new RegExp("^"+Hp+Gp+Vp+Wp+"$"),qp=["material","materials","bones","map"],lc=class{constructor(e,t,n){let s=n||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Et=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(zp,"")}static parseTrackName(e){let t=Xp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);qp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Fe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Xe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=lc;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];i4=new Float32Array(1),Ch=new qe,Zr=class{constructor(e,t,n=0,s=1/0){this.ray=new Ii(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ls,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Xe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ch.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ch),this}intersectObject(e,t=!0,n=[]){return cc(e,this,n,t),n.sort(Ih),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)cc(e[s],this,n,t);return n.sort(Ih),n}};uc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function Vd(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Zp(i){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((p,m)=>p.start-m.start);let d=0;for(let p=1;p<h.length;p++){let m=h[d],v=h[p];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++d,h[d]=v)}h.length=d+1;for(let p=0,m=h.length;p<m;p++){let v=h[p];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}function I5(i,e,t,n,s,r){let a=new Ye(0),o=s===!0?0:1,l,c,u=null,h=0,d=null;function p(S){let T=S.isScene===!0?S.background:null;if(T&&T.isTexture){let M=S.backgroundBlurriness>0;T=e.get(T,M)}return T}function m(S){let T=!1,M=p(S);M===null?g(a,o):M&&M.isColor&&(g(M,1),T=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(S,T){let M=p(T);M&&M.isCubeTexture?(c===void 0&&(c=new Dt(new fi(1,1,1),new un({name:"BackgroundCubeMaterial",uniforms:os(Zn.backgroundCube.uniforms),vertexShader:Zn.backgroundCube.vertexShader,fragmentShader:Zn.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(C5.makeRotationFromEuler(T.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Wd),c.material.toneMapped=ot.getTransfer(M.colorSpace)!==Mt,(u!==M||h!==M.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,h=M.version,d=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Dt(new Ni(2,2),new un({name:"BackgroundMaterial",uniforms:os(Zn.background.uniforms),vertexShader:Zn.background.vertexShader,fragmentShader:Zn.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=ot.getTransfer(M.colorSpace)!==Mt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||h!==M.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,h=M.version,d=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function g(S,T){S.getRGB(cl,Vc(i)),t.buffers.color.setClear(cl.r,cl.g,cl.b,T,r)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,T=1){a.set(S),o=T,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,g(a,o)},render:m,addToRenderList:v,dispose:f}}function P5(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(U,k,W,P,G){let V=!1,X=h(U,P,W,k);r!==X&&(r=X,c(r.object)),V=p(U,P,W,G),V&&m(U,P,W,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,M(U,k,W,P),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function u(U){return i.deleteVertexArray(U)}function h(U,k,W,P){let G=P.wireframe===!0,V=n[k.id];V===void 0&&(V={},n[k.id]=V);let X=U.isInstancedMesh===!0?U.id:0,ie=V[X];ie===void 0&&(ie={},V[X]=ie);let q=ie[W.id];q===void 0&&(q={},ie[W.id]=q);let Q=q[G];return Q===void 0&&(Q=d(l()),q[G]=Q),Q}function d(U){let k=[],W=[],P=[];for(let G=0;G<t;G++)k[G]=0,W[G]=0,P[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:W,attributeDivisors:P,object:U,attributes:{},index:null}}function p(U,k,W,P){let G=r.attributes,V=k.attributes,X=0,ie=W.getAttributes();for(let q in ie)if(ie[q].location>=0){let te=G[q],Re=V[q];if(Re===void 0&&(q==="instanceMatrix"&&U.instanceMatrix&&(Re=U.instanceMatrix),q==="instanceColor"&&U.instanceColor&&(Re=U.instanceColor)),te===void 0||te.attribute!==Re||Re&&te.data!==Re.data)return!0;X++}return r.attributesNum!==X||r.index!==P}function m(U,k,W,P){let G={},V=k.attributes,X=0,ie=W.getAttributes();for(let q in ie)if(ie[q].location>=0){let te=V[q];te===void 0&&(q==="instanceMatrix"&&U.instanceMatrix&&(te=U.instanceMatrix),q==="instanceColor"&&U.instanceColor&&(te=U.instanceColor));let Re={};Re.attribute=te,te&&te.data&&(Re.data=te.data),G[q]=Re,X++}r.attributes=G,r.attributesNum=X,r.index=P}function v(){let U=r.newAttributes;for(let k=0,W=U.length;k<W;k++)U[k]=0}function g(U){f(U,0)}function f(U,k){let W=r.newAttributes,P=r.enabledAttributes,G=r.attributeDivisors;W[U]=1,P[U]===0&&(i.enableVertexAttribArray(U),P[U]=1),G[U]!==k&&(i.vertexAttribDivisor(U,k),G[U]=k)}function S(){let U=r.newAttributes,k=r.enabledAttributes;for(let W=0,P=k.length;W<P;W++)k[W]!==U[W]&&(i.disableVertexAttribArray(W),k[W]=0)}function T(U,k,W,P,G,V,X){X===!0?i.vertexAttribIPointer(U,k,W,G,V):i.vertexAttribPointer(U,k,W,P,G,V)}function M(U,k,W,P){v();let G=P.attributes,V=W.getAttributes(),X=k.defaultAttributeValues;for(let ie in V){let q=V[ie];if(q.location>=0){let Q=G[ie];if(Q===void 0&&(ie==="instanceMatrix"&&U.instanceMatrix&&(Q=U.instanceMatrix),ie==="instanceColor"&&U.instanceColor&&(Q=U.instanceColor)),Q!==void 0){let te=Q.normalized,Re=Q.itemSize,ke=e.get(Q);if(ke===void 0)continue;let K=ke.buffer,Se=ke.type,Le=ke.bytesPerElement,ze=Se===i.INT||Se===i.UNSIGNED_INT||Q.gpuType===To;if(Q.isInterleavedBufferAttribute){let be=Q.data,He=be.isInterleavedBuffer===!0?be.stride:be.itemSize,ut=Q.offset;if(be.isInstancedInterleavedBuffer||be.isInstancedBufferAttribute){for(let Ue=0;Ue<q.locationSize;Ue++)f(q.location+Ue,be.meshPerAttribute);U.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let Ue=0;Ue<q.locationSize;Ue++)g(q.location+Ue);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Ue=0;Ue<q.locationSize;Ue++)T(q.location+Ue,Re/q.locationSize,Se,te,He*Le,(ut+Re/q.locationSize*Ue)*Le,ze)}else{if(Q.isInstancedBufferAttribute){for(let be=0;be<q.locationSize;be++)f(q.location+be,Q.meshPerAttribute);U.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let be=0;be<q.locationSize;be++)g(q.location+be);i.bindBuffer(i.ARRAY_BUFFER,K);for(let be=0;be<q.locationSize;be++)T(q.location+be,Re/q.locationSize,Se,te,Re*Le,Re/q.locationSize*be*Le,ze)}}else if(X!==void 0){let te=X[ie];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(q.location,te);break;case 3:i.vertexAttrib3fv(q.location,te);break;case 4:i.vertexAttrib4fv(q.location,te);break;default:i.vertexAttrib1fv(q.location,te)}}}}S()}function w(){N();for(let U in n){let k=n[U];for(let W in k){let P=k[W];for(let G in P){let V=P[G];for(let X in V)u(V[X].object),delete V[X];delete P[G]}}delete n[U]}}function E(U){if(n[U.id]===void 0)return;let k=n[U.id];for(let W in k){let P=k[W];for(let G in P){let V=P[G];for(let X in V)u(V[X].object),delete V[X];delete P[G]}}delete n[U.id]}function x(U){for(let k in n){let W=n[k];for(let P in W){let G=W[P];if(G[U.id]===void 0)continue;let V=G[U.id];for(let X in V)u(V[X].object),delete V[X];delete G[U.id]}}}function b(U){for(let k in n){let W=n[k],P=U.isInstancedMesh===!0?U.id:0,G=W[P];if(G!==void 0){for(let V in G){let X=G[V];for(let ie in X)u(X[ie].object),delete X[ie];delete G[V]}delete W[P],Object.keys(W).length===0&&delete n[k]}}}function N(){I(),a=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:I,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:g,disableUnusedAttributes:S}}function L5(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let p=0;p<u;p++)d+=c[p];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function N5(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==In&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===zn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==gn&&x!==bn&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Fe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Fe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Fe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:S,maxVaryings:T,maxFragmentUniforms:M,maxSamples:w,samples:E}}function D5(i){let e=this,t=null,n=0,s=!1,r=!1,a=new vn,o=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||n!==0||s;return s=d,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,p){let m=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,f=i.get(h);if(!s||m===null||m.length===0||r&&!g)r?u(null):c();else{let S=r?0:n,T=S*4,M=f.clippingState||null;l.value=M,M=u(m,d,T,p);for(let w=0;w!==T;++w)M[w]=t[w];f.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,p,m){let v=h!==null?h.length:0,g=null;if(v!==0){if(g=l.value,m!==!0||g===null){let f=p+v*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(g===null||g.length<f)&&(g=new Float32Array(f));for(let T=0,M=p;T!==v;++T,M+=4)a.copy(h[T]).applyMatrix4(S,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function bd(i,e,t){return new aa(i,{minFilter:Cn,generateMipmaps:e,type:zn,colorSpace:ln,depthBuffer:t})}function oa(i,e,t){return new un({name:i,uniforms:e,vertexShader:st.cube_vert,fragmentShader:t,side:Jt,blending:ts,depthTest:!1,depthWrite:!1})}function k5(){return oa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function H5(){return oa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:qd}},`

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
	`)}function G5(){return oa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function Td(){return oa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ed(){return oa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function V5(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,p=!1){return d==null?null:p?a(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===Mo||p===So)if(e.has(d)){let m=e.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let v=new aa(m.height);return v.fromEquirectangularTexture(i,d),e.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,m=p===Mo||p===So,v=p===is||p===Js;if(m||v){let g=t.get(d),f=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return n===null&&(n=new hl(i)),g=m?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let S=d.image;return m&&S&&S.height>0||v&&S&&l(S)?(n===null&&(n=new hl(i)),g=m?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",u),g.texture):null}}}return d}function o(d,p){return p===Mo?d.mapping=is:p===So&&(d.mapping=Js),d}function l(d){let p=0,m=6;for(let v=0;v<m;v++)d[v]!==void 0&&p++;return p===m}function c(d){let p=d.target;p.removeEventListener("dispose",c);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function u(d){let p=d.target;p.removeEventListener("dispose",u);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function W5(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Wi("WebGLRenderer: "+n+" extension not supported."),s}}}function X5(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let v=r.get(m);v&&(e.remove(v),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function u(m){let v=m.attributes;for(let g in v)e.update(v[g],i.ARRAY_BUFFER)}function h(m){let v=m.index,g=m.attributes.position,f=0;if(g===void 0)return;let S=v!==null?v.array.length:g.array.length/3-1,T=g.count>=65535?Er:Tr,M=new T(Math.ceil(S/3)*6,1),w=M.array;if(v!==null){let x=v.array;f=v.version;for(let b=0,N=0;b<S;b+=3){let I=x[b+0],U=x[b+1],k=x[b+2];w[N++]=I,w[N++]=U,w[N++]=U,w[N++]=k,w[N++]=k,w[N++]=I}}else{f=g.version;for(let x=0,b=0;x<S;x+=3){let N=x+0,I=x+1,U=x+2;w[b++]=N,w[b++]=I,w[b++]=I,w[b++]=U,w[b++]=U,w[b++]=N}}M.version=f;let E=r.get(m);E&&e.remove(E),r.set(m,M)}function d(m){let v=r.get(m);if(v){let g=m.index;g!==null&&v.version<g.version&&h(m)}else h(m);return r.get(m)}function p(){for(let m in s){let v=s[m].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:d,dispose:p}}function q5(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,d){i.drawElements(n,d,r,h*a),t.update(d,n,1)}function c(h,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,h*a,p),t.update(d,n,p))}function u(h,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,p);let v=0;for(let g=0;g<p;g++)v+=d[g];t.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Y5(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Xe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function K5(i,e,t){let n=new WeakMap,s=new St;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==h){let N=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",N)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],T=0;p===!0&&(T=1),m===!0&&(T=2),v===!0&&(T=3);let M=o.attributes.position.count*T,w=1;M>e.maxTextureSize&&(w=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let E=new Float32Array(M*w*4*h),x=new Sr(E,M,w,h);x.type=bn,x.needsUpdate=!0;let b=T*4;for(let I=0;I<h;I++){let U=g[I],k=f[I],W=S[I],P=M*w*4*I;for(let G=0;G<U.count;G++){let V=G*b;p===!0&&(s.fromBufferAttribute(U,G),E[P+V+0]=s.x,E[P+V+1]=s.y,E[P+V+2]=s.z,E[P+V+3]=0),m===!0&&(s.fromBufferAttribute(k,G),E[P+V+4]=s.x,E[P+V+5]=s.y,E[P+V+6]=s.z,E[P+V+7]=0),v===!0&&(s.fromBufferAttribute(W,G),E[P+V+8]=s.x,E[P+V+9]=s.y,E[P+V+10]=s.z,E[P+V+11]=W.itemSize===4?s.w:1)}}d={count:h,texture:x,size:new ve(M,w)},n.set(o,d),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Z5(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return d}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}function $5(i,e,t,n,s,r){let a=new yn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Nt;u.setAttribute("position",new Bt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Bt([0,2,0,0,2,0],2));let h=new co({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Dt(u,h),p=new _i(-1,1,1,-1,0,1),m=null,v=null,g=!1,f,S=null,T=[],M=!1;this.setSize=function(w,E){a.setSize(w,E),o!==null&&o.setSize(w,E),l!==null&&l.setSize(w,E);for(let x=0;x<T.length;x++){let b=T[x];b.setSize&&b.setSize(w,E)}},this.setEffects=function(w){T=w,M=T.length>0&&T[0].isRenderPass===!0;let E=a.width,x=a.height;T.length>0&&o===null&&(o=new yn(E,x,{type:zn,depthBuffer:!1,stencilBuffer:!1}),l=new yn(E,x,{type:zn,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&T.some(N=>N.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new di(E,x),r===!0&&(c.format=yi,c.type=rs)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let N=0;N<T.length;N++){let I=T[N];I.setSize&&I.setSize(E,x),b&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(w,E){if(g||w.toneMapping===Yn&&T.length===0)return!1;if(S=E,E!==null){let x=E.width,b=E.height;(a.width!==x||a.height!==b)&&this.setSize(x,b)}return M===!1&&w.setRenderTarget(a),f=w.toneMapping,w.toneMapping=Yn,!0},this.hasRenderPass=function(){return M},this.end=function(w,E){w.toneMapping=f,g=!0;let x=a,b=o;for(let N=0;N<T.length;N++){let I=T[N];I.enabled!==!1&&(I.render(w,b,x,E),I.needsSwap!==!1&&(x=b,b=b===o?l:o))}if(m!==w.outputColorSpace||v!==w.toneMapping){m=w.outputColorSpace,v=w.toneMapping,h.defines={},ot.getTransfer(m)===Mt&&(h.defines.SRGB_TRANSFER="");let N=J5[v];N&&(h.defines[N]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=x.texture,w.setRenderTarget(S),w.render(d,p),S=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}function tr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ad[s];if(r===void 0&&(r=new Float32Array(s),Ad[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function qt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Yt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function fl(i,e){let t=wd[e];t===void 0&&(t=new Int32Array(e),wd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function j5(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Q5(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2fv(this.addr,e),Yt(t,e)}}function e3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;i.uniform3fv(this.addr,e),Yt(t,e)}}function t3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4fv(this.addr,e),Yt(t,e)}}function n3(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,n))return;Id.set(n),i.uniformMatrix2fv(this.addr,!1,Id),Yt(t,n)}}function i3(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,n))return;Cd.set(n),i.uniformMatrix3fv(this.addr,!1,Cd),Yt(t,n)}}function s3(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,n))return;Rd.set(n),i.uniformMatrix4fv(this.addr,!1,Rd),Yt(t,n)}}function r3(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function a3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2iv(this.addr,e),Yt(t,e)}}function o3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;i.uniform3iv(this.addr,e),Yt(t,e)}}function l3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4iv(this.addr,e),Yt(t,e)}}function c3(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function u3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2uiv(this.addr,e),Yt(t,e)}}function h3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;i.uniform3uiv(this.addr,e),Yt(t,e)}}function d3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4uiv(this.addr,e),Yt(t,e)}}function pl(i){return i.version===0&&(i.compareFunction=Uc,i.needsUpdate=!0),i}function f3(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=pl(Kd):r=Yd,t.setTexture2D(e||r,s)}function p3(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||$d,s)}function m3(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=pl(Zd):r=jd,t.setTextureCube(e||r,s)}function g3(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Jd,s)}function x3(i){switch(i){case 5126:return j5;case 35664:return Q5;case 35665:return e3;case 35666:return t3;case 35674:return n3;case 35675:return i3;case 35676:return s3;case 5124:case 35670:return r3;case 35667:case 35671:return a3;case 35668:case 35672:return o3;case 35669:case 35673:return l3;case 5125:return c3;case 36294:return u3;case 36295:return h3;case 36296:return d3;case 35678:case 36198:case 36298:case 36306:case 35682:return f3;case 35679:case 36299:case 36307:return p3;case 35680:case 36300:case 36308:case 36293:return m3;case 36289:case 36303:case 36311:case 36292:return g3}}function _3(i,e){i.uniform1fv(this.addr,e)}function v3(i,e){let t=tr(e,this.size,2);i.uniform2fv(this.addr,t)}function y3(i,e){let t=tr(e,this.size,3);i.uniform3fv(this.addr,t)}function M3(i,e){let t=tr(e,this.size,4);i.uniform4fv(this.addr,t)}function S3(i,e){let t=tr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function b3(i,e){let t=tr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function T3(i,e){let t=tr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function E3(i,e){i.uniform1iv(this.addr,e)}function A3(i,e){i.uniform2iv(this.addr,e)}function w3(i,e){i.uniform3iv(this.addr,e)}function R3(i,e){i.uniform4iv(this.addr,e)}function C3(i,e){i.uniform1uiv(this.addr,e)}function I3(i,e){i.uniform2uiv(this.addr,e)}function P3(i,e){i.uniform3uiv(this.addr,e)}function L3(i,e){i.uniform4uiv(this.addr,e)}function N3(i,e,t){let n=this.cache,s=e.length,r=fl(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=pl(Kd):a=Yd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function D3(i,e,t){let n=this.cache,s=e.length,r=fl(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||$d,r[a])}function U3(i,e,t){let n=this.cache,s=e.length,r=fl(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=pl(Zd):a=jd;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function F3(i,e,t){let n=this.cache,s=e.length,r=fl(t,s);qt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Jd,r[a])}function O3(i){switch(i){case 5126:return _3;case 35664:return v3;case 35665:return y3;case 35666:return M3;case 35674:return S3;case 35675:return b3;case 35676:return T3;case 5124:case 35670:return E3;case 35667:case 35671:return A3;case 35668:case 35672:return w3;case 35669:case 35673:return R3;case 5125:return C3;case 36294:return I3;case 36295:return P3;case 36296:return L3;case 35678:case 36198:case 36298:case 36306:case 35682:return N3;case 35679:case 36299:case 36307:return D3;case 35680:case 36300:case 36308:case 36293:return U3;case 36289:case 36303:case 36311:case 36292:return F3}}function Pd(i,e){i.seq.push(e),i.map[e.id]=e}function B3(i,e,t){let n=i.name,s=n.length;for(Kc.lastIndex=0;;){let r=Kc.exec(n),a=Kc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Pd(t,c===void 0?new Jc(o,i,e):new $c(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new jc(o),Pd(t,h)),t=h}}}function Ld(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function H3(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function G3(i){ot._getMatrix(Nd,ot.workingColorSpace,i);let e=`mat3( ${Nd.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(i)){case yr:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return Fe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Dd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+H3(i.getShaderSource(e),o)}else return r}function V3(i,e){let t=G3(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function X3(i,e){let t=W3[e];return t===void 0?(Fe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function q3(){ot.getLuminanceCoefficients(ul);let i=ul.x.toFixed(4),e=ul.y.toFixed(4),t=ul.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Y3(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ra).join(`
`)}function K3(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Z3(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ra(i){return i!==""}function Ud(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Fd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Qc(i){return i.replace(J3,$3)}function $3(i,e){let t=st[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Qc(t)}function Od(i){return i.replace(j3,Q3)}function Q3(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function t1(i){return e1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function i1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":n1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function r1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":s1[i.combine]||"ENVMAP_BLENDING_NONE"}function a1(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=t1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=i1(t),h=r1(t),d=Y3(t),p=K3(r),m=s.createProgram(),v,g,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ra).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ra).join(`
`),g.length>0&&(g+=`
`)):(v=[Bd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ra).join(`
`),g=[Bd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Yn?"#define TONE_MAPPING":"",t.toneMapping!==Yn?st.tonemapping_pars_fragment:"",t.toneMapping!==Yn?X3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,V3("linearToOutputTexel",t.outputColorSpace),q3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ra).join(`
`)),a=Qc(a),a=Ud(a,t),a=Fd(a,t),o=Qc(o),o=Ud(o,t),o=Fd(o,t),a=Od(a),o=Od(o),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",t.glslVersion===Oc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Oc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let S=f+v+a,T=f+g+o,M=Ld(s,s.VERTEX_SHADER,S),w=Ld(s,s.FRAGMENT_SHADER,T);s.attachShader(m,M),s.attachShader(m,w),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function E(I){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(m)||"",k=s.getShaderInfoLog(M)||"",W=s.getShaderInfoLog(w)||"",P=U.trim(),G=k.trim(),V=W.trim(),X=!0,ie=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,w);else{let q=Dd(s,M,"vertex"),Q=Dd(s,w,"fragment");Xe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+P+`
`+q+`
`+Q)}else P!==""?Fe("WebGLProgram: Program Info Log:",P):(G===""||V==="")&&(ie=!1);ie&&(I.diagnostics={runnable:X,programLog:P,vertexShader:{log:G,prefix:v},fragmentShader:{log:V,prefix:g}})}s.deleteShader(M),s.deleteShader(w),x=new er(s,m),b=Z3(s,m)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(m,z3)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=k3++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=w,this}function l1(i){return i===Ui||i===ta||i===na}function c1(i,e,t,n,s,r){let a=new Ls,o=new eu,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,b,N,I,U,k){let W=I.fog,P=U.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?I.environment:null,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,X=e.get(x.envMap||G,V),ie=d[x.type],q=n.precision;x.precision!==null&&(q=n.getMaxPrecision(x.precision),q!==x.precision&&Fe("WebGLProgram.getParameters:",x.precision,"not supported, using",q,"instead."));let Q=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,te=Q!==void 0?Q.length:0,Re=0;P.morphAttributes.position!==void 0&&(Re=1),P.morphAttributes.normal!==void 0&&(Re=2),P.morphAttributes.color!==void 0&&(Re=3);let ke,K,Se,Le;if(ie){let Me=Zn[ie];ke=Me.vertexShader,K=Me.fragmentShader}else{ke=x.vertexShader,K=x.fragmentShader;let Me=o.getVertexShaderStage(x),xt=o.getFragmentShaderStage(x);o.update(x,Me,xt),Se=Me.id,Le=xt.id}let ze=i.getRenderTarget(),be=i.state.buffers.depth.getReversed(),He=U.isInstancedMesh===!0,ut=U.isBatchedMesh===!0,Ue=!!x.map,nt=!!x.matcap,et=!!X,ee=et&&X.isPMREMTexture===!0,xe=!!x.aoMap,de=!!x.lightMap,Ae=!!x.bumpMap&&x.wireframe===!1,fe=!!x.normalMap,We=!!x.displacementMap,Ne=!!x.emissiveMap,it=!!x.metalnessMap,Je=!!x.roughnessMap,ht=x.anisotropy>0,D=x.clearcoat>0,Ut=x.diffuseRoughness>0,rt=x.dispersion>0,bt=x.retroreflectivity>0,ye=x.iridescence>0,At=x.sheen>0,Oe=x.transmission>0,Ve=ht&&!!x.anisotropyMap,A=D&&!!x.clearcoatMap,y=D&&!!x.clearcoatNormalMap,H=D&&!!x.clearcoatRoughnessMap,se=Ut&&!!x.diffuseRoughnessMap,j=ye&&!!x.iridescenceMap,he=ye&&!!x.iridescenceThicknessMap,_e=At&&!!x.sheenColorMap,Z=At&&!!x.sheenRoughnessMap,J=!!x.specularMap,pe=!!x.specularColorMap,R=!!x.specularIntensityMap,$=Oe&&!!x.transmissionMap,Y=Oe&&!!x.thicknessMap,ue=!!x.gradientMap,le=!!x.alphaMap,me=x.alphaTest>0,Ie=!!x.alphaHash,$e=!!x.extensions,oe=Yn;x.toneMapped&&(ze===null||ze.isXRRenderTarget===!0)&&(oe=i.toneMapping);let Be=ee?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,je={shaderID:ie,shaderType:x.type,shaderName:x.name,vertexShader:ke,fragmentShader:K,defines:x.defines,customVertexShaderID:Se,customFragmentShaderID:Le,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:q,batching:ut,batchingColor:ut&&U._colorsTexture!==null,instancing:He,instancingColor:He&&U.instanceColor!==null,instancingMorph:He&&U.morphTexture!==null,outputColorSpace:ze===null?i.outputColorSpace:ze.isXRRenderTarget===!0?ze.texture.colorSpace:ot.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ue,matcap:nt,envMap:et,envMapMode:et&&X.mapping,envMapPMREM:ee,envMapMaxLod:ee?Be.length-1:null,envMapSize:ee?Be[0].width:null,aoMap:xe,lightMap:de,bumpMap:Ae,normalMap:fe,displacementMap:We,emissiveMap:Ne,normalMapObjectSpace:fe&&x.normalMapType===id,normalMapTangentSpace:fe&&x.normalMapType===ol,packedNormalMap:fe&&x.normalMapType===ol&&l1(x.normalMap.format),metalnessMap:it,roughnessMap:Je,anisotropy:ht,anisotropyMap:Ve,clearcoat:D,clearcoatMap:A,clearcoatNormalMap:y,clearcoatRoughnessMap:H,diffuseRoughness:Ut,diffuseRoughnessMap:se,dispersion:rt,retroreflection:bt,iridescence:ye,iridescenceMap:j,iridescenceThicknessMap:he,sheen:At,sheenColorMap:_e,sheenRoughnessMap:Z,specularMap:J,specularColorMap:pe,specularIntensityMap:R,transmission:Oe,transmissionMap:$,thicknessMap:Y,gradientMap:ue,opaque:x.transparent===!1&&x.blending===Zs&&x.alphaToCoverage===!1,alphaMap:le,alphaTest:me,alphaHash:Ie,combine:x.combine,mapUv:Ue&&p(x.map.channel),aoMapUv:xe&&p(x.aoMap.channel),lightMapUv:de&&p(x.lightMap.channel),bumpMapUv:Ae&&p(x.bumpMap.channel),normalMapUv:fe&&p(x.normalMap.channel),displacementMapUv:We&&p(x.displacementMap.channel),emissiveMapUv:Ne&&p(x.emissiveMap.channel),metalnessMapUv:it&&p(x.metalnessMap.channel),roughnessMapUv:Je&&p(x.roughnessMap.channel),anisotropyMapUv:Ve&&p(x.anisotropyMap.channel),clearcoatMapUv:A&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:y&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:j&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:he&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:Z&&p(x.sheenRoughnessMap.channel),specularMapUv:J&&p(x.specularMap.channel),specularColorMapUv:pe&&p(x.specularColorMap.channel),specularIntensityMapUv:R&&p(x.specularIntensityMap.channel),transmissionMapUv:$&&p(x.transmissionMap.channel),thicknessMapUv:Y&&p(x.thicknessMap.channel),alphaMapUv:le&&p(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(fe||ht),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!P.attributes.uv&&(Ue||le),fog:!!W,useFog:x.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&fe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:be,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:Re,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:k.filter(Me=>Me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:oe,decodeVideoTexture:Ue&&x.map.isVideoTexture===!0&&ot.getTransfer(x.map.colorSpace)===Mt,decodeVideoTextureEmissive:Ne&&x.emissiveMap.isVideoTexture===!0&&ot.getTransfer(x.emissiveMap.colorSpace)===Mt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===mn,flipSided:x.side===Jt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:$e&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&x.extensions.multiDraw===!0||ut)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return je.vertexUv1s=l.has(1),je.vertexUv2s=l.has(2),je.vertexUv3s=l.has(3),l.clear(),je}function v(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let N in x.defines)b.push(N),b.push(x.defines[N]);return x.isRawShaderMaterial===!1&&(g(b,x),f(b,x),b.push(i.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function g(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function f(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function S(x){let b=d[x.type],N;if(b){let I=Zn[b];N=vd.clone(I.uniforms)}else N=x.uniforms;return N}function T(x,b){let N=u.get(b);return N!==void 0?++N.usedTimes:(N=new a1(i,b,x,s),c.push(N),u.set(b,N)),N}function M(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function w(x){o.remove(x)}function E(){o.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:S,acquireProgram:T,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:E}}function u1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function h1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function zd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function kd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,m,v,g,f){let S=i[e];return S===void 0?(S={id:d.id,object:d,geometry:p,material:m,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:g,group:f},i[e]=S):(S.id=d.id,S.object=d,S.geometry=p,S.material=m,S.materialVariant=a(d),S.groupOrder=v,S.renderOrder=d.renderOrder,S.z=g,S.group=f),e++,S}function l(d,p,m,v,g,f,S){S.reversedDepth===!0&&(g=-g);let T=o(d,p,m,v,g,f);m.transmission>0?n.push(T):m.transparent===!0?s.push(T):t.push(T)}function c(d,p,m,v,g,f){let S=o(d,p,m,v,g,f);m.transmission>0?n.unshift(S):m.transparent===!0?s.unshift(S):t.unshift(S)}function u(d,p){t.length>1&&t.sort(d||h1),n.length>1&&n.sort(p||zd),s.length>1&&s.sort(p||zd)}function h(){for(let d=e,p=i.length;d<p;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function d1(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new kd,i.set(n,[a])):s>=r.length?(a=new kd,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function f1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new Ye};break;case"SpotLight":t={position:new L,direction:new L,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function p1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function g1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function x1(i){let e=new f1,t=p1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let s=new L,r=new qe,a=new qe;function o(c){let u=0,h=0,d=0;for(let k=0;k<9;k++)n.probe[k].set(0,0,0);let p=0,m=0,v=0,g=0,f=0,S=0,T=0,M=0,w=0,E=0,x=0,b=0,N=0,I=0;c.sort(g1);for(let k=0,W=c.length;k<W;k++){let P=c[k],G=P.color,V=P.intensity,X=P.distance,ie=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ui?ie=P.shadow.map.texture:ie=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=G.r*V,h+=G.g*V,d+=G.b*V;else if(P.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(P.sh.coefficients[q],V);I++}else if(P.isSunLight){let q=e.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Q=P.shadow,te=t.get(P);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[m]=te,n.sunShadowMap[m]=ie;let Re=Q.getViewportCount();for(let ke=0;ke<Re;ke++)n.sunShadowMatrix[v+ke]=Q.getMatrix(ke),n.sunShadowCascade[v+ke]=Q._cascadeData[ke];v+=Re,m++}n.sun[p]=q,p++}else if(P.isDirectionalLight){let q=e.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Q=P.shadow,te=t.get(P);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize=Q.mapSize,n.directionalShadow[g]=te,n.directionalShadowMap[g]=ie,n.directionalShadowMatrix[g]=P.shadow.matrix,w++}n.directional[g]=q,g++}else if(P.isSpotLight){let q=e.get(P);q.position.setFromMatrixPosition(P.matrixWorld),q.color.copy(G).multiplyScalar(V),q.distance=X,q.coneCos=Math.cos(P.angle),q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),q.decay=P.decay,n.spot[S]=q;let Q=P.shadow;if(P.map&&(n.spotLightMap[b]=P.map,b++,Q.updateMatrices(P),P.castShadow&&N++),n.spotLightMatrix[S]=Q.matrix,P.castShadow){let te=t.get(P);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize=Q.mapSize,n.spotShadow[S]=te,n.spotShadowMap[S]=ie,x++}S++}else if(P.isRectAreaLight){let q=e.get(P);q.color.copy(G).multiplyScalar(V),q.halfWidth.set(P.width*.5,0,0),q.halfHeight.set(0,P.height*.5,0),n.rectArea[T]=q,T++}else if(P.isPointLight){let q=e.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),q.distance=P.distance,q.decay=P.decay,P.castShadow){let Q=P.shadow,te=t.get(P);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize=Q.mapSize,te.shadowCameraNear=Q.camera.near,te.shadowCameraFar=Q.camera.far,n.pointShadow[f]=te,n.pointShadowMap[f]=ie,n.pointShadowMatrix[f]=P.shadow.matrix,E++}n.point[f]=q,f++}else if(P.isHemisphereLight){let q=e.get(P);q.skyColor.copy(P.color).multiplyScalar(V),q.groundColor.copy(P.groundColor).multiplyScalar(V),n.hemi[M]=q,M++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let U=n.hash;(U.sunLength!==p||U.directionalLength!==g||U.pointLength!==f||U.spotLength!==S||U.rectAreaLength!==T||U.hemiLength!==M||U.numSunShadows!==m||U.numDirectionalShadows!==w||U.numPointShadows!==E||U.numSpotShadows!==x||U.numSpotMaps!==b||U.numLightProbes!==I)&&(n.sun.length=p,n.directional.length=g,n.spot.length=S,n.rectArea.length=T,n.point.length=f,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-N,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=I,U.sunLength=p,U.directionalLength=g,U.pointLength=f,U.spotLength=S,U.rectAreaLength=T,U.hemiLength=M,U.numSunShadows=m,U.numDirectionalShadows=w,U.numPointShadows=E,U.numSpotShadows=x,U.numSpotMaps=b,U.numLightProbes=I,n.version=m1++)}function l(c,u){let h=0,d=0,p=0,m=0,v=0,g=0,f=u.matrixWorldInverse;for(let S=0,T=c.length;S<T;S++){let M=c[S];if(M.isSunLight){let w=n.sun[h];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(f),h++}else if(M.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(f),d++}else if(M.isSpotLight){let w=n.spot[m];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(f),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(f),m++}else if(M.isRectAreaLight){let w=n.rectArea[v];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(f),a.identity(),r.copy(M.matrixWorld),r.premultiply(f),a.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){let w=n.point[p];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(f),p++}else if(M.isHemisphereLight){let w=n.hemi[g];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(f),g++}}}return{setup:o,setupView:l,state:n}}function Hd(i){let e=new x1(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){n.push(h)}function l(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function _1(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Hd(i),e.set(s,[o])):r>=a.length?(o=new Hd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function b1(i,e,t){let n=new Pi,s=new ve,r=new ve,a=new St,o=new uo,l=new ho,c={},u=t.maxTextureSize,h={[qn]:Jt,[Jt]:qn,[mn]:mn},d=new un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:v1,fragmentShader:y1}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new Nt;m.setAttribute("position",new Ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Dt(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jr;let f=this.type;this.render=function(E,x,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===Nh&&(Fe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Jr);let N=i.getRenderTarget(),I=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),k=i.state;k.setBlending(ts),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let W=f!==this.type;W&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(G=>G.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,G=E.length;P<G;P++){let V=E[P],X=V.shadow;if(X===void 0){Fe("WebGLShadowMap:",V,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let ie=X.getFrameExtents();s.multiply(ie),r.copy(X.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ie.x),s.x=r.x*ie.x,X.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ie.y),s.y=r.y*ie.y,X.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(X.camera._reversedDepth=q,X.map===null||W===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Ks){if(V.isPointLight){Fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new yn(s.x,s.y,{format:Ui,type:zn,minFilter:Vt,magFilter:Vt,generateMipmaps:!1}),X.map.texture.name=V.name+".shadowMap",X.map.depthTexture=new di(s.x,s.y,bn),X.map.depthTexture.name=V.name+".shadowMapDepth",X.map.depthTexture.format=li,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=zt,X.map.depthTexture.magFilter=zt}else V.isPointLight?(X.map=new aa(s.x),X.map.depthTexture=new Lr(s.x,Bn)):(X.map=new yn(s.x,s.y),X.map.depthTexture=new di(s.x,s.y,Bn)),X.map.depthTexture.name=V.name+".shadowMap",X.map.depthTexture.format=li,this.type===Jr?(X.map.depthTexture.compareFunction=q?Dc:Nc,X.map.depthTexture.minFilter=Vt,X.map.depthTexture.magFilter=Vt):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=zt,X.map.depthTexture.magFilter=zt);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let Q=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();V.isPointLight!==!0&&X.updateMatrices(V,b);let te=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:b.layers;for(let Re=0;Re<Q;Re++){let ke=X.getCamera(Re);if(V.isPointLight){let K=X.camera,Se=X.matrix,Le=V.distance||K.far;Le!==K.far&&(K.far=Le,K.updateProjectionMatrix()),sa.setFromMatrixPosition(V.matrixWorld),K.position.copy(sa),Zc.copy(K.position),Zc.add(M1[Re]),K.up.copy(S1[Re]),K.lookAt(Zc),K.updateMatrixWorld(),Se.makeTranslation(-sa.x,-sa.y,-sa.z),Gd.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),X._frustum.setFromProjectionMatrix(Gd,K.coordinateSystem,K.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)i.setRenderTarget(X.map,Re),i.clear();else{Re===0&&(i.setRenderTarget(X.map),i.clear());let K=X.getViewport(Re);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),k.viewport(a)}n=X.getFrustum(Re),M(x,b,ke,V,te,this.type)}X.isPointLightShadow!==!0&&this.type===Ks&&S(X,b),X.needsUpdate=!1}f=this.type,g.needsUpdate=!1,i.setRenderTarget(N,I,U)};function S(E,x){let b=e.update(v);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new yn(s.x,s.y,{format:Ui,type:zn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(x,null,b,d,v,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(x,null,b,p,v,null)}function T(E,x,b,N){let I=null,U=b.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(U!==void 0)I=U;else if(I=b.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let k=I.uuid,W=x.uuid,P=c[k];P===void 0&&(P={},c[k]=P);let G=P[W];G===void 0&&(G=I.clone(),P[W]=G,x.addEventListener("dispose",w)),I=G}if(I.visible=x.visible,I.wireframe=x.wireframe,N===Ks?I.side=x.shadowSide!==null?x.shadowSide:x.side:I.side=x.shadowSide!==null?x.shadowSide:h[x.side],I.alphaMap=x.alphaMap,I.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,I.map=x.map,I.clipShadows=x.clipShadows,I.clippingPlanes=x.clippingPlanes,I.clipIntersection=x.clipIntersection,I.displacementMap=x.displacementMap,I.displacementScale=x.displacementScale,I.displacementBias=x.displacementBias,I.wireframeLinewidth=x.wireframeLinewidth,I.linewidth=x.linewidth,b.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let k=i.properties.get(I);k.light=b}return I}function M(E,x,b,N,I,U){if(E.visible===!1)return;if(E.layers.test(I)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&U===Ks)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,E.matrixWorld);let P=e.update(E),G=E.material;if(Array.isArray(G)){let V=P.groups;for(let X=0,ie=V.length;X<ie;X++){let q=V[X],Q=G[q.materialIndex];if(Q&&Q.visible){let te=T(E,Q,N,U);E.onBeforeShadow(i,E,x,b,P,te,q),i.renderBufferDirect(b,null,P,te,E,q),E.onAfterShadow(i,E,x,b,P,te,q)}}}else if(G.visible){let V=T(E,G,N,U);E.onBeforeShadow(i,E,x,b,P,V,null),i.renderBufferDirect(b,null,P,V,E,null),E.onAfterShadow(i,E,x,b,P,V,null)}}let W=E.children;for(let P=0,G=W.length;P<G;P++)M(W[P],x,b,N,I,U)}function w(E){E.target.removeEventListener("dispose",w);for(let b in c){let N=c[b],I=E.target.uuid;I in N&&(N[I].dispose(),delete N[I])}}}function T1(i,e){function t(){let R=!1,$=new St,Y=null,ue=new St(0,0,0,0);return{setMask:function(le){Y!==le&&!R&&(i.colorMask(le,le,le,le),Y=le)},setLocked:function(le){R=le},setClear:function(le,me,Ie,$e,oe){oe===!0&&(le*=$e,me*=$e,Ie*=$e),$.set(le,me,Ie,$e),ue.equals($)===!1&&(i.clearColor(le,me,Ie,$e),ue.copy($))},reset:function(){R=!1,Y=null,ue.set(-1,0,0,0)}}}function n(){let R=!1,$=!1,Y=null,ue=null,le=null;return{setReversed:function(me){if($!==me){let Ie=e.get("EXT_clip_control");me?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),$=me;let $e=le;le=null,this.setClear($e)}},getReversed:function(){return $},setTest:function(me){me?be(i.DEPTH_TEST):He(i.DEPTH_TEST)},setMask:function(me){Y!==me&&!R&&(i.depthMask(me),Y=me)},setFunc:function(me){if($&&(me=fd[me]),ue!==me){switch(me){case Wa:i.depthFunc(i.NEVER);break;case Xa:i.depthFunc(i.ALWAYS);break;case qa:i.depthFunc(i.LESS);break;case As:i.depthFunc(i.LEQUAL);break;case Ya:i.depthFunc(i.EQUAL);break;case Ka:i.depthFunc(i.GEQUAL);break;case Za:i.depthFunc(i.GREATER);break;case Ja:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ue=me}},setLocked:function(me){R=me},setClear:function(me){le!==me&&(le=me,$&&(me=1-me),i.clearDepth(me))},reset:function(){R=!1,Y=null,ue=null,le=null,$=!1}}}function s(){let R=!1,$=null,Y=null,ue=null,le=null,me=null,Ie=null,$e=null,oe=null;return{setTest:function(Be){R||(Be?be(i.STENCIL_TEST):He(i.STENCIL_TEST))},setMask:function(Be){$!==Be&&!R&&(i.stencilMask(Be),$=Be)},setFunc:function(Be,je,Me){(Y!==Be||ue!==je||le!==Me)&&(i.stencilFunc(Be,je,Me),Y=Be,ue=je,le=Me)},setOp:function(Be,je,Me){(me!==Be||Ie!==je||$e!==Me)&&(i.stencilOp(Be,je,Me),me=Be,Ie=je,$e=Me)},setLocked:function(Be){R=Be},setClear:function(Be){oe!==Be&&(i.clearStencil(Be),oe=Be)},reset:function(){R=!1,$=null,Y=null,ue=null,le=null,me=null,Ie=null,$e=null,oe=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,u={},h={},d={},p=new WeakMap,m=[],v=null,g=!1,f=null,S=null,T=null,M=null,w=null,E=null,x=null,b=new Ye(0,0,0),N=0,I=!1,U=null,k=null,W=null,P=null,G=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,ie=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(q)[1]),X=ie>=1):q.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),X=ie>=2);let Q=null,te={},Re=i.getParameter(i.SCISSOR_BOX),ke=i.getParameter(i.VIEWPORT),K=new St().fromArray(Re),Se=new St().fromArray(ke);function Le(R,$,Y,ue){let le=new Uint8Array(4),me=i.createTexture();i.bindTexture(R,me),i.texParameteri(R,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(R,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ie=0;Ie<Y;Ie++)R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,ue,0,i.RGBA,i.UNSIGNED_BYTE,le):i.texImage2D($+Ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,le);return me}let ze={};ze[i.TEXTURE_2D]=Le(i.TEXTURE_2D,i.TEXTURE_2D,1),ze[i.TEXTURE_CUBE_MAP]=Le(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ze[i.TEXTURE_2D_ARRAY]=Le(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ze[i.TEXTURE_3D]=Le(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),be(i.DEPTH_TEST),a.setFunc(As),Ae(!1),fe(hc),be(i.CULL_FACE),xe(ts);function be(R){u[R]!==!0&&(i.enable(R),u[R]=!0)}function He(R){u[R]!==!1&&(i.disable(R),u[R]=!1)}function ut(R,$){return d[R]!==$?(i.bindFramebuffer(R,$),d[R]=$,R===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=$),R===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=$),!0):!1}function Ue(R,$){let Y=m,ue=!1;if(R){Y=p.get($),Y===void 0&&(Y=[],p.set($,Y));let le=R.textures;if(Y.length!==le.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let me=0,Ie=le.length;me<Ie;me++)Y[me]=i.COLOR_ATTACHMENT0+me;Y.length=le.length,ue=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,ue=!0);ue&&i.drawBuffers(Y)}function nt(R){return v!==R?(i.useProgram(R),v=R,!0):!1}let et={[ns]:i.FUNC_ADD,[Uh]:i.FUNC_SUBTRACT,[Fh]:i.FUNC_REVERSE_SUBTRACT};et[Oh]=i.MIN,et[Bh]=i.MAX;let ee={[zh]:i.ZERO,[kh]:i.ONE,[Hh]:i.SRC_COLOR,[mc]:i.SRC_ALPHA,[Yh]:i.SRC_ALPHA_SATURATE,[Xh]:i.DST_COLOR,[Vh]:i.DST_ALPHA,[Gh]:i.ONE_MINUS_SRC_COLOR,[gc]:i.ONE_MINUS_SRC_ALPHA,[qh]:i.ONE_MINUS_DST_COLOR,[Wh]:i.ONE_MINUS_DST_ALPHA,[Kh]:i.CONSTANT_COLOR,[Zh]:i.ONE_MINUS_CONSTANT_COLOR,[Jh]:i.CONSTANT_ALPHA,[$h]:i.ONE_MINUS_CONSTANT_ALPHA};function xe(R,$,Y,ue,le,me,Ie,$e,oe,Be){if(R===ts){g===!0&&(He(i.BLEND),g=!1);return}if(g===!1&&(be(i.BLEND),g=!0),R!==Dh){if(R!==f||Be!==I){if((S!==ns||w!==ns)&&(i.blendEquation(i.FUNC_ADD),S=ns,w=ns),Be)switch(R){case Zs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dc:i.blendFunc(i.ONE,i.ONE);break;case fc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Xe("WebGLState: Invalid blending: ",R);break}else switch(R){case Zs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case fc:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pc:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",R);break}T=null,M=null,E=null,x=null,b.set(0,0,0),N=0,f=R,I=Be}return}le=le||$,me=me||Y,Ie=Ie||ue,($!==S||le!==w)&&(i.blendEquationSeparate(et[$],et[le]),S=$,w=le),(Y!==T||ue!==M||me!==E||Ie!==x)&&(i.blendFuncSeparate(ee[Y],ee[ue],ee[me],ee[Ie]),T=Y,M=ue,E=me,x=Ie),($e.equals(b)===!1||oe!==N)&&(i.blendColor($e.r,$e.g,$e.b,oe),b.copy($e),N=oe),f=R,I=!1}function de(R,$){R.side===mn?He(i.CULL_FACE):be(i.CULL_FACE);let Y=R.side===Jt;$&&(Y=!Y),Ae(Y),R.blending===Zs&&R.transparent===!1?xe(ts):xe(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let ue=R.stencilWrite;o.setTest(ue),ue&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),Ne(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?be(i.SAMPLE_ALPHA_TO_COVERAGE):He(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(R){U!==R&&(R?i.frontFace(i.CW):i.frontFace(i.CCW),U=R)}function fe(R){R!==Ph?(be(i.CULL_FACE),R!==k&&(R===hc?i.cullFace(i.BACK):R===Lh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):He(i.CULL_FACE),k=R}function We(R){R!==W&&(X&&i.lineWidth(R),W=R)}function Ne(R,$,Y){R?(be(i.POLYGON_OFFSET_FILL),(P!==$||G!==Y)&&(P=$,G=Y,a.getReversed()&&($=-$,Y=-Y),i.polygonOffset($,Y))):He(i.POLYGON_OFFSET_FILL)}function it(R){R?be(i.SCISSOR_TEST):He(i.SCISSOR_TEST)}function Je(R){R===void 0&&(R=i.TEXTURE0+V-1),Q!==R&&(i.activeTexture(R),Q=R)}function ht(R,$,Y){Y===void 0&&(Q===null?Y=i.TEXTURE0+V-1:Y=Q);let ue=te[Y];ue===void 0&&(ue={type:void 0,texture:void 0},te[Y]=ue),(ue.type!==R||ue.texture!==$)&&(Q!==Y&&(i.activeTexture(Y),Q=Y),i.bindTexture(R,$||ze[R]),ue.type=R,ue.texture=$)}function D(){let R=te[Q];R!==void 0&&R.type!==void 0&&(i.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function Ut(){try{i.compressedTexImage2D(...arguments)}catch(R){Xe("WebGLState:",R)}}function rt(){try{i.compressedTexImage3D(...arguments)}catch(R){Xe("WebGLState:",R)}}function bt(){try{i.texSubImage2D(...arguments)}catch(R){Xe("WebGLState:",R)}}function ye(){try{i.texSubImage3D(...arguments)}catch(R){Xe("WebGLState:",R)}}function At(){try{i.compressedTexSubImage2D(...arguments)}catch(R){Xe("WebGLState:",R)}}function Oe(){try{i.compressedTexSubImage3D(...arguments)}catch(R){Xe("WebGLState:",R)}}function Ve(){try{i.texStorage2D(...arguments)}catch(R){Xe("WebGLState:",R)}}function A(){try{i.texStorage3D(...arguments)}catch(R){Xe("WebGLState:",R)}}function y(){try{i.texImage2D(...arguments)}catch(R){Xe("WebGLState:",R)}}function H(){try{i.texImage3D(...arguments)}catch(R){Xe("WebGLState:",R)}}function se(R){return h[R]!==void 0?h[R]:i.getParameter(R)}function j(R,$){h[R]!==$&&(i.pixelStorei(R,$),h[R]=$)}function he(R){K.equals(R)===!1&&(i.scissor(R.x,R.y,R.z,R.w),K.copy(R))}function _e(R){Se.equals(R)===!1&&(i.viewport(R.x,R.y,R.z,R.w),Se.copy(R))}function Z(R,$){let Y=c.get($);Y===void 0&&(Y=new WeakMap,c.set($,Y));let ue=Y.get(R);ue===void 0&&(ue=i.getUniformBlockIndex($,R.name),i.uniformBlockBinding($,ue,ue),Y.set(R,ue))}function J(R,$,Y){let le=c.get($).get(R);l[le]!==Y&&(i.bindBufferBase(i.UNIFORM_BUFFER,le,Y),l[le]=Y)}function pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},Q=null,te={},d={},l={},p=new WeakMap,m=[],v=null,g=!1,f=null,S=null,T=null,M=null,w=null,E=null,x=null,b=new Ye(0,0,0),N=0,I=!1,U=null,k=null,W=null,P=null,G=null,K.set(0,0,i.canvas.width,i.canvas.height),Se.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:be,disable:He,bindFramebuffer:ut,drawBuffers:Ue,useProgram:nt,setBlending:xe,setMaterial:de,setFlipSided:Ae,setCullFace:fe,setLineWidth:We,setPolygonOffset:Ne,setScissorTest:it,activeTexture:Je,bindTexture:ht,unbindTexture:D,compressedTexImage2D:Ut,compressedTexImage3D:rt,texImage2D:y,texImage3D:H,pixelStorei:j,getParameter:se,updateUBOMapping:Z,uniformBlockBinding:J,texStorage2D:Ve,texStorage3D:A,texSubImage2D:bt,texSubImage3D:ye,compressedTexSubImage2D:At,compressedTexSubImage3D:Oe,scissor:he,viewport:_e,reset:pe}}function E1(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ve,u=new WeakMap,h=new Set,d,p=new WeakMap,m=new Set,v=new FinalizationRegistry(A=>m.delete(A)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(A,y){return g?new OffscreenCanvas(A,y):Cs("canvas")}function S(A,y,H){let se=1,j=Ve(A);if((j.width>H||j.height>H)&&(se=H/Math.max(j.width,j.height)),se<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let he=Math.floor(se*j.width),_e=Math.floor(se*j.height);d===void 0&&(d=f(he,_e));let Z=y?f(he,_e):d;return Z.width=he,Z.height=_e,Z.getContext("2d").drawImage(A,0,0,he,_e),Fe("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+he+"x"+_e+")."),Z}else return"data"in A&&Fe("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),A;return A}function T(A){return A.generateMipmaps}function M(A){i.generateMipmap(A)}function w(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(A,y,H,se,j,he=!1){if(A!==null){if(i[A]!==void 0)return i[A];Fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let _e;se&&(_e=e.get("EXT_texture_norm16"),_e||Fe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=y;if(y===i.RED&&(H===i.FLOAT&&(Z=i.R32F),H===i.HALF_FLOAT&&(Z=i.R16F),H===i.UNSIGNED_BYTE&&(Z=i.R8),H===i.UNSIGNED_SHORT&&_e&&(Z=_e.R16_EXT),H===i.SHORT&&_e&&(Z=_e.R16_SNORM_EXT)),y===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.R8UI),H===i.UNSIGNED_SHORT&&(Z=i.R16UI),H===i.UNSIGNED_INT&&(Z=i.R32UI),H===i.BYTE&&(Z=i.R8I),H===i.SHORT&&(Z=i.R16I),H===i.INT&&(Z=i.R32I)),y===i.RG&&(H===i.FLOAT&&(Z=i.RG32F),H===i.HALF_FLOAT&&(Z=i.RG16F),H===i.UNSIGNED_BYTE&&(Z=i.RG8),H===i.UNSIGNED_SHORT&&_e&&(Z=_e.RG16_EXT),H===i.SHORT&&_e&&(Z=_e.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.RG8UI),H===i.UNSIGNED_SHORT&&(Z=i.RG16UI),H===i.UNSIGNED_INT&&(Z=i.RG32UI),H===i.BYTE&&(Z=i.RG8I),H===i.SHORT&&(Z=i.RG16I),H===i.INT&&(Z=i.RG32I)),y===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),H===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),H===i.UNSIGNED_INT&&(Z=i.RGB32UI),H===i.BYTE&&(Z=i.RGB8I),H===i.SHORT&&(Z=i.RGB16I),H===i.INT&&(Z=i.RGB32I)),y===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),H===i.UNSIGNED_INT&&(Z=i.RGBA32UI),H===i.BYTE&&(Z=i.RGBA8I),H===i.SHORT&&(Z=i.RGBA16I),H===i.INT&&(Z=i.RGBA32I)),y===i.RGB&&(H===i.UNSIGNED_SHORT&&_e&&(Z=_e.RGB16_EXT),H===i.SHORT&&_e&&(Z=_e.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),y===i.RGBA){let J=he?yr:ot.getTransfer(j);H===i.FLOAT&&(Z=i.RGBA32F),H===i.HALF_FLOAT&&(Z=i.RGBA16F),H===i.UNSIGNED_BYTE&&(Z=J===Mt?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&_e&&(Z=_e.RGBA16_EXT),H===i.SHORT&&_e&&(Z=_e.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function x(A,y){let H;return A?y===null||y===Bn||y===rs?H=i.DEPTH24_STENCIL8:y===bn?H=i.DEPTH32F_STENCIL8:y===js&&(H=i.DEPTH24_STENCIL8,Fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Bn||y===rs?H=i.DEPTH_COMPONENT24:y===bn?H=i.DEPTH_COMPONENT32F:y===js&&(H=i.DEPTH_COMPONENT16),H}function b(A,y){return T(A)===!0||A.isFramebufferTexture&&A.minFilter!==zt&&A.minFilter!==Vt?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function N(A){let y=new WeakRef(A);n.get(A).__ref=y,m.add(y),v.register(A,y,y)}function I(A){let y=n.get(A).__ref;y!==void 0&&(m.delete(y),v.unregister(y))}function U(A){W(A.target)}function k(A){P(A.target)}function W(A){A.removeEventListener("dispose",U),I(A),V(A),A.isVideoTexture&&u.delete(A),A.isHTMLTexture&&h.delete(A)}function P(A){A.removeEventListener("dispose",k),I(A),ie(A)}function G(){for(let A of m){let y=A.deref();y!==void 0&&(y.isRenderTarget===!0?P(y):W(y))}m.clear(),h.clear()}function V(A){let y=n.get(A);if(y.__webglInit===void 0)return;let H=A.source,se=p.get(H);if(se){let j=se[y.__cacheKey];j.usedTimes--,j.usedTimes===0&&X(A),Object.keys(se).length===0&&p.delete(H)}n.remove(A)}function X(A){let y=n.get(A);i.deleteTexture(y.__webglTexture);let H=A.source,se=p.get(H);delete se[y.__cacheKey],a.memory.textures--}function ie(A){let y=n.get(A);y.__depthDisposeCallback&&y.__depthDisposeCallback();let H=A.depthTexture;if(H&&H.renderTarget===A&&W(H),A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(y.__webglFramebuffer[j]))for(let he=0;he<y.__webglFramebuffer[j].length;he++)i.deleteFramebuffer(y.__webglFramebuffer[j][he]);else i.deleteFramebuffer(y.__webglFramebuffer[j]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[j])}else{if(Array.isArray(y.__webglFramebuffer))for(let j=0;j<y.__webglFramebuffer.length;j++)i.deleteFramebuffer(y.__webglFramebuffer[j]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let j=0;j<y.__webglColorRenderbuffer.length;j++)y.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[j]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let se=A.textures;for(let j=0,he=se.length;j<he;j++){let _e=n.get(se[j]);_e.__webglTexture&&(i.deleteTexture(_e.__webglTexture),a.memory.textures--),n.remove(se[j])}n.remove(A)}let q=0;function Q(){q=0}function te(){return q}function Re(A){q=A}function ke(){let A=q;return A>=s.maxTextures&&Fe("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,A}function K(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.mipmapsAutoUpdate),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function Se(A,y){let H=n.get(A);if(A.isVideoTexture&&At(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&H.__version!==A.version){let se=A.image;if(se===null)Fe("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)Fe("WebGLRenderer: Texture marked for update but image is incomplete");else{de(H,A,y);return}}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+y)}function Le(A,y){let H=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){de(H,A,y);return}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+y)}function ze(A,y){let H=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){de(H,A,y);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+y)}function be(A,y){let H=n.get(A);if(A.version>0&&H.__version!==A.version){Ae(H,A,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+y)}let He={[Ci]:i.REPEAT,[wn]:i.CLAMP_TO_EDGE,[ws]:i.MIRRORED_REPEAT},ut={[zt]:i.NEAREST,[bo]:i.NEAREST_MIPMAP_NEAREST,[ss]:i.NEAREST_MIPMAP_LINEAR,[Vt]:i.LINEAR,[$s]:i.LINEAR_MIPMAP_NEAREST,[Cn]:i.LINEAR_MIPMAP_LINEAR},Ue={[rd]:i.NEVER,[Uc]:i.ALWAYS,[ad]:i.LESS,[Nc]:i.LEQUAL,[od]:i.EQUAL,[Dc]:i.GEQUAL,[ld]:i.GREATER,[cd]:i.NOTEQUAL};function nt(A,y){if(y.type===bn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Vt||y.magFilter===$s||y.magFilter===ss||y.magFilter===Cn||y.minFilter===Vt||y.minFilter===$s||y.minFilter===ss||y.minFilter===Cn)&&Fe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,He[y.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,He[y.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,He[y.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,ut[y.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,ut[y.minFilter]),y.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Ue[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===zt||y.minFilter!==ss&&y.minFilter!==Cn||y.type===bn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function et(A,y){let H=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",U),N(y));let se=y.source,j=p.get(se);j===void 0&&(j={},p.set(se,j));let he=K(y);if(he!==A.__cacheKey){j[he]===void 0&&(j[he]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),j[he].usedTimes++;let _e=j[A.__cacheKey];_e!==void 0&&(j[A.__cacheKey].usedTimes--,_e.usedTimes===0&&X(y)),A.__cacheKey=he,A.__webglTexture=j[he].texture}return H}function ee(A,y,H){return Math.floor(Math.floor(A/H)/y)}function xe(A,y,H,se){let he=A.updateRanges;if(he.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,H,se,y.data);else{he.sort((R,$)=>R.start-$.start);let _e=0;for(let R=1;R<he.length;R++){let $=he[_e],Y=he[R],ue=$.start+$.count,le=ee(Y.start,y.width,4),me=ee($.start,y.width,4);Y.start<=ue+1&&le===me&&ee(Y.start+Y.count-1,y.width,4)===le?$.count=Math.max($.count,Y.start+Y.count-$.start):(++_e,he[_e]=Y)}he.length=_e+1;let Z=t.getParameter(i.UNPACK_ROW_LENGTH),J=t.getParameter(i.UNPACK_SKIP_PIXELS),pe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let R=0,$=he.length;R<$;R++){let Y=he[R],ue=Math.floor(Y.start/4),le=Math.ceil(Y.count/4),me=ue%y.width,Ie=Math.floor(ue/y.width),$e=le,oe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,me),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ie),t.texSubImage2D(i.TEXTURE_2D,0,me,Ie,$e,oe,H,se,y.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Z),t.pixelStorei(i.UNPACK_SKIP_PIXELS,J),t.pixelStorei(i.UNPACK_SKIP_ROWS,pe)}}function de(A,y,H){let se=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(se=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(se=i.TEXTURE_3D);let j=et(A,y),he=y.source;t.bindTexture(se,A.__webglTexture,i.TEXTURE0+H);let _e=n.get(he);if(he.version!==_e.__version||j===!0){if(t.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let oe=ot.getPrimaries(ot.workingColorSpace),Be=y.colorSpace===Mi?null:ot.getPrimaries(y.colorSpace),je=y.colorSpace===Mi||oe===Be?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,je)}t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let J=S(y.image,!1,s.maxTextureSize);J=Oe(y,J);let pe=r.convert(y.format,y.colorSpace),R=r.convert(y.type),$=E(y.internalFormat,pe,R,y.normalized,y.colorSpace,y.isVideoTexture);nt(se,y);let Y,ue=y.mipmaps,le=y.isVideoTexture!==!0,me=_e.__version===void 0||j===!0,Ie=he.dataReady,$e=b(y,J);if(y.isDepthTexture)$=x(y.format===yi,y.type),me&&(le?t.texStorage2D(i.TEXTURE_2D,1,$,J.width,J.height):t.texImage2D(i.TEXTURE_2D,0,$,J.width,J.height,0,pe,R,null));else if(y.isDataTexture)if(ue.length>0){le&&me&&t.texStorage2D(i.TEXTURE_2D,$e,$,ue[0].width,ue[0].height);for(let oe=0,Be=ue.length;oe<Be;oe++)Y=ue[oe],le?Ie&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Y.width,Y.height,pe,R,Y.data):t.texImage2D(i.TEXTURE_2D,oe,$,Y.width,Y.height,0,pe,R,Y.data);y.generateMipmaps=!1}else le?(me&&t.texStorage2D(i.TEXTURE_2D,$e,$,J.width,J.height),Ie&&xe(y,J,pe,R)):t.texImage2D(i.TEXTURE_2D,0,$,J.width,J.height,0,pe,R,J.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){le&&me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,$e,$,ue[0].width,ue[0].height,J.depth);for(let oe=0,Be=ue.length;oe<Be;oe++)if(Y=ue[oe],y.format!==In)if(pe!==null)if(le){if(Ie)if(y.layerUpdates.size>0){let je=qc(Y.width,Y.height,y.format,y.type);for(let Me of y.layerUpdates){let xt=Y.data.subarray(Me*je/Y.data.BYTES_PER_ELEMENT,(Me+1)*je/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,Me,Y.width,Y.height,1,pe,xt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,Y.width,Y.height,J.depth,pe,Y.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,oe,$,Y.width,Y.height,J.depth,0,Y.data,0,0);else Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?Ie&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,Y.width,Y.height,J.depth,pe,R,Y.data):t.texImage3D(i.TEXTURE_2D_ARRAY,oe,$,Y.width,Y.height,J.depth,0,pe,R,Y.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{le&&me&&t.texStorage2D(i.TEXTURE_2D,$e,$,ue[0].width,ue[0].height);for(let oe=0,Be=ue.length;oe<Be;oe++)Y=ue[oe],y.format!==In?pe!==null?le?Ie&&t.compressedTexSubImage2D(i.TEXTURE_2D,oe,0,0,Y.width,Y.height,pe,Y.data):t.compressedTexImage2D(i.TEXTURE_2D,oe,$,Y.width,Y.height,0,Y.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?Ie&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Y.width,Y.height,pe,R,Y.data):t.texImage2D(i.TEXTURE_2D,oe,$,Y.width,Y.height,0,pe,R,Y.data)}else if(y.isDataArrayTexture)if(le){if(me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,$e,$,J.width,J.height,J.depth),Ie)if(y.layerUpdates.size>0){let oe=qc(J.width,J.height,y.format,y.type);for(let Be of y.layerUpdates){let je=J.data.subarray(Be*oe/J.data.BYTES_PER_ELEMENT,(Be+1)*oe/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Be,J.width,J.height,1,pe,R,je)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,pe,R,J.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,$,J.width,J.height,J.depth,0,pe,R,J.data);else if(y.isData3DTexture)le?(me&&t.texStorage3D(i.TEXTURE_3D,$e,$,J.width,J.height,J.depth),Ie&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,pe,R,J.data)):t.texImage3D(i.TEXTURE_3D,0,$,J.width,J.height,J.depth,0,pe,R,J.data);else if(y.isFramebufferTexture){if(me)if(le)t.texStorage2D(i.TEXTURE_2D,$e,$,J.width,J.height);else{let oe=J.width,Be=J.height;for(let je=0;je<$e;je++)t.texImage2D(i.TEXTURE_2D,je,$,oe,Be,0,pe,R,null),oe>>=1,Be>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in i){let oe=i.canvas;if(oe.hasAttribute("layoutsubtree")||oe.setAttribute("layoutsubtree","true"),J.parentNode!==oe){oe.appendChild(J),h.add(y),oe.onpaint=Be=>{let je=Be.changedElements;for(let Me of h)je.includes(Me.image)&&(Me.needsUpdate=!0)},oe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,J);else{let je=i.RGBA,Me=i.RGBA,xt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,je,Me,xt,J)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ue.length>0){if(le&&me){let oe=Ve(ue[0]);t.texStorage2D(i.TEXTURE_2D,$e,$,oe.width,oe.height)}for(let oe=0,Be=ue.length;oe<Be;oe++)Y=ue[oe],le?Ie&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,pe,R,Y):t.texImage2D(i.TEXTURE_2D,oe,$,pe,R,Y);y.generateMipmaps=!1}else if(le){if(me){let oe=Ve(J);t.texStorage2D(i.TEXTURE_2D,$e,$,oe.width,oe.height)}Ie&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,R,J)}else t.texImage2D(i.TEXTURE_2D,0,$,pe,R,J);T(y)&&y.mipmapsAutoUpdate===!0&&M(se),_e.__version=he.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function Ae(A,y,H){if(y.image.length!==6)return;let se=et(A,y),j=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+H);let he=n.get(j);if(j.version!==he.__version||se===!0){t.activeTexture(i.TEXTURE0+H);let _e=ot.getPrimaries(ot.workingColorSpace),Z=y.colorSpace===Mi?null:ot.getPrimaries(y.colorSpace),J=y.colorSpace===Mi||_e===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let pe=y.isCompressedTexture||y.image[0].isCompressedTexture,R=y.image[0]&&y.image[0].isDataTexture,$=[];for(let Me=0;Me<6;Me++)!pe&&!R?$[Me]=S(y.image[Me],!0,s.maxCubemapSize):$[Me]=R?y.image[Me].image:y.image[Me],$[Me]=Oe(y,$[Me]);let Y=$[0],ue=r.convert(y.format,y.colorSpace),le=r.convert(y.type),me=E(y.internalFormat,ue,le,y.normalized,y.colorSpace),Ie=y.isVideoTexture!==!0,$e=he.__version===void 0||se===!0,oe=j.dataReady,Be=b(y,Y);nt(i.TEXTURE_CUBE_MAP,y);let je;if(y.isDepthTexture){if(me=x(y.format===yi,y.type),$e)if(Ie)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,me,Y.width,Y.height);else for(let Me=0;Me<6;Me++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,me,Y.width,Y.height,0,ue,le,null)}else if(pe){Ie&&$e&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Be,me,Y.width,Y.height);for(let Me=0;Me<6;Me++){je=$[Me].mipmaps;for(let xt=0;xt<je.length;xt++){let kt=je[xt];y.format!==In?ue!==null?Ie?oe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,xt,0,0,kt.width,kt.height,ue,kt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,xt,me,kt.width,kt.height,0,kt.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,xt,0,0,kt.width,kt.height,ue,le,kt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,xt,me,kt.width,kt.height,0,ue,le,kt.data)}}}else{if(je=y.mipmaps,Ie&&$e){je.length>0&&Be++;let Me=Ve($[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Be,me,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(R){Ie?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,$[Me].width,$[Me].height,ue,le,$[Me].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,me,$[Me].width,$[Me].height,0,ue,le,$[Me].data);for(let xt=0;xt<je.length;xt++){let Nn=je[xt].image[Me].image;Ie?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,xt+1,0,0,Nn.width,Nn.height,ue,le,Nn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,xt+1,me,Nn.width,Nn.height,0,ue,le,Nn.data)}}else{Ie?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,ue,le,$[Me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,me,ue,le,$[Me]);for(let xt=0;xt<je.length;xt++){let kt=je[xt];Ie?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,xt+1,0,0,ue,le,kt.image[Me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,xt+1,me,ue,le,kt.image[Me])}}}T(y)&&y.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),he.__version=j.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function fe(A,y,H,se,j,he){let _e=r.convert(H.format,H.colorSpace),Z=r.convert(H.type),J=E(H.internalFormat,_e,Z,H.normalized,H.colorSpace),pe=n.get(y),R=n.get(H);if(R.__renderTarget=y,!pe.__hasExternalTextures){let $=Math.max(1,y.width>>he),Y=Math.max(1,y.height>>he);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,he,J,$,Y,y.depth,0,_e,Z,null):t.texImage2D(j,he,J,$,Y,0,_e,Z,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),ye(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,j,R.__webglTexture,0,bt(y)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,se,j,R.__webglTexture,he),t.bindFramebuffer(i.FRAMEBUFFER,null)}function We(A,y,H){if(i.bindRenderbuffer(i.RENDERBUFFER,A),y.depthBuffer){let se=y.depthTexture,j=se&&se.isDepthTexture?se.type:null,he=x(y.stencilBuffer,j),_e=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ye(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt(y),he,y.width,y.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt(y),he,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,he,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,A)}else{let se=y.textures;for(let j=0;j<se.length;j++){let he=se[j],_e=r.convert(he.format,he.colorSpace),Z=r.convert(he.type),J=E(he.internalFormat,_e,Z,he.normalized,he.colorSpace);ye(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt(y),J,y.width,y.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt(y),J,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,J,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ne(A,y,H){let se=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(y.depthTexture);j.__renderTarget=y;let he=se?y.depthTexture.image[0]:y.depthTexture.image;(!j.__webglTexture||he.width!==y.width||he.height!==y.height)&&(he.width=y.width,he.height=y.height,y.depthTexture.needsUpdate=!0),se?be(y.depthTexture,0):Se(y.depthTexture,0);let _e=j.__webglTexture,Z=bt(y),J=se?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,pe=y.depthTexture.format===yi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===li)ye(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,J,_e,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,pe,J,_e,0);else if(y.depthTexture.format===yi)ye(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,J,_e,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,pe,J,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function it(A){let y=n.get(A),H=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let se=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),se){let j=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,se.removeEventListener("dispose",j)};se.addEventListener("dispose",j),y.__depthDisposeCallback=j}y.__boundDepthTexture=se}if(A.depthTexture&&!y.__autoAllocateDepthBuffer)if(H)for(let se=0;se<6;se++)Ne(y.__webglFramebuffer[se],A,se);else A.texture.mipmaps.length>0?Ne(y.__webglFramebuffer[0],A,0):Ne(y.__webglFramebuffer,A,0);else if(H){y.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[se]),y.__webglDepthbuffer[se]===void 0)y.__webglDepthbuffer[se]=i.createRenderbuffer(),We(y.__webglDepthbuffer[se],A,!1);else{let j=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=y.__webglDepthbuffer[se];i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,he)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),We(y.__webglDepthbuffer,A,!1);else{let j=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,he)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Je(A,y,H){let se=n.get(A);y!==void 0&&fe(se.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&it(A)}function ht(A){let y=A.texture,H=n.get(A),se=n.get(y);A.addEventListener("dispose",k),N(A);let j=A.textures,he=A.isWebGLCubeRenderTarget===!0,_e=j.length>1;if(_e||(se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture()),se.__version=y.version,a.memory.textures++),he){H.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(y.mipmaps.length>0){H.__webglFramebuffer[Z]=[];for(let J=0;J<y.mipmaps.length;J++)H.__webglFramebuffer[Z][J]=i.createFramebuffer()}else H.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(y.mipmaps.length>0){H.__webglFramebuffer=[];for(let Z=0;Z<y.mipmaps.length;Z++)H.__webglFramebuffer[Z]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(_e)for(let Z=0,J=j.length;Z<J;Z++){let pe=n.get(j[Z]);pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&ye(A)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Z=0;Z<j.length;Z++){let J=j[Z];H.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[Z]);let pe=r.convert(J.format,J.colorSpace),R=r.convert(J.type),$=E(J.internalFormat,pe,R,J.normalized,J.colorSpace,A.isXRRenderTarget===!0),Y=bt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,$,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,H.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),We(H.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(he){t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture),nt(i.TEXTURE_CUBE_MAP,y);for(let Z=0;Z<6;Z++)if(y.mipmaps.length>0)for(let J=0;J<y.mipmaps.length;J++)fe(H.__webglFramebuffer[Z][J],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else fe(H.__webglFramebuffer[Z],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);T(y)?M(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(_e){for(let Z=0,J=j.length;Z<J;Z++){let pe=j[Z],R=n.get(pe),$=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&($=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture($,R.__webglTexture),nt($,pe),fe(H.__webglFramebuffer,A,pe,i.COLOR_ATTACHMENT0+Z,$,0),T(pe)&&M($)}t.unbindTexture()}else{let Z=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Z=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Z,se.__webglTexture),nt(Z,y),y.mipmaps.length>0)for(let J=0;J<y.mipmaps.length;J++)fe(H.__webglFramebuffer[J],A,y,i.COLOR_ATTACHMENT0,Z,J);else fe(H.__webglFramebuffer,A,y,i.COLOR_ATTACHMENT0,Z,0);T(y)?M(Z):y.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&it(A)}function D(A){let y=A.textures;for(let H=0,se=y.length;H<se;H++){let j=y[H];if(T(j)&&j.mipmapsAutoUpdate===!0){let he=w(A),_e=n.get(j).__webglTexture;t.bindTexture(he,_e),M(he),t.unbindTexture()}}}let Ut=[];function rt(A){if(A.samples>0){if(ye(A)===!1){let y=A.textures,H=A.width,se=A.height,j=i.COLOR_BUFFER_BIT,he=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=n.get(A),Z=y.length>1;if(Z)for(let pe=0;pe<y.length;pe++)t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let pe=0;pe<y.length;pe++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_e.__webglColorRenderbuffer[pe]);let R=n.get(y[pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,R,0)}i.blitFramebuffer(0,0,H,se,0,0,H,se,j,i.NEAREST),l===!0&&(Ut.length=0,Ut.push(i.COLOR_ATTACHMENT0+pe),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Ut.push(he),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ut))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let pe=0;pe<y.length;pe++){t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,_e.__webglColorRenderbuffer[pe]);let R=n.get(y[pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,R,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function bt(A){return Math.min(s.maxSamples,A.samples)}function ye(A){let y=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function At(A){let y=a.render.frame;u.get(A)!==y&&(u.set(A,y),A.update())}function Oe(A,y){let H=A.colorSpace,se=A.format,j=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||H!==ln&&H!==Mi&&(ot.getTransfer(H)===Mt?(se!==In||j!==gn)&&Fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",H)),y}function Ve(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=ke,this.resetTextureUnits=Q,this.getTextureUnits=te,this.setTextureUnits=Re,this.setTexture2D=Se,this.setTexture2DArray=Le,this.setTexture3D=ze,this.setTextureCube=be,this.rebindTextures=Je,this.setupRenderTarget=ht,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=ye,this.dispose=G}function A1(i,e){function t(n,s=Mi){let r,a=ot.getTransfer(s);if(n===gn)return i.UNSIGNED_BYTE;if(n===Eo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ao)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Rc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Cc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ac)return i.BYTE;if(n===wc)return i.SHORT;if(n===js)return i.UNSIGNED_SHORT;if(n===To)return i.INT;if(n===Bn)return i.UNSIGNED_INT;if(n===bn)return i.FLOAT;if(n===zn)return i.HALF_FLOAT;if(n===Ic)return i.ALPHA;if(n===Pc)return i.RGB;if(n===In)return i.RGBA;if(n===li)return i.DEPTH_COMPONENT;if(n===yi)return i.DEPTH_STENCIL;if(n===wo)return i.RED;if(n===Ro)return i.RED_INTEGER;if(n===Ui)return i.RG;if(n===Co)return i.RG_INTEGER;if(n===Io)return i.RGBA_INTEGER;if(n===$r||n===jr||n===Qr||n===ea)if(a===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===$r)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===$r)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Po||n===Lo||n===No||n===Do)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Po)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Lo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===No)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Do)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Uo||n===Fo||n===Oo||n===Bo||n===zo||n===ta||n===ko)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Uo||n===Fo)return a===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Oo)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Bo)return r.COMPRESSED_R11_EAC;if(n===zo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ta)return r.COMPRESSED_RG11_EAC;if(n===ko)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ho||n===Go||n===Vo||n===Wo||n===Xo||n===qo||n===Yo||n===Ko||n===Zo||n===Jo||n===$o||n===jo||n===Qo||n===el)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ho)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Go)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Vo)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wo)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xo)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===qo)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Yo)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ko)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Zo)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Jo)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$o)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jo)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qo)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===el)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===tl||n===nl||n===il)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===tl)return a===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===nl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===il)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sl||n===rl||n===na||n===al)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===sl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===rl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===na)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===al)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function I1(i,e){function t(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,Vc(i)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,S,T,M){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(g,f):f.isMeshLambertMaterial?(r(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(g,f),h(g,f)):f.isMeshPhongMaterial?(r(g,f),u(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(g,f),d(g,f),f.isMeshPhysicalMaterial&&p(g,f,M)):f.isMeshMatcapMaterial?(r(g,f),m(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),v(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(a(g,f),f.isLineDashedMaterial&&o(g,f)):f.isPointsMaterial?l(g,f,S,T):f.isSpriteMaterial?c(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,t(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Jt&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,t(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Jt&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,t(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,t(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let S=e.get(f),T=S.envMap,M=S.envMapRotation;T&&(g.envMap.value=T,g.envMapRotation.value.setFromMatrix4(C1.makeRotationFromEuler(M)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Qd),g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,g.aoMapTransform))}function a(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform))}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,S,T){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*S,g.scale.value=T*.5,f.map&&(g.map.value=f.map,t(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function u(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function h(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function d(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,S){g.ior.value=f.ior,f.diffuseRoughness>0&&(g.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Jt&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.retroreflectivity>0&&(g.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,f){f.matcap&&(g.matcap.value=f.matcap)}function v(g,f){let S=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function P1(i,e,t,n){let s={},r={};function a(S,T){let M=T.program;n.uniformBlockBinding(S,M,s[S.id])}function o(S,T){let M=s[S.id];M===void 0&&(m(S),M=l(S),s[S.id]=M,S.addEventListener("dispose",g));let w=T.program;n.updateUBOMapping(S,w);let E=e.render.frame;r[S.id]!==E&&(c(S),r[S.id]=E)}function l(S){let T=i.createBuffer(),M=S.__size,w=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,M,w),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(S){let T=s[S.id],M=S.uniforms,w=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let E=0,x=M.length;E<x;E++){let b=M[E];if(Array.isArray(b))for(let N=0,I=b.length;N<I;N++)u(b[N],E,N,w);else u(b,E,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(S,T,M,w){if(d(S,T,M,w)===!0){let E=S.__offset,x=S.value;if(Array.isArray(x)){let b=0;for(let N=0;N<x.length;N++){let I=x[N],U=v(I,!0);h(I,S.__data,b),b+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,S.__data)}}function h(S,T,M){typeof S=="number"||typeof S=="boolean"?T[M]=S:S.isMatrix3?(T[M]=S.elements[0],T[M+1]=S.elements[1],T[M+2]=S.elements[2],T[M+3]=0,T[M+4]=S.elements[3],T[M+5]=S.elements[4],T[M+6]=S.elements[5],T[M+7]=0,T[M+8]=S.elements[6],T[M+9]=S.elements[7],T[M+10]=S.elements[8],T[M+11]=0):ArrayBuffer.isView(S)?T.set(S.subarray(0,T.length-M),M):S.toArray(T,M)}function d(S,T,M,w){let E=S.value,x=T+"_"+M;if(Array.isArray(E)){w[x]===void 0&&(w[x]=[]);let b=w[x],N=!1;for(let I=0;I<E.length;I++)p(E[I],b,I)===!0&&(N=!0);return N}return p(E,w,x)}function p(S,T,M){if(T[M]===void 0)return typeof S=="number"||typeof S=="boolean"?T[M]=S:ArrayBuffer.isView(S)?T[M]=S.slice():T[M]=S.clone(),!0;{let w=T[M];if(typeof S=="number"||typeof S=="boolean"){if(w!==S)return T[M]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(w.equals(S)===!1)return w.copy(S),!0}}return!1}function m(S){let T=S.uniforms,M=0,w=16;for(let x=0,b=T.length;x<b;x++){let N=Array.isArray(T[x])?T[x]:[T[x]];for(let I=0,U=N.length;I<U;I++){let k=N[I],W=Array.isArray(k.value)?k.value:[k.value],P=Array.isArray(T[x])||Array.isArray(k.value),G=M;for(let X=0,ie=W.length;X<ie;X++){let q=W[X],Q=v(q,P),te=M%w,Re=te%Q.boundary,ke=te+Re;M+=Re,ke!==0&&w-ke<Q.storage&&(M+=w-ke),X===0&&(G=M),M+=Q.storage}let V=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new V((M-G)/Float32Array.BYTES_PER_ELEMENT),k.__offset=G}}let E=M%w;return E>0&&(M+=w-E),S.__size=M,S.__cache={},this}function v(S,T){let M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=16,M.storage=48):S.isMatrix4?(M.boundary=16,M.storage=64):S.isTexture?Fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(M.boundary=16,M.storage=S.byteLength):Fe("WebGLRenderer: Unsupported uniform value type.",S),T===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(S){let T=S.target;T.removeEventListener("dispose",g),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function f(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:f}}function N1(){return Kn===null&&(Kn=new Os(L1,16,16,Ui,zn),Kn.name="DFG_LUT",Kn.minFilter=Vt,Kn.magFilter=Vt,Kn.wrapS=wn,Kn.wrapT=wn,Kn.generateMipmaps=!1,Kn.needsUpdate=!0),Kn}var Jp,$p,jp,Qp,e0,t0,n0,i0,s0,r0,a0,o0,l0,c0,u0,h0,d0,f0,p0,m0,g0,x0,_0,v0,y0,M0,S0,b0,T0,E0,A0,w0,R0,C0,I0,P0,L0,N0,D0,U0,F0,O0,B0,z0,k0,H0,G0,V0,W0,X0,q0,Y0,K0,Z0,J0,$0,j0,Q0,em,tm,nm,im,sm,rm,am,om,lm,cm,um,hm,dm,fm,pm,mm,gm,xm,_m,vm,ym,Mm,Sm,bm,Tm,Em,Am,wm,Rm,Cm,Im,Pm,Lm,Nm,Dm,Um,Fm,Om,Bm,zm,km,Hm,Gm,Vm,Wm,Xm,qm,Ym,Km,Zm,Jm,$m,jm,Qm,e5,t5,n5,i5,s5,r5,a5,o5,l5,c5,u5,h5,d5,f5,p5,m5,g5,x5,_5,v5,y5,M5,S5,b5,T5,E5,A5,w5,R5,st,Ee,Zn,cl,C5,Wd,aa,Sd,U5,F5,Xd,qd,O5,B5,z5,hl,J5,Yd,Kd,Zd,Jd,$d,jd,Ad,wd,Rd,Cd,Id,Jc,$c,jc,Kc,er,z3,k3,Nd,W3,ul,J3,j3,e1,n1,s1,o1,eu,tu,m1,v1,y1,M1,S1,Gd,sa,Zc,w1,R1,nu,iu,C1,Qd,L1,Kn,dl,ml=zi(()=>{Yc();Yc();Jp=`#ifdef USE_ALPHAHASH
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
#endif`,e0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,t0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,n0=`#ifdef USE_AOMAP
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
#endif`,i0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,s0=`#ifdef USE_BATCHING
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
#endif`,r0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,a0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,o0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,l0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,c0=`#ifdef USE_IRIDESCENCE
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
#endif`,u0=`#ifdef USE_BUMPMAP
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
#endif`,h0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,d0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,m0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,g0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,x0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,v0=`#define PI 3.141592653589793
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
} // validated`,y0=`vec3 transformedNormal = objectNormal;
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
#endif`,M0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,S0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,b0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,T0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,E0="gl_FragColor = linearToOutputTexel( gl_FragColor );",A0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,w0=`#ifdef USE_ENVMAP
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
#endif`,R0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,C0=`#ifdef USE_ENVMAP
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
#endif`,I0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,P0=`#ifdef USE_ENVMAP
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
#endif`,L0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,N0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,D0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,U0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,F0=`#ifdef USE_GRADIENTMAP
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
}`,O0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,B0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,k0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,H0=`#ifdef USE_ENVMAP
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
#endif`,G0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,V0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,W0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,X0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,q0=`PhysicalMaterial material;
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
#endif`,Y0=`uniform sampler2D dfgLUT;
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
}`,K0=`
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
#endif`,Z0=`#if defined( RE_IndirectDiffuse )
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
#endif`,J0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,j0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Q0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,em=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,im=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rm=`#if defined( USE_POINTS_UV )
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
#endif`,am=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,om=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cm=`#if defined( USE_MORPHCOLORS )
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
#endif`,um=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hm=`#ifdef USE_MORPHTARGETS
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
#endif`,dm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,pm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_m=`#ifdef USE_NORMALMAP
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
#endif`,vm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ym=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Em=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Am=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Im=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Dm=`float getShadowMask() {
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
}`,Um=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fm=`#ifdef USE_SKINNING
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
#endif`,Om=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bm=`#ifdef USE_SKINNING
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
#endif`,zm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,km=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vm=`#ifdef USE_TRANSMISSION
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
#endif`,Wm=`#ifdef USE_TRANSMISSION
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
#endif`,Xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Km=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jm=`uniform sampler2D t2D;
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
}`,$m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jm=`uniform float backgroundBlurriness;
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
}`,Qm=`varying vec3 vWorldDirection;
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
}`,u5=`uniform vec3 diffuse;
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
}`,h5=`#define LAMBERT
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
}`,st={alphahash_fragment:Jp,alphahash_pars_fragment:$p,alphamap_fragment:jp,alphamap_pars_fragment:Qp,alphatest_fragment:e0,alphatest_pars_fragment:t0,aomap_fragment:n0,aomap_pars_fragment:i0,batching_pars_vertex:s0,batching_vertex:r0,begin_vertex:a0,beginnormal_vertex:o0,bsdfs:l0,iridescence_fragment:c0,bumpmap_pars_fragment:u0,clipping_planes_fragment:h0,clipping_planes_pars_fragment:d0,clipping_planes_pars_vertex:f0,clipping_planes_vertex:p0,color_fragment:m0,color_pars_fragment:g0,color_pars_vertex:x0,color_vertex:_0,common:v0,defaultnormal_vertex:y0,displacementmap_pars_vertex:M0,displacementmap_vertex:S0,emissivemap_fragment:b0,emissivemap_pars_fragment:T0,colorspace_fragment:E0,colorspace_pars_fragment:A0,envmap_fragment:w0,envmap_common_pars_fragment:R0,envmap_pars_fragment:C0,envmap_pars_vertex:I0,envmap_physical_pars_fragment:H0,envmap_vertex:P0,fog_vertex:L0,fog_pars_vertex:N0,fog_fragment:D0,fog_pars_fragment:U0,gradientmap_pars_fragment:F0,lightmap_pars_fragment:O0,lights_lambert_fragment:B0,lights_lambert_pars_fragment:z0,lights_pars_begin:k0,lights_toon_fragment:G0,lights_toon_pars_fragment:V0,lights_phong_fragment:W0,lights_phong_pars_fragment:X0,lights_physical_fragment:q0,lights_physical_pars_fragment:Y0,lights_fragment_begin:K0,lights_fragment_maps:Z0,lights_fragment_end:J0,lightprobes_pars_fragment:$0,logdepthbuf_fragment:j0,logdepthbuf_pars_fragment:Q0,logdepthbuf_pars_vertex:em,logdepthbuf_vertex:tm,map_fragment:nm,map_pars_fragment:im,map_particle_fragment:sm,map_particle_pars_fragment:rm,metalnessmap_fragment:am,metalnessmap_pars_fragment:om,morphinstance_vertex:lm,morphcolor_vertex:cm,morphnormal_vertex:um,morphtarget_pars_vertex:hm,morphtarget_vertex:dm,normal_fragment_begin:fm,normal_fragment_maps:pm,normal_pars_fragment:mm,normal_pars_vertex:gm,normal_vertex:xm,normalmap_pars_fragment:_m,clearcoat_normal_fragment_begin:vm,clearcoat_normal_fragment_maps:ym,clearcoat_pars_fragment:Mm,iridescence_pars_fragment:Sm,opaque_fragment:bm,packing:Tm,premultiplied_alpha_fragment:Em,project_vertex:Am,dithering_fragment:wm,dithering_pars_fragment:Rm,roughnessmap_fragment:Cm,roughnessmap_pars_fragment:Im,shadowmap_pars_fragment:Pm,shadowmap_pars_vertex:Lm,shadowmap_vertex:Nm,shadowmask_pars_fragment:Dm,skinbase_vertex:Um,skinning_pars_vertex:Fm,skinning_vertex:Om,skinnormal_vertex:Bm,specularmap_fragment:zm,specularmap_pars_fragment:km,tonemapping_fragment:Hm,tonemapping_pars_fragment:Gm,transmission_fragment:Vm,transmission_pars_fragment:Wm,uv_pars_fragment:Xm,uv_pars_vertex:qm,uv_vertex:Ym,worldpos_vertex:Km,background_vert:Zm,background_frag:Jm,backgroundCube_vert:$m,backgroundCube_frag:jm,cube_vert:Qm,cube_frag:e5,depth_vert:t5,depth_frag:n5,distance_vert:i5,distance_frag:s5,equirect_vert:r5,equirect_frag:a5,linedashed_vert:o5,linedashed_frag:l5,meshbasic_vert:c5,meshbasic_frag:u5,meshlambert_vert:h5,meshlambert_frag:d5,meshmatcap_vert:f5,meshmatcap_frag:p5,meshnormal_vert:m5,meshnormal_frag:g5,meshphong_vert:x5,meshphong_frag:_5,meshphysical_vert:v5,meshphysical_frag:y5,meshtoon_vert:M5,meshtoon_frag:S5,points_vert:b5,points_frag:T5,shadow_vert:E5,shadow_frag:A5,sprite_vert:w5,sprite_frag:R5},Ee={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},Zn={basic:{uniforms:rn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:rn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ye(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:rn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:rn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:rn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Ye(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:rn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:rn([Ee.points,Ee.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:rn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:rn([Ee.common,Ee.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:rn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:rn([Ee.sprite,Ee.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:rn([Ee.common,Ee.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:rn([Ee.lights,Ee.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};Zn.physical={uniforms:rn([Zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};cl={r:0,b:0,g:0},C5=new qe,Wd=new Ze;Wd.set(-1,0,0,0,1,0,0,0,1);aa=class extends yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ir(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fi(5,5,5),r=new un({name:"CubemapFromEquirect",uniforms:os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jt,blending:ts});r.uniforms.tEquirect.value=t;let a=new Dt(s,r),o=t.minFilter;return t.minFilter===Cn&&(t.minFilter=Vt),new Ys(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Sd=256,U5=3,F5=20,Xd=256,qd=16,O5=3,B5=new L,z5=new Ye,hl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ys(1,10,null),this._boxMesh=new Dt(new fi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=B5}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(z5));let g=new Ys(n,s,u);return g.position.copy(o),g.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=m,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ed(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Td(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Sd,zc(e))}_fromTexture(e,t){e.mapping===is||e.mapping===Js?this._setSize(e.image.length===0?Sd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=bd(e,!1,!1),n=Math.log2(e)-U5;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=bd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===is||e.mapping===Js?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ed()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Td()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=k5(),this._integrationMaterial=H5());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/qd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-O5)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Xd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=G5());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};J5={[_c]:"LINEAR_TONE_MAPPING",[vc]:"REINHARD_TONE_MAPPING",[yc]:"CINEON_TONE_MAPPING",[Mc]:"ACES_FILMIC_TONE_MAPPING",[bc]:"AGX_TONE_MAPPING",[Tc]:"NEUTRAL_TONE_MAPPING",[Sc]:"CUSTOM_TONE_MAPPING"};Yd=new Xt,Kd=new di(1,1),Zd=new Lr(1),Jd=new Sr,$d=new Qa,jd=new Ir,Ad=[],wd=[],Rd=new Float32Array(16),Cd=new Float32Array(9),Id=new Float32Array(4);Jc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=x3(t.type)}},$c=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=O3(t.type)}},jc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Kc=/(\w+)(\])?(\[|\.)?/g;er=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);B3(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};z3=37297,k3=0;Nd=new Ze;W3={[_c]:"Linear",[vc]:"Reinhard",[yc]:"Cineon",[Mc]:"ACESFilmic",[bc]:"AgX",[Tc]:"Neutral",[Sc]:"Custom"};ul=new L;J3=/^[ \t]*#include +<([\w\d./]+)>/gm;j3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;e1={[Jr]:"SHADOWMAP_TYPE_PCF",[Ks]:"SHADOWMAP_TYPE_VSM"};n1={[Js]:"ENVMAP_MODE_REFRACTION"};s1={[xc]:"ENVMAP_BLENDING_MULTIPLY",[jh]:"ENVMAP_BLENDING_MIX",[Qh]:"ENVMAP_BLENDING_ADD"};o1=0,eu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new tu(e),t.set(e,n)),n}},tu=class{constructor(e){this.id=o1++,this.code=e,this.usedTimes=0}};m1=0;v1=`void main() {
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
}`,M1=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],S1=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Gd=new qe,sa=new L,Zc=new L;w1=`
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

}`,nu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Nr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new un({vertexShader:w1,fragmentShader:R1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Dt(new Ni(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},iu=class extends Vn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,p=null,m=null,v=typeof XRWebGLBinding<"u",g=new nu,f={},S=t.getContextAttributes(),T=null,M=null,w=[],E=[],x=new ve,b=null,N=null,I=new jt;I.viewport=new St;let U=new jt;U.viewport=new St;let k=[I,U],W=new yo,P=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let Se=w[K];return Se===void 0&&(Se=new Ns,w[K]=Se),Se.getTargetRaySpace()},this.getControllerGrip=function(K){let Se=w[K];return Se===void 0&&(Se=new Ns,w[K]=Se),Se.getGripSpace()},this.getHand=function(K){let Se=w[K];return Se===void 0&&(Se=new Ns,w[K]=Se),Se.getHandSpace()};function V(K){let Se=E.indexOf(K.inputSource);if(Se===-1)return;let Le=w[Se];Le!==void 0&&(Le.update(K.inputSource,K.frame,c||a),Le.dispatchEvent({type:K.type,data:K.inputSource}))}function X(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",ie);for(let K=0;K<w.length;K++){let Se=E[K];Se!==null&&(E[K]=null,w[K].disconnect(Se))}P=null,G=null,g.reset();for(let K in f)delete f[K];if(e.setRenderTarget(T),p=null,d=null,h=null,s=null,M=null,ke.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(x.width,x.height,!1),N!==null){let K=N.camera;K.fov=N.fov,K.zoom=N.zoom,K.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",X),s.addEventListener("inputsourceschange",ie),S.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Le=null,ze=null,be=null;S.depth&&(be=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Le=S.stencil?yi:li,ze=S.stencil?rs:Bn);let He={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(He),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new yn(d.textureWidth,d.textureHeight,{format:In,type:gn,depthTexture:new di(d.textureWidth,d.textureHeight,ze,void 0,void 0,void 0,void 0,void 0,void 0,Le),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Le={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Le),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new yn(p.framebufferWidth,p.framebufferHeight,{format:In,type:gn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ke.setContext(s),ke.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ie(K){for(let Se=0;Se<K.removed.length;Se++){let Le=K.removed[Se],ze=E.indexOf(Le);ze>=0&&(E[ze]=null,w[ze].disconnect(Le))}for(let Se=0;Se<K.added.length;Se++){let Le=K.added[Se],ze=E.indexOf(Le);if(ze===-1){for(let He=0;He<w.length;He++)if(He>=E.length){E.push(Le),ze=He;break}else if(E[He]===null){E[He]=Le,ze=He;break}if(ze===-1)break}let be=w[ze];be&&be.connect(Le)}}function q(K,Se){Se===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(Se.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let Se=K.near,Le=K.far;g.texture!==null&&(g.depthNear>0&&(Se=g.depthNear),g.depthFar>0&&(Le=g.depthFar)),W.near=U.near=I.near=Se,W.far=U.far=I.far=Le,(P!==W.near||G!==W.far)&&(s.updateRenderState({depthNear:W.near,depthFar:W.far}),P=W.near,G=W.far),W.layers.mask=K.layers.mask|6,I.layers.mask=W.layers.mask&-5,U.layers.mask=W.layers.mask&-3;let ze=K.parent,be=W.cameras;q(W,ze);for(let He=0;He<be.length;He++)q(be[He],ze);W.projectionMatrix.copy(I.projectionMatrix),W.projectionMatrixInverse.copy(I.projectionMatrixInverse),N===null&&K.isPerspectiveCamera&&(N={camera:K,fov:K.fov,zoom:K.zoom}),Q(K,W,ze)};function Q(K,Se,Le){Le===null?K.matrix.copy(Se.matrixWorld):(K.matrix.copy(Le.matrixWorld),K.matrix.invert(),K.matrix.multiply(Se.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(Se.projectionMatrix),K.projectionMatrixInverse.copy(Se.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Yi*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(W)},this.getCameraTexture=function(K){return f[K]};let te=null;function Re(K,Se){if(u=Se.getViewerPose(c||a),m=Se,u!==null){let Le=u.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let ze=!1;Le.length!==W.cameras.length&&(W.cameras.length=0,ze=!0);for(let Ue=0;Ue<Le.length;Ue++){let nt=Le[Ue],et=null;if(p!==null)et=p.getViewport(nt);else{let xe=h.getViewSubImage(d,nt);et=xe.viewport,Ue===0&&(e.setRenderTargetTextures(M,xe.colorTexture,xe.depthStencilTexture),e.setRenderTarget(M))}let ee=k[Ue];ee===void 0&&(ee=new jt,ee.layers.enable(Ue),ee.viewport=new St,k[Ue]=ee),ee.matrix.fromArray(nt.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(nt.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(et.x,et.y,et.width,et.height),Ue===0&&(W.matrix.copy(ee.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),ze===!0&&W.cameras.push(ee)}let be=s.enabledFeatures;if(be&&be.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();let Ue=h.getDepthInformation(Le[0]);Ue&&Ue.isValid&&Ue.texture&&g.init(Ue,s.renderState)}if(be&&be.includes("camera-access")&&v){e.state.unbindTexture(),h=n.getBinding();for(let Ue=0;Ue<Le.length;Ue++){let nt=Le[Ue].camera;if(nt){let et=f[nt];et||(et=new Nr,f[nt]=et);let ee=h.getCameraImage(nt);et.sourceTexture=ee}}}}for(let Le=0;Le<w.length;Le++){let ze=E[Le],be=w[Le];ze!==null&&be!==void 0&&be.update(ze,Se,c||a)}te&&te(K,Se),Se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Se}),m=null}let ke=new Vd;ke.setAnimationLoop(Re),this.setAnimationLoop=function(K){te=K},this.dispose=function(){}}},C1=new qe,Qd=new Ze;Qd.set(-1,0,0,0,1,0,0,0,1);L1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Kn=null;dl=class{constructor(e={}){let{canvas:t=ud(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:p=gn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let v=p,g=new Set([Io,Co,Ro]),f=new Set([gn,Bn,js,rs,Eo,Ao]),S=new Uint32Array(4),T=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},w=null,E=null,x=[],b=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,U=!1,k=null,W=null,P=null,G=null;this._outputColorSpace=Ft;let V=0,X=0,ie=null,q=-1,Q=null,te=new St,Re=new St,ke=null,K=new Ye(0),Se=0,Le=t.width,ze=t.height,be=1,He=null,ut=null,Ue=new St(0,0,Le,ze),nt=new St(0,0,Le,ze),et=!1,ee=new Pi,xe=new eo,de=!1,Ae=!1,fe=new qe,We=new L,Ne=new St,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Je=!1;function ht(){return ie===null?be:1}let D=n;function Ut(_,C){return t.getContext(_,C)}let rt,bt,ye,At,Oe,Ve,A,y,H,se,j,he,_e,Z,J,pe,R,$,Y,ue,le,me,Ie;try{let _={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Be,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",Me,!1),D===null){let C="webgl2";if(D=Ut(C,_),D===null)throw Ut(C)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(_){throw t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),Xe("WebGLRenderer: "+_.message),_}function $e(){rt=new W5(D),rt.init(),le=new A1(D,rt),bt=new N5(D,rt,e,le),ye=new T1(D,rt),bt.reversedDepthBuffer&&d&&ye.buffers.depth.setReversed(!0),W=D.createFramebuffer(),P=D.createFramebuffer(),G=D.createFramebuffer(),At=new Y5(D),Oe=new u1,Ve=new E1(D,rt,ye,Oe,bt,le,At),A=new V5(I),y=new Zp(D),me=new P5(D,y),H=new X5(D,y,At,me),se=new Z5(D,H,y,me,At),$=new K5(D,bt,Ve),J=new D5(Oe),j=new c1(I,A,rt,bt,me,J),he=new I1(I,Oe),_e=new d1,Z=new _1(rt),R=new I5(I,A,ye,se,m,l),pe=new b1(I,se,bt),Ie=new P1(D,At,bt,ye),Y=new L5(D,rt,At),ue=new q5(D,rt,At),At.programs=j.programs,I.capabilities=bt,I.extensions=rt,I.properties=Oe,I.renderLists=_e,I.shadowMap=pe,I.state=ye,I.info=At}v!==gn&&(N=new $5(v,t.width,t.height,o,s,r));let oe=new iu(I,D);this.xr=oe,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let _=rt.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=rt.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(_){_!==void 0&&(be=_,this.setSize(Le,ze,!1))},this.getSize=function(_){return _.set(Le,ze)},this.setSize=function(_,C,B=!0){if(oe.isPresenting){Fe("WebGLRenderer: Can't change size while VR device is presenting.");return}Le=_,ze=C,t.width=Math.floor(_*be),t.height=Math.floor(C*be),B===!0&&(t.style.width=_+"px",t.style.height=C+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,_,C)},this.getDrawingBufferSize=function(_){return _.set(Le*be,ze*be).floor()},this.setDrawingBufferSize=function(_,C,B){Le=_,ze=C,be=B,t.width=Math.floor(_*B),t.height=Math.floor(C*B),this.setViewport(0,0,_,C)},this.setEffects=function(_){if(v===gn){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let C=0;C<_.length;C++)if(_[C].isOutputPass===!0){Fe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(te)},this.getViewport=function(_){return _.copy(Ue)},this.setViewport=function(_,C,B,F){_.isVector4?Ue.set(_.x,_.y,_.z,_.w):Ue.set(_,C,B,F),ye.viewport(te.copy(Ue).multiplyScalar(ht()).round())},this.getScissor=function(_){return _.copy(nt)},this.setScissor=function(_,C,B,F){_.isVector4?nt.set(_.x,_.y,_.z,_.w):nt.set(_,C,B,F),ye.scissor(Re.copy(nt).multiplyScalar(ht()).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(_){ye.setScissorTest(et=_)},this.setOpaqueSort=function(_){He=_},this.setTransparentSort=function(_){ut=_},this.getClearColor=function(_){return _.copy(R.getClearColor())},this.setClearColor=function(){R.setClearColor(...arguments)},this.getClearAlpha=function(){return R.getClearAlpha()},this.setClearAlpha=function(){R.setClearAlpha(...arguments)},this.clear=function(_=!0,C=!0,B=!0){let F=0;if(_){let z=!1;if(ie!==null){let re=ie.texture.format;z=g.has(re)}if(z){let re=ie.texture.type,Te=f.has(re),ae=R.getClearColor(),ge=R.getClearAlpha(),Pe=ae.r,Ke=ae.g,at=ae.b;Te?(S[0]=Pe,S[1]=Ke,S[2]=at,S[3]=ge,D.clearBufferuiv(D.COLOR,0,S)):(T[0]=Pe,T[1]=Ke,T[2]=at,T[3]=ge,D.clearBufferiv(D.COLOR,0,T))}else F|=D.COLOR_BUFFER_BIT}C&&(F|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),B&&(F|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F!==0&&D.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),k=_},this.dispose=function(){t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),R.dispose(),_e.dispose(),Z.dispose(),Ve.dispose(),Oe.dispose(),A.dispose(),se.dispose(),H.dispose(),me.dispose(),Ie.dispose(),j.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",$n),oe.removeEventListener("sessionend",rr),En.stop()};function Be(_){_.preventDefault(),Mr("WebGLRenderer: Context Lost."),U=!0}function je(){Mr("WebGLRenderer: Context Restored."),U=!1;let _=At.autoReset,C=pe.enabled,B=pe.autoUpdate,F=pe.needsUpdate,z=pe.type;$e(),At.autoReset=_,pe.enabled=C,pe.autoUpdate=B,pe.needsUpdate=F,pe.type=z}function Me(_){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function xt(_){let C=_.target;C.removeEventListener("dispose",xt),kt(C)}function kt(_){Nn(_),Oe.remove(_)}function Nn(_){let C=Oe.get(_).programs;C!==void 0&&(C.forEach(function(B){j.releaseProgram(B)}),_.isShaderMaterial&&j.releaseShaderCache(_))}this.renderBufferDirect=function(_,C,B,F,z,re){C===null&&(C=it);let Te=z.isMesh&&z.matrixWorld.determinantAffine()<0,ae=_t(_,C,B,F,z);ye.setMaterial(F,Te);let ge=B.index,Pe=1;if(F.wireframe===!0){if(ge=H.getWireframeAttribute(B),ge===void 0)return;Pe=2}let Ke=B.drawRange,at=B.attributes.position,Ce=Ke.start*Pe,tt=(Ke.start+Ke.count)*Pe;re!==null&&(Ce=Math.max(Ce,re.start*Pe),tt=Math.min(tt,(re.start+re.count)*Pe)),ge!==null?(Ce=Math.max(Ce,0),tt=Math.min(tt,ge.count)):at!=null&&(Ce=Math.max(Ce,0),tt=Math.min(tt,at.count));let Rt=tt-Ce;if(Rt<0||Rt===1/0)return;me.setup(z,F,ae,B,ge);let vt,gt=Y;if(ge!==null&&(vt=y.get(ge),gt=ue,gt.setIndex(vt)),z.isMesh)F.wireframe===!0?(ye.setLineWidth(F.wireframeLinewidth*ht()),gt.setMode(D.LINES)):gt.setMode(D.TRIANGLES);else if(z.isLine){let en=F.linewidth;en===void 0&&(en=1),ye.setLineWidth(en*ht()),z.isLineSegments?gt.setMode(D.LINES):z.isLineLoop?gt.setMode(D.LINE_LOOP):gt.setMode(D.LINE_STRIP)}else z.isPoints?gt.setMode(D.POINTS):z.isSprite&&gt.setMode(D.TRIANGLES);if(z.isBatchedMesh)if(rt.get("WEBGL_multi_draw"))gt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let en=z._multiDrawStarts,De=z._multiDrawCounts,an=z._multiDrawCount,yt=ge?y.get(ge).bytesPerElement:1,Oi=Oe.get(F).currentProgram.getUniforms();for(let tn=0;tn<an;tn++)Oi.setValue(D,"_gl_DrawID",tn),gt.render(en[tn]/yt,De[tn])}else if(z.isInstancedMesh)gt.renderInstances(Ce,Rt,z.count);else if(B.isInstancedBufferGeometry){let en=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,De=Math.min(B.instanceCount,en);gt.renderInstances(Ce,Rt,De)}else gt.render(Ce,Rt)};function ca(_,C,B,F){k!==null&&_.isNodeMaterial&&k.setObject(F,_),de===!0&&J.setState(_,B,!1),_.transparent===!0&&_.side===mn&&_.forceSinglePass===!1?(_.side=Jt,_.needsUpdate=!0,pt(_,C,F),_.side=qn,_.needsUpdate=!0,pt(_,C,F),_.side=mn):pt(_,C,F)}this.compile=function(_,C,B=null){B===null&&(B=_),k!==null&&k.renderStart(_,C,B),E=Z.get(B),E.init(C),b.push(E),B.traverseVisible(function(z){z.isLight&&z.layers.test(C.layers)&&(E.pushLight(z),z.castShadow&&E.pushShadow(z))}),_!==B&&_.traverseVisible(function(z){z.isLight&&z.layers.test(C.layers)&&(E.pushLight(z),z.castShadow&&E.pushShadow(z))}),E.setupLights(),k!==null&&k.updateLights(E.state.lightsArray),Ae=this.localClippingEnabled,de=J.init(this.clippingPlanes,Ae),de===!0&&J.setGlobalState(this.clippingPlanes,C),k!==null&&pe.render(E.state.shadowsArray,B,C);let F=new Set;return _.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let re=z.material;if(re)if(Array.isArray(re))for(let Te=0;Te<re.length;Te++){let ae=re[Te];ca(ae,B,C,z),F.add(ae)}else ca(re,B,C,z),F.add(re)}),E=b.pop(),k!==null&&k.renderEnd(),F},this.compileAsync=function(_,C,B=null){let F=this.compile(_,C,B);return new Promise(z=>{function re(){if(F.forEach(function(Te){let ge=Oe.get(Te).currentProgram;(ge===void 0||ge.isReady())&&F.delete(Te)}),F.size===0){z(_);return}setTimeout(re,10)}rt.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let sr=null;function ua(_){sr&&sr(_)}function $n(){En.stop()}function rr(){En.start()}let En=new Vd;En.setAnimationLoop(ua),typeof self<"u"&&En.setContext(self),this.setAnimationLoop=function(_){sr=_,oe.setAnimationLoop(_),_===null?En.stop():En.start()},oe.addEventListener("sessionstart",$n),oe.addEventListener("sessionend",rr),this.render=function(_,C){if(C!==void 0&&C.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;k!==null&&k.renderStart(_,C);let B=oe.enabled===!0&&oe.isPresenting===!0,F=N!==null&&(ie===null||B)&&N.begin(I,ie);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),C.parent===null&&C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(C),C=oe.getCamera()),_.isScene===!0&&_.onBeforeRender(I,_,C,ie),E=Z.get(_,b.length),E.init(C),E.state.textureUnits=Ve.getTextureUnits(),b.push(E),fe.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),C.isArrayCamera?xe.setFromArrayCamera(C):ee.setFromProjectionMatrix(fe,Rn,C.reversedDepth),Ae=this.localClippingEnabled,de=J.init(this.clippingPlanes,Ae),w=_e.get(_,x.length),w.init(),x.push(w),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let Te=I.xr.getDepthSensingMesh();Te!==null&&ar(Te,C,-1/0,I.sortObjects)}ar(_,C,0,I.sortObjects),w.finish(),k!==null&&k.updateLights(E.state.lightsArray),I.sortObjects===!0&&w.sort(He,ut),Je=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,Je&&R.addToRenderList(w,_),this.info.autoReset===!0&&this.info.reset(),de===!0&&J.beginShadows();let z=E.state.shadowsArray;if(pe.render(z,_,C),de===!0&&J.endShadows(),(F&&N.hasRenderPass())===!1){let Te=w.opaque,ae=w.transmissive;if(E.setupLights(),C.isArrayCamera){let ge=C.cameras;if(ae.length>0)for(let Pe=0,Ke=ge.length;Pe<Ke;Pe++){let at=ge[Pe];ne(Te,ae,_,at)}Je&&R.render(_);for(let Pe=0,Ke=ge.length;Pe<Ke;Pe++){let at=ge[Pe];O(w,_,at,at.viewport)}}else ae.length>0&&ne(Te,ae,_,C),Je&&R.render(_),O(w,_,C)}ie!==null&&X===0&&(Ve.updateMultisampleRenderTarget(ie),Ve.updateRenderTargetMipmap(ie)),F&&N.end(I),_.isScene===!0&&_.onAfterRender(I,_,C),me.resetDefaultState(),q=-1,Q=null,b.pop(),b.length>0?(E=b[b.length-1],Ve.setTextureUnits(E.state.textureUnits),de===!0&&J.setGlobalState(I.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,k!==null&&k.renderEnd()};function ar(_,C,B,F){if(_.visible===!1)return;if(_.layers.test(C.layers)){if(_.isGroup)B=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(C);else if(_.isLight)E.pushLight(_),_.castShadow&&E.pushShadow(_);else if(_.isSprite){let Te=C.isArrayCamera?xe:ee;if(!_.frustumCulled||_.intersectsFrustum(Te)){F&&Ne.setFromMatrixPosition(_.matrixWorld).applyMatrix4(fe);let ae=se.update(_),ge=_.material;ge.visible&&w.push(_,ae,ge,B,Ne.z,null,C)}}else if(_.isMesh||_.isLine||_.isPoints){let Te=C.isArrayCamera?xe:ee;if(!_.frustumCulled||_.intersectsFrustum(Te)){let ae=se.update(_),ge=_.material;if(F&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),Ne.copy(_.boundingSphere.center)):(ae.boundingSphere===null&&ae.computeBoundingSphere(),Ne.copy(ae.boundingSphere.center)),Ne.applyMatrix4(_.matrixWorld).applyMatrix4(fe)),Array.isArray(ge)){let Pe=ae.groups;for(let Ke=0,at=Pe.length;Ke<at;Ke++){let Ce=Pe[Ke],tt=ge[Ce.materialIndex];tt&&tt.visible&&w.push(_,ae,tt,B,Ne.z,Ce,C)}}else ge.visible&&w.push(_,ae,ge,B,Ne.z,null,C)}}}let re=_.children;for(let Te=0,ae=re.length;Te<ae;Te++)ar(re[Te],C,B,F)}function O(_,C,B,F){let{opaque:z,transmissive:re,transparent:Te}=_;E.setupLightsView(B),de===!0&&J.setGlobalState(I.clippingPlanes,B),F&&ye.viewport(te.copy(F)),z.length>0&&ce(z,C,B),re.length>0&&ce(re,C,B),Te.length>0&&ce(Te,C,B),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function ne(_,C,B,F){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[F.id]===void 0){let Ce=rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[F.id]=new yn(1,1,{generateMipmaps:!0,type:Ce?zn:gn,minFilter:Cn,samples:Math.max(4,bt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ot.workingColorSpace})}let re=E.state.transmissionRenderTarget[F.id],Te=F.viewport||te;re.setSize(Te.z*I.transmissionResolutionScale,Te.w*I.transmissionResolutionScale);let ae=I.getRenderTarget(),ge=I.getActiveCubeFace(),Pe=I.getActiveMipmapLevel();I.setRenderTarget(re),I.getClearColor(K),Se=I.getClearAlpha(),Se<1&&I.setClearColor(16777215,.5),I.clear(),Je&&R.render(B);let Ke=I.toneMapping;I.toneMapping=Yn;let at=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),E.setupLightsView(F),de===!0&&J.setGlobalState(I.clippingPlanes,F),ce(_,B,F),Ve.updateMultisampleRenderTarget(re),Ve.updateRenderTargetMipmap(re),rt.has("WEBGL_multisampled_render_to_texture")===!1){let Ce=!1;for(let tt=0,Rt=C.length;tt<Rt;tt++){let vt=C[tt],{object:gt,geometry:en,material:De,group:an}=vt;if(De.side===mn&&gt.layers.test(F.layers)){let yt=De.side;De.side=Jt,De.needsUpdate=!0,we(gt,B,F,en,De,an),De.side=yt,De.needsUpdate=!0,Ce=!0}}Ce===!0&&(Ve.updateMultisampleRenderTarget(re),Ve.updateRenderTargetMipmap(re))}I.setRenderTarget(ae,ge,Pe),I.setClearColor(K,Se),at!==void 0&&(F.viewport=at),I.toneMapping=Ke}function ce(_,C,B){let F=C.isScene===!0?C.overrideMaterial:null;for(let z=0,re=_.length;z<re;z++){let Te=_[z],{object:ae,geometry:ge,group:Pe}=Te,Ke=Te.material;Ke.allowOverride===!0&&F!==null&&(Ke=F),ae.layers.test(B.layers)&&we(ae,C,B,ge,Ke,Pe)}}function we(_,C,B,F,z,re){k!==null&&z.isNodeMaterial&&k.setObject(_,z),_.onBeforeRender(I,C,B,F,z,re),_.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),z.onBeforeRender(I,C,B,F,_,re),z.transparent===!0&&z.side===mn&&z.forceSinglePass===!1?(z.side=Jt,z.needsUpdate=!0,I.renderBufferDirect(B,C,F,z,_,re),z.side=qn,z.needsUpdate=!0,I.renderBufferDirect(B,C,F,z,_,re),z.side=mn):I.renderBufferDirect(B,C,F,z,_,re),_.onAfterRender(I,C,B,F,z,re)}function ft(_){let C=0;for(let B of _)B.texture!==null&&C++;return C}function pt(_,C,B){C.isScene!==!0&&(C=it);let F=Oe.get(_),z=E.state.lights,re=E.state.shadowsArray,Te=z.state.version,ae=j.getParameters(_,z.state,re,C,B,E.state.lightProbeGridArray),ge=j.getProgramCacheKey(ae),Pe=F.programs;F.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,F.fog=C.fog;let Ke=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;F.envMap=A.get(_.envMap||F.environment,Ke),F.envMapRotation=F.environment!==null&&_.envMap===null?C.environmentRotation:_.envMapRotation,Pe===void 0&&(_.addEventListener("dispose",xt),Pe=new Map,F.programs=Pe,F.programVariants=new Map);let at=Pe.get(ge);if(at!==void 0){if(F.currentProgram===at&&F.lightsStateVersion===Te)return Ge(_,ae),at}else ae.uniforms=j.getUniforms(_),k!==null&&_.isNodeMaterial&&k.build(_,B,ae),_.onBeforeCompile(ae,I),at=j.acquireProgram(ae,ge),Pe.set(ge,at),F.uniforms=ae.uniforms;let Ce=F.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Ce.clippingPlanes=J.uniform),Ge(_,ae),F.needsLights=dt(_),F.lightsStateVersion=Te,F.needsLights&&(Ce.ambientLightColor.value=z.state.ambient,Ce.lightProbe.value=z.state.probe,Ce.sunLights.value=z.state.sun,Ce.sunLightShadows.value=z.state.sunShadow,Ce.directionalLights.value=z.state.directional,Ce.directionalLightShadows.value=z.state.directionalShadow,Ce.spotLights.value=z.state.spot,Ce.spotLightShadows.value=z.state.spotShadow,Ce.rectAreaLights.value=z.state.rectArea,Ce.ltc_1.value=z.state.rectAreaLTC1,Ce.ltc_2.value=z.state.rectAreaLTC2,Ce.pointLights.value=z.state.point,Ce.pointLightShadows.value=z.state.pointShadow,Ce.hemisphereLights.value=z.state.hemi,Ce.sunShadowMatrix.value=z.state.sunShadowMatrix,Ce.sunShadowCascade.value=z.state.sunShadowCascade,Ce.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ce.spotLightMatrix.value=z.state.spotLightMatrix,Ce.spotLightMap.value=z.state.spotLightMap,Ce.pointShadowMatrix.value=z.state.pointShadowMatrix),F.numLightProbeGrids=ft(E.state.lightProbeGridArray),F.currentProgram=at,F.uniformsList=null,at}function Tt(_,C,B,F,z){let re=Oe.get(_),Te=re.currentProgram.id+","+F+","+z,ae=re.programVariants.get(Te);return ae===void 0?(ae=pt(_,C,B),re.programVariants.set(Te,ae)):(re.currentProgram=ae,re.uniformsList=null,re.outputColorSpace=F,re.toneMapping=z),ae}function wt(_){if(_.uniformsList===null){let C=_.currentProgram.getUniforms();_.uniformsList=er.seqWithValue(C.seq,_.uniforms)}return _.uniformsList}function Ge(_,C){let B=Oe.get(_);B.outputColorSpace=C.outputColorSpace,B.batching=C.batching,B.batchingColor=C.batchingColor,B.instancing=C.instancing,B.instancingColor=C.instancingColor,B.instancingMorph=C.instancingMorph,B.skinning=C.skinning,B.morphTargets=C.morphTargets,B.morphNormals=C.morphNormals,B.morphColors=C.morphColors,B.morphTargetsCount=C.morphTargetsCount,B.numClippingPlanes=C.numClippingPlanes,B.numIntersection=C.numClipIntersection,B.vertexAlphas=C.vertexAlphas,B.vertexTangents=C.vertexTangents,B.toneMapping=C.toneMapping}function _t(_,C,B,F,z){C.isScene!==!0&&(C=it),Ve.resetTextureUnits();let re=C.fog,Te=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?C.environment:null,ae=ie===null?I.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:ot.workingColorSpace,ge=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap,Pe=A.get(F.envMap||Te,ge),Ke=F.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,at=!!B.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),Ce=!!B.morphAttributes.position,tt=!!B.morphAttributes.normal,Rt=!!B.morphAttributes.color,vt=Yn;F.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(vt=I.toneMapping);let gt=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,en=gt!==void 0?gt.length:0,De=Oe.get(F),an=E.state.lights;if(de===!0&&(Ae===!0||_!==Q)){let Ct=_===Q&&F.id===q;J.setState(F,_,Ct)}let yt=!1,Oi=!1;F.version===De.__version?De.needsLights&&De.lightsStateVersion!==an.state.version||z.isBatchedMesh&&De.batching===!1||!z.isBatchedMesh&&De.batching===!0||z.isBatchedMesh&&De.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&De.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&De.instancing===!1||!z.isInstancedMesh&&De.instancing===!0||z.isSkinnedMesh&&De.skinning===!1||!z.isSkinnedMesh&&De.skinning===!0||z.isInstancedMesh&&De.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&De.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&De.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&De.instancingMorph===!1&&z.morphTexture!==null||De.envMap!==Pe||F.fog===!0&&De.fog!==re||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==J.numPlanes||De.numIntersection!==J.numIntersection)||De.vertexAlphas!==Ke||De.vertexTangents!==at||De.morphTargets!==Ce||De.morphNormals!==tt||De.morphColors!==Rt||De.morphTargetsCount!==en||De.numLightProbeGrids!==ft(E.state.lightProbeGridArray)?yt=!0:(De.outputColorSpace!==ae||De.toneMapping!==vt)&&(Oi=!0):(yt=!0,De.__version=F.version);let tn=De.currentProgram;(yt===!0||Oi===!0)&&(tn=Oi===!0?Tt(F,C,z,ae,vt):pt(F,C,z),k&&F.isNodeMaterial&&k.onUpdateProgram(F,tn,De));let ha=!1,Si=!1,Bi=!1,mt=tn.getUniforms(),$t=De.uniforms;if(ye.useProgram(tn.program)&&(ha=!0,Si=!0,Bi=!0),F.id!==q&&(q=F.id,Si=!0),ha||Q!==_){ye.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),mt.setValue(D,"projectionMatrix",_.projectionMatrix),mt.setValue(D,"viewMatrix",_.matrixWorldInverse);let Kt=mt.map.cameraPosition;Kt!==void 0&&Kt.setValue(D,We.setFromMatrixPosition(_.matrixWorld)),bt.logarithmicDepthBuffer&&mt.setValue(D,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&mt.setValue(D,"isOrthographic",_.isOrthographicCamera===!0),Q!==_&&(Q=_,Si=!0,Bi=!0)}if(De.needsLights&&(an.state.sunShadowMap.length>0&&mt.setValue(D,"sunShadowMap",an.state.sunShadowMap,Ve),an.state.directionalShadowMap.length>0&&mt.setValue(D,"directionalShadowMap",an.state.directionalShadowMap,Ve),an.state.spotShadowMap.length>0&&mt.setValue(D,"spotShadowMap",an.state.spotShadowMap,Ve),an.state.pointShadowMap.length>0&&mt.setValue(D,"pointShadowMap",an.state.pointShadowMap,Ve)),z.isSkinnedMesh){mt.setOptional(D,z,"bindMatrix"),mt.setOptional(D,z,"bindMatrixInverse");let Ct=z.skeleton;Ct&&(Ct.boneTexture===null&&Ct.computeBoneTexture(),mt.setValue(D,"boneTexture",Ct.boneTexture,Ve))}z.isBatchedMesh&&(mt.setOptional(D,z,"batchingTexture"),mt.setValue(D,"batchingTexture",z._matricesTexture,Ve),mt.setOptional(D,z,"batchingIdTexture"),mt.setValue(D,"batchingIdTexture",z._indirectTexture,Ve),mt.setOptional(D,z,"batchingColorTexture"),z._colorsTexture!==null&&mt.setValue(D,"batchingColorTexture",z._colorsTexture,Ve));let Dn=B.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&$.update(z,B,tn),(Si||De.receiveShadow!==z.receiveShadow)&&(De.receiveShadow=z.receiveShadow,mt.setValue(D,"receiveShadow",z.receiveShadow)),(F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial)&&F.envMap===null&&C.environment!==null&&($t.envMapIntensity.value=C.environmentIntensity),$t.dfgLUT!==void 0&&($t.dfgLUT.value=N1()),Si){if(mt.setValue(D,"toneMappingExposure",I.toneMappingExposure),De.needsLights&&Gt($t,Bi),re&&F.fog===!0&&he.refreshFogUniforms($t,re),he.refreshMaterialUniforms($t,F,be,ze,E.state.transmissionRenderTarget[_.id]),De.needsLights&&De.numLightProbeGrids>0){let Ct=M,Kt=0;for(let jn of E.state.lightProbeGridArray)jn.texture!==null&&(Ct.textures[Kt]=jn.texture,Ct.min[Kt]=jn.boundingBox.min,Ct.max[Kt]=jn.boundingBox.max,Ct.resolution[Kt]=jn.resolution,Kt++);for(let jn in Ct)Ct[jn].length=Kt;$t.probesSH.value=Ct.textures,$t.probesMin.value=Ct.min,$t.probesMax.value=Ct.max,$t.probesResolution.value=Ct.resolution}er.upload(D,wt(De),$t,Ve)}if(F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(er.upload(D,wt(De),$t,Ve),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&mt.setValue(D,"center",z.center),mt.setValue(D,"modelViewMatrix",z.modelViewMatrix),mt.setValue(D,"normalMatrix",z.normalMatrix),mt.setValue(D,"modelMatrix",z.matrixWorld),F.uniformsGroups!==void 0){let Ct=F.uniformsGroups;for(let Kt=0,jn=Ct.length;Kt<jn;Kt++){let Fu=Ct[Kt];Ie.update(Fu,tn),Ie.bind(Fu,tn)}}return tn}function Gt(_,C){_.ambientLightColor.needsUpdate=C,_.lightProbe.needsUpdate=C,_.sunLights.needsUpdate=C,_.sunLightShadows.needsUpdate=C,_.directionalLights.needsUpdate=C,_.directionalLightShadows.needsUpdate=C,_.pointLights.needsUpdate=C,_.pointLightShadows.needsUpdate=C,_.spotLights.needsUpdate=C,_.spotLightShadows.needsUpdate=C,_.rectAreaLights.needsUpdate=C,_.hemisphereLights.needsUpdate=C}function dt(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(_,C,B){let F=Oe.get(_);F.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1&&(F.__useRenderToTexture=!1),Oe.get(_.texture).__webglTexture=C,Oe.get(_.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:B,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,C){let B=Oe.get(_);B.__webglFramebuffer=C,B.__useDefaultFramebuffer=C===void 0},this.setRenderTarget=function(_,C=0,B=0){ie=_,V=C,X=B;let F=null,z=!1,re=!1;if(_){let ae=Oe.get(_);if(ae.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(D.FRAMEBUFFER,ae.__webglFramebuffer),te.copy(_.viewport),Re.copy(_.scissor),ke=_.scissorTest,ye.viewport(te),ye.scissor(Re),ye.setScissorTest(ke),q=-1;return}else if(ae.__webglFramebuffer===void 0)Ve.setupRenderTarget(_);else if(ae.__hasExternalTextures)Ve.rebindTextures(_,Oe.get(_.texture).__webglTexture,Oe.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let Ke=_.depthTexture;if(ae.__boundDepthTexture!==Ke){if(Ke!==null&&Oe.has(Ke)&&(_.width!==Ke.image.width||_.height!==Ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(_)}}let ge=_.texture;(ge.isData3DTexture||ge.isDataArrayTexture||ge.isCompressedArrayTexture)&&(re=!0);let Pe=Oe.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Pe[C])?F=Pe[C][B]:F=Pe[C],z=!0):_.samples>0&&Ve.useMultisampledRTT(_)===!1?F=Oe.get(_).__webglMultisampledFramebuffer:Array.isArray(Pe)?F=Pe[B]:F=Pe,te.copy(_.viewport),Re.copy(_.scissor),ke=_.scissorTest}else te.copy(Ue).multiplyScalar(be).floor(),Re.copy(nt).multiplyScalar(be).floor(),ke=et;if(B!==0&&(F=W),ye.bindFramebuffer(D.FRAMEBUFFER,F)&&ye.drawBuffers(_,F),ye.viewport(te),ye.scissor(Re),ye.setScissorTest(ke),z){let ae=Oe.get(_.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+C,ae.__webglTexture,B)}else if(re){let ae=C;for(let ge=0;ge<_.textures.length;ge++){let Pe=Oe.get(_.textures[ge]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+ge,Pe.__webglTexture,B,ae)}}else if(_!==null&&B!==0){let ae=Oe.get(_.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ae.__webglTexture,B)}q=-1};function Qe(_){let C=Oe.get(_);return(C.__readFormat!==_.format||C.__readType!==_.type)&&(C.__readFormat=_.format,C.__readType=_.type,C.__formatReadable=bt.textureFormatReadable(_.format),C.__typeReadable=bt.textureTypeReadable(_.type)),C}this.readRenderTargetPixels=function(_,C,B,F,z,re,Te,ae=0){if(!(_&&_.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=Oe.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Te!==void 0&&(ge=ge[Te],Array.isArray(ge)&&(ge=ge[0])),ge){ye.bindFramebuffer(D.FRAMEBUFFER,ge);try{let Pe=_.textures[ae],Ke=Pe.format,at=Pe.type;_.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ae);let Ce=Qe(Pe);if(Ce.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ce.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}C>=0&&C<=_.width-F&&B>=0&&B<=_.height-z&&D.readPixels(C,B,F,z,le.convert(Ke),le.convert(at),re)}finally{let Pe=ie!==null?Oe.get(ie).__webglFramebuffer:null;ye.bindFramebuffer(D.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(_,C,B,F,z,re,Te,ae=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=Oe.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Te!==void 0&&(ge=ge[Te],Array.isArray(ge)&&(ge=ge[0])),ge)if(C>=0&&C<=_.width-F&&B>=0&&B<=_.height-z){ye.bindFramebuffer(D.FRAMEBUFFER,ge);let Pe=_.textures[ae],Ke=Pe.format,at=Pe.type;_.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ae);let Ce=Qe(Pe);if(Ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,tt),D.bufferData(D.PIXEL_PACK_BUFFER,re.byteLength,D.STREAM_READ),D.readPixels(C,B,F,z,le.convert(Ke),le.convert(at),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null);let Rt=ie!==null?Oe.get(ie).__webglFramebuffer:null;ye.bindFramebuffer(D.FRAMEBUFFER,Rt);let vt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await dd(D,vt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,tt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,re),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(tt),D.deleteSync(vt),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,C=null,B=0){let F=Math.pow(2,-B),z=Math.floor(_.image.width*F),re=Math.floor(_.image.height*F),Te=C!==null?C.x:0,ae=C!==null?C.y:0;Ve.setTexture2D(_,0),D.copyTexSubImage2D(D.TEXTURE_2D,B,0,0,Te,ae,z,re),ye.unbindTexture()},this.copyTextureToTexture=function(_,C,B=null,F=null,z=0,re=0){let Te,ae,ge,Pe,Ke,at,Ce,tt,Rt,vt=_.isCompressedTexture?_.mipmaps[re]:_.image;if(B!==null)Te=B.max.x-B.min.x,ae=B.max.y-B.min.y,ge=B.isBox3?B.max.z-B.min.z:1,Pe=B.min.x,Ke=B.min.y,at=B.isBox3?B.min.z:0;else{let mt=Math.pow(2,-z);Te=Math.floor(vt.width*mt),ae=Math.floor(vt.height*mt),_.isDataArrayTexture?ge=vt.depth:_.isData3DTexture?ge=Math.floor(vt.depth*mt):ge=1,Pe=0,Ke=0,at=0}F!==null?(Ce=F.x,tt=F.y,Rt=F.z):(Ce=0,tt=0,Rt=0);let gt=le.convert(C.format),en=le.convert(C.type),De;C.isData3DTexture?(Ve.setTexture3D(C,0),De=D.TEXTURE_3D):C.isDataArrayTexture||C.isCompressedArrayTexture?(Ve.setTexture2DArray(C,0),De=D.TEXTURE_2D_ARRAY):(Ve.setTexture2D(C,0),De=D.TEXTURE_2D),ye.activeTexture(D.TEXTURE0),ye.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,C.flipY),ye.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),ye.pixelStorei(D.UNPACK_ALIGNMENT,C.unpackAlignment);let an=ye.getParameter(D.UNPACK_ROW_LENGTH),yt=ye.getParameter(D.UNPACK_IMAGE_HEIGHT),Oi=ye.getParameter(D.UNPACK_SKIP_PIXELS),tn=ye.getParameter(D.UNPACK_SKIP_ROWS),ha=ye.getParameter(D.UNPACK_SKIP_IMAGES);ye.pixelStorei(D.UNPACK_ROW_LENGTH,vt.width),ye.pixelStorei(D.UNPACK_IMAGE_HEIGHT,vt.height),ye.pixelStorei(D.UNPACK_SKIP_PIXELS,Pe),ye.pixelStorei(D.UNPACK_SKIP_ROWS,Ke),ye.pixelStorei(D.UNPACK_SKIP_IMAGES,at);let Si=_.isDataArrayTexture||_.isData3DTexture,Bi=C.isDataArrayTexture||C.isData3DTexture;if(_.isDepthTexture){let mt=Oe.get(_),$t=Oe.get(C),Dn=Oe.get(mt.__renderTarget),Ct=Oe.get($t.__renderTarget);ye.bindFramebuffer(D.READ_FRAMEBUFFER,Dn.__webglFramebuffer),ye.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let Kt=0;Kt<ge;Kt++)Si&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Oe.get(_).__webglTexture,z,at+Kt),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Oe.get(C).__webglTexture,re,Rt+Kt)),D.blitFramebuffer(Pe,Ke,Pe+Te,Ke+ae,Ce,tt,Ce+Te,tt+ae,D.DEPTH_BUFFER_BIT,D.NEAREST);ye.bindFramebuffer(D.READ_FRAMEBUFFER,null),ye.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(z!==0||_.isRenderTargetTexture||Oe.has(_)){let mt=Oe.get(_),$t=Oe.get(C);ye.bindFramebuffer(D.READ_FRAMEBUFFER,P),ye.bindFramebuffer(D.DRAW_FRAMEBUFFER,G);for(let Dn=0;Dn<ge;Dn++)Si?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,mt.__webglTexture,z,at+Dn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,mt.__webglTexture,z),Bi?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,$t.__webglTexture,re,Rt+Dn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,$t.__webglTexture,re),z!==0?D.blitFramebuffer(Pe,Ke,Pe+Te,Ke+ae,Ce,tt,Ce+Te,tt+ae,D.COLOR_BUFFER_BIT,D.NEAREST):Bi?D.copyTexSubImage3D(De,re,Ce,tt,Rt+Dn,Pe,Ke,Te,ae):D.copyTexSubImage2D(De,re,Ce,tt,Pe,Ke,Te,ae);ye.bindFramebuffer(D.READ_FRAMEBUFFER,null),ye.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Bi?_.isDataTexture||_.isData3DTexture?D.texSubImage3D(De,re,Ce,tt,Rt,Te,ae,ge,gt,en,vt.data):C.isCompressedArrayTexture?D.compressedTexSubImage3D(De,re,Ce,tt,Rt,Te,ae,ge,gt,vt.data):D.texSubImage3D(De,re,Ce,tt,Rt,Te,ae,ge,gt,en,vt):_.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,re,Ce,tt,Te,ae,gt,en,vt.data):_.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,re,Ce,tt,vt.width,vt.height,gt,vt.data):D.texSubImage2D(D.TEXTURE_2D,re,Ce,tt,Te,ae,gt,en,vt);ye.pixelStorei(D.UNPACK_ROW_LENGTH,an),ye.pixelStorei(D.UNPACK_IMAGE_HEIGHT,yt),ye.pixelStorei(D.UNPACK_SKIP_PIXELS,Oi),ye.pixelStorei(D.UNPACK_SKIP_ROWS,tn),ye.pixelStorei(D.UNPACK_SKIP_IMAGES,ha),re===0&&C.generateMipmaps===!0&&C.mipmapsAutoUpdate===!0&&D.generateMipmap(De),ye.unbindTexture()},this.initRenderTarget=function(_){Oe.get(_).__webglFramebuffer===void 0&&Ve.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?Ve.setTextureCube(_,0):_.isData3DTexture?Ve.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?Ve.setTexture2DArray(_,0):Ve.setTexture2D(_,0),ye.unbindTexture()},this.resetState=function(){V=0,X=0,ie=null,ye.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}}});function su(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Nt;l.morphTargetsRelative=o;let c=0;for(let u=0;u<i.length;++u){let h=i[u],d=0,p=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in h.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(h.attributes[m]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in h.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(h.morphAttributes[m]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=h.index.count;else if(h.attributes.position!==void 0)m=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,u),c+=m}}if(t){let u=0,h=[];for(let d=0;d<i.length;++d){let p=i[d].index;for(let m=0;m<p.count;++m)h.push(p.getX(m)+u);u+=i[d].attributes.position.count}l.setIndex(h)}for(let u in r){let h=ef(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in a){let h=a[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){let p=[];for(let v=0;v<a[u].length;++v)p.push(a[u][v][d]);let m=ef(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}}return l}function ef(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new Ot(a,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let d=0,p=u.count;d<p;d++)for(let m=0;m<t;m++){let v=u.getComponent(d,m);o.setComponent(d+h,m,v)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}function ru(i,e){if(e===Lc)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Qs||e===ia){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Qs)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var au=zi(()=>{ml()});function tf(i){let e=new Map,t=new Map,n=i.clone();return nf(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function nf(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)nf(i.children[n],e.children[n],t)}var sf=zi(()=>{});function U1(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Lt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}function B1(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new es({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:qn})),i.DefaultMaterial}function ls(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Jn(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function z1(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;a.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],d=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function k1(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function H1(i){let e,t=i.extensions&&i.extensions[ct.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+cu(t.attributes):e=i.indices+":"+cu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+cu(i.targets[n]);return e}function cu(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Du(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function G1(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}function W1(i,e,t){let n=e.attributes,s=new cn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new L(l[0],l[1],l[2]),new L(c[0],c[1],c[2])),o.normalized){let u=Du(nr[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new L,l=new L;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],p=d.min,m=d.max;if(p!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(m[2]))),d.normalized){let v=Du(nr[d.componentType]);l.multiplyScalar(v)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new dn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function lf(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=Nu[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return ot.workingColorSpace!==ln&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ot.workingColorSpace}" not supported.`),Jn(i,e),W1(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?z1(i,e.targets,t):i})}var gl,ct,uu,hu,du,fu,pu,mu,gu,xu,_u,vu,yu,Mu,Su,bu,Tu,Eu,Au,xl,wu,cf,la,rf,Ru,Cu,Iu,Pu,_l,F1,Lu,Pn,nr,af,of,ou,Nu,Fi,O1,lu,V1,Uu,uf=zi(()=>{ml();au();sf();gl=class extends Xn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new fu(t)}),this.register(function(t){return new pu(t)}),this.register(function(t){return new mu(t)}),this.register(function(t){return new Tu(t)}),this.register(function(t){return new Eu(t)}),this.register(function(t){return new Au(t)}),this.register(function(t){return new xu(t)}),this.register(function(t){return new _u(t)}),this.register(function(t){return new vu(t)}),this.register(function(t){return new yu(t)}),this.register(function(t){return new du(t)}),this.register(function(t){return new Mu(t)}),this.register(function(t){return new gu(t)}),this.register(function(t){return new bu(t)}),this.register(function(t){return new Su(t)}),this.register(function(t){return new uu(t)}),this.register(function(t){return new xl(t,ct.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new xl(t,ct.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new wu(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=vi.extractUrlBase(e);a=vi.resolveURL(c,this.path)}else a=vi.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Ws(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===cf){try{a[ct.KHR_BINARY_GLTF]=new Ru(e)}catch(h){s&&s(h);return}r=JSON.parse(a[ct.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Uu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case ct.KHR_MATERIALS_UNLIT:a[h]=new hu;break;case ct.KHR_DRACO_MESH_COMPRESSION:a[h]=new Cu(r,this.dracoLoader);break;case ct.KHR_TEXTURE_TRANSFORM:a[h]=new Iu;break;case ct.KHR_MESH_QUANTIZATION:a[h]=new Pu;break;default:d.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};ct={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},uu=class{constructor(e){this.parser=e,this.name=ct.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Ye(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],ln);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Yr(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new qr(u),c.distance=h;break;case"spot":c=new Xr(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Jn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},hu=class{constructor(){this.name=ct.KHR_MATERIALS_UNLIT}getMaterialType(){return Mn}extendParams(e,t,n){let s=[];e.color=new Ye(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],ln),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ft))}return Promise.all(s)}},du=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Lt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},fu=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Lt(this.parser,e,this.name)!==null?hn:null}extendMaterialParams(e,t){let n=Lt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ve(r,r)}return Promise.all(s)}},pu=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Lt(this.parser,e,this.name)!==null?hn:null}extendMaterialParams(e,t){let n=Lt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},mu=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Lt(this.parser,e,this.name)!==null?hn:null}extendMaterialParams(e,t){let n=Lt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},gu=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Lt(this.parser,e,this.name)!==null?hn:null}extendMaterialParams(e,t){let n=Lt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},xu=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SHEEN}getMaterialType(e){return Lt(this.parser,e,this.name)!==null?hn:null}extendMaterialParams(e,t){let n=Lt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ye(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],ln)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Ft)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},_u=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Lt(this.parser,e,this.name)!==null?hn:null}extendMaterialParams(e,t){let n=Lt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},vu=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_VOLUME}getMaterialType(e){return Lt(this.parser,e,this.name)!==null?hn:null}extendMaterialParams(e,t){let n=Lt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ye().setRGB(r[0],r[1],r[2],ln),Promise.all(s)}},yu=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IOR}getMaterialType(e){return Lt(this.parser,e,this.name)!==null?hn:null}extendMaterialParams(e,t){let n=Lt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Mu=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Lt(this.parser,e,this.name)!==null?hn:null}extendMaterialParams(e,t){let n=Lt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ye().setRGB(r[0],r[1],r[2],ln),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Ft)),Promise.all(s)}},Su=class{constructor(e){this.parser=e,this.name=ct.EXT_MATERIALS_BUMP}getMaterialType(e){return Lt(this.parser,e,this.name)!==null?hn:null}extendMaterialParams(e,t){let n=Lt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},bu=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Lt(this.parser,e,this.name)!==null?hn:null}extendMaterialParams(e,t){let n=Lt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Tu=class{constructor(e){this.parser=e,this.name=ct.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Eu=class{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Au=class{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},xl=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(p),u,h,d,s.mode,s.filter),p})})}else return null}},wu=class{constructor(e){this.name=ct.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Pn.TRIANGLES&&c.mode!==Pn.TRIANGLE_STRIP&&c.mode!==Pn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,p=[];for(let m of h){let v=new qe,g=new L,f=new Wt,S=new L(1,1,1),T=new Rr(m.geometry,m.material,d);for(let w=0;w<d;w++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,w),l.ROTATION&&f.fromBufferAttribute(l.ROTATION,w),l.SCALE&&S.fromBufferAttribute(l.SCALE,w),T.setMatrixAt(w,v.compose(g,f,S));let M=null;for(let w in l)if(w==="_COLOR_0"){let E=l[w];T.instanceColor=new ui(E.array,E.itemSize,E.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(M===null){let x=T.geometry;M=new Nt,M.name=x.name;for(let b in x.attributes)M.setAttribute(b,x.attributes[b]);for(let b in x.morphAttributes)M.morphAttributes[b]=x.morphAttributes[b];x.index!==null&&M.setIndex(x.index),M.morphTargetsRelative=x.morphTargetsRelative;for(let b of x.groups)M.addGroup(b.start,b.count,b.materialIndex);x.boundingBox!==null&&(M.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(M.boundingSphere=x.boundingSphere.clone()),M.drawRange.start=x.drawRange.start,M.drawRange.count=x.drawRange.count,M.userData=Object.assign({},x.userData),T.geometry=M}let E=l[w];M.setAttribute(w,new ui(E.array,E.itemSize,E.normalized))}Pt.prototype.copy.call(T,m),this.parser.assignFinalMaterial(T),p.push(T)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}},cf="glTF",la=12,rf={JSON:1313821514,BIN:5130562},Ru=class{constructor(e){this.name=ct.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,la),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==cf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-la,r=new DataView(e,la),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===rf.JSON){let c=new Uint8Array(e,la+a,o);this.content=n.decode(c)}else if(l===rf.BIN){let c=la+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Cu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ct.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let u in a){let h=Nu[u]||u.toLowerCase();o[h]=a[u]}for(let u in e.attributes){let h=Nu[u]||u.toLowerCase();if(a[u]!==void 0){let d=n.accessors[e.attributes[u]],p=nr[d.componentType];c[h]=p.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(p){for(let m in p.attributes){let v=p.attributes[m],g=l[m];g!==void 0&&(v.normalized=g)}h(p)},o,c,ln,d)})})}},Iu=class{constructor(){this.name=ct.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Pu=class{constructor(){this.name=ct.KHR_MESH_QUANTIZATION}},_l=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=s-t,h=(n-t)/u,d=h*h,p=d*h,m=e*c,v=m-c,g=-2*p+3*d,f=p-d,S=1-g,T=f-d+h;for(let M=0;M!==o;M++){let w=a[v+M+o],E=a[v+M+l]*u,x=a[m+M+o],b=a[m+M]*u;r[M]=S*w+T*E+g*x+f*b}return r}},F1=new Wt,Lu=class extends _l{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return F1.fromArray(r).normalize().toArray(r),r}},Pn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},nr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},af={9728:zt,9729:Vt,9984:bo,9985:$s,9986:ss,9987:Cn},of={33071:wn,33648:ws,10497:Ci},ou={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Nu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Fi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},O1={CUBICSPLINE:void 0,LINEAR:qi,STEP:Xi},lu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};V1=new qe,Uu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new U1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new Vr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Kr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ws(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return ls(r,o,s),Jn(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,u]of a.children.entries())r(u,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ct.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(vi.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=ou[s.type],o=nr[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new Ot(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=ou[s.type],c=nr[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=s.byteOffset||0,p=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,v,g;if(p&&p!==h){let f=Math.floor(d/p),S="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+f+":"+s.count,T=t.cache.get(S);T||(v=new c(o,f*p,s.count*p/u),T=new Ds(v,p/u),t.cache.add(S,T)),g=new Us(T,l,d%p/u,m)}else o===null?v=new c(s.count*l):v=new c(o,d,s.count*l),g=new Ot(v,l,m);if(s.sparse!==void 0){let f=ou.SCALAR,S=nr[s.sparse.indices.componentType],T=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,w=new S(a[1],T,s.sparse.count*f),E=new c(a[2],M,s.sparse.count*l);o!==null&&(g=new Ot(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let x=0,b=w.length;x<b;x++){let N=w[x];if(g.setX(N,E[x*l]),l>=2&&g.setY(N,E[x*l+1]),l>=3&&g.setZ(N,E[x*l+2]),l>=4&&g.setW(N,E[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return u.magFilter=af[d.magFilter]||Vt,u.minFilter=af[d.minFilter]||Cn,u.wrapS=of[d.wrapS]||Ci,u.wrapT=of[d.wrapT]||Ci,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==zt&&u.minFilter!==Vt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(p,m){t.parse(d,p,m)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(d){c=!0;let p=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(p),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(d){return new Promise(function(p,m){let v=p;t.isImageBitmapLoader===!0&&(v=function(g){let f=new Xt(g);f.needsUpdate=!0,p(f)}),t.load(vi.resolveURL(d,r.path),v,void 0,m)})})}let h=u.then(function(d){return c===!0&&o.revokeObjectURL(l),Jn(d,a),d.userData.mimeType=a.mimeType||G1(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[ct.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[ct.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[ct.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Bs,fn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new hi,fn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return es}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[ct.KHR_MATERIALS_UNLIT]){let h=s[ct.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),c.push(h.extendParams(o,r,t))}else{let h=r.pbrMetallicRoughness||{};if(o.color=new Ye(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],ln),o.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,Ft)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=mn);let u=r.alphaMode||lu.OPAQUE;if(u===lu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===lu.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Mn&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new ve(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==Mn&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Mn){let h=r.emissiveFactor;o.emissive=new Ye().setRGB(h[0],h[1],h[2],ln)}return r.emissiveTexture!==void 0&&a!==Mn&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Ft)),Promise.all(c).then(function(){let h=new a(o);return r.name&&(h.name=r.name),Jn(h,r),t.associations.set(h,{materials:e}),r.extensions&&ls(s,h,r),h})}createUniqueName(e){let t=Et.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[ct.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return lf(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],u=H1(c),h=s[u];if(h)a.push(h.promise);else{let d;c.extensions&&c.extensions[ct.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=lf(new Nt,c,t),c.mode===Pn.TRIANGLE_STRIP?d=d.then(p=>ru(p,ia)):c.mode===Pn.TRIANGLE_FAN&&(d=d.then(p=>ru(p,Qs))),s[u]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let u=a[l].material===void 0?B1(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let p=0,m=u.length;p<m;p++){let v=u[p],g=a[p],f,S=c[p];if(g.mode===Pn.TRIANGLES||g.mode===Pn.TRIANGLE_STRIP||g.mode===Pn.TRIANGLE_FAN||g.mode===void 0){let T=r.isSkinnedMesh===!0,M=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");T&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),f=T&&M?new Ar(v,S):new Dt(v,S),f.isSkinnedMesh===!0&&f.normalizeSkinWeights()}else if(g.mode===Pn.LINES)f=new Li(v,S);else if(g.mode===Pn.LINE_STRIP)f=new Ki(v,S);else if(g.mode===Pn.LINE_LOOP)f=new Zi(v,S);else if(g.mode===Pn.POINTS)f=new Cr(v,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(f.geometry.morphAttributes).length>0&&k1(f,r),f.name=t.createUniqueName(r.name||"mesh_"+e),Jn(f,r),g.extensions&&ls(s,f,g),t.assignFinalMaterial(f),h.push(f)}for(let p=0,m=h.length;p<m;p++)t.associations.set(h[p],{meshes:e,primitives:p});if(h.length===1)return r.extensions&&ls(s,h[0],r),h[0];let d=new Qt;r.extensions&&ls(s,d,r),t.associations.set(d,{meshes:e});for(let p=0,m=h.length;p<m;p++)d.add(h[p]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new jt(as.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new _i(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Jn(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,u=a.length;c<u;c++){let h=a[c];if(h){o.push(h);let d=new qe;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new wr(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let p=s.channels[h],m=s.samplers[p.sampler],v=p.target,g=v.node,f=s.parameters!==void 0?s.parameters[m.input]:m.input,S=s.parameters!==void 0?s.parameters[m.output]:m.output;v.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",f)),l.push(this.getDependency("accessor",S)),c.push(m),u.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],p=h[1],m=h[2],v=h[3],g=h[4],f=[];for(let T=0,M=d.length;T<M;T++){let w=d[T],E=p[T],x=m[T],b=v[T],N=g[T];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let I=n._createAnimationTracks(w,E,x,b,N);if(I)for(let U=0;U<I.length;U++)f.push(I[U])}let S=new Gr(r,void 0,f);return Jn(S,s),S})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,u=o.length;c<u;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(d,V1)});for(let p=0,m=h.length;p<m;p++)u.add(h[p]);if(u.userData.pivot!==void 0&&h.length>0){let p=u.userData.pivot,m=h[0];u.pivot=new L().fromArray(p),u.position.x-=p[0],u.position.y-=p[1],u.position.z-=p[2],m.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(r.isBone===!0?u=new Fs:c.length>1?u=new Qt:c.length===1?u=c[0]:u=new Pt,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=a),Jn(u,r),r.extensions&&ls(n,u,r),r.matrix!==void 0){let h=new qe;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Qt;n.name&&(r.name=s.createUniqueName(n.name)),Jn(r,n),n.extensions&&ls(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++){let d=l[u];d.parent!==null?r.add(tf(d)):r.add(d)}let c=u=>{let h=new Map;for(let[d,p]of s.associations)(d instanceof fn||d instanceof Xt)&&h.set(d,p);return u.traverse(d=>{let p=s.associations.get(d);p!=null&&h.set(d,p)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(p){p.morphTargetInfluences&&l.push(p.name?p.name:p.uuid)}Fi[r.path]===Fi.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let u;switch(Fi[r.path]){case Fi.weights:u=mi;break;case Fi.rotation:u=gi;break;case Fi.translation:case Fi.scale:u=Di;break;default:n.itemSize===1?u=mi:u=Di;break}let h=s.interpolation!==void 0?O1[s.interpolation]:qi,d=this._getArrayFromAccessor(n);for(let p=0,m=l.length;p<m;p++){let v=new u(l[p]+"."+Fi[r.path],t.array,d,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),a.push(v)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Du(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof gi?Lu:_l;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}});var df,hf=zi(()=>{df=`.tcx{--mono:"JetBrains Mono",ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;--bg:#0a0a0a;--ln:#1e1f21;--ln2:#323438;--fg:#f2f2f2;--soft:#c9cacc;--mu:#8a8c90;--dim:#55575b;position:relative;background:var(--bg);color:var(--fg);font-family:Inter,"Helvetica Neue",Arial,system-ui,sans-serif;-webkit-font-smoothing:antialiased}
.tcx *{box-sizing:border-box}
.tcx-in{position:relative}
.tcx-frame{display:grid;grid-template-columns:minmax(0,1fr) clamp(340px,30vw,440px);height:clamp(620px,calc(100svh - 64px),920px)}
.tcx-stage{position:relative;overflow:hidden;user-select:none;-webkit-user-select:none}
.tcx-c{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:pan-y;outline:none}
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
`});var ir,ff=zi(()=>{ir={BERLIN:{p:[[[10.5,22.13,11.01,21.81,11.29,21.69,11.57,21.6,11.86,21.53,21.05,18.85,21.82,19.41,22.64,18.74,29.28,22.93,33.92,22.69,34.24,22.73,34.33,22.11,36.85,19.9,44.81,30.72,44.89,39.92,52.82,41.3,53.12,41.37,53.26,41.43,53.53,41.59,53.76,41.8,53.94,42.05,54.01,42.18,54.12,42.47,54.17,42.78,54.29,44.79,63.25,42.21,67.04,44.31,80.7,39.87,89.21,38.2,91.52,37.14,92.74,39.36,88.61,49.91,88.6,50.46,88.55,50.68,88.46,50.88,88.26,51.15,87.98,51.35,87.77,51.43,87.55,51.47,87.32,51.46,86.87,51.4,83.11,53.34,83.57,54.34,83.48,54.54,83.48,54.71,83.51,54.8,83.55,54.88,83.68,55.01,83.8,55.07,83.93,55.09,86.79,61.21,89.57,60.11,90.96,62.7,93.33,66.41,93.4,66.82,93.51,67.21,93.66,67.6,93.83,67.97,93.96,68.13,94.63,68.7,94.79,68.9,94.91,69.13,94.98,69.38,95,69.64,94.94,70.02,94.84,70.26,94.69,70.48,94.51,70.66,94.4,70.74,94.17,70.86,93.93,70.93,93.67,70.96,93.25,70.93,92.66,70.79,87.93,73.13,89.89,76.09,85.01,79.31,79.26,81.26,75.11,80.76,68.35,78.25,68.69,75.04,65,74.11,62.74,73.5,62.33,73.34,61.94,73.14,61.57,72.9,61.22,72.63,60.9,72.33,59.63,72.29,58.2,73.8,40.57,77.23,34.89,75.31,34.62,75.18,34.47,75.04,34.35,74.89,34.27,74.71,34.21,74.42,34.22,74.04,34.17,73.88,34.11,73.78,33.99,73.65,30.23,66.24,30.07,65.88,29.99,65.5,29.97,65.3,29.98,65.1,30,64.91,30.38,62.87,52.4,65.11,52.49,64.88,52.61,64.68,52.69,64.59,52.87,64.44,53.08,64.32,53.31,64.25,53.55,64.22,53.78,64.24,53.9,64.27,54.22,64.42,54.32,64.49,54.49,64.66,54.62,64.86,54.74,65.2,54.76,65.43,54.75,65.55,54.66,65.9,54.55,66.1,54.47,66.2,54.3,66.37,54.21,66.43,53.88,66.58,53.76,66.61,53.53,66.62,53.18,66.56,53.07,66.52,52.86,66.4,52.6,66.15,52.43,65.84,52.37,65.61,30.78,63.41,30.47,65.14,30.48,65.44,30.6,65.87,34.39,73.34,34.52,73.5,34.63,73.68,34.71,73.98,34.71,74.44,34.74,74.54,34.81,74.67,34.91,74.77,35.05,74.84,40.61,76.72,57.95,73.34,59.42,71.78,61.12,71.84,61.65,72.34,61.95,72.56,62.26,72.74,62.59,72.9,62.93,73.03,63.28,73.14,65.26,73.66,69.23,74.66,68.89,77.91,75.23,80.27,79.21,80.75,84.79,78.85,89.2,75.95,87.2,72.93,92.51,70.31,92.73,70.29,93.2,70.41,93.57,70.46,93.82,70.45,94.05,70.37,94.19,70.28,94.35,70.1,94.43,69.96,94.48,69.8,94.5,69.64,94.49,69.48,94.41,69.25,94.27,69.05,93.6,68.48,93.39,68.22,93.21,67.83,93.06,67.43,92.94,67.01,92.85,66.59,90.53,62.95,89.34,60.74,86.53,61.84,83.57,55.52,83.41,55.43,83.26,55.31,83.09,55.08,82.99,54.81,82.98,54.71,82.98,54.52,83.02,54.33,82.45,53.11,86.78,50.88,87.39,50.97,87.64,50.95,87.81,50.87,87.91,50.79,88.03,50.64,88.11,50.4,88.11,49.81,92.19,39.4,91.31,37.79,89.37,38.68,80.83,40.35,66.99,44.86,63.19,42.75,53.83,45.44,53.66,42.7,53.61,42.5,53.51,42.3,53.38,42.13,53.14,41.93,52.95,41.84,52.74,41.79,44.39,40.34,44.31,30.89,36.77,20.63,34.81,22.35,34.74,22.79,34.63,23.22,34.47,23.63,34.42,23.46,34.3,23.31,34.14,23.22,34,23.19,29.15,23.44,22.68,19.36,21.84,20.03,20.95,19.4,11.98,22.02,11.73,22.07,11.48,22.15,11.03,22.37,10.62,22.68,10.44,22.86,5.68,28.69,17.28,39.52,17.65,39.8,17.95,39.98,18.17,40.05,18.4,40.09,18.63,40.08,18.86,40.03,19.21,39.92,19.71,39.86,20.22,39.88,20.72,39.99,21.34,40.21,25.27,41.91,23.11,45.1,23.62,46.8,24.08,48.52,24.5,50.25,24.87,52,27.45,52.62,30.01,53.32,32.56,54.08,35.08,54.91,37.69,55.84,37.8,55.87,38.02,55.89,38.24,55.87,38.56,55.76,39.46,55.3,40.33,54.79,41.18,54.23,41.99,53.63,42.02,53.53,42.12,53.34,42.25,53.18,42.33,53.1,42.6,52.94,42.7,52.9,43.01,52.85,43.23,52.87,43.43,52.93,47.96,51.41,48.05,51.45,48.33,51.5,48.62,51.46,54.04,49.44,54.79,51.9,58.77,59.74,58.9,59.92,59.16,60.14,59.36,60.24,59.57,60.3,74.65,62.06,74.57,63.38,72.82,63.35,72.54,66.04,68.39,65.62,68.18,67.49,60.21,66.68,60.18,66.74,60.04,66.9,59.87,67.01,59.6,67.07,59.39,67.04,59.2,66.95,59.1,66.87,59.01,66.76,58.94,66.64,58.9,66.5,58.89,66.3,58.97,66.03,59.09,65.87,59.2,65.78,59.32,65.72,59.39,65.69,59.53,65.67,59.73,65.68,59.87,65.72,59.99,65.79,60.14,65.93,60.24,66.11,60.26,66.18,67.74,66.94,67.94,65.07,72.1,65.49,72.37,62.84,74.1,62.87,74.12,62.5,59.63,60.81,59.48,60.79,59.17,60.7,58.89,60.56,58.64,60.37,58.34,60,54.33,52.09,53.72,50.09,48.76,51.94,48.36,52,47.95,51.94,43.38,53.48,43.28,53.41,43.18,53.37,43.01,53.35,42.89,53.37,42.73,53.43,42.56,53.58,42.5,53.68,42.44,53.9,41.58,54.56,40.68,55.16,39.75,55.71,38.78,56.21,38.49,56.32,38.18,56.38,37.86,56.38,37.55,56.32,34.85,55.36,32.28,54.52,29.69,53.75,27.07,53.04,24.44,52.41,24.05,50.54,23.61,48.69,23.11,46.84,22.56,45.02,24.52,42.12,21.16,40.67,20.56,40.47,20.33,40.41,19.85,40.35,19.37,40.4,18.67,40.58,18.51,40.59,18.2,40.57,17.89,40.49,17.74,40.43,17.37,40.22,16.95,39.9,5,28.73,10.06,22.54,10.27,22.32],[[53.24,66.05,53.37,66.1,53.51,66.12,53.72,66.11,53.97,65.99,54.12,65.85,54.16,65.79,54.24,65.6,54.26,65.39,54.24,65.25,54.22,65.18,54.12,65,53.91,64.82,53.72,64.74,53.58,64.72,53.44,64.73,53.3,64.77,53.12,64.88,53.02,64.97,52.94,65.09,52.86,65.35,52.87,65.56,52.91,65.7,53.02,65.87,53.12,65.97]]]],f:[[[0,0,100,0,100,100,0,100],[[11.01,21.81,10.5,22.13,10.27,22.32,10.06,22.54,5,28.73,16.95,39.9,17.37,40.22,17.74,40.43,17.89,40.49,18.2,40.57,18.51,40.59,18.67,40.58,19.37,40.4,19.85,40.35,20.33,40.41,20.56,40.47,21.16,40.67,24.52,42.12,22.56,45.02,23.11,46.84,23.61,48.69,24.05,50.54,24.44,52.41,27.07,53.04,29.69,53.75,32.28,54.52,34.85,55.36,37.55,56.32,37.86,56.38,38.18,56.38,38.49,56.32,38.78,56.21,39.75,55.71,40.68,55.16,41.58,54.56,42.44,53.9,42.5,53.68,42.56,53.58,42.73,53.43,42.89,53.37,43.01,53.35,43.18,53.37,43.28,53.41,43.38,53.48,47.95,51.94,48.36,52,48.76,51.94,53.72,50.09,54.33,52.09,58.34,60,58.64,60.37,58.89,60.56,59.17,60.7,59.48,60.79,59.63,60.81,74.12,62.5,74.1,62.87,72.37,62.84,72.1,65.49,67.94,65.07,67.74,66.94,60.26,66.18,60.24,66.11,60.14,65.93,59.99,65.79,59.87,65.72,59.73,65.68,59.53,65.67,59.39,65.69,59.32,65.72,59.2,65.78,59.09,65.87,58.97,66.03,58.89,66.3,58.9,66.5,58.94,66.64,59.01,66.76,59.1,66.87,59.2,66.95,59.39,67.04,59.6,67.07,59.87,67.01,60.04,66.9,60.18,66.74,60.21,66.68,68.18,67.49,68.39,65.62,72.54,66.04,72.82,63.35,74.57,63.38,74.65,62.06,59.57,60.3,59.36,60.24,59.16,60.14,58.9,59.92,58.77,59.74,54.79,51.9,54.04,49.44,48.62,51.46,48.33,51.5,48.05,51.45,47.96,51.41,43.43,52.93,43.23,52.87,43.01,52.85,42.7,52.9,42.6,52.94,42.33,53.1,42.25,53.18,42.12,53.34,42.02,53.53,41.99,53.63,41.18,54.23,40.33,54.79,39.46,55.3,38.56,55.76,38.24,55.87,38.02,55.89,37.8,55.87,37.69,55.84,35.08,54.91,32.56,54.08,30.01,53.32,27.45,52.62,24.87,52,24.5,50.25,24.08,48.52,23.62,46.8,23.11,45.1,25.27,41.91,21.34,40.21,20.72,39.99,20.22,39.88,19.71,39.86,19.21,39.92,18.86,40.03,18.63,40.08,18.4,40.09,18.17,40.05,17.95,39.98,17.65,39.8,17.28,39.52,5.68,28.69,10.44,22.86,10.62,22.68,11.03,22.37,11.48,22.15,11.73,22.07,11.98,22.02,20.95,19.4,21.84,20.03,22.68,19.36,29.15,23.44,34,23.19,34.14,23.22,34.3,23.31,34.42,23.46,34.47,23.63,34.63,23.22,34.74,22.79,34.81,22.35,36.77,20.63,44.31,30.89,44.39,40.34,52.74,41.79,52.95,41.84,53.14,41.93,53.38,42.13,53.51,42.3,53.61,42.5,53.66,42.7,53.83,45.44,63.19,42.75,66.99,44.86,80.83,40.35,89.37,38.68,91.31,37.79,92.19,39.4,88.11,49.81,88.11,50.4,88.03,50.64,87.91,50.79,87.81,50.87,87.64,50.95,87.39,50.97,86.78,50.88,82.45,53.11,83.02,54.33,82.98,54.52,82.98,54.71,82.99,54.81,83.09,55.08,83.26,55.31,83.41,55.43,83.57,55.52,86.53,61.84,89.34,60.74,90.53,62.95,92.85,66.59,92.94,67.01,93.06,67.43,93.21,67.83,93.39,68.22,93.6,68.48,94.27,69.05,94.41,69.25,94.49,69.48,94.5,69.64,94.48,69.8,94.43,69.96,94.35,70.1,94.19,70.28,94.05,70.37,93.82,70.45,93.57,70.46,93.2,70.41,92.73,70.29,92.51,70.31,87.2,72.93,89.2,75.95,84.79,78.85,79.21,80.75,75.23,80.27,68.89,77.91,69.23,74.66,65.26,73.66,63.28,73.14,62.93,73.03,62.59,72.9,62.26,72.74,61.95,72.56,61.65,72.34,61.12,71.84,59.42,71.78,57.95,73.34,40.61,76.72,35.05,74.84,34.91,74.77,34.81,74.67,34.74,74.54,34.71,74.44,34.71,73.98,34.63,73.68,34.52,73.5,34.39,73.34,30.6,65.87,30.48,65.44,30.47,65.14,30.78,63.41,52.37,65.61,52.43,65.84,52.6,66.15,52.86,66.4,53.07,66.52,53.18,66.56,53.53,66.62,53.76,66.61,53.88,66.58,54.21,66.43,54.3,66.37,54.47,66.2,54.55,66.1,54.66,65.9,54.75,65.55,54.76,65.43,54.74,65.2,54.62,64.86,54.49,64.66,54.32,64.49,54.22,64.42,53.9,64.27,53.78,64.24,53.55,64.22,53.31,64.25,53.08,64.32,52.87,64.44,52.69,64.59,52.61,64.68,52.49,64.88,52.4,65.11,30.38,62.87,30,64.91,29.98,65.1,29.97,65.3,29.99,65.5,30.07,65.88,30.23,66.24,33.99,73.65,34.11,73.78,34.17,73.88,34.22,74.04,34.21,74.42,34.27,74.71,34.35,74.89,34.47,75.04,34.62,75.18,34.89,75.31,40.57,77.23,58.2,73.8,59.63,72.29,60.9,72.33,61.22,72.63,61.57,72.9,61.94,73.14,62.33,73.34,62.74,73.5,65,74.11,68.69,75.04,68.35,78.25,75.11,80.76,79.26,81.26,85.01,79.31,89.89,76.09,87.93,73.13,92.66,70.79,93.25,70.93,93.67,70.96,93.93,70.93,94.17,70.86,94.4,70.74,94.51,70.66,94.69,70.48,94.84,70.26,94.94,70.02,95,69.64,94.98,69.38,94.91,69.13,94.79,68.9,94.63,68.7,93.96,68.13,93.83,67.97,93.66,67.6,93.51,67.21,93.4,66.82,93.33,66.41,90.96,62.7,89.57,60.11,86.79,61.21,83.93,55.09,83.8,55.07,83.68,55.01,83.55,54.88,83.51,54.8,83.48,54.71,83.48,54.54,83.57,54.34,83.11,53.34,86.87,51.4,87.32,51.46,87.55,51.47,87.77,51.43,87.98,51.35,88.26,51.15,88.46,50.88,88.55,50.68,88.6,50.46,88.61,49.91,92.74,39.36,91.52,37.14,89.21,38.2,80.7,39.87,67.04,44.31,63.25,42.21,54.29,44.79,54.17,42.78,54.12,42.47,54.01,42.18,53.94,42.05,53.76,41.8,53.53,41.59,53.26,41.43,53.12,41.37,52.82,41.3,44.89,39.92,44.81,30.72,36.85,19.9,34.33,22.11,34.24,22.73,33.92,22.69,29.28,22.93,22.64,18.74,21.82,19.41,21.05,18.85,11.86,21.53,11.57,21.6,11.29,21.69]]],[[53.37,66.1,53.24,66.05,53.12,65.97,53.02,65.87,52.91,65.7,52.87,65.56,52.86,65.35,52.94,65.09,53.02,64.97,53.12,64.88,53.3,64.77,53.44,64.73,53.58,64.72,53.72,64.74,53.91,64.82,54.12,65,54.22,65.18,54.24,65.25,54.26,65.39,54.24,65.6,54.16,65.79,54.12,65.85,53.97,65.99,53.72,66.11,53.51,66.12],[]]]},CHICAGO:{p:[[[69.15,63.14,69.07,63.25,68.95,63.29,67.34,63.5,67.28,63.01,68.64,62.83,68.46,61.43,68.47,61.31,68.55,61.21,68.67,61.16,88.19,58.05,88.29,58.06,88.38,58.1,89.35,58.85,94.46,58.03,94.07,55.55,91.73,55.92,91.6,55.91,91.5,55.83,91.44,55.71,91.1,53.31,78.4,55.18,78.28,55.16,78.17,55.09,78.12,54.97,76.63,45.14,75.42,47.6,75.34,47.69,75.23,47.74,72.04,48.23,71.92,48.21,71.81,48.13,71.76,48.01,70.67,40.58,63.77,41.34,64.82,48.9,64.8,49.02,64.72,49.13,64.61,49.18,59.3,49.95,59.17,49.94,59.07,49.86,59.02,49.74,56.74,34.53,55.76,34.68,58.35,52.45,58.33,52.57,58.25,52.68,58.14,52.73,57.41,52.83,57.96,56.57,57.95,56.7,57.87,56.8,57.75,56.86,53.67,57.46,53.74,57.96,53.72,58.09,53.65,58.19,53.53,58.24,36.79,60.62,36.67,60.61,36.57,60.54,36.51,60.43,36.08,58.48,28.4,59.97,28.28,59.97,19.85,57.71,19.18,58.3,19.04,58.36,12.87,59.18,12.77,59.18,6.58,57.53,5.52,57.64,5.78,60.34,6.81,60.16,6.91,60.16,14.55,61.76,20.36,61.02,20.48,61.04,26.07,63.11,26.08,62.1,26.11,61.99,26.19,61.9,26.3,61.86,30,61.32,30.14,61.34,30.94,61.72,32.46,61.62,32.57,61.64,35.15,62.77,35.27,61.99,35.34,61.86,35.48,61.79,59.86,58.21,59.99,58.22,60.1,58.3,60.15,58.42,60.42,60.25,60.4,60.38,60.33,60.48,60.21,60.53,50.86,61.91,51.44,65.46,58.94,64.25,58.98,63.99,59.03,63.85,59.18,63.57,59.29,63.46,59.41,63.35,59.68,63.2,59.83,63.15,60.14,63.1,60.45,63.15,60.6,63.2,60.87,63.35,61.09,63.57,61.18,63.7,61.3,63.99,61.34,64.3,61.33,64.46,61.3,64.62,61.25,64.76,61.09,65.04,60.99,65.15,60.87,65.26,60.6,65.41,60.45,65.46,60.14,65.5,59.98,65.49,59.68,65.41,59.41,65.26,59.18,65.04,59.02,64.74,51.27,66,51.15,65.99,51.04,65.91,50.99,65.79,50.33,61.74,50.34,61.61,50.42,61.5,50.54,61.45,59.89,60.07,59.69,58.74,35.74,62.26,35.59,63.17,35.52,63.3,35.39,63.37,35.24,63.36,32.43,62.12,30.91,62.22,30.79,62.2,30,61.83,26.58,62.32,26.57,63.47,26.54,63.59,26.46,63.68,26.35,63.72,26.23,63.71,20.36,61.53,14.57,62.27,6.85,60.66,5.6,60.88,5.47,60.86,5.36,60.78,5.31,60.65,5,57.44,5.02,57.32,5.1,57.22,5.22,57.17,6.57,57.03,6.66,57.04,12.85,58.68,18.9,57.87,19.63,57.24,19.73,57.19,19.86,57.19,28.36,59.47,36.22,57.95,36.35,57.96,36.46,58.03,36.52,58.14,36.95,60.09,53.21,57.78,53.15,57.28,53.16,57.15,53.24,57.05,53.36,57,57.43,56.4,56.88,52.66,56.9,52.53,56.98,52.43,57.09,52.38,57.82,52.27,55.23,34.51,55.25,34.38,55.32,34.27,55.44,34.22,56.92,34,57.05,34.02,57.15,34.09,57.2,34.21,59.48,49.42,64.29,48.72,63.24,41.15,63.25,41.02,63.33,40.92,63.46,40.87,70.85,40.06,70.98,40.08,71.08,40.15,71.13,40.27,72.22,47.69,75.03,47.26,76.53,44.2,76.62,44.11,76.73,44.07,76.86,44.08,76.96,44.16,77.01,44.28,78.58,54.65,91.28,52.78,91.41,52.79,91.51,52.87,91.56,52.99,91.9,55.39,94.24,55.02,94.37,55.03,94.47,55.11,94.53,55.23,95,58.2,94.98,58.33,94.91,58.43,94.79,58.48,89.32,59.36,89.22,59.35,89.13,59.31,88.16,58.56,68.98,61.61,69.17,63.01],[[60.78,64.57,60.84,64.3,60.81,64.12,60.74,63.95,60.69,63.88,60.49,63.7,60.23,63.61,60.14,63.6,59.96,63.63,59.71,63.75,59.53,63.95,59.44,64.21,59.44,64.4,59.46,64.49,59.53,64.65,59.64,64.8,59.71,64.86,59.87,64.95,60.05,65,60.23,65,60.4,64.95,60.49,64.91,60.63,64.8,60.69,64.73]]]],f:[[[0,0,100,0,100,100,0,100],[[69.07,63.25,69.15,63.14,69.17,63.01,68.98,61.61,88.16,58.56,89.13,59.31,89.22,59.35,89.32,59.36,94.79,58.48,94.91,58.43,94.98,58.33,95,58.2,94.53,55.23,94.47,55.11,94.37,55.03,94.24,55.02,91.9,55.39,91.56,52.99,91.51,52.87,91.41,52.79,91.28,52.78,78.58,54.65,77.01,44.28,76.96,44.16,76.86,44.08,76.73,44.07,76.62,44.11,76.53,44.2,75.03,47.26,72.22,47.69,71.13,40.27,71.08,40.15,70.98,40.08,70.85,40.06,63.46,40.87,63.33,40.92,63.25,41.02,63.24,41.15,64.29,48.72,59.48,49.42,57.2,34.21,57.15,34.09,57.05,34.02,56.92,34,55.44,34.22,55.32,34.27,55.25,34.38,55.23,34.51,57.82,52.27,57.09,52.38,56.98,52.43,56.9,52.53,56.88,52.66,57.43,56.4,53.36,57,53.24,57.05,53.16,57.15,53.15,57.28,53.21,57.78,36.95,60.09,36.52,58.14,36.46,58.03,36.35,57.96,36.22,57.95,28.36,59.47,19.86,57.19,19.73,57.19,19.63,57.24,18.9,57.87,12.85,58.68,6.66,57.04,6.57,57.03,5.22,57.17,5.1,57.22,5.02,57.32,5,57.44,5.31,60.65,5.36,60.78,5.47,60.86,5.6,60.88,6.85,60.66,14.57,62.27,20.36,61.53,26.23,63.71,26.35,63.72,26.46,63.68,26.54,63.59,26.57,63.47,26.58,62.32,30,61.83,30.79,62.2,30.91,62.22,32.43,62.12,35.24,63.36,35.39,63.37,35.52,63.3,35.59,63.17,35.74,62.26,59.69,58.74,59.89,60.07,50.54,61.45,50.42,61.5,50.34,61.61,50.33,61.74,50.99,65.79,51.04,65.91,51.15,65.99,51.27,66,59.02,64.74,59.18,65.04,59.41,65.26,59.68,65.41,59.98,65.49,60.14,65.5,60.45,65.46,60.6,65.41,60.87,65.26,60.99,65.15,61.09,65.04,61.25,64.76,61.3,64.62,61.33,64.46,61.34,64.3,61.3,63.99,61.18,63.7,61.09,63.57,60.87,63.35,60.6,63.2,60.45,63.15,60.14,63.1,59.83,63.15,59.68,63.2,59.41,63.35,59.29,63.46,59.18,63.57,59.03,63.85,58.98,63.99,58.94,64.25,51.44,65.46,50.86,61.91,60.21,60.53,60.33,60.48,60.4,60.38,60.42,60.25,60.15,58.42,60.1,58.3,59.99,58.22,59.86,58.21,35.48,61.79,35.34,61.86,35.27,61.99,35.15,62.77,32.57,61.64,32.46,61.62,30.94,61.72,30.14,61.34,30,61.32,26.3,61.86,26.19,61.9,26.11,61.99,26.08,62.1,26.07,63.11,20.48,61.04,20.36,61.02,14.55,61.76,6.91,60.16,6.81,60.16,5.78,60.34,5.52,57.64,6.58,57.53,12.77,59.18,12.87,59.18,19.04,58.36,19.18,58.3,19.85,57.71,28.28,59.97,28.4,59.97,36.08,58.48,36.51,60.43,36.57,60.54,36.67,60.61,36.79,60.62,53.53,58.24,53.65,58.19,53.72,58.09,53.74,57.96,53.67,57.46,57.75,56.86,57.87,56.8,57.95,56.7,57.96,56.57,57.41,52.83,58.14,52.73,58.25,52.68,58.33,52.57,58.35,52.45,55.76,34.68,56.74,34.53,59.02,49.74,59.07,49.86,59.17,49.94,59.3,49.95,64.61,49.18,64.72,49.13,64.8,49.02,64.82,48.9,63.77,41.34,70.67,40.58,71.76,48.01,71.81,48.13,71.92,48.21,72.04,48.23,75.23,47.74,75.34,47.69,75.42,47.6,76.63,45.14,78.12,54.97,78.17,55.09,78.28,55.16,78.4,55.18,91.1,53.31,91.44,55.71,91.5,55.83,91.6,55.91,91.73,55.92,94.07,55.55,94.46,58.03,89.35,58.85,88.38,58.1,88.29,58.06,88.19,58.05,68.67,61.16,68.55,61.21,68.47,61.31,68.46,61.43,68.64,62.83,67.28,63.01,67.34,63.5,68.95,63.29]]],[[60.84,64.3,60.78,64.57,60.69,64.73,60.63,64.8,60.49,64.91,60.4,64.95,60.23,65,60.05,65,59.87,64.95,59.71,64.86,59.64,64.8,59.53,64.65,59.46,64.49,59.44,64.4,59.44,64.21,59.53,63.95,59.71,63.75,59.96,63.63,60.14,63.6,60.23,63.61,60.49,63.7,60.69,63.88,60.74,63.95,60.81,64.12],[]]]},TOKYO:{p:[[[8.8,70.56,7.06,71.01,6.94,71.01,5.2,70.64,5.09,70.58,5.02,70.49,5,70.37,5.25,67.92,5.16,67.89,4.89,67.74,4.67,67.51,4.58,67.38,4.46,67.09,4.42,66.78,4.46,66.47,4.58,66.18,4.67,66.05,4.89,65.83,5.16,65.67,5.47,65.59,5.78,65.59,6.08,65.67,6.35,65.83,6.58,66.05,6.73,66.32,6.81,66.63,6.81,66.94,6.78,67.09,6.73,67.24,6.58,67.51,6.35,67.74,6.22,67.82,5.93,67.94,5.75,67.97,5.52,70.2,6.99,70.51,8.9,70.02,9.03,70.02,9.14,70.08,9.2,70.19,9.34,70.57,9.53,70.92,9.76,71.24,9.97,71.47,12.08,71.55,18.11,69.94,18.47,69.87,19,69.81,19.27,69.8,25.23,69.28,25.75,69.28,26.04,69.32,29.69,70.27,30.16,70.33,30.63,70.36,31.43,70.33,31.91,70.27,32.62,70.12,33,70,33.63,69.74,33.87,69.62,34.41,69.29,34.56,69.22,34.88,69.11,35.2,69.06,36.1,69.06,37.2,69.14,37.86,69.24,38.51,69.38,39.05,69.52,39.43,69.65,39.79,69.81,40.25,70.09,40.55,70.33,41.34,71.07,42.5,72.23,43.06,72.82,44.16,74.04,44.69,74.67,45.72,75.94,46.22,76.6,47.18,77.92,47.64,78.6,48.09,79.28,48.81,80.44,50.67,79.1,52.72,76.52,52.87,76.43,56.24,75.77,57.08,74.35,57.17,74.26,57.28,74.23,61.8,73.98,62.18,73.59,62.71,73.2,63.02,73.02,63.32,72.88,63.95,72.68,64.26,72.62,64.61,72.58,65.25,72.59,65.6,72.64,65.91,72.71,66.54,72.93,68.68,73.86,69.44,73.86,72.93,63.26,72.5,61.73,72.49,61.62,72.54,61.51,72.63,61.44,77.58,59.14,77.74,59.12,77.88,59.2,79.52,61.11,83.98,63.87,84.07,63.96,84.1,64.08,84.06,64.2,81.19,69.12,81.77,74.53,90.32,87.78,90.36,87.91,90.39,90.07,92.57,89.22,91.09,87.37,90.65,86.54,89.54,84.6,88.59,83.08,87.85,81.97,87.33,81.23,87.29,81.13,87.3,81.01,87.36,80.91,87.46,80.85,92.82,79.16,94.5,58.01,93.63,56.32,92.79,54.53,92.19,53.18,91.81,52.27,91.27,50.89,91.26,50.78,91.29,50.67,91.38,50.59,93.98,49.1,93.82,48.76,93.72,48.6,93.37,48.15,90.01,50.29,90.52,51.64,91.36,53.68,92.49,56.18,93.47,58.14,93.5,58.28,91.81,78.03,91.76,78.16,91.64,78.25,86.66,79.88,86.55,79.89,86.44,79.85,86.37,79.78,82.79,74.23,82.75,74.13,82.25,69.43,82.28,69.27,85.57,63.65,80.22,60.34,78.06,57.97,72.2,60.77,72.07,60.79,71.95,60.75,71.87,60.65,70.83,58.49,70.09,57.08,68.91,55,68.07,53.64,67.21,52.3,66.76,51.64,65.51,49.89,61.61,52.51,61.48,52.56,61.35,52.53,61.26,52.43,60.41,50.96,58.58,47.07,54.97,37.07,53.48,26.87,53.37,26.29,53.2,25.74,52.95,25.21,52.81,24.96,52.47,24.49,52.28,24.27,51.86,23.86,51.63,23.68,51.14,23.37,50.73,23.15,50.31,22.89,49.77,22.5,49.39,22.17,49.04,21.82,48.6,21.34,47.97,20.58,47.58,20.04,47.05,19.2,46.74,18.62,46.33,17.72,45.93,16.64,45.33,14.8,45.05,13.87,44.54,11.99,44.2,10.58,44.04,9.82,43.74,9.82,43.25,9.86,42.89,9.92,42.52,10.01,43.04,12.27,43.43,13.74,43.71,14.71,44.16,16.16,44.78,17.95,45.06,18.63,45.21,18.97,45.72,19.94,46.31,20.88,46.74,21.48,47.44,22.33,48.11,23.05,48.7,23.59,49.17,23.96,49.85,24.4,50.54,24.78,50.85,25.01,51,25.14,51.27,25.43,51.51,25.76,51.7,26.11,51.84,26.48,51.94,26.88,53.49,37.47,57.17,47.66,59.06,51.69,60.81,54.48,62.75,53.36,62.86,53.32,62.98,53.34,63.07,53.41,63.12,53.51,64.93,60.49,64.93,60.61,64.88,60.71,64.79,60.78,64,61.15,63.79,60.69,64.39,60.42,62.72,53.95,60.85,55.03,60.73,55.07,60.6,55.04,60.51,54.95,58.63,51.94,56.7,47.85,53.01,37.62,51.47,27.14,51.41,26.8,51.31,26.48,51.24,26.32,51.09,26.03,50.99,25.89,50.78,25.63,50.54,25.4,50.27,25.2,49.41,24.72,48.71,24.24,48.22,23.84,47.9,23.55,47.6,23.25,46.82,22.38,46.57,22.08,46.11,21.47,45.89,21.16,45.48,20.52,45.1,19.86,44.76,19.18,44.45,18.48,44.18,17.77,43.85,16.81,43.23,14.85,42.81,13.38,42.55,12.39,41.98,9.89,41.99,9.77,42.05,9.67,42.28,9.56,42.53,9.49,43.06,9.38,43.72,9.32,44.26,9.33,44.4,9.39,44.49,9.53,44.8,10.94,45.27,12.8,45.53,13.73,45.95,15.11,46.25,16.02,46.79,17.53,47.05,18.11,47.49,18.95,48,19.76,48.37,20.27,48.77,20.77,49.51,21.59,49.85,21.91,50.33,22.29,50.84,22.63,51.66,23.09,52.19,23.49,52.43,23.7,52.65,23.93,53.06,24.43,53.4,24.98,53.54,25.27,53.77,25.86,53.86,26.17,53.93,26.5,55.47,36.98,59.04,46.89,60.85,50.72,61.56,51.95,65.43,49.34,65.55,49.3,65.67,49.32,65.77,49.4,66.24,50.04,67.62,52.02,68.5,53.37,69.34,54.74,70.53,56.84,71.63,58.99,72.21,60.21,78.01,57.44,78.16,57.42,78.3,57.49,80.51,59.94,86.04,63.35,86.12,63.45,86.16,63.57,86.12,63.69,82.75,69.45,83.24,74.01,86.68,79.34,91.33,77.82,93,58.31,91.8,55.9,90.9,53.88,90.06,51.83,89.66,50.79,89.48,50.27,89.46,50.16,89.5,50.06,89.58,49.98,93.27,47.62,93.38,47.58,93.49,47.59,93.66,47.72,94.02,48.15,94.31,48.62,94.45,48.92,94.52,49.12,94.54,49.23,94.5,49.34,94.41,49.42,91.81,50.91,92.46,52.53,93.25,54.33,94.08,56.1,94.97,57.84,95,57.98,93.31,79.36,93.26,79.5,93.14,79.58,87.94,81.23,89.01,82.81,89.73,83.96,90.65,85.51,91.5,87.08,93.17,89.17,93.22,89.28,93.22,89.39,93.17,89.49,93.07,89.56,90.24,90.66,90.12,90.68,90.01,90.64,89.93,90.55,89.9,90.43,89.86,87.99,81.32,74.75,81.28,74.65,80.68,69.09,80.72,68.94,83.51,64.16,79.22,61.51,79.16,61.46,77.62,59.67,73.03,61.8,73.44,63.2,73.43,63.34,69.86,74.19,69.77,74.31,69.62,74.36,68.63,74.36,68.53,74.34,66.07,73.28,65.5,73.13,65.21,73.09,64.63,73.08,64.06,73.17,63.5,73.35,63.24,73.47,62.75,73.78,62.52,73.96,62.31,74.16,62.11,74.39,62.03,74.45,61.94,74.47,57.44,74.72,56.61,76.12,56.54,76.19,56.45,76.23,53.05,76.9,50.99,79.48,48.88,81.01,48.76,81.05,48.62,81.03,48.52,80.94,48.1,80.24,47.22,78.88,46.77,78.21,45.82,76.89,44.31,74.99,43.78,74.37,42.7,73.17,41.57,72,40.23,70.71,39.86,70.43,39.46,70.21,39.03,70.04,38.59,69.92,37.77,69.74,37.14,69.64,36.51,69.58,36.08,69.56,35.24,69.56,35,69.6,34.76,69.68,34.65,69.73,34.11,70.06,33.71,70.26,33.03,70.52,32.61,70.64,31.82,70.79,31.48,70.83,30.97,70.86,30.62,70.86,30.11,70.83,29.6,70.76,25.95,69.81,25.52,69.77,25.27,69.78,19.3,70.3,18.79,70.33,18.46,70.38,17.98,70.49,12.1,72.05,9.86,71.96,9.7,71.89,9.62,71.82,9.3,71.46,9.05,71.09],[[6.27,67.05,6.32,66.87,6.32,66.69,6.27,66.52,6.23,66.43,6.12,66.29,6.05,66.23,5.89,66.14,5.62,66.08,5.44,66.11,5.27,66.18,5.2,66.23,5.02,66.43,4.93,66.69,4.92,66.78,4.95,66.96,5.07,67.21,5.27,67.39,5.53,67.48,5.72,67.48,5.89,67.43,6.05,67.34,6.12,67.28,6.18,67.21]]]],f:[[[0,0,100,0,100,100,0,100],[[7.06,71.01,8.8,70.56,9.05,71.09,9.3,71.46,9.62,71.82,9.7,71.89,9.86,71.96,12.1,72.05,17.98,70.49,18.46,70.38,18.79,70.33,19.3,70.3,25.27,69.78,25.52,69.77,25.95,69.81,29.6,70.76,30.11,70.83,30.62,70.86,30.97,70.86,31.48,70.83,31.82,70.79,32.61,70.64,33.03,70.52,33.71,70.26,34.11,70.06,34.65,69.73,34.76,69.68,35,69.6,35.24,69.56,36.08,69.56,36.51,69.58,37.14,69.64,37.77,69.74,38.59,69.92,39.03,70.04,39.46,70.21,39.86,70.43,40.23,70.71,41.57,72,42.7,73.17,43.78,74.37,44.31,74.99,45.82,76.89,46.77,78.21,47.22,78.88,48.1,80.24,48.52,80.94,48.62,81.03,48.76,81.05,48.88,81.01,50.99,79.48,53.05,76.9,56.45,76.23,56.54,76.19,56.61,76.12,57.44,74.72,61.94,74.47,62.03,74.45,62.11,74.39,62.31,74.16,62.52,73.96,62.75,73.78,63.24,73.47,63.5,73.35,64.06,73.17,64.63,73.08,65.21,73.09,65.5,73.13,66.07,73.28,68.53,74.34,68.63,74.36,69.62,74.36,69.77,74.31,69.86,74.19,73.43,63.34,73.44,63.2,73.03,61.8,77.62,59.67,79.16,61.46,79.22,61.51,83.51,64.16,80.72,68.94,80.68,69.09,81.28,74.65,81.32,74.75,89.86,87.99,89.9,90.43,89.93,90.55,90.01,90.64,90.12,90.68,90.24,90.66,93.07,89.56,93.17,89.49,93.22,89.39,93.22,89.28,93.17,89.17,91.5,87.08,90.65,85.51,89.73,83.96,89.01,82.81,87.94,81.23,93.14,79.58,93.26,79.5,93.31,79.36,95,57.98,94.97,57.84,94.08,56.1,93.25,54.33,92.46,52.53,91.81,50.91,94.41,49.42,94.5,49.34,94.54,49.23,94.52,49.12,94.45,48.92,94.31,48.62,94.02,48.15,93.66,47.72,93.49,47.59,93.38,47.58,93.27,47.62,89.58,49.98,89.5,50.06,89.46,50.16,89.48,50.27,89.66,50.79,90.06,51.83,90.9,53.88,91.8,55.9,93,58.31,91.33,77.82,86.68,79.34,83.24,74.01,82.75,69.45,86.12,63.69,86.16,63.57,86.12,63.45,86.04,63.35,80.51,59.94,78.3,57.49,78.16,57.42,78.01,57.44,72.21,60.21,71.63,58.99,70.53,56.84,69.34,54.74,68.5,53.37,67.62,52.02,66.24,50.04,65.77,49.4,65.67,49.32,65.55,49.3,65.43,49.34,61.56,51.95,60.85,50.72,59.04,46.89,55.47,36.98,53.93,26.5,53.86,26.17,53.77,25.86,53.54,25.27,53.4,24.98,53.06,24.43,52.65,23.93,52.43,23.7,52.19,23.49,51.66,23.09,50.84,22.63,50.33,22.29,49.85,21.91,49.51,21.59,48.77,20.77,48.37,20.27,48,19.76,47.49,18.95,47.05,18.11,46.79,17.53,46.25,16.02,45.95,15.11,45.53,13.73,45.27,12.8,44.8,10.94,44.49,9.53,44.4,9.39,44.26,9.33,43.72,9.32,43.06,9.38,42.53,9.49,42.28,9.56,42.05,9.67,41.99,9.77,41.98,9.89,42.55,12.39,42.81,13.38,43.23,14.85,43.85,16.81,44.18,17.77,44.45,18.48,44.76,19.18,45.1,19.86,45.48,20.52,45.89,21.16,46.11,21.47,46.57,22.08,46.82,22.38,47.6,23.25,47.9,23.55,48.22,23.84,48.71,24.24,49.41,24.72,50.27,25.2,50.54,25.4,50.78,25.63,50.99,25.89,51.09,26.03,51.24,26.32,51.31,26.48,51.41,26.8,51.47,27.14,53.01,37.62,56.7,47.85,58.63,51.94,60.51,54.95,60.6,55.04,60.73,55.07,60.85,55.03,62.72,53.95,64.39,60.42,63.79,60.69,64,61.15,64.79,60.78,64.88,60.71,64.93,60.61,64.93,60.49,63.12,53.51,63.07,53.41,62.98,53.34,62.86,53.32,62.75,53.36,60.81,54.48,59.06,51.69,57.17,47.66,53.49,37.47,51.94,26.88,51.84,26.48,51.7,26.11,51.51,25.76,51.27,25.43,51,25.14,50.85,25.01,50.54,24.78,49.85,24.4,49.17,23.96,48.7,23.59,48.11,23.05,47.44,22.33,46.74,21.48,46.31,20.88,45.72,19.94,45.21,18.97,45.06,18.63,44.78,17.95,44.16,16.16,43.71,14.71,43.43,13.74,43.04,12.27,42.52,10.01,42.89,9.92,43.25,9.86,43.74,9.82,44.04,9.82,44.2,10.58,44.54,11.99,45.05,13.87,45.33,14.8,45.93,16.64,46.33,17.72,46.74,18.62,47.05,19.2,47.58,20.04,47.97,20.58,48.6,21.34,49.04,21.82,49.39,22.17,49.77,22.5,50.31,22.89,50.73,23.15,51.14,23.37,51.63,23.68,51.86,23.86,52.28,24.27,52.47,24.49,52.81,24.96,52.95,25.21,53.2,25.74,53.37,26.29,53.48,26.87,54.97,37.07,58.58,47.07,60.41,50.96,61.26,52.43,61.35,52.53,61.48,52.56,61.61,52.51,65.51,49.89,66.76,51.64,67.21,52.3,68.07,53.64,68.91,55,70.09,57.08,70.83,58.49,71.87,60.65,71.95,60.75,72.07,60.79,72.2,60.77,78.06,57.97,80.22,60.34,85.57,63.65,82.28,69.27,82.25,69.43,82.75,74.13,82.79,74.23,86.37,79.78,86.44,79.85,86.55,79.89,86.66,79.88,91.64,78.25,91.76,78.16,91.81,78.03,93.5,58.28,93.47,58.14,92.49,56.18,91.36,53.68,90.52,51.64,90.01,50.29,93.37,48.15,93.72,48.6,93.82,48.76,93.98,49.1,91.38,50.59,91.29,50.67,91.26,50.78,91.27,50.89,91.81,52.27,92.19,53.18,92.79,54.53,93.63,56.32,94.5,58.01,92.82,79.16,87.46,80.85,87.36,80.91,87.3,81.01,87.29,81.13,87.33,81.23,87.85,81.97,88.59,83.08,89.54,84.6,90.65,86.54,91.09,87.37,92.57,89.22,90.39,90.07,90.36,87.91,90.32,87.78,81.77,74.53,81.19,69.12,84.06,64.2,84.1,64.08,84.07,63.96,83.98,63.87,79.52,61.11,77.88,59.2,77.74,59.12,77.58,59.14,72.63,61.44,72.54,61.51,72.49,61.62,72.5,61.73,72.93,63.26,69.44,73.86,68.68,73.86,66.54,72.93,65.91,72.71,65.6,72.64,65.25,72.59,64.61,72.58,64.26,72.62,63.95,72.68,63.32,72.88,63.02,73.02,62.71,73.2,62.18,73.59,61.8,73.98,57.28,74.23,57.17,74.26,57.08,74.35,56.24,75.77,52.87,76.43,52.72,76.52,50.67,79.1,48.81,80.44,48.09,79.28,47.64,78.6,47.18,77.92,46.22,76.6,45.72,75.94,44.69,74.67,44.16,74.04,43.06,72.82,42.5,72.23,41.34,71.07,40.55,70.33,40.25,70.09,39.79,69.81,39.43,69.65,39.05,69.52,38.51,69.38,37.86,69.24,37.2,69.14,36.1,69.06,35.2,69.06,34.88,69.11,34.56,69.22,34.41,69.29,33.87,69.62,33.63,69.74,33,70,32.62,70.12,31.91,70.27,31.43,70.33,30.63,70.36,30.16,70.33,29.69,70.27,26.04,69.32,25.75,69.28,25.23,69.28,19.27,69.8,19,69.81,18.47,69.87,18.11,69.94,12.08,71.55,9.97,71.47,9.76,71.24,9.53,70.92,9.34,70.57,9.2,70.19,9.14,70.08,9.03,70.02,8.9,70.02,6.99,70.51,5.52,70.2,5.75,67.97,5.93,67.94,6.22,67.82,6.35,67.74,6.58,67.51,6.73,67.24,6.78,67.09,6.81,66.94,6.81,66.63,6.73,66.32,6.58,66.05,6.35,65.83,6.08,65.67,5.78,65.59,5.47,65.59,5.16,65.67,4.89,65.83,4.67,66.05,4.58,66.18,4.46,66.47,4.42,66.78,4.46,67.09,4.58,67.38,4.67,67.51,4.89,67.74,5.16,67.89,5.25,67.92,5,70.37,5.02,70.49,5.09,70.58,5.2,70.64,6.94,71.01]]],[[6.32,66.87,6.27,67.05,6.18,67.21,6.12,67.28,6.05,67.34,5.89,67.43,5.72,67.48,5.53,67.48,5.27,67.39,5.07,67.21,4.95,66.96,4.92,66.78,4.93,66.69,5.02,66.43,5.2,66.23,5.27,66.18,5.44,66.11,5.62,66.08,5.89,66.14,6.05,66.23,6.12,66.29,6.23,66.43,6.27,66.52,6.32,66.69],[]]]},BOSTON:{p:[[[5.47,32.57,5.52,32.71,5.56,33.03,5.52,33.34,5.45,33.52,5.87,33.85,6.61,34.33,7.34,34.71,8.34,34.65,8.66,34.65,9.06,34.71,9.47,34.84,9.92,35.07,12.59,36.86,12.7,36.9,12.99,36.89,13.09,36.91,13.2,36.95,13.37,37.05,13.53,37.2,15.16,39.85,15.26,39.95,18.22,40.94,18.33,40.99,18.49,41.1,18.61,41.22,18.68,41.31,19.65,43.09,19.68,43.19,19.69,43.34,19.79,43.75,19.98,44.14,20.16,44.37,20.36,44.57,20.47,44.65,20.72,44.8,21.19,45,21.42,45.15,21.56,45.16,21.86,45.06,22.24,44.87,22.51,44.67,22.59,44.63,22.74,44.58,22.89,44.57,23.02,44.59,23.28,44.71,23.45,44.86,23.64,44.99,23.99,45.17,25.27,45.71,26.74,46.26,27.94,46.65,29.13,47,29.71,47.14,30.44,47.28,31.03,47.35,31.7,47.39,32.91,47.43,33.96,47.44,34.97,47.71,35.03,47.74,35.31,47.79,35.51,47.78,35.69,47.74,36.09,47.57,36.34,47.5,36.74,47.44,37,47.44,37.87,47.51,38.52,47.59,39.81,47.82,40.88,48.06,41.21,48.17,41.63,48.36,41.93,48.53,43.55,49.64,44.85,50.46,45.35,50.73,46.04,51,46.58,51.14,47.13,51.23,47.5,51.25,50.48,51.25,50.86,51.3,51.02,51.34,51.17,51.38,51.47,51.5,51.67,51.63,51.86,51.83,51.98,52.04,52.26,52.65,52.5,53.06,52.86,53.58,53.06,53.83,54.6,55.51,55.34,56.29,56.66,57.55,56.77,57.68,56.92,57.89,57.07,58.2,57.18,58.6,57.2,58.85,57.23,58.96,57.35,59.15,57.44,59.23,57.6,59.3,57.71,59.32,58.03,59.31,58.22,59.34,58.33,59.37,58.56,59.48,58.76,59.63,58.9,59.78,59.16,60,59.48,60.24,59.93,60.41,60.12,60.55,60.25,60.7,60.33,60.84,60.44,61.24,60.62,61.56,60.9,61.8,61.03,61.87,61.25,61.94,61.35,62,61.44,62.07,61.53,62.19,62.09,63.59,62.13,63.59,62.24,63.48,62.5,63.31,62.69,63.23,62.84,63.19,63.06,63.16,63.89,63.16,64.01,63.15,64.17,63.1,64.31,63.01,64.51,62.77,64.69,62.63,64.9,62.54,65.06,62.51,65.7,62.5,65.92,62.56,66.1,62.67,66.36,62.58,66.61,62.58,66.78,62.64,66.92,62.73,67.08,62.88,67.23,62.93,67.39,62.92,67.54,62.86,67.69,62.84,67.79,62.85,67.99,62.92,68.18,63.07,68.32,63.11,68.41,63.11,68.89,62.91,69.3,62.81,69.73,62.78,70.14,62.83,70.28,62.82,70.35,62.78,70.46,62.57,70.55,62.46,70.7,62.35,70.91,62.28,71.05,62.27,73.49,62.38,73.76,62.33,73.9,62.27,74.07,62.23,74.29,62.23,74.43,62.26,74.68,62.39,74.76,62.47,74.91,62.57,75.04,62.61,75.22,62.62,75.36,62.59,75.51,62.59,75.82,62.66,76.04,62.79,76.53,63.31,76.7,63.41,76.95,63.48,77.2,63.52,77.68,63.53,78.17,63.46,78.52,63.35,79.45,62.84,79.56,62.74,79.68,62.53,79.85,62.38,80.07,62.29,80.26,62.28,80.41,62.31,83.51,63.27,84.34,63.34,84.41,63.36,90.8,65.85,92.76,65.91,92.98,65.96,93.17,66.05,93.21,66.04,93.37,65.85,93.49,65.77,93.65,65.71,93.85,65.71,94.84,66.09,94.66,66.55,93.78,66.21,93.7,66.22,93.59,66.37,93.44,66.48,93.31,66.53,93.19,66.55,92.95,66.51,92.83,66.44,92.73,66.41,90.65,66.33,84.26,63.84,83.39,63.76,80.23,62.78,80.12,62.8,79.91,63.1,79.75,63.24,78.83,63.76,78.42,63.91,78.01,64,77.72,64.03,77.27,64.03,76.86,63.97,76.5,63.87,76.39,63.82,76.18,63.67,75.75,63.2,75.62,63.12,75.5,63.09,75.07,63.12,74.88,63.09,74.59,62.97,74.34,62.77,74.25,62.73,74.11,62.73,73.87,62.82,73.48,62.88,71,62.77,70.94,62.79,70.88,62.85,70.77,63.06,70.67,63.16,70.52,63.26,70.42,63.3,70.28,63.33,70.1,63.33,69.89,63.29,69.47,63.29,69.13,63.36,68.98,63.41,68.66,63.56,68.42,63.61,68.29,63.61,68.09,63.57,67.95,63.51,67.78,63.4,67.75,63.36,67.69,63.34,67.6,63.38,67.39,63.43,67.18,63.43,67.04,63.4,66.9,63.35,66.76,63.27,66.57,63.09,66.51,63.07,66.43,63.08,66.28,63.15,66.08,63.17,65.85,63.11,65.74,63.03,65.66,63,65.09,63.01,64.99,63.04,64.89,63.1,64.76,63.27,64.57,63.44,64.43,63.53,64.27,63.6,64.04,63.65,63.77,63.67,62.99,63.67,62.81,63.72,62.68,63.78,62.35,64.04,62.19,64.09,62.01,64.09,61.92,64.06,61.74,63.95,61.62,63.79,61.09,62.43,61.05,62.4,60.84,62.33,60.63,62.22,60.47,62.11,60.23,61.87,60.01,61.51,59.86,61.02,59.8,60.93,59.63,60.82,59.41,60.76,59.13,60.61,58.81,60.36,58.39,59.97,58.27,59.89,58.07,59.82,57.66,59.82,57.47,59.79,57.27,59.71,57.15,59.64,56.98,59.49,56.86,59.34,56.76,59.12,56.71,58.93,56.66,58.56,56.55,58.26,56.41,58.04,56.22,57.82,54.85,56.51,52.9,54.41,52.46,53.88,52.17,53.47,51.9,53.03,51.74,52.73,51.52,52.23,51.46,52.13,51.33,52,51.25,51.95,50.89,51.82,50.45,51.75,47.28,51.74,46.68,51.67,46.29,51.59,45.89,51.48,45.5,51.34,45.13,51.18,44.59,50.89,43.12,49.95,42.47,49.52,41.84,49.07,41.49,48.85,41.13,48.68,40.84,48.57,39.91,48.35,38.87,48.15,37.82,48.01,37.18,47.95,36.78,47.94,36.44,47.99,36.12,48.09,35.93,48.18,35.71,48.25,35.43,48.29,35.3,48.29,35.01,48.25,33.92,47.94,32.9,47.93,31.67,47.89,30.99,47.85,30.21,47.75,29.45,47.6,28.85,47.44,27.79,47.13,26.57,46.73,25.38,46.29,23.79,45.63,23.32,45.38,22.92,45.08,22.8,45.08,22.32,45.4,21.92,45.57,21.59,45.66,21.41,45.66,21.22,45.61,21.1,45.55,20.9,45.41,20.66,45.33,20.19,45.07,19.91,44.83,19.66,44.55,19.47,44.25,19.32,43.92,19.22,43.57,19.19,43.28,18.26,41.58,18.17,41.49,18.02,41.4,15.17,40.46,14.93,40.33,14.82,40.23,14.74,40.12,13.14,37.52,13.07,37.45,12.94,37.39,12.6,37.39,12.39,37.32,9.58,35.45,9.28,35.3,9.04,35.22,8.62,35.15,7.31,35.21,7.19,35.19,6.5,34.84,5.96,34.52,5.33,34.07,5.16,33.92,5.1,33.98,4.96,34.06,4.68,34.18,4.52,34.22,4.21,34.22,3.91,34.13,3.63,33.98,3.41,33.76,3.26,33.48,3.21,33.34,3.16,33.03,3.21,32.71,3.26,32.57,3.41,32.3,3.52,32.18,3.63,32.07,3.91,31.92,4.05,31.87,4.36,31.83,4.68,31.87,4.82,31.92,5.1,32.07,5.21,32.18,5.32,32.3],[[5.06,33.12,5.06,32.93,5.01,32.76,4.92,32.6,4.86,32.53,4.79,32.47,4.63,32.38,4.46,32.33,4.27,32.33,4.1,32.38,4.01,32.42,3.87,32.53,3.81,32.6,3.72,32.76,3.66,33.03,3.72,33.29,3.76,33.38,3.87,33.52,4.01,33.63,4.1,33.67,4.36,33.73,4.63,33.67,4.79,33.58,4.86,33.52,4.97,33.38]]]],f:[[[0,0,100,0,100,100,0,100],[[5.52,32.71,5.47,32.57,5.32,32.3,5.21,32.18,5.1,32.07,4.82,31.92,4.68,31.87,4.36,31.83,4.05,31.87,3.91,31.92,3.63,32.07,3.52,32.18,3.41,32.3,3.26,32.57,3.21,32.71,3.16,33.03,3.21,33.34,3.26,33.48,3.41,33.76,3.63,33.98,3.91,34.13,4.21,34.22,4.52,34.22,4.68,34.18,4.96,34.06,5.1,33.98,5.16,33.92,5.33,34.07,5.96,34.52,6.5,34.84,7.19,35.19,7.31,35.21,8.62,35.15,9.04,35.22,9.28,35.3,9.58,35.45,12.39,37.32,12.6,37.39,12.94,37.39,13.07,37.45,13.14,37.52,14.74,40.12,14.82,40.23,14.93,40.33,15.17,40.46,18.02,41.4,18.17,41.49,18.26,41.58,19.19,43.28,19.22,43.57,19.32,43.92,19.47,44.25,19.66,44.55,19.91,44.83,20.19,45.07,20.66,45.33,20.9,45.41,21.1,45.55,21.22,45.61,21.41,45.66,21.59,45.66,21.92,45.57,22.32,45.4,22.8,45.08,22.92,45.08,23.32,45.38,23.79,45.63,25.38,46.29,26.57,46.73,27.79,47.13,28.85,47.44,29.45,47.6,30.21,47.75,30.99,47.85,31.67,47.89,32.9,47.93,33.92,47.94,35.01,48.25,35.3,48.29,35.43,48.29,35.71,48.25,35.93,48.18,36.12,48.09,36.44,47.99,36.78,47.94,37.18,47.95,37.82,48.01,38.87,48.15,39.91,48.35,40.84,48.57,41.13,48.68,41.49,48.85,41.84,49.07,42.47,49.52,43.12,49.95,44.59,50.89,45.13,51.18,45.5,51.34,45.89,51.48,46.29,51.59,46.68,51.67,47.28,51.74,50.45,51.75,50.89,51.82,51.25,51.95,51.33,52,51.46,52.13,51.52,52.23,51.74,52.73,51.9,53.03,52.17,53.47,52.46,53.88,52.9,54.41,54.85,56.51,56.22,57.82,56.41,58.04,56.55,58.26,56.66,58.56,56.71,58.93,56.76,59.12,56.86,59.34,56.98,59.49,57.15,59.64,57.27,59.71,57.47,59.79,57.66,59.82,58.07,59.82,58.27,59.89,58.39,59.97,58.81,60.36,59.13,60.61,59.41,60.76,59.63,60.82,59.8,60.93,59.86,61.02,60.01,61.51,60.23,61.87,60.47,62.11,60.63,62.22,60.84,62.33,61.05,62.4,61.09,62.43,61.62,63.79,61.74,63.95,61.92,64.06,62.01,64.09,62.19,64.09,62.35,64.04,62.68,63.78,62.81,63.72,62.99,63.67,63.77,63.67,64.04,63.65,64.27,63.6,64.43,63.53,64.57,63.44,64.76,63.27,64.89,63.1,64.99,63.04,65.09,63.01,65.66,63,65.74,63.03,65.85,63.11,66.08,63.17,66.28,63.15,66.43,63.08,66.51,63.07,66.57,63.09,66.76,63.27,66.9,63.35,67.04,63.4,67.18,63.43,67.39,63.43,67.6,63.38,67.69,63.34,67.75,63.36,67.78,63.4,67.95,63.51,68.09,63.57,68.29,63.61,68.42,63.61,68.66,63.56,68.98,63.41,69.13,63.36,69.47,63.29,69.89,63.29,70.1,63.33,70.28,63.33,70.42,63.3,70.52,63.26,70.67,63.16,70.77,63.06,70.88,62.85,70.94,62.79,71,62.77,73.48,62.88,73.87,62.82,74.11,62.73,74.25,62.73,74.34,62.77,74.59,62.97,74.88,63.09,75.07,63.12,75.5,63.09,75.62,63.12,75.75,63.2,76.18,63.67,76.39,63.82,76.5,63.87,76.86,63.97,77.27,64.03,77.72,64.03,78.01,64,78.42,63.91,78.83,63.76,79.75,63.24,79.91,63.1,80.12,62.8,80.23,62.78,83.39,63.76,84.26,63.84,90.65,66.33,92.73,66.41,92.83,66.44,92.95,66.51,93.19,66.55,93.31,66.53,93.44,66.48,93.59,66.37,93.7,66.22,93.78,66.21,94.66,66.55,94.84,66.09,93.85,65.71,93.65,65.71,93.49,65.77,93.37,65.85,93.21,66.04,93.17,66.05,92.98,65.96,92.76,65.91,90.8,65.85,84.41,63.36,84.34,63.34,83.51,63.27,80.41,62.31,80.26,62.28,80.07,62.29,79.85,62.38,79.68,62.53,79.56,62.74,79.45,62.84,78.52,63.35,78.17,63.46,77.68,63.53,77.2,63.52,76.95,63.48,76.7,63.41,76.53,63.31,76.04,62.79,75.82,62.66,75.51,62.59,75.36,62.59,75.22,62.62,75.04,62.61,74.91,62.57,74.76,62.47,74.68,62.39,74.43,62.26,74.29,62.23,74.07,62.23,73.9,62.27,73.76,62.33,73.49,62.38,71.05,62.27,70.91,62.28,70.7,62.35,70.55,62.46,70.46,62.57,70.35,62.78,70.28,62.82,70.14,62.83,69.73,62.78,69.3,62.81,68.89,62.91,68.41,63.11,68.32,63.11,68.18,63.07,67.99,62.92,67.79,62.85,67.69,62.84,67.54,62.86,67.39,62.92,67.23,62.93,67.08,62.88,66.92,62.73,66.78,62.64,66.61,62.58,66.36,62.58,66.1,62.67,65.92,62.56,65.7,62.5,65.06,62.51,64.9,62.54,64.69,62.63,64.51,62.77,64.31,63.01,64.17,63.1,64.01,63.15,63.89,63.16,63.06,63.16,62.84,63.19,62.69,63.23,62.5,63.31,62.24,63.48,62.13,63.59,62.09,63.59,61.53,62.19,61.44,62.07,61.35,62,61.25,61.94,61.03,61.87,60.9,61.8,60.62,61.56,60.44,61.24,60.33,60.84,60.25,60.7,60.12,60.55,59.93,60.41,59.48,60.24,59.16,60,58.9,59.78,58.76,59.63,58.56,59.48,58.33,59.37,58.22,59.34,58.03,59.31,57.71,59.32,57.6,59.3,57.44,59.23,57.35,59.15,57.23,58.96,57.2,58.85,57.18,58.6,57.07,58.2,56.92,57.89,56.77,57.68,56.66,57.55,55.34,56.29,54.6,55.51,53.06,53.83,52.86,53.58,52.5,53.06,52.26,52.65,51.98,52.04,51.86,51.83,51.67,51.63,51.47,51.5,51.17,51.38,51.02,51.34,50.86,51.3,50.48,51.25,47.5,51.25,47.13,51.23,46.58,51.14,46.04,51,45.35,50.73,44.85,50.46,43.55,49.64,41.93,48.53,41.63,48.36,41.21,48.17,40.88,48.06,39.81,47.82,38.52,47.59,37.87,47.51,37,47.44,36.74,47.44,36.34,47.5,36.09,47.57,35.69,47.74,35.51,47.78,35.31,47.79,35.03,47.74,34.97,47.71,33.96,47.44,32.91,47.43,31.7,47.39,31.03,47.35,30.44,47.28,29.71,47.14,29.13,47,27.94,46.65,26.74,46.26,25.27,45.71,23.99,45.17,23.64,44.99,23.45,44.86,23.28,44.71,23.02,44.59,22.89,44.57,22.74,44.58,22.59,44.63,22.51,44.67,22.24,44.87,21.86,45.06,21.56,45.16,21.42,45.15,21.19,45,20.72,44.8,20.47,44.65,20.36,44.57,20.16,44.37,19.98,44.14,19.79,43.75,19.69,43.34,19.68,43.19,19.65,43.09,18.68,41.31,18.61,41.22,18.49,41.1,18.33,40.99,18.22,40.94,15.26,39.95,15.16,39.85,13.53,37.2,13.37,37.05,13.2,36.95,13.09,36.91,12.99,36.89,12.7,36.9,12.59,36.86,9.92,35.07,9.47,34.84,9.06,34.71,8.66,34.65,8.34,34.65,7.34,34.71,6.61,34.33,5.87,33.85,5.45,33.52,5.52,33.34,5.56,33.03]]],[[5.06,32.93,5.06,33.12,4.97,33.38,4.86,33.52,4.79,33.58,4.63,33.67,4.36,33.73,4.1,33.67,4.01,33.63,3.87,33.52,3.76,33.38,3.72,33.29,3.66,33.03,3.72,32.76,3.81,32.6,3.87,32.53,4.01,32.42,4.1,32.38,4.27,32.33,4.46,32.33,4.63,32.38,4.79,32.47,4.86,32.53,4.92,32.6,5.01,32.76],[]]]},"NEW YORK":{p:[[[5.56,49.53,5.57,49.69,5.53,50,5.48,50.15,5.41,50.29,5.22,50.54,4.97,50.73,4.83,50.8,4.53,50.88,4.37,50.89,4.21,50.88,3.91,50.8,3.77,50.73,3.52,50.54,3.33,50.29,3.26,50.15,3.21,50,3.17,49.69,3.21,49.38,3.33,49.09,3.52,48.84,3.64,48.74,3.91,48.58,4.21,48.5,4.37,48.49,4.53,48.5,4.83,48.58,4.97,48.65,5.16,48.78,11.39,44.07,11.76,43.83,12.29,43.56,12.85,43.35,13.06,43.3,17.62,43.15,17.94,43.11,18.24,43.03,18.71,42.8,18.91,42.79,19.01,42.82,19.17,42.94,19.21,43,19.27,43.17,19.54,45.81,21.55,46.35,28.05,45.43,35.2,44.39,36.83,44.23,38.45,44.15,39.54,44.13,40.63,44.14,41.71,44.18,43.87,44.36,43.96,44.39,44.04,44.45,44.3,44.77,49.11,38.76,49.21,38.68,49.34,38.67,49.46,38.72,52.34,40.97,52.42,41.06,52.89,42.2,53.42,43.59,53.74,44.53,53.83,44.84,53.84,44.94,54.42,45.07,55.01,45.16,55.41,45.2,56,45.22,56.8,45.18,57.58,45.07,58.16,44.95,58.93,44.74,59.94,44.38,60.09,44.37,60.26,44.41,60.41,44.49,60.49,44.56,62.2,46.77,62.64,46.42,62.74,46.37,62.85,46.37,62.95,46.42,65.15,48.19,66.83,48.72,66.94,48.79,67,48.9,67,49.03,66.89,49.44,68.57,49.89,69.17,47.47,69.27,47.33,70.59,46.43,70.72,46.39,70.81,46.39,70.97,46.46,71.05,46.55,71.1,46.72,71.18,54.44,71.2,54.46,88.86,54.77,89.29,54.72,89.72,54.6,90.27,54.34,90.57,54.16,90.73,54.11,90.86,54.09,91.69,54.09,91.77,54.1,91.89,54.15,91.94,54.18,92.04,54.29,92.1,54.45,92.1,54.8,92.54,54.8,92.69,54.85,92.8,54.95,92.86,55.04,92.94,55.34,93.47,55.38,94.09,55.46,94.56,55.54,94.69,55.59,94.86,55.73,94.94,55.85,94.99,56.01,95,56.25,94.95,56.46,94.86,56.62,94.71,56.75,94.53,56.82,94.26,56.82,93.46,56.61,93.41,56.61,93.35,56.65,93.33,56.68,93.19,58.6,93.13,58.74,93.04,58.84,92.92,58.91,92.82,58.93,88.91,58.86,88.73,59.15,88.63,59.23,88.54,59.27,88.45,59.29,87.8,59.29,87.66,59.25,87.58,59.2,87.47,59.08,87.33,58.84,80.06,58.71,79.95,58.86,79.84,58.93,79.75,58.96,78.86,58.96,78.35,59.54,78.18,59.65,78.12,59.67,77.88,59.71,77.73,59.69,77.51,59.63,77.35,59.63,77.22,59.66,77.07,59.73,76.87,59.79,76.58,59.83,76.37,59.83,76.06,59.77,75.78,59.66,75.54,59.52,75.45,59.53,75.32,59.62,75.17,59.69,75.05,59.71,74.84,59.7,74.74,59.67,74.58,59.57,74.38,59.34,74.18,59.24,74.07,59.22,73.91,59.23,73.75,59.29,73.51,59.48,73.38,59.56,73.2,59.65,73.05,59.7,72.7,59.76,72.35,59.74,72.01,59.64,71.68,59.45,71.42,59.2,71.26,58.98,71,58.98,71,60.83,71.94,60.83,72.82,60.65,72.92,61.14,72.02,61.33,70.84,61.33,70.74,61.3,70.67,61.26,70.56,61.14,70.5,60.95,70.5,58.86,70.52,58.76,70.6,58.62,70.67,58.55,70.84,58.48,71.39,58.48,71.52,58.53,71.63,58.62,71.81,58.89,71.98,59.05,72.19,59.17,72.55,59.26,72.67,59.26,72.91,59.22,73.02,59.18,73.13,59.13,73.48,58.87,73.7,58.77,73.91,58.72,74.13,58.72,74.34,58.76,74.54,58.85,74.69,58.95,74.92,59.2,74.95,59.21,75.03,59.21,75.15,59.12,75.27,59.06,75.37,59.03,75.58,59.02,75.69,59.04,75.83,59.1,76.01,59.21,76.2,59.29,76.41,59.33,76.55,59.33,76.76,59.3,77.11,59.17,77.33,59.13,77.57,59.13,77.89,59.21,77.96,59.2,78.03,59.16,78.52,58.58,78.68,58.48,78.76,58.46,79.63,58.46,79.68,58.38,79.8,58.27,80,58.21,87.43,58.34,87.58,58.39,87.68,58.47,87.88,58.79,88.37,58.79,88.5,58.56,88.57,58.48,88.69,58.4,88.84,58.36,92.7,58.43,92.83,56.64,92.87,56.48,92.95,56.35,93.02,56.27,93.15,56.18,93.24,56.14,93.39,56.11,93.55,56.12,94.43,56.33,94.49,56.28,94.5,56.11,94.47,56.04,94.32,56,93.62,55.9,92.77,55.83,92.66,55.79,92.56,55.71,92.5,55.62,92.42,55.3,91.93,55.29,91.81,55.24,91.72,55.17,91.66,55.09,91.61,54.97,91.6,54.59,90.83,54.6,90.3,54.89,89.75,55.12,89.39,55.21,88.88,55.27,71.19,54.96,71.04,54.93,70.93,54.88,70.8,54.77,70.74,54.67,70.68,54.5,70.6,47.03,69.63,47.69,69.02,50.16,68.97,50.24,68.82,50.37,68.67,50.42,68.54,50.42,68.36,50.35,66.52,49.86,66.41,49.8,66.34,49.69,66.34,49.56,66.45,49.13,64.95,48.66,62.79,46.93,62.31,47.32,62.19,47.37,62.06,47.35,61.96,47.28,60.09,44.88,60.03,44.87,59.47,45.09,58.88,45.28,58.08,45.48,57.06,45.65,56.43,45.71,55.79,45.72,54.95,45.66,54.12,45.52,53.51,45.36,53.38,45.27,53.33,45.12,53.33,44.88,53.03,43.99,52.61,42.85,51.99,41.32,49.34,39.27,44.49,45.33,44.37,45.41,44.22,45.41,44.1,45.33,43.72,44.85,43.28,44.8,41.68,44.68,40.08,44.63,38.47,44.65,36.87,44.73,35.27,44.89,21.57,46.86,21.47,46.85,19.24,46.24,19.12,46.16,19.06,46.03,18.78,43.32,18.53,43.45,18.29,43.54,18.1,43.59,17.78,43.64,13.11,43.8,12.88,43.87,12.37,44.08,12.13,44.2,11.67,44.48,11.25,44.82,5.46,49.18],[[5.07,49.78,5.07,49.6,5.02,49.42,4.93,49.26,4.87,49.19,4.8,49.13,4.64,49.04,4.46,48.99,4.28,48.99,4.1,49.04,4.02,49.08,3.88,49.19,3.72,49.42,3.67,49.69,3.72,49.96,3.88,50.18,4.02,50.29,4.1,50.33,4.37,50.39,4.64,50.33,4.8,50.24,4.87,50.18,4.98,50.04]]]],f:[[[0,0,100,0,100,100,0,100],[[5.57,49.69,5.56,49.53,5.46,49.18,11.25,44.82,11.67,44.48,12.13,44.2,12.37,44.08,12.88,43.87,13.11,43.8,17.78,43.64,18.1,43.59,18.29,43.54,18.53,43.45,18.78,43.32,19.06,46.03,19.12,46.16,19.24,46.24,21.47,46.85,21.57,46.86,35.27,44.89,36.87,44.73,38.47,44.65,40.08,44.63,41.68,44.68,43.28,44.8,43.72,44.85,44.1,45.33,44.22,45.41,44.37,45.41,44.49,45.33,49.34,39.27,51.99,41.32,52.61,42.85,53.03,43.99,53.33,44.88,53.33,45.12,53.38,45.27,53.51,45.36,54.12,45.52,54.95,45.66,55.79,45.72,56.43,45.71,57.06,45.65,58.08,45.48,58.88,45.28,59.47,45.09,60.03,44.87,60.09,44.88,61.96,47.28,62.06,47.35,62.19,47.37,62.31,47.32,62.79,46.93,64.95,48.66,66.45,49.13,66.34,49.56,66.34,49.69,66.41,49.8,66.52,49.86,68.36,50.35,68.54,50.42,68.67,50.42,68.82,50.37,68.97,50.24,69.02,50.16,69.63,47.69,70.6,47.03,70.68,54.5,70.74,54.67,70.8,54.77,70.93,54.88,71.04,54.93,71.19,54.96,88.88,55.27,89.39,55.21,89.75,55.12,90.3,54.89,90.83,54.6,91.6,54.59,91.61,54.97,91.66,55.09,91.72,55.17,91.81,55.24,91.93,55.29,92.42,55.3,92.5,55.62,92.56,55.71,92.66,55.79,92.77,55.83,93.62,55.9,94.32,56,94.47,56.04,94.5,56.11,94.49,56.28,94.43,56.33,93.55,56.12,93.39,56.11,93.24,56.14,93.15,56.18,93.02,56.27,92.95,56.35,92.87,56.48,92.83,56.64,92.7,58.43,88.84,58.36,88.69,58.4,88.57,58.48,88.5,58.56,88.37,58.79,87.88,58.79,87.68,58.47,87.58,58.39,87.43,58.34,80,58.21,79.8,58.27,79.68,58.38,79.63,58.46,78.76,58.46,78.68,58.48,78.52,58.58,78.03,59.16,77.96,59.2,77.89,59.21,77.57,59.13,77.33,59.13,77.11,59.17,76.76,59.3,76.55,59.33,76.41,59.33,76.2,59.29,76.01,59.21,75.83,59.1,75.69,59.04,75.58,59.02,75.37,59.03,75.27,59.06,75.15,59.12,75.03,59.21,74.95,59.21,74.92,59.2,74.69,58.95,74.54,58.85,74.34,58.76,74.13,58.72,73.91,58.72,73.7,58.77,73.48,58.87,73.13,59.13,73.02,59.18,72.91,59.22,72.67,59.26,72.55,59.26,72.19,59.17,71.98,59.05,71.81,58.89,71.63,58.62,71.52,58.53,71.39,58.48,70.84,58.48,70.67,58.55,70.6,58.62,70.52,58.76,70.5,58.86,70.5,60.95,70.56,61.14,70.67,61.26,70.74,61.3,70.84,61.33,72.02,61.33,72.92,61.14,72.82,60.65,71.94,60.83,71,60.83,71,58.98,71.26,58.98,71.42,59.2,71.68,59.45,72.01,59.64,72.35,59.74,72.7,59.76,73.05,59.7,73.2,59.65,73.38,59.56,73.51,59.48,73.75,59.29,73.91,59.23,74.07,59.22,74.18,59.24,74.38,59.34,74.58,59.57,74.74,59.67,74.84,59.7,75.05,59.71,75.17,59.69,75.32,59.62,75.45,59.53,75.54,59.52,75.78,59.66,76.06,59.77,76.37,59.83,76.58,59.83,76.87,59.79,77.07,59.73,77.22,59.66,77.35,59.63,77.51,59.63,77.73,59.69,77.88,59.71,78.12,59.67,78.18,59.65,78.35,59.54,78.86,58.96,79.75,58.96,79.84,58.93,79.95,58.86,80.06,58.71,87.33,58.84,87.47,59.08,87.58,59.2,87.66,59.25,87.8,59.29,88.45,59.29,88.54,59.27,88.63,59.23,88.73,59.15,88.91,58.86,92.82,58.93,92.92,58.91,93.04,58.84,93.13,58.74,93.19,58.6,93.33,56.68,93.35,56.65,93.41,56.61,93.46,56.61,94.26,56.82,94.53,56.82,94.71,56.75,94.86,56.62,94.95,56.46,95,56.25,94.99,56.01,94.94,55.85,94.86,55.73,94.69,55.59,94.56,55.54,94.09,55.46,93.47,55.38,92.94,55.34,92.86,55.04,92.8,54.95,92.69,54.85,92.54,54.8,92.1,54.8,92.1,54.45,92.04,54.29,91.94,54.18,91.89,54.15,91.77,54.1,91.69,54.09,90.86,54.09,90.73,54.11,90.57,54.16,90.27,54.34,89.72,54.6,89.29,54.72,88.86,54.77,71.2,54.46,71.18,54.44,71.1,46.72,71.05,46.55,70.97,46.46,70.81,46.39,70.72,46.39,70.59,46.43,69.27,47.33,69.17,47.47,68.57,49.89,66.89,49.44,67,49.03,67,48.9,66.94,48.79,66.83,48.72,65.15,48.19,62.95,46.42,62.85,46.37,62.74,46.37,62.64,46.42,62.2,46.77,60.49,44.56,60.41,44.49,60.26,44.41,60.09,44.37,59.94,44.38,58.93,44.74,58.16,44.95,57.58,45.07,56.8,45.18,56,45.22,55.41,45.2,55.01,45.16,54.42,45.07,53.84,44.94,53.83,44.84,53.74,44.53,53.42,43.59,52.89,42.2,52.42,41.06,52.34,40.97,49.46,38.72,49.34,38.67,49.21,38.68,49.11,38.76,44.3,44.77,44.04,44.45,43.96,44.39,43.87,44.36,41.71,44.18,40.63,44.14,39.54,44.13,38.45,44.15,36.83,44.23,35.2,44.39,28.05,45.43,21.55,46.35,19.54,45.81,19.27,43.17,19.21,43,19.17,42.94,19.01,42.82,18.91,42.79,18.71,42.8,18.24,43.03,17.94,43.11,17.62,43.15,13.06,43.3,12.85,43.35,12.29,43.56,11.76,43.83,11.39,44.07,5.16,48.78,4.97,48.65,4.83,48.58,4.53,48.5,4.37,48.49,4.21,48.5,3.91,48.58,3.64,48.74,3.52,48.84,3.33,49.09,3.21,49.38,3.17,49.69,3.21,50,3.26,50.15,3.33,50.29,3.52,50.54,3.77,50.73,3.91,50.8,4.21,50.88,4.37,50.89,4.53,50.88,4.83,50.8,4.97,50.73,5.22,50.54,5.41,50.29,5.48,50.15,5.53,50]]],[[5.07,49.6,5.07,49.78,4.98,50.04,4.87,50.18,4.8,50.24,4.64,50.33,4.37,50.39,4.1,50.33,4.02,50.29,3.88,50.18,3.72,49.96,3.67,49.69,3.72,49.42,3.88,49.19,4.02,49.08,4.1,49.04,4.28,48.99,4.46,48.99,4.64,49.04,4.8,49.13,4.87,49.19,4.93,49.26,5.02,49.42],[]]]},LONDON:{p:[[[68.67,34.8,68.75,35.1,68.76,35.26,68.73,35.56,72.6,37.51,73.45,38.17,75.29,38.09,75.39,38.11,75.48,38.16,75.85,38.51,76.51,39.05,77.07,39.45,77.59,39.78,79.47,39.9,80.98,40.07,81.55,40.18,82.49,40.44,82.68,40.53,82.82,40.66,82.91,40.78,82.99,40.99,83.01,41.3,83.05,41.44,83.14,41.57,83.33,41.7,83.67,41.76,83.83,41.84,84.18,41.84,84.26,41.78,84.35,41.75,85.26,41.72,85.87,41.73,86.77,41.79,86.94,41.88,88.64,43.77,90.68,45.23,91.16,45.22,92.01,45.29,92.84,45.46,93.38,45.63,93.9,45.84,94.16,45.96,94.65,46.23,94.88,46.38,94.98,46.5,94.99,46.65,94.41,49.03,94.19,49.6,93.87,50.17,93.83,50.56,93.77,50.7,93.62,50.78,92.46,50.98,92.36,50.97,92.27,50.93,92.01,50.75,91.73,50.61,91.2,50.45,90.94,50.41,90.68,50.42,90.44,50.47,90.15,50.44,90.01,50.39,89.39,50,88.2,50,88.05,50.09,87.84,50.18,87.47,50.28,87.1,50.3,86.73,50.25,86.39,50.13,85.87,49.87,85.47,49.63,85.09,49.37,84.83,49.16,83.95,48.59,82.8,47.95,81.84,47.5,81.36,47.3,80.87,47.11,80.25,46.92,79.74,46.79,78.64,46.58,78.01,46.52,77.44,46.52,77.2,46.48,77.07,46.44,76.74,46.27,76.41,46,76.18,45.93,76.04,45.93,75.73,46.02,75.56,46.05,75.2,46.05,74.97,46,74.63,45.87,74.05,45.69,73.57,45.59,73.27,45.56,72.87,45.55,72.27,45.6,72.02,45.64,71.34,45.68,70.51,45.66,69.96,45.6,69.82,45.53,69.59,45.31,69.42,45.19,69.06,44.98,68.67,44.85,68.27,44.77,66.19,43.64,65.8,43.57,63.61,42.55,63.57,42.69,63.46,42.91,63.31,43.14,63.2,43.26,63.02,43.39,62.9,43.44,62.74,43.48,62.52,43.49,62.36,43.46,62.16,43.38,62.05,43.31,61.85,43.09,61.79,42.98,61.71,42.73,61.7,42.49,61.73,42.29,60.28,42.29,59.36,42.24,58.25,42.13,57.34,41.99,56.68,41.97,56.35,42.01,55.87,42.12,55.55,42.23,55.25,42.37,54.97,42.54,54.23,43.06,53.47,43.67,53.11,43.99,52.41,44.67,51.92,45.21,50.88,46.28,46.94,50.12,47.59,50.99,47.64,51.14,47.66,51.3,47.64,51.48,47.6,51.6,47.52,51.74,47.29,51.95,47.16,52.01,47.11,52.09,47.12,53.63,47.16,53.83,47.26,54.07,47.45,54.32,47.66,54.13,47.94,53.81,48.03,53.7,48.13,53.52,48.17,53.37,48.19,52.86,48.22,52.59,48.24,52.46,48.3,52.29,48.41,52.15,48.59,52.03,48.73,51.99,48.91,51.99,49.31,52.12,49.63,52.28,49.92,52.47,50.2,52.7,50.74,53.28,51.25,53.87,51.45,54.17,51.54,54.37,51.61,54.6,51.65,54.88,51.67,55.58,51.66,56,51.63,56.62,51.57,57.24,51.4,58.27,51.28,58.62,51.1,58.95,50.86,59.24,50.57,59.48,50.4,59.59,50.05,59.74,49.87,59.79,49.53,59.84,49.14,59.83,48.81,59.78,47.99,59.59,47.74,59.51,47.38,59.35,46.94,59.09,46.54,58.76,42.62,54.95,42.24,54.91,38.63,54.13,37.94,54.07,37.33,54.08,37.06,54.1,36.75,54.24,36.43,54.42,36.13,54.63,35.85,54.87,35.51,55.23,35.43,55.29,34.41,55.82,33.27,56.89,34.53,59.75,34.55,59.84,34.6,60.6,35.24,60.19,35.39,60.14,35.56,60.13,35.69,60.16,37.8,60.92,40.2,60.92,41.73,61.23,42.52,61.16,43.63,61.12,45.03,61.16,45.58,61.2,46.13,61.26,46.7,61.5,48.12,61.72,48.37,61.57,48.69,61.46,48.86,61.43,49.25,61.44,49.62,61.39,50.03,61.31,50.63,61.16,51.61,60.83,52.41,60.47,52.58,60.43,52.79,60.45,53.25,60.63,53.83,60.81,54.26,60.91,54.21,60.76,54.17,60.44,54.18,59.95,54.24,59.67,54.13,59.47,54.07,59.22,54.08,58.93,54.11,58.81,54.2,58.6,54.29,58.47,54.45,58.31,54.71,58.17,54.9,57.86,54.71,56.07,55.08,51.61,55.14,51.46,55.31,51.27,55.55,49.56,55.59,49.47,55.89,48.96,56.09,48.66,56.68,47.91,57.4,47.22,57.78,46.92,58.18,46.64,58.6,46.38,59.04,46.15,59.71,45.86,59.95,45.78,60.02,45.76,60.86,45.74,61.02,45.78,61.19,45.89,61.29,46.01,61.35,46.13,61.38,46.3,61.37,46.43,60.86,48.61,61.07,52.58,61.28,53.15,61.4,54.68,61.38,54.85,61.35,54.94,61.29,55.06,61.19,55.18,61.04,55.28,60.91,55.33,58.55,55.74,56.88,56.3,56.33,57.07,56.39,57.39,56.39,57.69,56.35,57.98,56.26,58.27,56.12,58.54,55.97,58.75,59.98,57.79,60.17,57.63,60.47,57.49,60.66,57.44,61.02,57.43,61.21,57.47,61.42,57.55,61.59,57.66,62.55,58.79,63.27,59.4,63.73,59.43,63.85,59.48,63.94,59.58,63.96,59.71,63.91,60.1,63.76,60.59,63.59,60.95,63.37,61.29,63.12,61.58,63.04,61.64,62.94,61.66,60.5,61.71,59.4,61.77,58.61,61.88,58.17,61.97,57.91,62.05,57.62,62.1,57.27,62.08,56.31,61.77,56.19,61.77,56.09,61.85,54.49,63.78,54.35,63.92,54.22,64.02,54.06,64.11,53.79,64.21,53.62,64.24,53.44,64.25,53.19,64.22,52.38,64.24,48.46,64.5,48.32,64.46,48.22,64.35,47.67,63.17,47.65,63.07,47.65,62.9,46.69,62.82,46.34,62.72,46.06,62.59,45.94,62.51,45.75,62.49,44.51,62.43,43.03,62.42,42.05,62.46,41.93,62.49,41.68,62.5,41.44,62.47,39.99,62.19,37.43,62.13,35.63,61.49,35.48,61.49,35.4,61.52,35.24,61.63,34.95,61.85,34.54,62.2,34.29,62.46,34.17,62.53,34.03,62.52,33.55,62.36,32.81,62.15,32.67,62.15,32.48,62.21,31.55,62.25,31.37,62.19,31.18,62.01,31.05,61.95,30.94,61.94,30.19,62.04,29.59,62.15,28.39,62.42,27.19,62.74,25.36,63.33,23.04,63.41,22.41,63.24,17.89,63.29,16.45,63.2,16.07,63.13,15.7,63.03,15.34,62.9,14.99,62.74,14.68,62.56,14.34,62.33,14.06,62.1,13.77,61.81,13.52,61.52,13.31,61.23,13.11,60.9,12.93,60.54,12.8,60.2,12.69,59.83,12.61,59.45,12.4,58.2,12.15,56.33,9.46,56.34,5.64,55.82,5.53,55.85,5.5,55.92,5.51,55.99,5.82,56.28,6.31,56.69,7.13,57.29,6.86,57.7,6.31,57.32,5.69,56.83,5.18,56.37,5.04,56.16,5.01,56.06,5,55.87,5.05,55.68,5.12,55.57,5.23,55.45,5.35,55.38,5.53,55.32,5.69,55.32,9.51,55.84,12.37,55.83,12.49,55.86,12.58,55.94,12.62,56.05,12.72,56.88,12.96,58.54,13.18,59.7,13.27,60.03,13.4,60.35,13.72,60.94,13.92,61.22,14.39,61.72,14.93,62.13,15.23,62.3,15.54,62.44,16.19,62.64,16.52,62.7,17.91,62.79,22.44,62.74,23.13,62.91,25.3,62.84,26.45,62.44,27.36,62.17,28.27,61.93,29.8,61.6,30.9,61.44,31.1,61.45,31.3,61.51,31.45,61.59,31.63,61.75,32.41,61.71,32.63,61.65,32.85,61.65,33.62,61.86,34.04,62,34.49,61.58,34.87,61.28,35.12,61.11,35.25,61.04,35.36,61.01,35.46,60.99,35.64,60.99,35.85,61.04,37.48,61.63,40.06,61.69,41.67,62,41.81,62,42.02,61.96,43.02,61.92,44.03,61.92,45.28,61.96,46.03,62.01,46.46,62.23,46.78,62.33,47.42,62.37,47.94,62.43,48.05,62.48,48.12,62.57,48.15,62.68,48.15,63.01,48.6,63.99,52.35,63.74,53.26,63.72,53.56,63.74,53.73,63.7,53.94,63.6,54.11,63.45,55.73,61.5,55.93,61.34,56.13,61.27,56.26,61.26,56.41,61.28,57.28,61.57,57.59,61.6,58.61,61.37,59.36,61.27,61.15,61.19,62.83,61.16,63.09,60.81,63.25,60.51,63.33,60.31,63.43,59.92,63.15,59.9,63,59.84,62.18,59.13,61.24,58.02,61.02,57.94,60.75,57.93,60.56,57.99,60.39,58.09,60.28,58.19,60.16,58.26,55.62,59.35,55.49,59.35,55.37,59.31,55.31,59.27,55.25,59.21,55.18,59.05,55.18,58.9,55.25,58.75,55.42,58.61,55.57,58.45,55.7,58.27,55.8,58.07,55.86,57.86,55.89,57.65,55.89,57.43,55.85,57.21,55.81,57.1,55.81,56.98,55.85,56.88,56.52,55.94,56.65,55.85,58.44,55.25,60.8,54.84,60.85,54.81,60.89,54.75,60.9,54.69,60.78,53.22,60.59,52.73,60.58,52.65,60.36,48.6,60.88,46.33,60.87,46.28,60.82,46.24,60.08,46.26,59.68,46.41,59.26,46.6,58.85,46.82,58.08,47.32,57.55,47.76,57.06,48.24,56.5,48.95,56.04,49.68,55.8,51.42,55.73,51.55,55.57,51.73,55.21,56.09,55.41,57.9,55.37,58.06,55.08,58.51,54.96,58.61,54.82,58.66,54.68,58.79,54.61,58.9,54.57,59.09,54.58,59.22,54.62,59.34,54.71,59.46,54.76,59.57,54.67,60.07,54.67,60.4,54.69,60.6,54.72,60.71,54.79,60.83,55,60.97,55.06,61.06,55.09,61.15,55.05,61.35,54.98,61.43,54.89,61.48,54.78,61.5,54.57,61.48,53.8,61.32,53.19,61.14,52.66,60.93,52.61,60.93,52.19,61.13,51.59,61.37,50.97,61.58,50.34,61.75,49.71,61.88,49.28,61.94,48.92,61.93,48.75,61.96,48.59,62.02,48.25,62.23,48.15,62.24,46.53,61.97,46.04,61.76,45.54,61.7,44.99,61.66,43.64,61.62,42.56,61.66,41.74,61.73,40.13,61.42,37.75,61.42,35.53,60.63,35.46,60.64,35.07,60.91,34.75,61.09,34.61,61.14,34.49,61.14,34.41,61.12,34.26,61.04,34.18,60.95,34.13,60.86,34.1,60.74,34.06,59.91,32.8,57.07,32.77,56.96,32.77,56.81,32.8,56.7,32.87,56.58,34.1,55.43,35.16,54.87,35.61,54.41,35.83,54.23,36.16,54,36.53,53.79,36.98,53.61,37.52,53.57,37.95,53.57,38.6,53.62,42.34,54.42,42.75,54.46,42.9,54.53,46.97,58.47,47.41,58.8,47.91,59.04,48.66,59.24,49.2,59.33,49.63,59.33,49.9,59.26,50.16,59.15,50.39,58.99,50.5,58.89,50.68,58.67,50.82,58.43,50.91,58.16,50.95,57.97,51.07,57.18,51.13,56.58,51.16,55.98,51.17,55.58,51.15,54.86,51.07,54.55,50.93,54.27,50.68,53.97,49.86,53.07,49.75,52.97,49.51,52.79,49.18,52.61,48.9,52.5,48.79,52.49,48.73,52.56,48.71,52.7,48.68,53,48.67,53.42,48.58,53.74,48.44,53.99,48.05,54.44,47.85,54.64,47.69,54.77,47.59,54.81,47.44,54.83,47.28,54.8,47.13,54.71,46.98,54.55,46.82,54.31,46.7,54.03,46.63,53.75,46.61,52.04,46.65,51.89,46.76,51.7,46.91,51.58,47.08,51.49,47.14,51.41,47.16,51.28,47.14,51.21,46.41,50.24,46.36,50.13,46.37,50.01,46.43,49.91,50.53,45.92,51.55,44.88,51.71,44.69,52.4,43.97,53.14,43.29,53.93,42.66,54.7,42.12,55.02,41.93,55.36,41.77,55.71,41.64,56.28,41.51,56.64,41.47,57.22,41.48,58.13,41.61,59.39,41.74,60.3,41.79,62,41.79,62.14,41.82,62.23,41.93,62.25,42.06,62.2,42.51,62.22,42.72,62.31,42.87,62.4,42.94,62.56,42.99,62.67,42.99,62.77,42.95,62.87,42.89,62.95,42.79,63.12,42.48,63.12,42.37,63.15,42.25,63.25,42.08,63.34,41.99,63.46,41.96,63.58,41.98,65.98,43.1,66.3,43.15,66.39,43.18,68.47,44.31,68.78,44.36,69.26,44.52,69.49,44.64,69.8,44.84,70,45,70.11,45.12,70.94,45.18,71.33,45.18,72.1,45.13,72.31,45.09,72.64,45.06,73.31,45.06,73.87,45.13,74.56,45.32,75.12,45.52,75.34,45.56,75.53,45.55,75.83,45.46,76,45.43,76.17,45.43,76.42,45.47,76.56,45.52,76.73,45.61,77.07,45.88,77.15,45.93,77.29,45.98,77.48,46.02,78.03,46.02,78.52,46.06,79.45,46.22,80.25,46.4,80.64,46.51,81.16,46.68,81.55,46.83,82.54,47.27,83.27,47.63,83.74,47.89,84.44,48.31,85.12,48.75,85.48,49.03,86.02,49.38,86.5,49.63,86.77,49.74,87.13,49.8,87.4,49.78,87.75,49.68,87.99,49.54,88.13,49.5,89.46,49.5,89.59,49.54,90.23,49.94,90.29,49.96,90.43,49.97,90.74,49.91,90.98,49.91,91.48,50,91.93,50.15,92.26,50.32,92.48,50.47,93.35,50.32,93.38,50.05,93.42,49.94,93.57,49.71,93.73,49.39,93.81,49.22,93.93,48.88,94.46,46.71,94.39,46.66,93.93,46.41,93.45,46.19,92.95,46.02,92.45,45.88,91.93,45.79,91.41,45.73,90.61,45.73,90.46,45.69,88.32,44.16,86.63,42.28,85.85,42.23,85.26,42.22,84.48,42.25,84.4,42.31,84.29,42.34,83.73,42.34,83.57,42.28,83.53,42.24,83.22,42.19,83.08,42.13,82.88,42.01,82.68,41.8,82.54,41.5,82.49,41.06,82.43,40.97,82.35,40.92,81.89,40.78,81.17,40.61,80.48,40.51,79.21,40.38,77.51,40.28,77.39,40.24,77.09,40.06,76.35,39.56,75.79,39.12,75.21,38.6,73.38,38.67,73.22,38.62,72.31,37.92,68.5,36.01,68.3,36.21,68.02,36.37,67.88,36.42,67.72,36.45,67.41,36.45,67.25,36.42,67.11,36.37,66.96,36.3,66.83,36.21,66.61,35.99,66.46,35.72,66.37,35.41,66.36,35.26,66.37,35.1,66.46,34.8,66.61,34.53,66.72,34.41,66.96,34.22,67.11,34.15,67.25,34.1,67.56,34.06,67.88,34.1,68.02,34.15,68.3,34.31,68.41,34.41,68.52,34.53],[[68.26,35.35,68.26,35.17,68.21,34.99,68.12,34.83,68.06,34.76,67.99,34.7,67.83,34.61,67.66,34.56,67.47,34.56,67.3,34.61,67.21,34.65,67.07,34.76,67.01,34.83,66.92,34.99,66.86,35.26,66.92,35.53,66.96,35.61,67.07,35.75,67.21,35.86,67.3,35.9,67.56,35.96,67.83,35.9,67.99,35.81,68.06,35.75,68.17,35.61]]]],f:[[[0,0,100,0,100,100,0,100],[[68.75,35.1,68.67,34.8,68.52,34.53,68.41,34.41,68.3,34.31,68.02,34.15,67.88,34.1,67.56,34.06,67.25,34.1,67.11,34.15,66.96,34.22,66.72,34.41,66.61,34.53,66.46,34.8,66.37,35.1,66.36,35.26,66.37,35.41,66.46,35.72,66.61,35.99,66.83,36.21,66.96,36.3,67.11,36.37,67.25,36.42,67.41,36.45,67.72,36.45,67.88,36.42,68.02,36.37,68.3,36.21,68.5,36.01,72.31,37.92,73.22,38.62,73.38,38.67,75.21,38.6,75.79,39.12,76.35,39.56,77.09,40.06,77.39,40.24,77.51,40.28,79.21,40.38,80.48,40.51,81.17,40.61,81.89,40.78,82.35,40.92,82.43,40.97,82.49,41.06,82.54,41.5,82.68,41.8,82.88,42.01,83.08,42.13,83.22,42.19,83.53,42.24,83.57,42.28,83.73,42.34,84.29,42.34,84.4,42.31,84.48,42.25,85.26,42.22,85.85,42.23,86.63,42.28,88.32,44.16,90.46,45.69,90.61,45.73,91.41,45.73,91.93,45.79,92.45,45.88,92.95,46.02,93.45,46.19,93.93,46.41,94.39,46.66,94.46,46.71,93.93,48.88,93.81,49.22,93.73,49.39,93.57,49.71,93.42,49.94,93.38,50.05,93.35,50.32,92.48,50.47,92.26,50.32,91.93,50.15,91.48,50,90.98,49.91,90.74,49.91,90.43,49.97,90.29,49.96,90.23,49.94,89.59,49.54,89.46,49.5,88.13,49.5,87.99,49.54,87.75,49.68,87.4,49.78,87.13,49.8,86.77,49.74,86.5,49.63,86.02,49.38,85.48,49.03,85.12,48.75,84.44,48.31,83.74,47.89,83.27,47.63,82.54,47.27,81.55,46.83,81.16,46.68,80.64,46.51,80.25,46.4,79.45,46.22,78.52,46.06,78.03,46.02,77.48,46.02,77.29,45.98,77.15,45.93,77.07,45.88,76.73,45.61,76.56,45.52,76.42,45.47,76.17,45.43,76,45.43,75.83,45.46,75.53,45.55,75.34,45.56,75.12,45.52,74.56,45.32,73.87,45.13,73.31,45.06,72.64,45.06,72.31,45.09,72.1,45.13,71.33,45.18,70.94,45.18,70.11,45.12,70,45,69.8,44.84,69.49,44.64,69.26,44.52,68.78,44.36,68.47,44.31,66.39,43.18,66.3,43.15,65.98,43.1,63.58,41.98,63.46,41.96,63.34,41.99,63.25,42.08,63.15,42.25,63.12,42.37,63.12,42.48,62.95,42.79,62.87,42.89,62.77,42.95,62.67,42.99,62.56,42.99,62.4,42.94,62.31,42.87,62.22,42.72,62.2,42.51,62.25,42.06,62.23,41.93,62.14,41.82,62,41.79,60.3,41.79,59.39,41.74,58.13,41.61,57.22,41.48,56.64,41.47,56.28,41.51,55.71,41.64,55.36,41.77,55.02,41.93,54.7,42.12,53.93,42.66,53.14,43.29,52.4,43.97,51.71,44.69,51.55,44.88,50.53,45.92,46.43,49.91,46.37,50.01,46.36,50.13,46.41,50.24,47.14,51.21,47.16,51.28,47.14,51.41,47.08,51.49,46.91,51.58,46.76,51.7,46.65,51.89,46.61,52.04,46.63,53.75,46.7,54.03,46.82,54.31,46.98,54.55,47.13,54.71,47.28,54.8,47.44,54.83,47.59,54.81,47.69,54.77,47.85,54.64,48.05,54.44,48.44,53.99,48.58,53.74,48.67,53.42,48.68,53,48.71,52.7,48.73,52.56,48.79,52.49,48.9,52.5,49.18,52.61,49.51,52.79,49.75,52.97,49.86,53.07,50.68,53.97,50.93,54.27,51.07,54.55,51.15,54.86,51.17,55.58,51.16,55.98,51.13,56.58,51.07,57.18,50.95,57.97,50.91,58.16,50.82,58.43,50.68,58.67,50.5,58.89,50.39,58.99,50.16,59.15,49.9,59.26,49.63,59.33,49.2,59.33,48.66,59.24,47.91,59.04,47.41,58.8,46.97,58.47,42.9,54.53,42.75,54.46,42.34,54.42,38.6,53.62,37.95,53.57,37.52,53.57,36.98,53.61,36.53,53.79,36.16,54,35.83,54.23,35.61,54.41,35.16,54.87,34.1,55.43,32.87,56.58,32.8,56.7,32.77,56.81,32.77,56.96,32.8,57.07,34.06,59.91,34.1,60.74,34.13,60.86,34.18,60.95,34.26,61.04,34.41,61.12,34.49,61.14,34.61,61.14,34.75,61.09,35.07,60.91,35.46,60.64,35.53,60.63,37.75,61.42,40.13,61.42,41.74,61.73,42.56,61.66,43.64,61.62,44.99,61.66,45.54,61.7,46.04,61.76,46.53,61.97,48.15,62.24,48.25,62.23,48.59,62.02,48.75,61.96,48.92,61.93,49.28,61.94,49.71,61.88,50.34,61.75,50.97,61.58,51.59,61.37,52.19,61.13,52.61,60.93,52.66,60.93,53.19,61.14,53.8,61.32,54.57,61.48,54.78,61.5,54.89,61.48,54.98,61.43,55.05,61.35,55.09,61.15,55.06,61.06,55,60.97,54.79,60.83,54.72,60.71,54.69,60.6,54.67,60.4,54.67,60.07,54.76,59.57,54.71,59.46,54.62,59.34,54.58,59.22,54.57,59.09,54.61,58.9,54.68,58.79,54.82,58.66,54.96,58.61,55.08,58.51,55.37,58.06,55.41,57.9,55.21,56.09,55.57,51.73,55.73,51.55,55.8,51.42,56.04,49.68,56.5,48.95,57.06,48.24,57.55,47.76,58.08,47.32,58.85,46.82,59.26,46.6,59.68,46.41,60.08,46.26,60.82,46.24,60.87,46.28,60.88,46.33,60.36,48.6,60.58,52.65,60.59,52.73,60.78,53.22,60.9,54.69,60.89,54.75,60.85,54.81,60.8,54.84,58.44,55.25,56.65,55.85,56.52,55.94,55.85,56.88,55.81,56.98,55.81,57.1,55.85,57.21,55.89,57.43,55.89,57.65,55.86,57.86,55.8,58.07,55.7,58.27,55.57,58.45,55.42,58.61,55.25,58.75,55.18,58.9,55.18,59.05,55.25,59.21,55.31,59.27,55.37,59.31,55.49,59.35,55.62,59.35,60.16,58.26,60.28,58.19,60.39,58.09,60.56,57.99,60.75,57.93,61.02,57.94,61.24,58.02,62.18,59.13,63,59.84,63.15,59.9,63.43,59.92,63.33,60.31,63.25,60.51,63.09,60.81,62.83,61.16,61.15,61.19,59.36,61.27,58.61,61.37,57.59,61.6,57.28,61.57,56.41,61.28,56.26,61.26,56.13,61.27,55.93,61.34,55.73,61.5,54.11,63.45,53.94,63.6,53.73,63.7,53.56,63.74,53.26,63.72,52.35,63.74,48.6,63.99,48.15,63.01,48.15,62.68,48.12,62.57,48.05,62.48,47.94,62.43,47.42,62.37,46.78,62.33,46.46,62.23,46.03,62.01,45.28,61.96,44.03,61.92,43.02,61.92,42.02,61.96,41.81,62,41.67,62,40.06,61.69,37.48,61.63,35.85,61.04,35.64,60.99,35.46,60.99,35.36,61.01,35.25,61.04,35.12,61.11,34.87,61.28,34.49,61.58,34.04,62,33.62,61.86,32.85,61.65,32.63,61.65,32.41,61.71,31.63,61.75,31.45,61.59,31.3,61.51,31.1,61.45,30.9,61.44,29.8,61.6,28.27,61.93,27.36,62.17,26.45,62.44,25.3,62.84,23.13,62.91,22.44,62.74,17.91,62.79,16.52,62.7,16.19,62.64,15.54,62.44,15.23,62.3,14.93,62.13,14.39,61.72,13.92,61.22,13.72,60.94,13.4,60.35,13.27,60.03,13.18,59.7,12.96,58.54,12.72,56.88,12.62,56.05,12.58,55.94,12.49,55.86,12.37,55.83,9.51,55.84,5.69,55.32,5.53,55.32,5.35,55.38,5.23,55.45,5.12,55.57,5.05,55.68,5,55.87,5.01,56.06,5.04,56.16,5.18,56.37,5.69,56.83,6.31,57.32,6.86,57.7,7.13,57.29,6.31,56.69,5.82,56.28,5.51,55.99,5.5,55.92,5.53,55.85,5.64,55.82,9.46,56.34,12.15,56.33,12.4,58.2,12.61,59.45,12.69,59.83,12.8,60.2,12.93,60.54,13.11,60.9,13.31,61.23,13.52,61.52,13.77,61.81,14.06,62.1,14.34,62.33,14.68,62.56,14.99,62.74,15.34,62.9,15.7,63.03,16.07,63.13,16.45,63.2,17.89,63.29,22.41,63.24,23.04,63.41,25.36,63.33,27.19,62.74,28.39,62.42,29.59,62.15,30.19,62.04,30.94,61.94,31.05,61.95,31.18,62.01,31.37,62.19,31.55,62.25,32.48,62.21,32.67,62.15,32.81,62.15,33.55,62.36,34.03,62.52,34.17,62.53,34.29,62.46,34.54,62.2,34.95,61.85,35.24,61.63,35.4,61.52,35.48,61.49,35.63,61.49,37.43,62.13,39.99,62.19,41.44,62.47,41.68,62.5,41.93,62.49,42.05,62.46,43.03,62.42,44.51,62.43,45.75,62.49,45.94,62.51,46.06,62.59,46.34,62.72,46.69,62.82,47.65,62.9,47.65,63.07,47.67,63.17,48.22,64.35,48.32,64.46,48.46,64.5,52.38,64.24,53.19,64.22,53.44,64.25,53.62,64.24,53.79,64.21,54.06,64.11,54.22,64.02,54.35,63.92,54.49,63.78,56.09,61.85,56.19,61.77,56.31,61.77,57.27,62.08,57.62,62.1,57.91,62.05,58.17,61.97,58.61,61.88,59.4,61.77,60.5,61.71,62.94,61.66,63.04,61.64,63.12,61.58,63.37,61.29,63.59,60.95,63.76,60.59,63.91,60.1,63.96,59.71,63.94,59.58,63.85,59.48,63.73,59.43,63.27,59.4,62.55,58.79,61.59,57.66,61.42,57.55,61.21,57.47,61.02,57.43,60.66,57.44,60.47,57.49,60.17,57.63,59.98,57.79,55.97,58.75,56.12,58.54,56.26,58.27,56.35,57.98,56.39,57.69,56.39,57.39,56.33,57.07,56.88,56.3,58.55,55.74,60.91,55.33,61.04,55.28,61.19,55.18,61.29,55.06,61.35,54.94,61.38,54.85,61.4,54.68,61.28,53.15,61.07,52.58,60.86,48.61,61.37,46.43,61.38,46.3,61.35,46.13,61.29,46.01,61.19,45.89,61.02,45.78,60.86,45.74,60.02,45.76,59.95,45.78,59.71,45.86,59.04,46.15,58.6,46.38,58.18,46.64,57.78,46.92,57.4,47.22,56.68,47.91,56.09,48.66,55.89,48.96,55.59,49.47,55.55,49.56,55.31,51.27,55.14,51.46,55.08,51.61,54.71,56.07,54.9,57.86,54.71,58.17,54.45,58.31,54.29,58.47,54.2,58.6,54.11,58.81,54.08,58.93,54.07,59.22,54.13,59.47,54.24,59.67,54.18,59.95,54.17,60.44,54.21,60.76,54.26,60.91,53.83,60.81,53.25,60.63,52.79,60.45,52.58,60.43,52.41,60.47,51.61,60.83,50.63,61.16,50.03,61.31,49.62,61.39,49.25,61.44,48.86,61.43,48.69,61.46,48.37,61.57,48.12,61.72,46.7,61.5,46.13,61.26,45.58,61.2,45.03,61.16,43.63,61.12,42.52,61.16,41.73,61.23,40.2,60.92,37.8,60.92,35.69,60.16,35.56,60.13,35.39,60.14,35.24,60.19,34.6,60.6,34.55,59.84,34.53,59.75,33.27,56.89,34.41,55.82,35.43,55.29,35.51,55.23,35.85,54.87,36.13,54.63,36.43,54.42,36.75,54.24,37.06,54.1,37.33,54.08,37.94,54.07,38.63,54.13,42.24,54.91,42.62,54.95,46.54,58.76,46.94,59.09,47.38,59.35,47.74,59.51,47.99,59.59,48.81,59.78,49.14,59.83,49.53,59.84,49.87,59.79,50.05,59.74,50.4,59.59,50.57,59.48,50.86,59.24,51.1,58.95,51.28,58.62,51.4,58.27,51.57,57.24,51.63,56.62,51.66,56,51.67,55.58,51.65,54.88,51.61,54.6,51.54,54.37,51.45,54.17,51.25,53.87,50.74,53.28,50.2,52.7,49.92,52.47,49.63,52.28,49.31,52.12,48.91,51.99,48.73,51.99,48.59,52.03,48.41,52.15,48.3,52.29,48.24,52.46,48.22,52.59,48.19,52.86,48.17,53.37,48.13,53.52,48.03,53.7,47.94,53.81,47.66,54.13,47.45,54.32,47.26,54.07,47.16,53.83,47.12,53.63,47.11,52.09,47.16,52.01,47.29,51.95,47.52,51.74,47.6,51.6,47.64,51.48,47.66,51.3,47.64,51.14,47.59,50.99,46.94,50.12,50.88,46.28,51.92,45.21,52.41,44.67,53.11,43.99,53.47,43.67,54.23,43.06,54.97,42.54,55.25,42.37,55.55,42.23,55.87,42.12,56.35,42.01,56.68,41.97,57.34,41.99,58.25,42.13,59.36,42.24,60.28,42.29,61.73,42.29,61.7,42.49,61.71,42.73,61.79,42.98,61.85,43.09,62.05,43.31,62.16,43.38,62.36,43.46,62.52,43.49,62.74,43.48,62.9,43.44,63.02,43.39,63.2,43.26,63.31,43.14,63.46,42.91,63.57,42.69,63.61,42.55,65.8,43.57,66.19,43.64,68.27,44.77,68.67,44.85,69.06,44.98,69.42,45.19,69.59,45.31,69.82,45.53,69.96,45.6,70.51,45.66,71.34,45.68,72.02,45.64,72.27,45.6,72.87,45.55,73.27,45.56,73.57,45.59,74.05,45.69,74.63,45.87,74.97,46,75.2,46.05,75.56,46.05,75.73,46.02,76.04,45.93,76.18,45.93,76.41,46,76.74,46.27,77.07,46.44,77.2,46.48,77.44,46.52,78.01,46.52,78.64,46.58,79.74,46.79,80.25,46.92,80.87,47.11,81.36,47.3,81.84,47.5,82.8,47.95,83.95,48.59,84.83,49.16,85.09,49.37,85.47,49.63,85.87,49.87,86.39,50.13,86.73,50.25,87.1,50.3,87.47,50.28,87.84,50.18,88.05,50.09,88.2,50,89.39,50,90.01,50.39,90.15,50.44,90.44,50.47,90.68,50.42,90.94,50.41,91.2,50.45,91.73,50.61,92.01,50.75,92.27,50.93,92.36,50.97,92.46,50.98,93.62,50.78,93.77,50.7,93.83,50.56,93.87,50.17,94.19,49.6,94.41,49.03,94.99,46.65,94.98,46.5,94.88,46.38,94.65,46.23,94.16,45.96,93.9,45.84,93.38,45.63,92.84,45.46,92.01,45.29,91.16,45.22,90.68,45.23,88.64,43.77,86.94,41.88,86.77,41.79,85.87,41.73,85.26,41.72,84.35,41.75,84.26,41.78,84.18,41.84,83.83,41.84,83.67,41.76,83.33,41.7,83.14,41.57,83.05,41.44,83.01,41.3,82.99,40.99,82.91,40.78,82.82,40.66,82.68,40.53,82.49,40.44,81.55,40.18,80.98,40.07,79.47,39.9,77.59,39.78,77.07,39.45,76.51,39.05,75.85,38.51,75.48,38.16,75.39,38.11,75.29,38.09,73.45,38.17,72.6,37.51,68.73,35.56,68.76,35.26]]],[[68.26,35.17,68.26,35.35,68.17,35.61,68.06,35.75,67.99,35.81,67.83,35.9,67.56,35.96,67.3,35.9,67.21,35.86,67.07,35.75,66.96,35.61,66.92,35.53,66.86,35.26,66.92,34.99,67.01,34.83,67.07,34.76,67.21,34.65,67.3,34.61,67.47,34.56,67.66,34.56,67.83,34.61,67.99,34.7,68.06,34.76,68.12,34.83,68.21,34.99],[]]]},SYDNEY:{p:[[[78.35,19.17,78.43,19.07,78.46,18.96,78.45,18.84,78.4,18.74,78.3,18.66,78.19,18.62,78.07,18.63,77.97,18.69,78.58,18.17,78.93,17.82,78.99,17.72,79.01,17.61,78.99,17.49,78.93,17.39,78.64,17.09,78.28,16.64,78.04,16.28,77.76,15.76,76.7,14.3,76.76,14.35,76.87,14.39,76.98,14.39,77.09,14.34,77.17,14.27,77.22,14.17,77.23,14.03,77.34,13.93,77.39,13.81,77.38,13.68,77.32,13.56,77.21,13.48,77.13,13.46,77.55,13.44,77.96,13.38,78.37,13.28,78.78,13.14,78.96,13.06,79.33,12.87,81.62,11.4,81.7,11.33,81.65,11.43,81.63,11.55,81.66,11.67,81.74,11.76,81.84,11.82,82.01,11.84,82.09,11.93,82.19,11.99,82.3,12,82.41,11.97,82.51,11.9,82.57,11.8,82.59,11.69,82.56,12.19,82.49,12.5,82.5,12.39,82.46,12.28,82.39,12.2,82.29,12.14,82.18,12.12,82.07,12.15,81.96,12.23,81.91,12.17,81.8,12.1,81.66,12.09,81.54,12.14,79.7,13.32,79.21,13.58,79.03,13.66,78.51,13.84,78.15,13.93,77.77,13.99,77.65,14.03,77.55,14.12,77.5,14.24,77.5,14.36,77.56,14.48,78.21,15.39,78.45,15.84,78.81,16.39,79.23,16.88,79.38,16.99,79.51,17.01,79.63,16.98,79.74,16.88,79.96,16.6,80.36,16.01,80.64,15.55,81.04,14.78,81.09,14.92,81.18,15.01,81.3,15.06,81.43,15.05,81.55,14.99,81.63,14.89,81.31,15.52,81.03,16.02,80.73,16.5,80.41,16.96,79.87,17.64,79.92,17.54,79.94,17.43,79.92,17.32,79.86,17.23,79.77,17.16,79.66,17.13,79.52,17.15,79.45,17.13,79.33,17.14,79.22,17.19,79.14,17.28,79.1,17.39,79.1,17.51,79.13,17.57,79.13,17.73,79.18,17.83,79.25,17.91,79.35,17.96,79.47,17.97,79.57,17.94,79.66,17.87,79.3,18.26],[]],[[55.55,30.54,55.48,30.65,55.77,29.92,56.11,28.98,56.72,27.08,56.99,26.12,57.23,25.15,57.38,24.69,57.69,23.53,57.89,22.59,58.08,21.41,58.14,20.93,58.22,19.97,58.24,19.44,58.26,19.3,58.32,19.15,58.7,18.78,58.77,18.77,58.83,18.81,58.85,18.85,58.84,19.12,58.73,20.48,58.51,22.12,58.32,23.15,58.04,24.31,57.86,24.91,57.85,25.02,57.88,25.14,57.95,25.23,58.05,25.29,58.17,25.31,58.33,25.27,58.23,25.31,58.14,25.41,58.09,25.53,58.1,25.7,58.16,25.82,58.26,25.89,58.38,25.92,58.48,25.92,58.41,25.95,58.31,26.05,58.26,26.13,57.7,27.9,56.91,30.12,56.9,30.24,56.93,30.36,57,30.45,57.11,30.52,57.23,30.53,57.53,30.51,58.51,30.39,59.26,30.26,59.36,30.22,59.45,30.14,59.5,30.04,59.51,29.93,59.49,29.83,59.06,28.86,59.04,28.75,59.04,28.55,59.07,28.44,59.14,28.29,59.22,28.18,59.31,28.1,60.25,27.42,60.36,27.29,60.45,27.09,61.09,18.82,61.08,18.7,61.01,18.59,60.91,18.52,60.79,18.49,60.66,18.52,60.14,18.74,60.03,18.75,59.87,18.71,59.75,18.63,59.44,18.21,59.42,18.18,59.43,18.06,59.47,18.01,59.53,17.98,65.39,15.66,65.56,15.57,65.79,15.38,65.91,15.22,66.01,15.03,66.07,14.84,66.09,14.67,66.09,14.45,65.75,12.45,65.75,12.07,65.8,11.7,65.9,11.34,66.05,11,66.63,10.12,67.21,9.3,67.83,8.51,68.71,7.48,69.17,6.99,69.91,6.25,70.18,6.02,70.48,5.8,70.79,5.61,71.11,5.45,71.46,5.3,71.79,5.19,72.15,5.1,72.51,5.04,72.87,5.01,73.25,5,73.61,5.02,73.97,5.07,74.68,5.25,75.28,5.49,75.92,5.83,76.41,6.15,77.32,6.88,77.93,7.28,78.57,7.64,79.35,8.02,80.25,8.55,80.6,8.79,81.1,9.17,81.73,9.71,81.8,9.79,81.7,9.72,81.59,9.69,81.47,9.71,81.37,9.77,81.3,9.86,81.27,9.98,81.28,10.09,81.34,10.2,81.02,9.83,80.76,9.58,80.35,9.24,79.91,8.93,78.92,8.44,77.54,7.67,76.89,7.23,76.4,6.82,76.04,6.57,75.93,6.52,75.81,6.52,75.7,6.57,75.61,6.66,75.57,6.77,75.57,6.96,75.55,7.02,74.47,8.98,74.09,9.78,73.85,10.38,73.63,11,72.6,14.55,72.61,14.44,72.58,14.33,72.51,14.24,72.42,14.18,72.3,14.16,72.19,14.18,72.1,14.24,72.04,14.31,72.46,13.25,72.64,12.7,72.9,11.77,73.05,11.11,73.22,10.56,73.45,10.03,74.01,8.95,75.19,6.8,75.27,6.73,75.42,6.66,75.5,6.57,75.54,6.45,75.53,6.33,75.47,6.22,75.37,6.14,75.07,5.99,74.71,5.84,74.34,5.73,73.99,5.65,73.61,5.59,73.22,5.57,72.81,5.58,72.43,5.62,72.07,5.69,71.68,5.8,71.31,5.94,70.97,6.1,70.65,6.28,70.33,6.5,70.03,6.74,69.14,7.61,68.38,8.45,67.84,9.11,67.18,10.03,66.88,10.51,66.72,10.73,66.47,11.2,66.37,11.46,66.26,11.86,66.19,12.38,66.21,12.71,66.44,14.26,66.44,14.6,66.38,15.02,66.31,15.26,66.24,15.41,66.11,15.6,65.88,15.83,65.61,16,61.69,17.48,61.59,17.54,61.52,17.63,61.49,17.74,61.5,17.85,61.56,17.97,61.56,18.03,60.83,27.35,60.79,27.44,60.7,27.55,59.52,28.41,59.43,28.61,59.44,28.8,59.9,29.84,59.96,29.93,60.06,29.99,60.17,30.02,60.36,29.98,61.05,29.74,62.41,29.21,64.07,28.46,65.41,27.77,65.49,27.78,65.57,27.84,65.58,27.92,65.55,27.99,65.51,28.03,65.25,28.18,64.13,28.78,62.41,29.59,60.94,30.18,59.8,30.5,59.22,30.63,58.35,30.79,57.18,30.94,56.25,31,56.1,31.04,56,31.1,56.06,31.03,56.1,30.93,56.11,30.82,56.08,30.71,56.01,30.57,55.91,30.49,55.79,30.46,55.66,30.47],[]],[[72.48,20.04,72.55,19.93,72.56,19.81,72.54,19.71,72.62,19.81,72.84,19.91,73.08,19.98,73.59,20.08,74.1,20.13,74.89,20.1,75.4,20.01,75.89,19.87,76.14,19.78,76.77,19.47,76.72,19.52,76.66,19.63,76.65,19.75,76.68,19.86,76.75,19.95,76.85,20.01,76.97,20.03,77.08,20,76.52,20.24,75.91,20.43,75.28,20.55,74.65,20.61,73.94,20.59,73.56,20.55,72.83,20.38,72.46,20.25,72.14,20.11,72.26,20.13,72.38,20.11],[]],[[71.6,16.07,71.68,16.21,71.79,16.28,71.91,16.3,72.04,16.27,72.14,16.19,72.2,16.07,72.12,16.36,72.04,16.83,72.01,17.56,72.07,18.26,72.17,18.73,72.3,19.16,72.24,19.05,72.14,18.98,72.01,18.95,71.89,18.98,71.78,19.05,71.71,19.2,71.57,19.23,71.47,19.29,71.41,19.38,71.38,19.49,71.39,19.6,71.44,19.7,71.53,19.78,71.15,19.52,70.85,19.28,70.57,19.02,70.31,18.74,69.85,18.13,69.66,17.82,69.51,17.53,69.58,17.62,69.68,17.68,69.79,17.7,69.9,17.68,70,17.62,70.06,17.53,70.1,17.41,70.24,17.67,70.49,18.05,70.89,18.52,71.08,18.68,71.21,18.7,71.33,18.67,71.44,18.58,71.49,18.47,71.5,18.34,71.43,17.65,71.43,17.24,71.48,16.65],[]],[[47.93,54,47.84,54.09,47.93,53.93,48.01,53.69,48.03,53.57,48.03,53.69,48.08,53.8,48.16,53.88,48.27,53.93,48.38,53.93,48.6,53.84,48.69,53.76,48.74,53.64,48.74,53.52,48.69,53.41,48.6,53.32,48.5,53.25,48.38,53.21,48.26,53.22,48.15,53.28,48.07,53.37,48.04,53.49,48.04,53.29,47.14,44.64,47.19,44.55,52.91,39.41,52.98,39.3,53.01,39.16,53,38.6,53.02,38.21,53.09,37.63,53.16,37.25,53.23,36.99,53.35,36.23,53.47,35.67,53.61,35.13,53.78,34.59,54.12,33.7,54.89,32.08,55.41,30.83,55.39,30.95,55.41,31.06,55.48,31.16,55.58,31.23,55.69,31.25,55.81,31.23,55.87,31.2,55.76,31.37,55.44,32.15,55.1,32.91,54.84,33.4,54.54,34.07,54.17,35.11,54.02,35.65,53.86,36.37,53.75,37.1,53.61,37.73,53.55,38.2,53.52,38.66,53.53,39.43,53.48,39.56,53.4,39.66,47.79,44.71,47.71,44.83,47.69,44.97,48.53,53.03,48.56,53.14,48.63,53.22,48.72,53.28,48.82,53.31,49.13,53.32,49.27,53.35,49.41,53.4,49.58,53.5,50.25,54.16,50.83,54.64,51.28,54.96,51.76,55.26,52.09,55.43,52.52,55.69,53.06,56.09,53.68,56.67,54.01,57.06,54.43,57.61,55.99,59.71,57.21,61.41,58.99,63.98,59.12,64.13,59.44,64.4,59.97,64.71,60.16,64.89,60.31,65.09,60.43,65.32,60.5,65.55,60.53,65.79,60.52,66.06,60.44,66.42,60.35,66.71,60.22,67.05,60.11,67.27,60.1,67.44,60.35,69.56,60.33,69.7,60.27,69.89,60.19,70.04,60.08,70.17,59.97,70.26,59.8,70.35,59.64,70.4,59.5,70.42,59.33,70.41,59.16,70.37,59.01,70.3,58.87,70.2,58.76,70.08,58.66,69.93,58.59,69.75,58.57,69.61,58.53,68.39,57.84,65.04,57.79,64.92,52.82,58.01,52.55,57.7,52.26,57.41,51.85,57.06,51.3,56.67,50.87,56.42,50.39,56.11,49.94,55.78,49.64,55.55,49.22,55.18,48.89,54.86,48.8,54.8,48.7,54.77,48.22,54.73,48.35,54.72,48.46,54.65,48.53,54.54,48.55,54.41,48.52,54.29,48.29,54,48.17,53.95,48.05,53.94],[[58.57,64.7,58.48,64.79,58.43,64.9,58.43,65.03,58.91,67.37,58.96,67.49,59.06,67.57,59.18,67.61,59.3,67.61,59.41,67.55,59.49,67.45,59.56,67.1,59.81,66.51,59.94,66.06,59.96,65.85,59.94,65.7,59.86,65.46,59.78,65.33,59.58,65.14,59.23,64.95,58.93,64.73,58.82,64.67,58.69,64.66]]],[[58.56,25.89,58.64,25.84,58.71,25.76,58.75,25.65,58.75,25.53,58.77,25.64,58.73,25.78,58.64,25.86],[]],[[58.74,25.48,58.74,25.49,58.73,25.46],[]],[[17.44,56.81,17.42,55.88,18.36,54.76,18.45,54.68,18.6,54.6,18.77,54.55,19.02,54.56,19.11,54.58,19.25,54.65,19.4,54.77,19.49,54.89,19.56,55.05,19.59,55.31,19.55,55.5,19.46,55.67,18.97,56.25,18.92,56.35,18.9,56.51,18.92,56.62,18.99,56.71,19.08,56.77,23.41,58.84,23.52,58.91,23.75,59.13,23.82,59.23,23.9,59.4,23.94,59.52,23.97,59.71,23.95,60.1,23.98,60.19,24.04,60.28,24.48,60.68,24.58,60.74,24.69,60.75,24.8,60.73,24.9,60.66,24.96,60.57,25.14,60.19,25.24,60.03,25.38,59.86,25.61,59.65,26.65,58.88,26.72,58.8,26.94,58.14,27.16,57.66,27.46,57.17,27.81,56.71,27.98,56.56,28.25,56.37,28.68,56.19,29.33,56.02,29.46,55.93,29.55,55.8,29.57,55.72,29.57,55.47,29.55,55.36,29.5,55.26,29.41,55.19,27.61,54.24,27.49,54.12,27.36,53.92,27.31,53.81,27.26,53.58,27.27,53.33,27.34,53.1,28.83,49.98,28.94,49.8,29.26,49.4,29.56,49.12,29.72,49,30.08,48.79,30.26,48.71,30.55,48.6,30.83,48.53,30.94,48.48,31.02,48.38,31.06,48.27,31.16,47.77,31.35,47.27,32.73,44.41,32.95,44.14,33.12,44.01,33.44,43.87,33.76,43.81,34.09,43.8,34.42,43.85,34.98,44.16,34.88,44.12,34.77,44.13,34.67,44.17,34.59,44.25,34.54,44.35,34.53,44.46,34.54,44.55,34.6,44.71,34.59,44.82,34.65,44.94,34.74,45.02,34.86,45.06,34.99,45.05,35.1,44.99,35.18,44.88,33.69,48.16,33.67,48.27,33.68,48.37,33.73,48.47,33.81,48.55,34.34,48.7,34.82,48.88,35.21,49.09,35.66,49.43,35.97,49.76,36.16,50.03,36.38,50.43,36.61,51.01,36.82,51.64,36.98,52.29,37.09,52.95,37.15,53.61,37.15,53.76,36.82,57.39,36.82,58.03,36.84,58.34,36.9,58.81,37.07,59.58,37.33,60.32,38.34,62.64,39.53,65.67,41.41,70.56,42.06,72.01,42.64,73.22,42.76,73.39,42.86,73.45,42.97,73.47,43.08,73.44,43.17,73.38,43.57,72.76,43.66,72.57,43.76,72.24,43.8,71.89,43.78,71.54,43.01,67.32,43.06,67.43,43.15,67.52,43.26,67.57,43.38,67.57,43.5,67.51,43.66,67.32,43.73,67.22,43.75,67.1,43.72,66.98,43.65,66.88,43.55,66.81,43.43,66.79,44.92,66.71,45.03,66.68,45.13,66.61,45.19,66.5,45.21,66.39,45.13,64.48,45.16,64.6,45.23,64.7,45.34,64.76,45.46,64.78,45.58,64.74,45.68,64.67,45.7,64.62,45.78,64.57,45.86,64.48,45.9,64.36,45.89,64.24,45.84,64.13,45.74,64.05,45.62,64.01,47.57,64.2,47.68,64.19,47.78,64.15,47.85,64.07,47.9,63.97,47.9,63.86,46.85,54.78,46.9,54.73,47.14,54.67,47.39,54.55,47.59,54.4,47.74,54.24,47.7,54.33,47.69,54.45,47.73,54.56,47.8,54.66,47.91,54.71,48.14,54.73,48.02,54.74,47.9,54.8,47.84,54.86,47.6,54.99,47.5,55.07,47.44,55.18,47.43,55.31,48.45,64.1,49.07,69.64,49.08,69.87,49.11,70.03,49.22,70.34,49.39,70.63,49.82,71.15,50.45,71.79,50.69,72.14,50.82,72.44,50.89,72.55,50.98,72.62,51.32,72.72,51.47,72.81,51.63,72.96,51.75,73.14,51.83,73.37,51.84,73.58,51.82,73.76,51.75,73.96,51.61,74.16,51.45,74.3,51.29,74.39,51.05,74.45,50.84,74.45,50.66,74.41,50.47,74.33,50.3,74.2,50.15,74,50.07,73.81,50.03,73.63,50.04,73.38,50.09,73.21,50.29,72.89,50.31,72.78,50.29,72.66,50.24,72.53,50.12,72.31,49.99,72.14,49.46,71.62,48.9,70.94,48.75,70.7,48.66,70.51,48.55,70.17,48.5,69.88,48.49,69.66,47.98,65.07,47.93,64.93,47.83,64.84,47.7,64.79,46.06,64.64,45.94,64.65,45.82,64.72,45.75,64.83,45.73,64.96,45.79,66.53,45.72,66.79,45.58,67.01,45.42,67.15,45.12,67.27,43.95,67.34,43.83,67.38,43.73,67.46,43.67,67.57,43.67,67.7,44.35,71.45,44.38,71.82,44.34,72.27,44.28,72.54,44.15,72.88,44.03,73.12,43.82,73.42,43.71,73.65,43.64,73.96,43.64,74.12,43.61,74.01,43.53,73.92,43.42,73.86,43.3,73.85,43.18,73.89,43.06,74.01,43,73.97,42.88,73.94,42.75,73.96,42.64,74.03,42.57,74.14,42.56,74.26,42.59,74.39,41.91,73.04,40.88,70.78,39,65.88,37.81,62.86,36.77,60.47,36.59,59.98,36.45,59.49,36.35,59,36.28,58.49,36.24,57.98,36.24,57.46,36.57,53.75,36.57,53.54,36.51,52.99,36.42,52.44,36.24,51.72,36.06,51.19,35.82,50.6,35.6,50.23,35.33,49.92,35.13,49.77,35,49.75,34.88,49.79,34.78,49.88,34.73,50,34.73,50.13,35.62,54.07,35.58,53.96,35.5,53.88,35.4,53.84,35.29,53.83,35.18,53.86,35.09,53.93,34.96,54.2,34.97,54.33,35.04,54.45,35.14,54.52,35.27,54.55,35.39,54.53,34.56,54.9,34.46,54.96,34.4,55.06,34.37,55.17,34.39,55.28,34.62,55.97,34.67,56.27,34.68,56.47,34.12,63.78,34.05,64.37,33.99,64.71,33.75,65.65,33.73,65.8,33.55,69.07,33.59,69.2,33.65,69.29,33.82,69.42,34.46,69.64,34.85,69.72,34.99,69.77,35.08,69.83,35.14,69.9,35.21,70.01,35.28,70.2,35.21,70.12,35.1,70.06,34.98,70.05,34.87,70.08,34.77,70.16,34.7,70.33,34.57,70.44,34.52,70.55,34.52,70.67,34.56,70.79,34.65,70.87,34.73,70.91,34.42,70.9,34.29,70.92,34.13,70.96,33.88,71.07,33.69,71.21,33.6,71.31,33.44,71.53,33.37,71.68,33.31,71.91,33.29,72.17,33.36,72.55,33.52,73.04,33.59,73.58,33.58,73.81,33.5,74.48,33.51,74.97,33.62,75.2,33.79,75.34,33.97,75.4,34.14,75.4,34.23,75.38,34.38,75.32,34.69,75.13,34.78,75.06,35.13,74.69,35.34,74.52,35.52,74.41,36.08,74.14,36.38,73.97,36.73,73.73,36.94,73.56,37.16,73.42,37.53,73.29,37.78,73.26,38.41,73.27,38.91,73.34,39.29,73.47,39.48,73.56,39.75,73.72,39.99,73.9,42.06,75.82,42.32,76.11,42.49,76.38,42.63,76.74,42.75,77.28,42.81,77.39,42.97,77.56,43.25,77.65,43.38,77.64,43.73,77.5,43.89,77.41,43.98,77.33,44.03,77.23,44.04,77.11,44.01,76.99,43.08,75.31,43.15,75.41,43.26,75.46,43.38,75.47,43.5,75.44,43.59,75.36,43.66,75.18,43.74,75.17,43.85,75.11,43.93,75.01,43.96,74.88,43.94,74.76,43.87,74.66,43.79,74.59,43.74,74.49,43.86,74.59,43.97,74.62,44.32,74.64,44.54,74.68,44.8,74.79,45.03,74.96,45.15,75.08,45.28,75.27,45.36,75.46,45.44,75.79,45.46,76.22,45.44,76.42,45.37,76.74,45.28,76.95,44.98,77.37,44.97,77.49,45,77.62,46.01,79.51,47.27,81.97,47.91,83.05,48.1,83.41,48.4,84.17,48.55,84.77,48.63,85.38,48.65,85.99,48.63,86.4,48.57,86.81,48.44,87.4,48.31,87.79,47.52,89.88,46.76,92.28,46.68,92.64,46.6,92.89,46.5,93.13,46.34,93.44,46.05,93.87,45.13,94.85,44.93,94.96,44.75,95,44.56,94.99,44.38,94.93,44.22,94.82,43.89,94.46,43.79,94.24,43.77,94.06,43.82,93.82,43.88,93.71,44.69,92.85,44.89,92.56,45.03,92.27,45.05,92.17,45.04,91.61,45.12,91.17,45.25,90.84,45.67,90,45.81,89.6,45.89,89.26,46.03,88.32,46.2,87.44,46.29,86.72,46.29,86.48,46.25,86.38,46.18,86.31,46.31,86.39,46.34,86.46,46.43,86.55,46.55,86.6,46.68,86.59,46.79,86.54,46.88,86.44,46.89,86.4,47,86.34,46.92,86.44,46.88,86.57,46.8,87.34,46.69,88.01,46.6,88.42,46.46,89.3,46.46,89.45,46.5,89.55,46.58,89.63,46.68,89.68,46.79,89.69,46.9,89.66,46.99,89.59,47.05,89.49,47.83,87.42,47.93,87.07,48.03,86.53,48.07,85.98,48.07,85.61,48.04,85.24,47.9,84.52,47.66,83.84,47.5,83.5,46.81,82.33,46.53,81.81,45.44,79.66,44.58,78.04,44.5,77.95,44.39,77.89,44.27,77.88,44.16,77.91,43.69,78.15,43.42,78.22,43.26,78.23,42.92,78.17,42.68,78.06,42.47,77.89,42.27,77.62,42.2,77.45,42.03,76.77,41.93,76.56,41.73,76.3,39.56,74.29,39.23,74.08,38.98,73.97,38.76,73.9,38.27,73.84,37.74,73.84,37.59,73.87,37.43,73.93,37.3,74.01,36.89,74.33,36.67,74.47,36.34,74.66,35.86,74.88,35.65,75.01,35.44,75.19,35.23,75.43,34.96,75.65,34.71,75.8,34.43,75.92,34.25,75.97,33.99,75.98,33.82,75.96,33.65,75.91,33.5,75.84,33.29,75.69,33.16,75.55,33.07,75.42,32.97,75.18,32.92,74.92,32.92,74.53,32.96,74.06,33.01,73.75,33.01,73.51,32.99,73.32,32.78,72.61,32.72,72.31,32.72,72.04,32.75,71.77,32.81,71.53,32.86,71.41,33.06,71.05,33.33,70.76,33.76,70.46,33.82,70.36,33.84,70.24,33.82,70.13,33.75,70.03,33.53,69.92,33.31,69.77,33.13,69.56,33.02,69.32,32.97,69.06,33.15,65.79,33.21,65.42,33.33,65.02,33.44,64.52,33.53,63.87,34.1,56.46,34.07,56.15,33.78,55.28,33.77,55.03,33.83,54.8,34,54.56,34.16,54.44,34.8,54.16,34.89,54.1,34.95,54.02,34.98,53.91,34.97,53.81,34.19,50.37,34.15,50.27,34.08,50.19,33.99,50.14,33.12,49.85,32.92,49.72,32.81,49.6,32.76,49.51,32.72,49.37,32.69,49.12,32.62,49.03,32.52,48.96,32.34,48.93,31.9,48.95,31.79,48.98,31.7,49.05,31.64,49.14,31.62,49.25,31.61,53.06,31.57,53.51,31.5,53.84,31.39,54.17,31.07,54.77,30.99,54.87,30.94,54.97,30.92,55.07,30.93,54.78,30.88,54.67,30.79,54.59,30.67,54.55,30.55,54.56,30.44,54.61,30.57,54.48,30.89,53.86,30.95,53.66,31.02,53.26,31.03,49.48,31.01,49.37,30.95,49.27,30.85,49.2,30.74,49.17,30.55,49.21,30.3,49.33,30.05,49.48,29.82,49.66,29.52,49.98,29.28,50.37,27.86,53.35,27.84,53.42,27.84,53.56,27.91,53.72,28.02,53.81,29.69,54.69,29.85,54.75,29.74,54.75,29.63,54.79,29.54,54.88,29.49,54.99,29.49,55.11,29.57,55.28,29.69,55.39,29.8,55.44,29.92,55.43,30.03,55.38,30.2,55.23,30.21,55.19,30.23,55.22,30.37,55.29,30.19,55.37,30.1,55.48,30.07,55.61,30.07,55.88,30.1,56.01,30.18,56.12,30.3,56.18,30.38,56.19,30.47,56.29,30.57,56.34,30.69,56.34,30.8,56.31,30.88,56.24,30.94,56.14,30.96,56.03,30.96,56.29,30.92,56.49,30.84,56.67,30.71,56.84,30.51,57,30.33,57.08,29.04,57.47,28.91,57.59,28.62,58.05,28.38,58.51,28.2,59,28.12,59.37,28.06,59.53,27.96,59.69,27.77,59.88,26.52,60.8,26.41,60.92,25.03,64.05,24.85,64.27,24.62,64.41,24.46,64.46,24.19,64.47,23.93,64.4,22.84,63.86,22.72,63.78,22.59,63.65,22.51,63.52,22.46,63.4,22.42,63.21,22.43,63.01,22.97,61.56,22.99,61.44,22.97,61.32,22.89,61.21,22.52,60.87,22.39,60.68,22.32,60.43,22.33,60.08,22.27,59.96,22.16,59.88,18.02,57.88,17.84,57.73,17.62,57.44,17.5,57.16,17.46,57],[[34.56,44.71,34.53,44.58,34.45,44.47,34.33,44.41,34.1,44.38,33.86,44.38,33.52,44.45,33.36,44.55,33.29,44.62,33.19,44.78,31.8,47.68,31.71,47.97,31.7,48.09,31.73,48.2,31.8,48.29,31.9,48.35,32.74,48.37,32.86,48.36,32.97,48.29,33.04,48.19,34.54,44.84]]],[[43.72,74.46,43.73,74.48,43.72,74.47],[]],[[43.27,66.8,43.14,66.84,43.05,66.92,42.99,67.04,42.98,67.16,42.96,67.04,42.99,66.94,43.03,66.88,43.1,66.83],[]],[[35.65,54.19,35.66,54.3,35.63,54.38,35.56,54.45,35.51,54.47,35.62,54.35],[]],[[35.65,54.19,35.64,54.14,35.65,54.17],[]],[[35.24,44.32,35.15,44.25,35.29,44.33,35.34,44.42,35.34,44.53,35.28,44.65,35.31,44.54,35.3,44.42],[]],[[30.92,55.08,30.94,55.46,30.91,55.34,30.86,55.27,30.91,55.19],[]]],f:[[[0,0,100,0,100,100,0,100],[[78.43,19.07,78.35,19.17,79.3,18.26,79.66,17.87,79.57,17.94,79.47,17.97,79.35,17.96,79.25,17.91,79.18,17.83,79.13,17.73,79.13,17.57,79.1,17.51,79.1,17.39,79.14,17.28,79.22,17.19,79.33,17.14,79.45,17.13,79.52,17.15,79.66,17.13,79.77,17.16,79.86,17.23,79.92,17.32,79.94,17.43,79.92,17.54,79.87,17.64,80.41,16.96,80.73,16.5,81.03,16.02,81.31,15.52,81.63,14.89,81.55,14.99,81.43,15.05,81.3,15.06,81.18,15.01,81.09,14.92,81.04,14.78,80.64,15.55,80.36,16.01,79.96,16.6,79.74,16.88,79.63,16.98,79.51,17.01,79.38,16.99,79.23,16.88,78.81,16.39,78.45,15.84,78.21,15.39,77.56,14.48,77.5,14.36,77.5,14.24,77.55,14.12,77.65,14.03,77.77,13.99,78.15,13.93,78.51,13.84,79.03,13.66,79.21,13.58,79.7,13.32,81.54,12.14,81.66,12.09,81.8,12.1,81.91,12.17,81.96,12.23,82.07,12.15,82.18,12.12,82.29,12.14,82.39,12.2,82.46,12.28,82.5,12.39,82.49,12.5,82.56,12.19,82.59,11.69,82.57,11.8,82.51,11.9,82.41,11.97,82.3,12,82.19,11.99,82.09,11.93,82.01,11.84,81.84,11.82,81.74,11.76,81.66,11.67,81.63,11.55,81.65,11.43,81.7,11.33,81.62,11.4,79.33,12.87,78.96,13.06,78.78,13.14,78.37,13.28,77.96,13.38,77.55,13.44,77.13,13.46,77.21,13.48,77.32,13.56,77.38,13.68,77.39,13.81,77.34,13.93,77.23,14.03,77.22,14.17,77.17,14.27,77.09,14.34,76.98,14.39,76.87,14.39,76.76,14.35,76.7,14.3,77.76,15.76,78.04,16.28,78.28,16.64,78.64,17.09,78.93,17.39,78.99,17.49,79.01,17.61,78.99,17.72,78.93,17.82,78.58,18.17,77.97,18.69,78.07,18.63,78.19,18.62,78.3,18.66,78.4,18.74,78.45,18.84,78.46,18.96],[55.48,30.65,55.55,30.54,55.66,30.47,55.79,30.46,55.91,30.49,56.01,30.57,56.08,30.71,56.11,30.82,56.1,30.93,56.06,31.03,56,31.1,56.1,31.04,56.25,31,57.18,30.94,58.35,30.79,59.22,30.63,59.8,30.5,60.94,30.18,62.41,29.59,64.13,28.78,65.25,28.18,65.51,28.03,65.55,27.99,65.58,27.92,65.57,27.84,65.49,27.78,65.41,27.77,64.07,28.46,62.41,29.21,61.05,29.74,60.36,29.98,60.17,30.02,60.06,29.99,59.96,29.93,59.9,29.84,59.44,28.8,59.43,28.61,59.52,28.41,60.7,27.55,60.79,27.44,60.83,27.35,61.56,18.03,61.56,17.97,61.5,17.85,61.49,17.74,61.52,17.63,61.59,17.54,61.69,17.48,65.61,16,65.88,15.83,66.11,15.6,66.24,15.41,66.31,15.26,66.38,15.02,66.44,14.6,66.44,14.26,66.21,12.71,66.19,12.38,66.26,11.86,66.37,11.46,66.47,11.2,66.72,10.73,66.88,10.51,67.18,10.03,67.84,9.11,68.38,8.45,69.14,7.61,70.03,6.74,70.33,6.5,70.65,6.28,70.97,6.1,71.31,5.94,71.68,5.8,72.07,5.69,72.43,5.62,72.81,5.58,73.22,5.57,73.61,5.59,73.99,5.65,74.34,5.73,74.71,5.84,75.07,5.99,75.37,6.14,75.47,6.22,75.53,6.33,75.54,6.45,75.5,6.57,75.42,6.66,75.27,6.73,75.19,6.8,74.01,8.95,73.45,10.03,73.22,10.56,73.05,11.11,72.9,11.77,72.64,12.7,72.46,13.25,72.04,14.31,72.1,14.24,72.19,14.18,72.3,14.16,72.42,14.18,72.51,14.24,72.58,14.33,72.61,14.44,72.6,14.55,73.63,11,73.85,10.38,74.09,9.78,74.47,8.98,75.55,7.02,75.57,6.96,75.57,6.77,75.61,6.66,75.7,6.57,75.81,6.52,75.93,6.52,76.04,6.57,76.4,6.82,76.89,7.23,77.54,7.67,78.92,8.44,79.91,8.93,80.35,9.24,80.76,9.58,81.02,9.83,81.34,10.2,81.28,10.09,81.27,9.98,81.3,9.86,81.37,9.77,81.47,9.71,81.59,9.69,81.7,9.72,81.8,9.79,81.73,9.71,81.1,9.17,80.6,8.79,80.25,8.55,79.35,8.02,78.57,7.64,77.93,7.28,77.32,6.88,76.41,6.15,75.92,5.83,75.28,5.49,74.68,5.25,73.97,5.07,73.61,5.02,73.25,5,72.87,5.01,72.51,5.04,72.15,5.1,71.79,5.19,71.46,5.3,71.11,5.45,70.79,5.61,70.48,5.8,70.18,6.02,69.91,6.25,69.17,6.99,68.71,7.48,67.83,8.51,67.21,9.3,66.63,10.12,66.05,11,65.9,11.34,65.8,11.7,65.75,12.07,65.75,12.45,66.09,14.45,66.09,14.67,66.07,14.84,66.01,15.03,65.91,15.22,65.79,15.38,65.56,15.57,65.39,15.66,59.53,17.98,59.47,18.01,59.43,18.06,59.42,18.18,59.44,18.21,59.75,18.63,59.87,18.71,60.03,18.75,60.14,18.74,60.66,18.52,60.79,18.49,60.91,18.52,61.01,18.59,61.08,18.7,61.09,18.82,60.45,27.09,60.36,27.29,60.25,27.42,59.31,28.1,59.22,28.18,59.14,28.29,59.07,28.44,59.04,28.55,59.04,28.75,59.06,28.86,59.49,29.83,59.51,29.93,59.5,30.04,59.45,30.14,59.36,30.22,59.26,30.26,58.51,30.39,57.53,30.51,57.23,30.53,57.11,30.52,57,30.45,56.93,30.36,56.9,30.24,56.91,30.12,57.7,27.9,58.26,26.13,58.31,26.05,58.41,25.95,58.48,25.92,58.38,25.92,58.26,25.89,58.16,25.82,58.1,25.7,58.09,25.53,58.14,25.41,58.23,25.31,58.33,25.27,58.17,25.31,58.05,25.29,57.95,25.23,57.88,25.14,57.85,25.02,57.86,24.91,58.04,24.31,58.32,23.15,58.51,22.12,58.73,20.48,58.84,19.12,58.85,18.85,58.83,18.81,58.77,18.77,58.7,18.78,58.32,19.15,58.26,19.3,58.24,19.44,58.22,19.97,58.14,20.93,58.08,21.41,57.89,22.59,57.69,23.53,57.38,24.69,57.23,25.15,56.99,26.12,56.72,27.08,56.11,28.98,55.77,29.92],[72.55,19.93,72.48,20.04,72.38,20.11,72.26,20.13,72.14,20.11,72.46,20.25,72.83,20.38,73.56,20.55,73.94,20.59,74.65,20.61,75.28,20.55,75.91,20.43,76.52,20.24,77.08,20,76.97,20.03,76.85,20.01,76.75,19.95,76.68,19.86,76.65,19.75,76.66,19.63,76.72,19.52,76.77,19.47,76.14,19.78,75.89,19.87,75.4,20.01,74.89,20.1,74.1,20.13,73.59,20.08,73.08,19.98,72.84,19.91,72.62,19.81,72.54,19.71,72.56,19.81],[71.68,16.21,71.6,16.07,71.48,16.65,71.43,17.24,71.43,17.65,71.5,18.34,71.49,18.47,71.44,18.58,71.33,18.67,71.21,18.7,71.08,18.68,70.89,18.52,70.49,18.05,70.24,17.67,70.1,17.41,70.06,17.53,70,17.62,69.9,17.68,69.79,17.7,69.68,17.68,69.58,17.62,69.51,17.53,69.66,17.82,69.85,18.13,70.31,18.74,70.57,19.02,70.85,19.28,71.15,19.52,71.53,19.78,71.44,19.7,71.39,19.6,71.38,19.49,71.41,19.38,71.47,19.29,71.57,19.23,71.71,19.2,71.78,19.05,71.89,18.98,72.01,18.95,72.14,18.98,72.24,19.05,72.3,19.16,72.17,18.73,72.07,18.26,72.01,17.56,72.04,16.83,72.12,16.36,72.2,16.07,72.14,16.19,72.04,16.27,71.91,16.3,71.79,16.28],[47.84,54.09,47.93,54,48.05,53.94,48.17,53.95,48.29,54,48.52,54.29,48.55,54.41,48.53,54.54,48.46,54.65,48.35,54.72,48.22,54.73,48.7,54.77,48.8,54.8,48.89,54.86,49.22,55.18,49.64,55.55,49.94,55.78,50.39,56.11,50.87,56.42,51.3,56.67,51.85,57.06,52.26,57.41,52.55,57.7,52.82,58.01,57.79,64.92,57.84,65.04,58.53,68.39,58.57,69.61,58.59,69.75,58.66,69.93,58.76,70.08,58.87,70.2,59.01,70.3,59.16,70.37,59.33,70.41,59.5,70.42,59.64,70.4,59.8,70.35,59.97,70.26,60.08,70.17,60.19,70.04,60.27,69.89,60.33,69.7,60.35,69.56,60.1,67.44,60.11,67.27,60.22,67.05,60.35,66.71,60.44,66.42,60.52,66.06,60.53,65.79,60.5,65.55,60.43,65.32,60.31,65.09,60.16,64.89,59.97,64.71,59.44,64.4,59.12,64.13,58.99,63.98,57.21,61.41,55.99,59.71,54.43,57.61,54.01,57.06,53.68,56.67,53.06,56.09,52.52,55.69,52.09,55.43,51.76,55.26,51.28,54.96,50.83,54.64,50.25,54.16,49.58,53.5,49.41,53.4,49.27,53.35,49.13,53.32,48.82,53.31,48.72,53.28,48.63,53.22,48.56,53.14,48.53,53.03,47.69,44.97,47.71,44.83,47.79,44.71,53.4,39.66,53.48,39.56,53.53,39.43,53.52,38.66,53.55,38.2,53.61,37.73,53.75,37.1,53.86,36.37,54.02,35.65,54.17,35.11,54.54,34.07,54.84,33.4,55.1,32.91,55.44,32.15,55.76,31.37,55.87,31.2,55.81,31.23,55.69,31.25,55.58,31.23,55.48,31.16,55.41,31.06,55.39,30.95,55.41,30.83,54.89,32.08,54.12,33.7,53.78,34.59,53.61,35.13,53.47,35.67,53.35,36.23,53.23,36.99,53.16,37.25,53.09,37.63,53.02,38.21,53,38.6,53.01,39.16,52.98,39.3,52.91,39.41,47.19,44.55,47.14,44.64,48.04,53.29,48.04,53.49,48.07,53.37,48.15,53.28,48.26,53.22,48.38,53.21,48.5,53.25,48.6,53.32,48.69,53.41,48.74,53.52,48.74,53.64,48.69,53.76,48.6,53.84,48.38,53.93,48.27,53.93,48.16,53.88,48.08,53.8,48.03,53.69,48.03,53.57,48.01,53.69,47.93,53.93],[58.64,25.84,58.56,25.89,58.64,25.86,58.73,25.78,58.77,25.64,58.75,25.53,58.75,25.65,58.71,25.76],[58.74,25.49,58.74,25.48,58.73,25.46],[17.42,55.88,17.44,56.81,17.46,57,17.5,57.16,17.62,57.44,17.84,57.73,18.02,57.88,22.16,59.88,22.27,59.96,22.33,60.08,22.32,60.43,22.39,60.68,22.52,60.87,22.89,61.21,22.97,61.32,22.99,61.44,22.97,61.56,22.43,63.01,22.42,63.21,22.46,63.4,22.51,63.52,22.59,63.65,22.72,63.78,22.84,63.86,23.93,64.4,24.19,64.47,24.46,64.46,24.62,64.41,24.85,64.27,25.03,64.05,26.41,60.92,26.52,60.8,27.77,59.88,27.96,59.69,28.06,59.53,28.12,59.37,28.2,59,28.38,58.51,28.62,58.05,28.91,57.59,29.04,57.47,30.33,57.08,30.51,57,30.71,56.84,30.84,56.67,30.92,56.49,30.96,56.29,30.96,56.03,30.94,56.14,30.88,56.24,30.8,56.31,30.69,56.34,30.57,56.34,30.47,56.29,30.38,56.19,30.3,56.18,30.18,56.12,30.1,56.01,30.07,55.88,30.07,55.61,30.1,55.48,30.19,55.37,30.37,55.29,30.23,55.22,30.21,55.19,30.2,55.23,30.03,55.38,29.92,55.43,29.8,55.44,29.69,55.39,29.57,55.28,29.49,55.11,29.49,54.99,29.54,54.88,29.63,54.79,29.74,54.75,29.85,54.75,29.69,54.69,28.02,53.81,27.91,53.72,27.84,53.56,27.84,53.42,27.86,53.35,29.28,50.37,29.52,49.98,29.82,49.66,30.05,49.48,30.3,49.33,30.55,49.21,30.74,49.17,30.85,49.2,30.95,49.27,31.01,49.37,31.03,49.48,31.02,53.26,30.95,53.66,30.89,53.86,30.57,54.48,30.44,54.61,30.55,54.56,30.67,54.55,30.79,54.59,30.88,54.67,30.93,54.78,30.92,55.07,30.94,54.97,30.99,54.87,31.07,54.77,31.39,54.17,31.5,53.84,31.57,53.51,31.61,53.06,31.62,49.25,31.64,49.14,31.7,49.05,31.79,48.98,31.9,48.95,32.34,48.93,32.52,48.96,32.62,49.03,32.69,49.12,32.72,49.37,32.76,49.51,32.81,49.6,32.92,49.72,33.12,49.85,33.99,50.14,34.08,50.19,34.15,50.27,34.19,50.37,34.97,53.81,34.98,53.91,34.95,54.02,34.89,54.1,34.8,54.16,34.16,54.44,34,54.56,33.83,54.8,33.77,55.03,33.78,55.28,34.07,56.15,34.1,56.46,33.53,63.87,33.44,64.52,33.33,65.02,33.21,65.42,33.15,65.79,32.97,69.06,33.02,69.32,33.13,69.56,33.31,69.77,33.53,69.92,33.75,70.03,33.82,70.13,33.84,70.24,33.82,70.36,33.76,70.46,33.33,70.76,33.06,71.05,32.86,71.41,32.81,71.53,32.75,71.77,32.72,72.04,32.72,72.31,32.78,72.61,32.99,73.32,33.01,73.51,33.01,73.75,32.96,74.06,32.92,74.53,32.92,74.92,32.97,75.18,33.07,75.42,33.16,75.55,33.29,75.69,33.5,75.84,33.65,75.91,33.82,75.96,33.99,75.98,34.25,75.97,34.43,75.92,34.71,75.8,34.96,75.65,35.23,75.43,35.44,75.19,35.65,75.01,35.86,74.88,36.34,74.66,36.67,74.47,36.89,74.33,37.3,74.01,37.43,73.93,37.59,73.87,37.74,73.84,38.27,73.84,38.76,73.9,38.98,73.97,39.23,74.08,39.56,74.29,41.73,76.3,41.93,76.56,42.03,76.77,42.2,77.45,42.27,77.62,42.47,77.89,42.68,78.06,42.92,78.17,43.26,78.23,43.42,78.22,43.69,78.15,44.16,77.91,44.27,77.88,44.39,77.89,44.5,77.95,44.58,78.04,45.44,79.66,46.53,81.81,46.81,82.33,47.5,83.5,47.66,83.84,47.9,84.52,48.04,85.24,48.07,85.61,48.07,85.98,48.03,86.53,47.93,87.07,47.83,87.42,47.05,89.49,46.99,89.59,46.9,89.66,46.79,89.69,46.68,89.68,46.58,89.63,46.5,89.55,46.46,89.45,46.46,89.3,46.6,88.42,46.69,88.01,46.8,87.34,46.88,86.57,46.92,86.44,47,86.34,46.89,86.4,46.88,86.44,46.79,86.54,46.68,86.59,46.55,86.6,46.43,86.55,46.34,86.46,46.31,86.39,46.18,86.31,46.25,86.38,46.29,86.48,46.29,86.72,46.2,87.44,46.03,88.32,45.89,89.26,45.81,89.6,45.67,90,45.25,90.84,45.12,91.17,45.04,91.61,45.05,92.17,45.03,92.27,44.89,92.56,44.69,92.85,43.88,93.71,43.82,93.82,43.77,94.06,43.79,94.24,43.89,94.46,44.22,94.82,44.38,94.93,44.56,94.99,44.75,95,44.93,94.96,45.13,94.85,46.05,93.87,46.34,93.44,46.5,93.13,46.6,92.89,46.68,92.64,46.76,92.28,47.52,89.88,48.31,87.79,48.44,87.4,48.57,86.81,48.63,86.4,48.65,85.99,48.63,85.38,48.55,84.77,48.4,84.17,48.1,83.41,47.91,83.05,47.27,81.97,46.01,79.51,45,77.62,44.97,77.49,44.98,77.37,45.28,76.95,45.37,76.74,45.44,76.42,45.46,76.22,45.44,75.79,45.36,75.46,45.28,75.27,45.15,75.08,45.03,74.96,44.8,74.79,44.54,74.68,44.32,74.64,43.97,74.62,43.86,74.59,43.74,74.49,43.79,74.59,43.87,74.66,43.94,74.76,43.96,74.88,43.93,75.01,43.85,75.11,43.74,75.17,43.66,75.18,43.59,75.36,43.5,75.44,43.38,75.47,43.26,75.46,43.15,75.41,43.08,75.31,44.01,76.99,44.04,77.11,44.03,77.23,43.98,77.33,43.89,77.41,43.73,77.5,43.38,77.64,43.25,77.65,42.97,77.56,42.81,77.39,42.75,77.28,42.63,76.74,42.49,76.38,42.32,76.11,42.06,75.82,39.99,73.9,39.75,73.72,39.48,73.56,39.29,73.47,38.91,73.34,38.41,73.27,37.78,73.26,37.53,73.29,37.16,73.42,36.94,73.56,36.73,73.73,36.38,73.97,36.08,74.14,35.52,74.41,35.34,74.52,35.13,74.69,34.78,75.06,34.69,75.13,34.38,75.32,34.23,75.38,34.14,75.4,33.97,75.4,33.79,75.34,33.62,75.2,33.51,74.97,33.5,74.48,33.58,73.81,33.59,73.58,33.52,73.04,33.36,72.55,33.29,72.17,33.31,71.91,33.37,71.68,33.44,71.53,33.6,71.31,33.69,71.21,33.88,71.07,34.13,70.96,34.29,70.92,34.42,70.9,34.73,70.91,34.65,70.87,34.56,70.79,34.52,70.67,34.52,70.55,34.57,70.44,34.7,70.33,34.77,70.16,34.87,70.08,34.98,70.05,35.1,70.06,35.21,70.12,35.28,70.2,35.21,70.01,35.14,69.9,35.08,69.83,34.99,69.77,34.85,69.72,34.46,69.64,33.82,69.42,33.65,69.29,33.59,69.2,33.55,69.07,33.73,65.8,33.75,65.65,33.99,64.71,34.05,64.37,34.12,63.78,34.68,56.47,34.67,56.27,34.62,55.97,34.39,55.28,34.37,55.17,34.4,55.06,34.46,54.96,34.56,54.9,35.39,54.53,35.27,54.55,35.14,54.52,35.04,54.45,34.97,54.33,34.96,54.2,35.09,53.93,35.18,53.86,35.29,53.83,35.4,53.84,35.5,53.88,35.58,53.96,35.62,54.07,34.73,50.13,34.73,50,34.78,49.88,34.88,49.79,35,49.75,35.13,49.77,35.33,49.92,35.6,50.23,35.82,50.6,36.06,51.19,36.24,51.72,36.42,52.44,36.51,52.99,36.57,53.54,36.57,53.75,36.24,57.46,36.24,57.98,36.28,58.49,36.35,59,36.45,59.49,36.59,59.98,36.77,60.47,37.81,62.86,39,65.88,40.88,70.78,41.91,73.04,42.59,74.39,42.56,74.26,42.57,74.14,42.64,74.03,42.75,73.96,42.88,73.94,43,73.97,43.06,74.01,43.18,73.89,43.3,73.85,43.42,73.86,43.53,73.92,43.61,74.01,43.64,74.12,43.64,73.96,43.71,73.65,43.82,73.42,44.03,73.12,44.15,72.88,44.28,72.54,44.34,72.27,44.38,71.82,44.35,71.45,43.67,67.7,43.67,67.57,43.73,67.46,43.83,67.38,43.95,67.34,45.12,67.27,45.42,67.15,45.58,67.01,45.72,66.79,45.79,66.53,45.73,64.96,45.75,64.83,45.82,64.72,45.94,64.65,46.06,64.64,47.7,64.79,47.83,64.84,47.93,64.93,47.98,65.07,48.49,69.66,48.5,69.88,48.55,70.17,48.66,70.51,48.75,70.7,48.9,70.94,49.46,71.62,49.99,72.14,50.12,72.31,50.24,72.53,50.29,72.66,50.31,72.78,50.29,72.89,50.09,73.21,50.04,73.38,50.03,73.63,50.07,73.81,50.15,74,50.3,74.2,50.47,74.33,50.66,74.41,50.84,74.45,51.05,74.45,51.29,74.39,51.45,74.3,51.61,74.16,51.75,73.96,51.82,73.76,51.84,73.58,51.83,73.37,51.75,73.14,51.63,72.96,51.47,72.81,51.32,72.72,50.98,72.62,50.89,72.55,50.82,72.44,50.69,72.14,50.45,71.79,49.82,71.15,49.39,70.63,49.22,70.34,49.11,70.03,49.08,69.87,49.07,69.64,48.45,64.1,47.43,55.31,47.44,55.18,47.5,55.07,47.6,54.99,47.84,54.86,47.9,54.8,48.02,54.74,48.14,54.73,47.91,54.71,47.8,54.66,47.73,54.56,47.69,54.45,47.7,54.33,47.74,54.24,47.59,54.4,47.39,54.55,47.14,54.67,46.9,54.73,46.85,54.78,47.9,63.86,47.9,63.97,47.85,64.07,47.78,64.15,47.68,64.19,47.57,64.2,45.62,64.01,45.74,64.05,45.84,64.13,45.89,64.24,45.9,64.36,45.86,64.48,45.78,64.57,45.7,64.62,45.68,64.67,45.58,64.74,45.46,64.78,45.34,64.76,45.23,64.7,45.16,64.6,45.13,64.48,45.21,66.39,45.19,66.5,45.13,66.61,45.03,66.68,44.92,66.71,43.43,66.79,43.55,66.81,43.65,66.88,43.72,66.98,43.75,67.1,43.73,67.22,43.66,67.32,43.5,67.51,43.38,67.57,43.26,67.57,43.15,67.52,43.06,67.43,43.01,67.32,43.78,71.54,43.8,71.89,43.76,72.24,43.66,72.57,43.57,72.76,43.17,73.38,43.08,73.44,42.97,73.47,42.86,73.45,42.76,73.39,42.64,73.22,42.06,72.01,41.41,70.56,39.53,65.67,38.34,62.64,37.33,60.32,37.07,59.58,36.9,58.81,36.84,58.34,36.82,58.03,36.82,57.39,37.15,53.76,37.15,53.61,37.09,52.95,36.98,52.29,36.82,51.64,36.61,51.01,36.38,50.43,36.16,50.03,35.97,49.76,35.66,49.43,35.21,49.09,34.82,48.88,34.34,48.7,33.81,48.55,33.73,48.47,33.68,48.37,33.67,48.27,33.69,48.16,35.18,44.88,35.1,44.99,34.99,45.05,34.86,45.06,34.74,45.02,34.65,44.94,34.59,44.82,34.6,44.71,34.54,44.55,34.53,44.46,34.54,44.35,34.59,44.25,34.67,44.17,34.77,44.13,34.88,44.12,34.98,44.16,34.42,43.85,34.09,43.8,33.76,43.81,33.44,43.87,33.12,44.01,32.95,44.14,32.73,44.41,31.35,47.27,31.16,47.77,31.06,48.27,31.02,48.38,30.94,48.48,30.83,48.53,30.55,48.6,30.26,48.71,30.08,48.79,29.72,49,29.56,49.12,29.26,49.4,28.94,49.8,28.83,49.98,27.34,53.1,27.27,53.33,27.26,53.58,27.31,53.81,27.36,53.92,27.49,54.12,27.61,54.24,29.41,55.19,29.5,55.26,29.55,55.36,29.57,55.47,29.57,55.72,29.55,55.8,29.46,55.93,29.33,56.02,28.68,56.19,28.25,56.37,27.98,56.56,27.81,56.71,27.46,57.17,27.16,57.66,26.94,58.14,26.72,58.8,26.65,58.88,25.61,59.65,25.38,59.86,25.24,60.03,25.14,60.19,24.96,60.57,24.9,60.66,24.8,60.73,24.69,60.75,24.58,60.74,24.48,60.68,24.04,60.28,23.98,60.19,23.95,60.1,23.97,59.71,23.94,59.52,23.9,59.4,23.82,59.23,23.75,59.13,23.52,58.91,23.41,58.84,19.08,56.77,18.99,56.71,18.92,56.62,18.9,56.51,18.92,56.35,18.97,56.25,19.46,55.67,19.55,55.5,19.59,55.31,19.56,55.05,19.49,54.89,19.4,54.77,19.25,54.65,19.11,54.58,19.02,54.56,18.77,54.55,18.6,54.6,18.45,54.68,18.36,54.76],[43.73,74.48,43.72,74.46,43.72,74.47],[43.14,66.84,43.27,66.8,43.1,66.83,43.03,66.88,42.99,66.94,42.96,67.04,42.98,67.16,42.99,67.04,43.05,66.92],[35.66,54.3,35.65,54.19,35.62,54.35,35.51,54.47,35.56,54.45,35.63,54.38],[35.64,54.14,35.65,54.19,35.65,54.17],[35.15,44.25,35.24,44.32,35.3,44.42,35.31,44.54,35.28,44.65,35.34,44.53,35.34,44.42,35.29,44.33],[30.94,55.46,30.92,55.08,30.91,55.19,30.86,55.27,30.91,55.34]]],[[58.48,64.79,58.57,64.7,58.69,64.66,58.82,64.67,58.93,64.73,59.23,64.95,59.58,65.14,59.78,65.33,59.86,65.46,59.94,65.7,59.96,65.85,59.94,66.06,59.81,66.51,59.56,67.1,59.49,67.45,59.41,67.55,59.3,67.61,59.18,67.61,59.06,67.57,58.96,67.49,58.91,67.37,58.43,65.03,58.43,64.9],[]],[[34.53,44.58,34.56,44.71,34.54,44.84,33.04,48.19,32.97,48.29,32.86,48.36,32.74,48.37,31.9,48.35,31.8,48.29,31.73,48.2,31.7,48.09,31.71,47.97,31.8,47.68,33.19,44.78,33.29,44.62,33.36,44.55,33.52,44.45,33.86,44.38,34.1,44.38,34.33,44.41,34.45,44.47],[]]]}}});var t4=vf(()=>{ml();uf();au();hf();ff();var Y1=(()=>{try{return new URL(".",document.currentScript.src).href}catch{return"./"}})(),Ln="Sin definir",Tn=[{id:"TAPA",nombre:"Tapa",sub:"Tapa superior grabada",spec:"95,9 \xD7 95,9 \xD7 3 mm",overview:"Lleva tu nombre, marat\xF3n, a\xF1o y tiempo.",specs:[["Medidas","95,9 \xD7 95,9 \xD7 3 mm"],["Material","Aluminio 6061 \xB7 CNC"],["Grabado","0,5 mm \xB7 letra \u22484 mm"]],proc:"tapa",rot:90,at:[50,50,97],off:228,mat:"alu"},{id:"CUERPO",nombre:"Cuerpo",sub:"Cubo hueco",spec:"Aluminio 6061",overview:"100 \xD7 100 \xD7 100 mm. Recorrido delante, MAJOR SERIES detr\xE1s.",specs:[["Medidas","100 \xD7 100 \xD7 100 mm"],["Cara frontal","Recorrido"],["Cara trasera","MAJOR SERIES"]],file:"cuerpo",rot:0,at:[50,50,0],off:186,mat:"alu"},{id:"MEDALLA",nombre:"Medalla",sub:"No incluida",spec:"la tuya",overview:"La tuya. No incluida.",specs:[["Incluida","No, es la tuya"],["Medida m\xE1x.",Ln],["Hueco de la U","5,4 mm"]],proc:"medalla",rot:0,at:[50,50,15],off:78,mat:"alu"},{id:"TORNILLO",nombre:"Tornillo",sub:"Prisionero de punta plana",spec:"agujero \xD86,35 mm",overview:"Fija la medalla a la pieza U.",specs:[["Agujero","\xD86,35 mm (plano)"],["Punta","Plana"],["M\xE9trica / largo",Ln]],proc:"tornillo",rot:0,at:[50,50,20],off:62,mat:"acero"},{id:"IMAN_U",nombre:"Im\xE1n de la U",sub:"Im\xE1n dentro del canal de la U",spec:Ln,overview:"Une la pieza U a la base.",specs:[["Medidas",Ln],["Tipo",Ln],["Fuerza",Ln]],proc:"imanU",rot:90,at:[50,50,12],off:55,mat:"acero"},{id:"U",nombre:"Pieza U",sub:"Soporte de la medalla",spec:"30 \xD7 7,4 \xD7 14 mm",overview:"Sostiene la medalla de pie.",specs:[["Medidas","30 \xD7 7,4 \xD7 14 mm"],["Acabado","Negro mate"],["Material",Ln]],file:"pieza-u",dedup:!0,rot:90,at:[50,50,11],off:36,mat:"negro"},{id:"BASE",nombre:"Base",sub:"Base negra \xB7 cara lisa arriba",spec:"93,7 \xD7 93,7 \xD7 15,1 mm",overview:"Cierra el cubo por abajo.",specs:[["Medidas","93,7 \xD7 93,7 \xD7 15,1 mm"],["Acabado","Negro mate"],["Material",Ln]],file:"base",rot:90,at:[50,50,-4.1],off:22,mat:"negro"},{id:"IMAN_BASE",nombre:"Im\xE1n de la base",sub:"En la ranura central de la base",spec:"ranura 30,4 \xD7 5,4 \xD7 13",overview:"Atrae al im\xE1n de la U.",specs:[["Ranura","30,4 \xD7 5,4 \xD7 13 mm"],["Im\xE1n",Ln],["Fuerza",Ln]],proc:"imanBase",rot:90,at:[50,50,-4],off:2,mat:"acero"},{id:"GOMAS",nombre:"Gomas",sub:"4 gomas antideslizantes",spec:"4 \xD7 \xD817 mm",overview:"Cuatro apoyos antideslizantes.",specs:[["Alojamiento","4 \xD7 \xD817 mm"],["Grosor",Ln],["Material",Ln]],proc:"gomas",rot:0,at:[50,50,-5.1],off:0,mat:"goma"}],cs=new L(50,50,50),pf=i=>String(i).padStart(2,"0"),K1=i=>i.toLocaleUpperCase("es");function Z1(i){let e=i.attributes.position,t=i.index?i.index.array:null,n=(t?t.length:e.count)/3,s=new Set,r=[],a=l=>Math.round(l*1e3),o=l=>a(e.getX(l))+","+a(e.getY(l))+","+a(e.getZ(l));for(let l=0;l<n;l++){let c=t?t[3*l]:3*l,u=t?t[3*l+1]:3*l+1,h=t?t[3*l+2]:3*l+2,d=[o(c),o(u),o(h)].sort().join("|");s.has(d)||(s.add(d),r.push(c,u,h))}return i.setIndex(r),i}function J1(i,e){let t=new ji,n=i/2;return t.moveTo(-n+e,-n),t.lineTo(n-e,-n),t.absarc(n-e,-n+e,e,-Math.PI/2,0),t.lineTo(n,n-e),t.absarc(n-e,n-e,e,0,Math.PI/2),t.lineTo(-n+e,n),t.absarc(-n+e,n-e,e,Math.PI/2,Math.PI),t.lineTo(-n,-n+e),t.absarc(-n+e,-n+e,e,Math.PI,Math.PI*1.5),t}function $1(i){if(i==="tapa")return new Gs(J1(95.9,.5),{depth:3,bevelEnabled:!1,curveSegments:4});if(i==="medalla"){let s=new ji;s.absarc(0,0,40-.6,0,Math.PI*2,!1);let r=new $i,a=12,o=1.8,l=33;r.moveTo(-a,l-o),r.lineTo(a,l-o),r.absarc(a,l,o,-Math.PI/2,Math.PI/2,!1),r.lineTo(-a,l+o),r.absarc(-a,l,o,Math.PI/2,Math.PI*1.5,!1),s.holes.push(r);let c=new Gs(s,{depth:4-2*.6,bevelEnabled:!0,bevelThickness:.6,bevelSize:.6,bevelSegments:2,curveSegments:72});return c.translate(0,0,.6),c.applyMatrix4(new qe().set(0,0,1,0,1,0,0,0,0,1,0,0,0,0,0,1)),c.translate(-1.3,0,40),c}if(i==="gomas")return su([[-1,-1],[1,-1],[1,1],[-1,1]].map(([e,t])=>{let n=new Ji(8.5,8.5,1.2,48);return n.rotateX(Math.PI/2),n.translate(e*32.5,t*32.5,.6),n}));if(i==="imanBase"){let e=new fi(30.2,5.2,12.8);return e.translate(0,0,6.4),e}if(i==="imanU"){let e=new fi(28,5.2,3);return e.translate(0,0,1.5),e}if(i==="tornillo"){let e=new Ji(3,3,6,40);e.rotateZ(Math.PI/2),e.translate(-4.3,0,0);let t=new Ji(1.6,1.6,.4,6);return t.rotateZ(Math.PI/2),t.translate(-7.45,0,0),su([e.toNonIndexed(),t.toNonIndexed()])}}var vl="BERLIN";function mf(i){let e=[];for(let t=0;t<i.length;t+=2)e.push(new ve(i[t],i[t+1]));return e}function j1(i){let e=i.index?i.toNonIndexed():i,t=e.attributes.position,n=i.boundingBox.max.x,s=(i.boundingBox.min.y+i.boundingBox.max.y)/2,r=i.boundingBox.min.z,a=.02,o=[];for(let h=0;h<t.count;h+=3){let d=0,p=0;for(let m=0;m<3;m++){let v=t.getX(h+m);Math.abs(v-n)<a?d++:Math.abs(v-(n-1))<a&&p++}if(!(d===3||p>0))for(let m=0;m<3;m++)o.push(t.getX(h+m),t.getY(h+m),t.getZ(h+m))}let l=new Float32Array(o),c={};function u(h){let d=ir[h];if(!d)return null;let p=[],m=(f,S,T)=>[f,s+S-50,r+T],v=(f,S,T)=>p.push(...f,...S,...T),g=(f,S)=>{for(let[T,M]of f){let w=mf(T),E=M.map(mf),x=w.concat(...E);for(let[b,N,I]of ai.triangulateShape(w,E)){let U=x[b],k=x[N],W=x[I];if((k.x-U.x)*(W.y-U.y)-(k.y-U.y)*(W.x-U.x)<0){let P=k;k=W,W=P}v(m(S,U.x,U.y),m(S,k.x,k.y),m(S,W.x,W.y))}}};g(d.f,n),g(d.p,n-1);for(let[f,S]of d.p)for(let T of[f,...S])for(let M=0;M<T.length;M+=2){let w=(M+2)%T.length,E=T[M],x=T[M+1],b=T[w],N=T[w+1];if(E===b&&x===N)continue;let I=m(n,E,x),U=m(n,b,N),k=m(n-1,b,N),W=m(n-1,E,x);v(I,U,k),v(I,k,W)}return p}return{keys:Object.keys(ir),build(h){if(ir[h]||(h=vl),c[h])return c[h];let d=u(h),p=new Float32Array(l.length+d.length);p.set(l),p.set(d,l.length);let m=new Nt;return m.setAttribute("position",new Ot(p,3)),m.computeVertexNormals(),m.computeBoundingBox(),c[h]=m}}}var xf={value:0};function Q1(){return new un({transparent:!0,side:mn,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1,clipping:!0,uniforms:{opacity:{value:1},uTime:xf},vertexShader:`varying vec3 vN; varying vec3 vV; varying vec3 vW;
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
        gl_FragColor=vec4(col*dif + vec3(1.0)*spec*0.5 + col*fres*0.3, opacity); }`})}function e4(){let e=document.createElement("canvas");e.width=e.height=1024;let t=e.getContext("2d"),n=new Pr(e);n.anisotropy=4,n.colorSpace=Ft;let s=1024/95.9,r=u=>(u+1.05)*s,a=u=>(94.85-u)*s,o={name:"Thomas Weber",race:"BERLIN",year:"2026",time:"2:58:34"},l="line";function c(u,h){o=u||o,l=h||l,t.clearRect(0,0,1024,1024),t.font=`400 ${5.2*s}px "JetBrains Mono", "DejaVu Sans Mono", Menlo, Consolas, monospace`,t.textBaseline="alphabetic",t.fillStyle=l==="iri"?"rgba(28,28,40,.82)":"rgba(255,255,255,.92)";let d=(m,v)=>{let g=t.measureText(m).width;return g>v?v/g:1},p=(m,v,g,f,S)=>{t.save();let T=d(m,S);t.translate(r(v),a(g)),t.scale(T,1),t.textAlign=f,t.fillText(m,0,0),t.restore()};p(o.name,3.5,86.5,"left",86*s),p(`${K1(o.race)} ${o.year}`,3.5,3.5,"left",52*s),p(o.time,90.3,3.5,"right",30*s),n.needsUpdate=!0}return{tex:n,draw:c,get:()=>o}}function _f(i,e={}){if(i.__tcx)return i.__tcx;if(!document.getElementById("tcx-css")){let O=document.createElement("style");O.id="tcx-css",O.textContent=df,document.head.appendChild(O)}let t=e.base||i.dataset.tcxBase||Y1,n=i.querySelector("[data-tcx-config]"),s=i.dataset.tcxProduct||"Cubo";i.classList.add("tcx");let r=document.createElement("div");r.className="tcx-in",r.innerHTML=`
  <div class="tcx-frame">
    <div class="tcx-stage">
      <canvas class="tcx-c" aria-label="Vista despiezada del Trofeo Cubo"></canvas>
      <svg class="tcx-lines" aria-hidden="true"></svg>
      <div class="tcx-labels"></div>
      <div class="tcx-load">Cargando</div>
      <div class="tcx-part" hidden>
        <p class="tcx-pt"><span class="tcx-pn"></span><b class="tcx-pname"></b></p>
        <p class="tcx-pov"></p>
        <div class="tcx-nav">
          <button type="button" class="tcx-prev" aria-label="Pieza anterior"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5"/></svg></button>
          <button type="button" class="tcx-next" aria-label="Pieza siguiente"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3 5 5-5 5"/></svg></button>
          <button type="button" class="tcx-back">Volver</button>
        </div>
      </div>
      <div class="tcx-bar">
        <button type="button" class="tcx-btn"><span>Despiezar</span></button>
        <div class="tcx-sl"><input type="range" min="0" max="100" step="1" value="0" aria-label="Despiece"></div>
      </div>
    </div>
    <aside class="tcx-panel"><div class="tcx-slot"></div></aside>
  </div>`,i.appendChild(r);let a=O=>r.querySelector(O),o=a(".tcx-stage"),l=a(".tcx-c"),c=a(".tcx-lines"),u=a(".tcx-labels"),h=a(".tcx-sl input"),d=a(".tcx-btn"),p=a(".tcx-btn span"),m=a(".tcx-panel"),v=a(".tcx-slot");n&&(v.appendChild(n),n.hidden=!1,n.classList.add("tcx-config"));function g(O){i.classList.add("tcx-nogl"),a(".tcx-load").textContent=O}let f={ex:0,tween:null,focus:-1,fT:0,fTarget:0,hover:-1,labelsOn:!1,ready:!1,dragging:!1,cutOn:!1,cutT:0};i.__tcx=f;let S;try{S=new dl({canvas:l,antialias:!0,alpha:!0,preserveDrawingBuffer:!0})}catch{return g("Tu navegador no puede mostrar el 3D."),f}S.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),S.setClearColor(0,0),S.localClippingEnabled=!0;let T=3.4,M=80,w=new vn(new L(-1,0,0),M),E=[w],x=new un({side:Jt,clipping:!0,clippingPlanes:E,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1,uniforms:{dpr:{value:S.getPixelRatio()}},vertexShader:`#include <clipping_planes_pars_vertex>
void main(){ vec4 mvPosition = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mvPosition;
#include <clipping_planes_vertex>
}`,fragmentShader:`uniform float dpr;
#include <clipping_planes_pars_fragment>
void main(){
#include <clipping_planes_fragment>
float s = mod(gl_FragCoord.x + gl_FragCoord.y, 6.0 * dpr); vec3 c = s < 1.0 * dpr ? vec3(0.62) : vec3(0.085); gl_FragColor = vec4(c, 1.0); }`}),b=new br,N=new _i(-1,1,1,-1,-3e3,3e3),I=new URLSearchParams(location.search),U=parseFloat(I.get("az")||i.dataset.tcxAz||"0.78"),k=parseFloat(I.get("roll")||i.dataset.tcxRoll||"0"),W=new L(1,parseFloat(I.get("el")||"0.62"),U).normalize();N.up.set(0,1,0).applyAxisAngle(W,-as.degToRad(k));let P=new Qt;P.rotation.x=-Math.PI/2,b.add(P);let G=e4(),V=[],X=855309,ie=new Vs({color:12434877,dashSize:2.2,gapSize:2.6,transparent:!0,opacity:0}),q=new Nt;q.setAttribute("position",new Ot(new Float32Array(96),3)),ie.clippingPlanes=E;let Q=new Li(q,ie);P.add(Q);let te=-5.1-cs.z,Re=new Dt(new Ni(240,240),new un({transparent:!0,depthWrite:!1,uniforms:{opacity:{value:1}},vertexShader:"varying vec2 vU; void main(){ vU = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float opacity; varying vec2 vU;
      void main(){ vec2 q = abs(vU) * 240.0 / 2.0; vec2 d = max(q - vec2(44.0), 0.0); float r = length(d) + min(max(q.x - 44.0, q.y - 44.0), 0.0);
        float core = 1.0 - smoothstep(-30.0, 10.0, r); float halo = 1.0 - smoothstep(0.0, 70.0, r);
        gl_FragColor = vec4(0.0, 0.0, 0.0, opacity * (core * 0.55 + halo * 0.35)); }`}));Re.renderOrder=-2;let ke=new Zi(new Nt().setFromPoints(Array.from({length:128},(O,ne)=>new L(Math.cos(ne/128*Math.PI*2)*105,Math.sin(ne/128*Math.PI*2)*105,0))),new Vs({color:12434877,dashSize:2,gapSize:3,transparent:!0,opacity:.16,depthWrite:!1}));ke.computeLineDistances(),ke.renderOrder=-1;let K=new Qt;K.add(Re),P.add(K);async function Se(){let O=new gl;for(let[ne,ce]of Tn.entries()){let we;if(ce.proc)we=$1(ce.proc);else{let ae=await O.loadAsync(t+"modelos/"+ce.file+".glb");ae.scene.updateMatrixWorld(!0),ae.scene.traverse(Pe=>{Pe.isMesh&&!we&&(we=Pe.geometry.clone(),we.applyMatrix4(Pe.matrixWorld))}),we.scale(1e3,1e3,1e3),we.attributes.uv&&we.deleteAttribute("uv"),we.computeBoundingBox();let ge=we.boundingBox;we.translate(-(ge.min.x+ge.max.x)/2,-(ge.min.y+ge.max.y)/2,-ge.min.z)}ce.proc==="tapa"&&we.computeBoundingBox(),ce.dedup&&Z1(we),we.computeVertexNormals(),we.computeBoundingBox();let ft=null,pt=null;ce.id==="CUERPO"&&(ft=j1(we),pt=(Be().race||vl).toUpperCase(),ir[pt]||(pt=vl),we=ft.build(pt));let Tt=new Mn({color:X,transparent:!0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1,clippingPlanes:E}),wt=new Dt(we,Tt),Ge=new Li(new zs(we,30),new hi({color:15921906,transparent:!0,clippingPlanes:E})),_t=new Dt(we,Q1());_t.visible=!1,_t.material.clippingPlanes=E;let Gt=new Dt(we,x);Gt.visible=!1;let dt=new Qt;dt.rotation.z=as.degToRad(ce.rot),dt.add(Gt,wt,Ge,_t);let Qe=null;ce.proc==="tapa"&&(Qe=new Dt(new Ni(95.9,95.9),new Mn({map:G.tex,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,clippingPlanes:E})),Qe.position.z=3.01,dt.add(Qe));let _=null;["medalla","gomas","tornillo"].includes(ce.proc)&&(_=new Dt(we,new un({side:Jt,transparent:!0,clipping:!0,clippingPlanes:E,uniforms:{opacity:{value:1},w:{value:.5}},vertexShader:`uniform float w;
#include <clipping_planes_pars_vertex>
void main(){ vec3 p = position + normal * w; vec4 mvPosition = modelViewMatrix * vec4(p,1.0); gl_Position = projectionMatrix * mvPosition;
#include <clipping_planes_vertex>
}`,fragmentShader:`uniform float opacity;
#include <clipping_planes_pars_fragment>
void main(){
#include <clipping_planes_fragment>
gl_FragColor = vec4(vec3(0.95), opacity); }`})),dt.add(_));let B=we.boundingBox.getCenter(new L).clone().applyAxisAngle(new L(0,0,1),dt.rotation.z);dt.position.copy(B).negate();let F=new Qt;F.position.copy(B),F.add(dt);let z=new Qt;z.add(F),P.add(z),wt.userData.idx=ne,_t.userData.idx=ne;let re=we.boundingBox,Te=[];for(let ae=0;ae<8;ae++)Te.push(new L(ae&1?re.max.x:re.min.x,ae&2?re.max.y:re.min.y,ae&4?re.max.z:re.min.z).applyAxisAngle(new L(0,0,1),dt.rotation.z));V.push({...ce,route:ft,routeKey:pt,idx:ne,g:z,spinner:F,pivot:dt,fill:wt,edges:Ge,iri:_t,cap:Gt,cRoot:Te,decal:Qe,hull:_,bb:we.boundingBox.clone(),cR:B,size:we.boundingBox.getSize(new L).length(),vis:1,hov:0})}}let Le=new L(0,0,1);function ze(O,ne){return new L(O.at[0]-cs.x,O.at[1]-cs.y,O.at[2]-cs.z+O.off*ne)}function be(O){let ne=1e9,ce=-1e9;for(let we of V){let ft=we.at[2]-cs.z+we.off*O,pt=(Math.abs(we.rot)===90,0);ne=Math.min(ne,ft+we.bb.min.z),ce=Math.max(ce,ft+we.bb.max.z)}return(ne+ce)/2+He()}let He=()=>0,ut=1,Ue=1,nt=1,et=1,ee=new L,xe=new L,de=!1,Ae=!1,fe=1,We=0,Ne=0;function it(){let O=o.getBoundingClientRect();ut=Math.max(1,O.width),Ue=Math.max(1,O.height),S.setSize(ut,Ue,!1),N.left=-ut/2,N.right=ut/2,N.top=Ue/2,N.bottom=-Ue/2,N.updateProjectionMatrix(),c.setAttribute("viewBox",`0 0 ${ut} ${Ue}`),de=!1,Ae=!1}new ResizeObserver(it).observe(o);let Je=()=>ut<640;function ht(){let O=a(".tcx-bar").getBoundingClientRect().height||56;return Je()?{t:40,b:O+40,l:40,r:40}:{t:56,b:O+64,l:170,r:170}}N.position.copy(W).multiplyScalar(1e3),N.lookAt(0,0,0),N.updateMatrixWorld();let D=new L,Ut=new cn;function rt(O){N.updateMatrixWorld(),P.updateMatrixWorld(!0);let ne=1e9,ce=-1e9,we=1e9,ft=-1e9,pt=N.matrixWorldInverse;for(let Tt of V){if(!O(Tt))continue;let wt=Tt.bb,Ge=Tt.pivot.matrixWorld;for(let _t=0;_t<8;_t++)D.set(_t&1?wt.max.x:wt.min.x,_t&2?wt.max.y:wt.min.y,_t&4?wt.max.z:wt.min.z).applyMatrix4(Ge).applyMatrix4(pt),ne=Math.min(ne,D.x),ce=Math.max(ce,D.x),we=Math.min(we,D.y),ft=Math.max(ft,D.y)}return{x0:ne,x1:ce,y0:we,y1:ft}}function bt(O,ne){let ce=ht(),we=ut-ce.l-ce.r,ft=Ue-ce.t-ce.b,pt=Math.min(we/Math.max(1,O.x1-O.x0),ft/Math.max(1,O.y1-O.y0))*ne,Tt=(O.x0+O.x1)/2,wt=(O.y0+O.y1)/2,Ge=(ce.b-ce.t)/2/pt;return{z:pt,cx:Tt,cy:wt-Ge}}let ye=O=>1-Math.pow(1-O,3),At=O=>O<.5?4*O*O*O:1-Math.pow(-2*O+2,3)/2;function Oe(O,ne){f.ex=Math.max(0,Math.min(1,O)),f.ex<1&&f.labelsOn&&j()}function Ve(O,ne=1100){f.tween={from:f.ex,to:O,t0:performance.now(),dur:ne}}h.addEventListener("input",()=>{f.tween=null,Oe(h.value/100,!0)});let A=null,y=O=>{let ne=h.getBoundingClientRect(),ce=14,we=Math.max(1,ne.width-ce);return Math.round(Math.max(0,Math.min(1,(O-ne.left-ce/2)/we))*100)},H=O=>{let ne=y(O);(String(ne)!==h.value||f.tween)&&(h.value=ne,f.tween=null,Oe(ne/100,!0)),h.style.setProperty("--p",ne+"%")};h.addEventListener("pointerdown",O=>{if(!(O.pointerType==="mouse"&&O.button!==0)){A=O.pointerId,f.dragging=!0;try{h.setPointerCapture(O.pointerId)}catch{}H(O.clientX),O.preventDefault()}}),h.addEventListener("pointermove",O=>{A!==null&&O.pointerId===A&&(H(O.clientX),O.preventDefault())});let se=O=>{A!==null&&(!O||O.pointerId===void 0||O.pointerId===A)&&(A=null,f.dragging=!1)};h.addEventListener("pointerup",se),h.addEventListener("pointercancel",se),h.addEventListener("lostpointercapture",se),addEventListener("pointerup",()=>{A===null&&(f.dragging=!1)}),d.addEventListener("click",()=>{f.focus>=0&&$e();let O=(f.tween?f.tween.to:f.ex)>.5?0:1;O===0&&j(),Ve(O)});function j(){f.labelsOn=!1,u.classList.remove("on"),c.classList.remove("on")}function he(O){f.cutOn=!!O,i.classList.toggle("tcx-cut",f.cutOn)}f.setCut=he;let _e=new Zr,Z=new ve;function J(O){let ne=l.getBoundingClientRect();Z.set((O.clientX-ne.left)/ne.width*2-1,-((O.clientY-ne.top)/ne.height)*2+1),_e.setFromCamera(Z,N);let ce=_e.intersectObjects(V.filter(we=>we.g.visible).map(we=>we.fill),!1);return ce.length?ce[0].object.userData.idx:-1}let pe=()=>f.focus<0&&f.fT<.01&&f.ex>.6&&!f.tween,R=null;l.addEventListener("pointermove",O=>{if(R){let ce=O.clientX-R.x,we=O.clientY-R.y;R.x=O.clientX,R.y=O.clientY,f.userSpun=!0,le(ce,we);return}if(O.pointerType==="touch")return;let ne=pe()?J(O):-1;$(ne)}),l.addEventListener("pointerleave",()=>{R||$(-1)}),l.addEventListener("pointerdown",O=>{if(f.focus>=0){R={x:O.clientX,y:O.clientY,moved:0},l.setPointerCapture(O.pointerId);return}R=null,f.down={x:O.clientX,y:O.clientY}}),l.addEventListener("pointerup",O=>{if(R){R=null;return}if(!(!f.down||Math.hypot(O.clientX-f.down.x,O.clientY-f.down.y)>6)&&!(f.focus>=0))if(f.ex>.6&&!f.tween){let ne=J(O);ne>=0&&Ie(ne)}else f.ex<.05&&J(O)>=0&&Ve(1)});function $(O){f.hover!==O&&(f.hover=O,l.style.cursor=O>=0?"pointer":f.focus>=0?"grab":"",u.querySelectorAll(".tcx-lb").forEach((ne,ce)=>ne.classList.toggle("hl",ce===O)))}a(".tcx-back").addEventListener("click",()=>$e()),a(".tcx-prev").addEventListener("click",()=>Ie((f.focus-1+Tn.length)%Tn.length)),a(".tcx-next").addEventListener("click",()=>Ie((f.focus+1)%Tn.length)),addEventListener("keydown",O=>{if(f.focus<0)return;let ne=O.target&&O.target.tagName||"";if(/INPUT|SELECT|TEXTAREA/.test(ne)){O.key==="Escape"&&O.target.blur();return}O.key==="Escape"?$e():O.key==="ArrowRight"?Ie((f.focus+1)%Tn.length):O.key==="ArrowLeft"&&Ie((f.focus-1+Tn.length)%Tn.length)});let Y=new Wt,ue=new Wt;function le(O,ne){let ce=V[f.focus];if(!ce)return;N.updateMatrixWorld();let we=new L().setFromMatrixColumn(N.matrixWorld,0),ft=new L().setFromMatrixColumn(N.matrixWorld,1),pt=new Wt;ce.g.getWorldQuaternion(pt).invert();let Tt=ft.applyQuaternion(pt).normalize(),wt=we.applyQuaternion(pt).normalize();ue.setFromAxisAngle(Tt,O*.012),ce.spinner.quaternion.premultiply(ue),ue.setFromAxisAngle(wt,ne*.012),ce.spinner.quaternion.premultiply(ue)}function me(O){if(O.id!=="TAPA")return new Wt;N.updateMatrixWorld();let ne=P.quaternion.clone().invert(),ce=new L().setFromMatrixColumn(N.matrixWorld,0).applyQuaternion(ne),we=new L().setFromMatrixColumn(N.matrixWorld,1).applyQuaternion(ne),pt=new L().setFromMatrixColumn(N.matrixWorld,2).applyQuaternion(ne).clone().multiplyScalar(.84).addScaledVector(we,.54).normalize(),Tt=new L().crossVectors(pt,ce).normalize(),wt=new L().crossVectors(Tt,pt).normalize(),Ge=new L(0,1,0),_t=new L(-1,0,0),Gt=new L(0,0,1),dt=new qe().makeBasis(wt,Tt,pt),Qe=new qe().makeBasis(Ge,_t,Gt);return new Wt().setFromRotationMatrix(dt.multiply(Qe.invert()))}function Ie(O){if(f.userSpun=!1,O<0||O>=Tn.length)return;let ne=f.focus;ne>=0&&ne!==O&&V[ne]&&V[ne].spinner.quaternion.identity(),f.focus=O,f.fTarget=1,ne<0&&(f.fT=Math.min(f.fT,1e-4)),he(!1),f.ex<1&&(f.tween=null,f.ex=1),j(),$(-1),i.classList.add("tcx-iso");let ce=Tn[O];a(".tcx-part").hidden=!1,a(".tcx-pn").textContent=pf(O+1),a(".tcx-pname").textContent=ce.nombre,a(".tcx-pov").textContent=ce.overview,i.classList.toggle("tcx-lid",O===0),l.style.cursor="grab",l.style.touchAction="none",G.draw(null,"iri"),oe("tcx:part",{index:O,id:ce.id})}function $e(){f.focus<0||(f.fTarget=0,i.classList.remove("tcx-iso","tcx-lid"),a(".tcx-part").hidden=!0,l.style.cursor="",l.style.touchAction="",f.ex=1,f.tween=null,G.draw(null,"line"),oe("tcx:part",{index:-1}))}function oe(O,ne){i.dispatchEvent(new CustomEvent(O,{detail:ne,bubbles:!0}))}function Be(){let O=ft=>n&&n.querySelector(ft),ne=(ft,pt)=>ft&&ft.value.trim()||ft&&ft.placeholder||pt,ce=n&&(n.querySelector("[data-tcx-race]:checked")||n.querySelector("[data-tcx-race]")),we=G.get();return{name:ne(O("[data-tcx-name]"),we.name),year:ne(O("[data-tcx-year]"),we.year),time:ne(O("[data-tcx-time]"),we.time),race:ce?ce.dataset.race||ce.value:we.race}}function je(O){let ne=V.find(ft=>ft.id==="CUERPO");if(!ne||!ne.route||(O=String(O||"").toUpperCase(),ir[O]||(O=vl),ne.routeKey===O))return;let ce=ne.route.build(O),we=ne.fill.geometry;ne.fill.geometry=ce,ne.iri.geometry=ce,ne.cap.geometry=ce,ne.edges.geometry.dispose(),ne.edges.geometry=new zs(ce,30),ne.routeKey=O,oe("tcx:ruta",{race:O})}function Me(){let O=Be();je(O.race),G.draw(O,f.focus>=0?"iri":"line")}n&&(n.addEventListener("input",()=>setTimeout(Me,0)),n.addEventListener("change",Me),n.addEventListener("focusin",O=>{f.ready&&!Je()&&f.focus!==0&&O.target.matches&&O.target.matches("[data-tcx-name],[data-tcx-time],[data-tcx-year]")&&Ie(0)})),["load","pageshow"].forEach(O=>window.addEventListener(O,()=>{Me(),setTimeout(Me,250),setTimeout(Me,1e3)})),f.setEngraving=O=>{G.draw(Object.assign({},G.get(),O))},document.fonts&&document.fonts.load&&document.fonts.load('400 20px "JetBrains Mono"').then(Me).catch(()=>{});let xt=Tn.map((O,ne)=>{let ce=document.createElement("div");return ce.className="tcx-lb",ce.innerHTML=`<span>${pf(ne+1)}</span><b>${O.nombre}</b>`,ce.addEventListener("click",()=>Ie(ne)),ce.addEventListener("pointerenter",()=>pe()&&$(ne)),ce.addEventListener("pointerleave",()=>$(-1)),u.appendChild(ce),ce}),kt=Tn.map(()=>{let O=document.createElementNS("http://www.w3.org/2000/svg","line");return c.appendChild(O),O}),Nn=Tn.map(()=>{let O=document.createElementNS("http://www.w3.org/2000/svg","circle");return O.setAttribute("r","2"),c.appendChild(O),O});function ca(O){return O.project(N),[(O.x+1)/2*ut,(1-O.y)/2*Ue]}function sr(){let O=ht(),ne=Je(),ce=[],we=1e9,ft=-1e9;V.forEach((dt,Qe)=>{let _=dt.bb,C=dt.pivot.matrixWorld,B=1e9,F=-1e9,z=1e9,re=-1e9;for(let Te=0;Te<8;Te++){D.set(Te&1?_.max.x:_.min.x,Te&2?_.max.y:_.min.y,Te&4?_.max.z:_.min.z).applyMatrix4(C);let[ae,ge]=ca(D);B=Math.min(B,ae),F=Math.max(F,ae),z=Math.min(z,ge),re=Math.max(re,ge)}we=Math.min(we,B),ft=Math.max(ft,F),ce.push({i:Qe,x0:B,x1:F,ay:(z+re)/2,right:Qe%2===0})}),i.classList.toggle("tcx-narrow",ne);let pt=ne?16:46,Tt=ne?20:24,wt=Math.min(ut-(ne?6:24),ft+pt),Ge=Math.max(ne?6:24,we-pt),_t=ne?40:46,Gt=Ue-O.b+(ne?24:30);for(let dt of[!0,!1]){let Qe=ce.filter(_=>_.right===dt).sort((_,C)=>_.ay-C.ay);Qe.forEach(_=>{_.ly=Math.max(_t,_.ay)});for(let _=1;_<Qe.length;_++)Qe[_].ly=Math.max(Qe[_].ly,Qe[_-1].ly+Tt);for(let _=Qe.length-1;_>=0;_--){let C=_===Qe.length-1?Gt:Qe[_+1].ly-Tt;Qe[_].ly>C&&(Qe[_].ly=C)}for(let _ of Qe){let C=xt[_.i],B=kt[_.i],F=dt?wt:Ge;C.style.transform=`translate(${F}px, ${_.ly}px) translate(${dt?"0":"-100%"}, -50%)`;let z=Math.min(8,(_.x1-_.x0)*.2),re=dt?_.x1-z:_.x0+z;B.setAttribute("x1",dt?F-6:F+6),B.setAttribute("y1",_.ly),B.setAttribute("x2",re),B.setAttribute("y2",_.ay),Nn[_.i].setAttribute("cx",re),Nn[_.i].setAttribute("cy",_.ay)}}}let ua=performance.now();function $n(O,ne,ce,we){return O+(ne-O)*(1-Math.exp(-ce*we))}function rr(O){let ne=Math.min(.05,(O-ua)/1e3);if(ua=O,xf.value=O/1e3,f.tween){let Ge=Math.min(1,(O-f.tween.t0)/f.tween.dur);f.ex=f.tween.from+(f.tween.to-f.tween.from)*ye(Ge),Ge>=1&&(f.ex=f.tween.to,f.tween=null)}let ce=f.ex;h.value=Math.round(ce*100),h.style.setProperty("--p",ce*100+"%");let we=f.tween?f.tween.to:ce;p.textContent=we>.5?"Montar":"Despiezar",d.classList.toggle("on",we>.5);let ft=ce>=.999&&!f.tween&&f.focus<0&&f.fT<.02&&!f.dragging;ft&&!f.labelsOn&&(f.labelsOn=!0,u.classList.add("on"),c.classList.add("on")),!ft&&f.labelsOn&&(ce<.999||f.focus>=0||f.tween)&&j(),f.cutT=$n(f.cutT,f.cutOn?1:0,6,ne),Math.abs(f.cutT-(f.cutOn?1:0))<.002&&(f.cutT=f.cutOn?1:0);let pt=At(f.cutT);w.constant=M+(T-M)*pt,f.fT=$n(f.fT,f.fTarget,5,ne),Math.abs(f.fT-f.fTarget)<.002&&(f.fT=f.fTarget),f.fT===0&&f.fTarget===0&&f.focus>=0&&(V[f.focus].spinner.quaternion.identity(),f.focus=-1);let Tt=At(f.fT),wt=ar();if(K.position.set(0,0,te-wt-.05),Re.material.uniforms.opacity.value=1-At(f.fT),K.visible=f.fT<.995,V.forEach((Ge,_t)=>{let Gt=ze(Ge,ce);Gt.z-=wt;let dt=_t===f.focus;if(dt){let B=new L(0,0,0).sub(Ge.cR);Ge.g.position.copy(Gt).lerp(B,Tt),f.fTarget===0?Ge.spinner.quaternion.slerp(Y.identity(),1-Math.exp(-6*ne)):f.userSpun||Ge.spinner.quaternion.slerp(me(Ge),1-Math.exp(-5*ne))}else Ge.g.position.copy(Gt);let Qe=f.focus<0||dt?1:1-Tt;Ge.vis=Qe,Ge.g.visible=Qe>.01;let _=f.hover===_t;Ge.hov=$n(Ge.hov,_?1:0,10,ne);let C=dt?Math.max(Tt,Ge.hov):Ge.hov;Ge.iri.visible=C>.01&&Qe>.01,Ge.iri.material.uniforms.opacity.value=C*Qe,Ge.fill.material.opacity=Qe*(1-C*.999),Ge.fill.visible=Ge.fill.material.opacity>.01,Ge.edges.material.opacity=Qe*(.88-C*.55),Ge.hull&&(Ge.hull.material.uniforms.opacity.value=Qe*(1-C)*.9,Ge.hull.visible=Qe*(1-C)>.02,Ge.hull.material.uniforms.w.value=.9/Math.max(.2,et)),Ge.decal&&(Ge.decal.material.opacity=Qe),Ge.cap.visible=pt>.001&&Qe>.5}),f.focus>=0&&Tt>.5&&En!=="iri"&&(En="iri",G.draw(null,"iri")),(f.focus<0||Tt<.5)&&En!=="line"&&f.fTarget===0&&(En="line",G.draw(null,"line")),V.length){let Ge=q.attributes.position.array,_t=0,Gt=(B,F)=>{Ge[_t++]=B[0],Ge[_t++]=B[1],Ge[_t++]=B[2],Ge[_t++]=F[0],Ge[_t++]=F[1],Ge[_t++]=F[2]},dt=B=>{let F=V.find(z=>z.id===B);return F.at[2]-cs.z+F.off*ce-wt},Qe=dt("TAPA"),_=dt("CUERPO"),C=dt("BASE");for(let[B,F]of[[-1,-1],[1,-1],[1,1],[-1,1]])Gt([B*50,F*50,Qe],[B*50,F*50,_+100]),Gt([B*50,F*50,_],[B*50,F*50,C+15.1]);Gt([0,0,dt("GOMAS")],[0,0,Qe+18]),q.attributes.position.needsUpdate=!0,q.setDrawRange(0,_t/3),Q.computeLineDistances(),ie.opacity=Math.max(0,Math.min(1,(ce-.15)/.5))*.32*(1-Tt),Q.visible=ie.opacity>.01}if(P.updateMatrixWorld(!0),V.length){N.updateMatrixWorld();let Ge=new L().setFromMatrixColumn(N.matrixWorld,0),_t=new L().setFromMatrixColumn(N.matrixWorld,1),Gt=P.matrixWorld,dt=1e9,Qe=-1e9,_=1e9,C=-1e9;for(let Ce of V){let tt=ze(Ce,ce);tt.z-=wt;for(let Rt of Ce.cRoot){D.copy(Rt).add(tt).applyMatrix4(Gt);let vt=D.dot(Ge),gt=D.dot(_t);vt<dt&&(dt=vt),vt>Qe&&(Qe=vt),gt<_&&(_=gt),gt>C&&(C=gt)}}let B=ht(),F=ut-B.l-B.r,z=Ue-B.t-B.b,re=(Je()?.8:.74)+((Je()?.9:.94)-(Je()?.8:.74))*ce,Te=Math.min(F/Math.max(1,Qe-dt),z/Math.max(1,C-_))*re,ae=(dt+Qe)/2,ge=(_+C)/2-(B.b-B.t)/2/Te;Ae?(fe=$n(fe,Te,9,ne),We=$n(We,ae,9,ne),Ne=$n(Ne,ge,9,ne)):(fe=Te,We=ae,Ne=ge,Ae=!0);let Pe=fe,Ke=We,at=Ne;if(f.focus>=0){let Ce=V[f.focus],tt=Math.max(30,Ce.size),Rt=Math.min(F,z)/tt*(Je()?.9:.78);Pe=fe+(Rt-fe)*Tt,Ke=We*(1-Tt),at=Ne*(1-Tt)+-(Je()?20:30)/Rt*Tt}et=Pe,N.zoom=et,N.updateProjectionMatrix(),ee.copy(Ge).multiplyScalar(Ke).addScaledVector(_t,at),N.position.copy(ee).addScaledVector(W,1e3),N.lookAt(ee),N.updateMatrixWorld()}S.render(b,N),(f.labelsOn||u.classList.contains("on"))&&sr(),requestAnimationFrame(rr)}let En="line";function ar(){let O=1e9,ne=-1e9;for(let ce of V){let we=ce.at[2]-cs.z+ce.off;O=Math.min(O,we+ce.bb.min.z),ne=Math.max(ne,we+ce.bb.max.z)}return V.length?(O+ne)/2:0}return(async()=>{it();try{await Se()}catch(ne){console.error(ne),g("No se han podido cargar las piezas.");return}Me(),i.classList.add("tcx-ready"),f.ready=!0;let O=new URLSearchParams(location.search);O.has("x")&&(f.ex=Math.max(0,Math.min(1,parseFloat(O.get("x"))/100))),O.has("pieza")&&Ie(parseInt(O.get("pieza"),10)-1),requestAnimationFrame(rr)})(),f.isolate=Ie,f.unisolate=$e,f.animateTo=Ve,f.setX=O=>{f.tween=null,Oe(O)},f}window.TCX={mount:_f,PIEZAS:Tn};function gf(){document.querySelectorAll("[data-tcx-mount]").forEach(i=>_f(i))}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",gf):gf()});t4();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
