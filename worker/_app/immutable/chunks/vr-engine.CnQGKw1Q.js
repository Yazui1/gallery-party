var Th=Object.defineProperty;var wh=(s,e,t)=>e in s?Th(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var x=(s,e,t)=>wh(s,typeof e!="symbol"?e+"":e,t);import{aj as Eh,ak as Dn,al as na,am as Ah,an as Rh,ao as Ph,ap as Ch,aq as vc,ar as Dh,as as Nn,at as Ih,au as Lh,av as sa,aw as Nh,ax as Uh,ai as ra,ay as Fh,az as Oh,aA as kh}from"./CWDjIghX.js";import{a as Bh,l as Hh,p as Vh,V as zh}from"./CdDYn36p.js";import{_ as Gh}from"./Dp1pzeXC.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const eo="187",Wh=0,Vo=1,Xh=2,er=1,Yh=2,rs=3,hn=0,$t=1,St=2,Un=0,ls=1,zo=2,Go=3,Wo=4,Kh=5,In=100,$h=101,qh=102,Zh=103,Jh=104,Qh=200,jh=201,ed=202,td=203,xc=204,_c=205,id=206,nd=207,sd=208,rd=209,ad=210,od=211,ld=212,cd=213,hd=214,aa=0,oa=1,la=2,us=3,ca=4,ha=5,da=6,ua=7,Sc=0,dd=1,ud=2,Li=0,bc=1,Mc=2,yc=3,Tc=4,wc=5,Ec=6,Ac=7,Xo="attached",fd="detached",Rc=300,kn=301,fs=302,Tr=303,wr=304,fa=1e3,Ci=1001,pa=1002,Ft=1003,pd=1004,ws=1005,bt=1006,Er=1007,$i=1008,ei=1009,Pc=1010,Cc=1011,ps=1012,to=1013,_i=1014,ni=1015,Si=1016,io=1017,no=1018,Bn=1020,Dc=35902,Ic=35899,Lc=1021,Nc=1022,hi=1023,Zi=1026,qi=1027,so=1028,ro=1029,dn=1030,ao=1031,oo=1033,tr=33776,ir=33777,nr=33778,sr=33779,ma=35840,ga=35841,va=35842,xa=35843,_a=36196,Sa=37492,ba=37496,Ma=37488,ya=37489,ar=37490,Ta=37491,wa=37808,Ea=37809,Aa=37810,Ra=37811,Pa=37812,Ca=37813,Da=37814,Ia=37815,La=37816,Na=37817,Ua=37818,Fa=37819,Oa=37820,ka=37821,Ba=36492,Ha=36494,Va=36495,za=36283,Ga=36284,or=36285,Wa=36286,lr=2300,Xa=2301,Ar=2302,Yo=2303,Ko=2400,$o=2401,qo=2402,md=2500,Pv=0,Cv=1,Dv=2,gd=3200,Ya=0,vd=1,Ki="",Ut="srgb",cr="srgb-linear",hr="linear",ot="srgb",Rr=7680,xd=519,_d=512,Sd=513,bd=514,Uc=515,Md=516,yd=517,Fc=518,Oc=519,kc=35044,Td=35048,Zo="300 es",di=2e3,ms=2001;function wd(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Ed(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function gs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Ad(){const s=gs("canvas");return s.style.display="block",s}const Jo={};function dr(...s){const e="THREE."+s.shift();console.log(e,...s)}function Bc(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ce(...s){s=Bc(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Fe(...s){s=Bc(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Fn(...s){const e=s.join(" ");e in Jo||(Jo[e]=!0,Ce(...s))}function Rd(s,e,t){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const Pd={[aa]:aa,[la]:da,[ca]:ca,[us]:ha,[oa]:oa,[da]:la,[ua]:ua,[ha]:us};class un{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const n=i[e];if(n!==void 0){const r=n.indexOf(t);r!==-1&&n.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,e);e.target=null}}}const Bt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Qo=1234567;const cs=Math.PI/180,Hn=180/Math.PI;function bi(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Bt[s&255]+Bt[s>>8&255]+Bt[s>>16&255]+Bt[s>>24&255]+"-"+Bt[e&255]+Bt[e>>8&255]+"-"+Bt[e>>16&15|64]+Bt[e>>24&255]+"-"+Bt[t&63|128]+Bt[t>>8&255]+"-"+Bt[t>>16&255]+Bt[t>>24&255]+Bt[i&255]+Bt[i>>8&255]+Bt[i>>16&255]+Bt[i>>24&255]).toLowerCase()}function Ze(s,e,t){return Math.max(e,Math.min(t,s))}function lo(s,e){return(s%e+e)%e}function Cd(s,e,t,i,n){return i+(s-e)*(n-i)/(t-e)}function Dd(s,e,t){return s!==e?(t-s)/(e-s):0}function hs(s,e,t){return(1-t)*s+t*e}function Id(s,e,t,i){return hs(s,e,1-Math.exp(-t*i))}function Ld(s,e=1){return e-Math.abs(lo(s,e*2)-e)}function Nd(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Ud(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Fd(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Od(s,e){return s+Math.random()*(e-s)}function kd(s){return s*(.5-Math.random())}function Bd(s){s!==void 0&&(Qo=s);let e=Qo+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Hd(s){return s*cs}function Vd(s){return s*Hn}function zd(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Gd(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Hc(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Wd(s,e,t,i,n){const r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+i)/2),h=a((e+i)/2),d=r((e-i)/2),u=a((e-i)/2),f=r((i-e)/2),g=a((i-e)/2);switch(n){case"XYX":s.set(o*h,c*d,c*u,o*l);break;case"YZY":s.set(c*u,o*h,c*d,o*l);break;case"ZXZ":s.set(c*d,c*u,o*h,o*l);break;case"XZX":s.set(o*h,c*g,c*f,o*l);break;case"YXY":s.set(c*f,o*h,c*g,o*l);break;case"ZYZ":s.set(c*g,c*f,o*h,o*l);break;default:Ce("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function _r(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function co(s,e){if(e.constructor===Float32Array)return s;const t=_r(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function ho(s,e){if(e.constructor===Float32Array)return s;const t=_r(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}const Iv={DEG2RAD:cs,RAD2DEG:Hn,generateUUID:bi,clamp:Ze,euclideanModulo:lo,mapLinear:Cd,inverseLerp:Dd,lerp:hs,damp:Id,pingpong:Ld,smoothstep:Nd,smootherstep:Ud,randInt:Fd,randFloat:Od,randFloatSpread:kd,seededRandom:Bd,degToRad:Hd,radToDeg:Vd,isPowerOfTwo:zd,ceilPowerOfTwo:Gd,floorPowerOfTwo:Hc,setQuaternionFromProperEuler:Wd,normalize:ho,denormalize:co},Eo=class Eo{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),n=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*n+e.x,this.y=r*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Eo.prototype.isVector2=!0;let $e=Eo;class ui{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,r,a,o){let c=i[n+0],l=i[n+1],h=i[n+2],d=i[n+3],u=r[a+0],f=r[a+1],g=r[a+2],M=r[a+3];if(d!==M||c!==u||l!==f||h!==g){let m=c*u+l*f+h*g+d*M;m<0&&(u=-u,f=-f,g=-g,M=-M,m=-m);let p=1-o;if(m<.9995){const y=Math.acos(m),E=Math.sin(y);p=Math.sin(p*y)/E,o=Math.sin(o*y)/E,c=c*p+u*o,l=l*p+f*o,h=h*p+g*o,d=d*p+M*o}else{c=c*p+u*o,l=l*p+f*o,h=h*p+g*o,d=d*p+M*o;const y=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=y,l*=y,h*=y,d*=y}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,n,r,a){const o=i[n],c=i[n+1],l=i[n+2],h=i[n+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*d+c*f-l*u,e[t+1]=c*g+h*u+l*d-o*f,e[t+2]=l*g+h*f+o*u-c*d,e[t+3]=h*g-o*d-c*u-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,n=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(n/2),d=o(r/2),u=c(i/2),f=c(n/2),g=c(r/2);switch(a){case"XYZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"YZX":this._x=u*h*d+l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d-u*f*g;break;case"XZY":this._x=u*h*d-l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d+u*f*g;break;default:Ce("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],n=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],u=i+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-n)*f}else if(i>o&&i>d){const f=2*Math.sqrt(1+i-o-d);this._w=(h-c)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+l)/f}else if(o>d){const f=2*Math.sqrt(1+o-i-d);this._w=(r-l)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+d-i-o);this._w=(a-n)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,n=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+a*o+n*l-r*c,this._y=n*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-n*o,this._w=a*h-i*o-n*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,n=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){const l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+i*t,this._y=this._y*c+n*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+n*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Ao=class Ao{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jo.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jo.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*n,this.y=r[1]*t+r[4]*i+r[7]*n,this.z=r[2]*t+r[5]*i+r[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,n=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*n-o*i),h=2*(o*t-r*n),d=2*(r*i-a*t);return this.x=t+c*l+a*d-o*h,this.y=i+c*h+o*l-r*d,this.z=n+c*d+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*n,this.y=r[1]*t+r[5]*i+r[9]*n,this.z=r[2]*t+r[6]*i+r[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,n=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=n*c-r*o,this.y=r*a-i*c,this.z=i*o-n*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Pr.copy(this).projectOnVector(e),this.sub(Pr)}reflect(e){return this.sub(Pr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ao.prototype.isVector3=!0;let k=Ao;const Pr=new k,jo=new ui,Ro=class Ro{constructor(e,t,i,n,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,c,l)}set(e,t,i,n,r,a,o,c,l){const h=this.elements;return h[0]=e,h[1]=n,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],d=i[7],u=i[2],f=i[5],g=i[8],M=n[0],m=n[3],p=n[6],y=n[1],E=n[4],T=n[7],P=n[2],R=n[5],v=n[8];return r[0]=a*M+o*y+c*P,r[3]=a*m+o*E+c*R,r[6]=a*p+o*T+c*v,r[1]=l*M+h*y+d*P,r[4]=l*m+h*E+d*R,r[7]=l*p+h*T+d*v,r[2]=u*M+f*y+g*P,r[5]=u*m+f*E+g*R,r[8]=u*p+f*T+g*v,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-i*r*h+i*o*c+n*r*l-n*a*c}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*a-o*l,u=o*c-h*r,f=l*r-a*c,g=t*d+i*u+n*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/g;return e[0]=d*M,e[1]=(n*l-h*i)*M,e[2]=(o*i-n*a)*M,e[3]=u*M,e[4]=(h*t-n*c)*M,e[5]=(n*r-o*t)*M,e[6]=f*M,e[7]=(i*c-l*t)*M,e[8]=(a*t-i*r)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-n*l,n*c,-n*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Fn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Cr.makeScale(e,t)),this}rotate(e){return Fn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Cr.makeRotation(-e)),this}translate(e,t){return Fn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Cr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ro.prototype.isMatrix3=!0;let ke=Ro;const Cr=new ke,el=new ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tl=new ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xd(){const s={enabled:!0,workingColorSpace:cr,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ot&&(n.r=Ni(n.r),n.g=Ni(n.g),n.b=Ni(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ot&&(n.r=On(n.r),n.g=On(n.g),n.b=On(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ki?hr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[cr]:{primaries:e,whitePoint:i,transfer:hr,toXYZ:el,fromXYZ:tl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:e,whitePoint:i,transfer:ot,toXYZ:el,fromXYZ:tl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}}),s}const je=Xd();function Ni(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function On(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let pn;class Yd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{pn===void 0&&(pn=gs("canvas")),pn.width=e.width,pn.height=e.height;const n=pn.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=pn}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=gs("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const n=i.getImageData(0,0,e.width,e.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=Ni(r[a]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ni(t[i]/255)*255):t[i]=Ni(t[i]);return{data:t,width:e.width,height:e.height}}else return Ce("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Kd=0;class uo{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=bi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(Dr(n[a].image)):r.push(Dr(n[a]))}else r=Dr(n);i.url=r}return t||(e.images[this.uuid]=i),i}}function Dr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Yd.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ce("Texture: Unable to serialize Texture."),{})}let $d=0;const Ir=new k;class Et extends un{constructor(e=Et.DEFAULT_IMAGE,t=Et.DEFAULT_MAPPING,i=Ci,n=Ci,r=bt,a=$i,o=hi,c=ei,l=Et.DEFAULT_ANISOTROPY,h=Ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=bi(),this.name="",this.source=new uo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new $e(0,0),this.repeat=new $e(1,1),this.center=new $e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ir).x}get height(){return this.source.getSize(Ir).y}get depth(){return this.source.getSize(Ir).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Ce(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const n=this[t];if(n===void 0){Ce(`Texture.setValues(): property '${t}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Rc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fa:e.x=e.x-Math.floor(e.x);break;case Ci:e.x=e.x<0?0:1;break;case pa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fa:e.y=e.y-Math.floor(e.y);break;case Ci:e.y=e.y<0?0:1;break;case pa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Et.DEFAULT_IMAGE=null;Et.DEFAULT_MAPPING=Rc;Et.DEFAULT_ANISOTROPY=1;const Po=class Po{constructor(e=0,t=0,i=0,n=1){this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,r;const c=e.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],g=c[9],M=c[2],m=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-M)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+M)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(l+1)/2,T=(f+1)/2,P=(p+1)/2,R=(h+u)/4,v=(d+M)/4,w=(g+m)/4;return E>T&&E>P?E<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(E),n=R/i,r=v/i):T>P?T<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(T),i=R/n,r=w/n):P<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(P),i=v/r,n=w/r),this.set(i,n,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(d-M)*(d-M)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(d-M)/y,this.z=(u-h)/y,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Po.prototype.isVector4=!0;let ht=Po;class qd extends un{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t),this.textures=[];const n=i.count;for(let r=0;r<n;r++)this.textures[r]=new Et({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:bt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const n=Object.assign({},e.textures[t].image);this.textures[t].source=new uo(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class xi extends qd{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Vc extends Et{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Zd extends Et{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const xr=class xr{constructor(e,t,i,n,r,a,o,c,l,h,d,u,f,g,M,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,c,l,h,d,u,f,g,M,m)}set(e,t,i,n,r,a,o,c,l,h,d,u,f,g,M,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=n,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=M,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xr().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,n=1/mn.setFromMatrixColumn(e,0).length(),r=1/mn.setFromMatrixColumn(e,1).length(),a=1/mn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,n=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(n),l=Math.sin(n),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const u=a*h,f=a*d,g=o*h,M=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=f+g*l,t[5]=u-M*l,t[9]=-o*c,t[2]=M-u*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){const u=c*h,f=c*d,g=l*h,M=l*d;t[0]=u+M*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=M+u*o,t[10]=a*c}else if(e.order==="ZXY"){const u=c*h,f=c*d,g=l*h,M=l*d;t[0]=u-M*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=M-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const u=a*h,f=a*d,g=o*h,M=o*d;t[0]=c*h,t[4]=g*l-f,t[8]=u*l+M,t[1]=c*d,t[5]=M*l+u,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const u=a*c,f=a*l,g=o*c,M=o*l;t[0]=c*h,t[4]=M-u*d,t[8]=g*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*d+g,t[10]=u-M*d}else if(e.order==="XZY"){const u=a*c,f=a*l,g=o*c,M=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=u*d+M,t[5]=a*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*h,t[10]=M*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jd,e,Qd)}lookAt(e,t,i){const n=this.elements;return Zt.subVectors(e,t),Zt.lengthSq()===0&&(Zt.z=1),Zt.normalize(),Bi.crossVectors(i,Zt),Bi.lengthSq()===0&&(Math.abs(i.z)===1?Zt.x+=1e-4:Zt.z+=1e-4,Zt.normalize(),Bi.crossVectors(i,Zt)),Bi.normalize(),Es.crossVectors(Zt,Bi),n[0]=Bi.x,n[4]=Es.x,n[8]=Zt.x,n[1]=Bi.y,n[5]=Es.y,n[9]=Zt.y,n[2]=Bi.z,n[6]=Es.z,n[10]=Zt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],d=i[5],u=i[9],f=i[13],g=i[2],M=i[6],m=i[10],p=i[14],y=i[3],E=i[7],T=i[11],P=i[15],R=n[0],v=n[4],w=n[8],H=n[12],U=n[1],O=n[5],W=n[9],q=n[13],I=n[2],$=n[6],J=n[10],X=n[14],se=n[3],B=n[7],C=n[11],L=n[15];return r[0]=a*R+o*U+c*I+l*se,r[4]=a*v+o*O+c*$+l*B,r[8]=a*w+o*W+c*J+l*C,r[12]=a*H+o*q+c*X+l*L,r[1]=h*R+d*U+u*I+f*se,r[5]=h*v+d*O+u*$+f*B,r[9]=h*w+d*W+u*J+f*C,r[13]=h*H+d*q+u*X+f*L,r[2]=g*R+M*U+m*I+p*se,r[6]=g*v+M*O+m*$+p*B,r[10]=g*w+M*W+m*J+p*C,r[14]=g*H+M*q+m*X+p*L,r[3]=y*R+E*U+T*I+P*se,r[7]=y*v+E*O+T*$+P*B,r[11]=y*w+E*W+T*J+P*C,r[15]=y*H+E*q+T*X+P*L,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],n=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],M=e[7],m=e[11],p=e[15],y=c*f-l*u,E=o*f-l*d,T=o*u-c*d,P=a*f-l*h,R=a*u-c*h,v=a*d-o*h;return t*(M*y-m*E+p*T)-i*(g*y-m*P+p*R)+n*(g*E-M*P+p*v)-r*(g*T-M*R+m*v)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],n=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-i*(r*h-o*c)+n*(r*l-a*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],M=e[13],m=e[14],p=e[15],y=t*o-i*a,E=t*c-n*a,T=t*l-r*a,P=i*c-n*o,R=i*l-r*o,v=n*l-r*c,w=h*M-d*g,H=h*m-u*g,U=h*p-f*g,O=d*m-u*M,W=d*p-f*M,q=u*p-f*m,I=y*q-E*W+T*O+P*U-R*H+v*w;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const $=1/I;return e[0]=(o*q-c*W+l*O)*$,e[1]=(n*W-i*q-r*O)*$,e[2]=(M*v-m*R+p*P)*$,e[3]=(u*R-d*v-f*P)*$,e[4]=(c*U-a*q-l*H)*$,e[5]=(t*q-n*U+r*H)*$,e[6]=(m*T-g*v-p*E)*$,e[7]=(h*v-u*T+f*E)*$,e[8]=(a*W-o*U+l*w)*$,e[9]=(i*U-t*W-r*w)*$,e[10]=(g*R-M*T+p*y)*$,e[11]=(d*T-h*R-f*y)*$,e[12]=(o*H-a*O-c*w)*$,e[13]=(t*O-i*H+n*w)*$,e[14]=(M*E-g*P-m*y)*$,e[15]=(h*P-d*E+u*y)*$,this}scale(e){const t=this.elements,i=e.x,n=e.y,r=e.z;return t[0]*=i,t[4]*=n,t[8]*=r,t[1]*=i,t[5]*=n,t[9]*=r,t[2]*=i,t[6]*=n,t[10]*=r,t[3]*=i,t[7]*=n,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),n=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-n*c,l*c+n*o,0,l*o+n*c,h*o+i,h*c-n*a,0,l*c-n*o,h*c+n*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,r,a){return this.set(1,i,r,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){const n=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,d=o+o,u=r*l,f=r*h,g=r*d,M=a*h,m=a*d,p=o*d,y=c*l,E=c*h,T=c*d,P=i.x,R=i.y,v=i.z;return n[0]=(1-(M+p))*P,n[1]=(f+T)*P,n[2]=(g-E)*P,n[3]=0,n[4]=(f-T)*R,n[5]=(1-(u+p))*R,n[6]=(m+y)*R,n[7]=0,n[8]=(g+E)*v,n[9]=(m-y)*v,n[10]=(1-(u+M))*v,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){const n=this.elements;e.x=n[12],e.y=n[13],e.z=n[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=mn.set(n[0],n[1],n[2]).length();const o=mn.set(n[4],n[5],n[6]).length(),c=mn.set(n[8],n[9],n[10]).length();r<0&&(a=-a),ai.copy(this);const l=1/a,h=1/o,d=1/c;return ai.elements[0]*=l,ai.elements[1]*=l,ai.elements[2]*=l,ai.elements[4]*=h,ai.elements[5]*=h,ai.elements[6]*=h,ai.elements[8]*=d,ai.elements[9]*=d,ai.elements[10]*=d,t.setFromRotationMatrix(ai),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,n,r,a,o=di,c=!1){const l=this.elements,h=2*r/(t-e),d=2*r/(i-n),u=(t+e)/(t-e),f=(i+n)/(i-n);let g,M;if(c)g=r/(a-r),M=a*r/(a-r);else if(o===di)g=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===ms)g=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=M,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,n,r,a,o=di,c=!1){const l=this.elements,h=2/(t-e),d=2/(i-n),u=-(t+e)/(t-e),f=-(i+n)/(i-n);let g,M;if(c)g=1/(a-r),M=a/(a-r);else if(o===di)g=-2/(a-r),M=-(a+r)/(a-r);else if(o===ms)g=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=M,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};xr.prototype.isMatrix4=!0;let We=xr;const mn=new k,ai=new We,Jd=new k(0,0,0),Qd=new k(1,1,1),Bi=new k,Es=new k,Zt=new k,il=new We,nl=new ui;class Ji{constructor(e=0,t=0,i=0,n=Ji.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const n=e.elements,r=n[0],a=n[4],o=n[8],c=n[1],l=n[5],h=n[9],d=n[2],u=n[6],f=n[10];switch(t){case"XYZ":this._y=Math.asin(Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ze(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ze(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ce("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return il.makeRotationFromQuaternion(e),this.setFromRotationMatrix(il,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nl.setFromEuler(this),this.setFromQuaternion(nl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ji.DEFAULT_ORDER="XYZ";class fo{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let jd=0;const sl=new k,gn=new ui,yi=new We,As=new k,$n=new k,eu=new k,tu=new ui,rl=new k(1,0,0),al=new k(0,1,0),ol=new k(0,0,1),ll={type:"added"},iu={type:"removed"},vn={type:"childadded",child:null},Lr={type:"childremoved",child:null};class Mt extends un{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Mt.DEFAULT_UP.clone();const e=new k,t=new Ji,i=new ui,n=new k(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new We},normalMatrix:{value:new ke}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=Mt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gn.setFromAxisAngle(e,t),this.quaternion.multiply(gn),this}rotateOnWorldAxis(e,t){return gn.setFromAxisAngle(e,t),this.quaternion.premultiply(gn),this}rotateX(e){return this.rotateOnAxis(rl,e)}rotateY(e){return this.rotateOnAxis(al,e)}rotateZ(e){return this.rotateOnAxis(ol,e)}translateOnAxis(e,t){return sl.copy(e).applyQuaternion(this.quaternion),this.position.add(sl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rl,e)}translateY(e){return this.translateOnAxis(al,e)}translateZ(e){return this.translateOnAxis(ol,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?As.copy(e):As.set(e,t,i);const n=this.parent;this.updateWorldMatrix(!0,!1),$n.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt($n,As,this.up):yi.lookAt(As,$n,this.up),this.quaternion.setFromRotationMatrix(yi),n&&(yi.extractRotation(n.matrixWorld),gn.setFromRotationMatrix(yi),this.quaternion.premultiply(gn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Fe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ll),vn.child=e,this.dispatchEvent(vn),vn.child=null):Fe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(iu),Lr.child=e,this.dispatchEvent(Lr),Lr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ll),vn.child=e,this.dispatchEvent(vn),vn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($n,e,eu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($n,tu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,n=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*n,r[13]+=i-r[1]*t-r[5]*i-r[9]*n,r[14]+=n-r[2]*t-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));n.material=o}else n.material=r(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];n.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=n,i;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const n=e.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Mt.DEFAULT_UP=new k(0,1,0);Mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class ti extends Mt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const nu={type:"move"};class Nr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ti,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ti,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ti,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const M of e.hand.values()){const m=t.getJointPose(M,i),p=this._getHandJoint(l,M);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&u>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(nu)))}return o!==null&&(o.visible=n!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new ti;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const zc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hi={h:0,s:0,l:0},Rs={h:0,s:0,l:0};function Ur(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Xe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,je.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=je.workingColorSpace){return this.r=e,this.g=t,this.b=i,je.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=je.workingColorSpace){if(e=lo(e,1),t=Ze(t,0,1),i=Ze(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Ur(a,r,e+1/3),this.g=Ur(a,r,e),this.b=Ur(a,r,e-1/3)}return je.colorSpaceToWorking(this,n),this}setStyle(e,t=Ut){function i(r){r!==void 0&&parseFloat(r)<1&&Ce("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ce("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ce("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){const i=zc[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ce("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ni(e.r),this.g=Ni(e.g),this.b=Ni(e.b),this}copyLinearToSRGB(e){return this.r=On(e.r),this.g=On(e.g),this.b=On(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return je.workingToColorSpace(Ht.copy(this),e),Math.round(Ze(Ht.r*255,0,255))*65536+Math.round(Ze(Ht.g*255,0,255))*256+Math.round(Ze(Ht.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=je.workingColorSpace){je.workingToColorSpace(Ht.copy(this),t);const i=Ht.r,n=Ht.g,r=Ht.b,a=Math.max(i,n,r),o=Math.min(i,n,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case i:c=(n-r)/d+(n<r?6:0);break;case n:c=(r-i)/d+2;break;case r:c=(i-n)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=je.workingColorSpace){return je.workingToColorSpace(Ht.copy(this),t),e.r=Ht.r,e.g=Ht.g,e.b=Ht.b,e}getStyle(e=Ut){je.workingToColorSpace(Ht.copy(this),e);const t=Ht.r,i=Ht.g,n=Ht.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(Hi),this.setHSL(Hi.h+e,Hi.s+t,Hi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Hi),e.getHSL(Rs);const i=hs(Hi.h,Rs.h,t),n=hs(Hi.s,Rs.s,t),r=hs(Hi.l,Rs.l,t);return this.setHSL(i,n,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,n=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*n,this.g=r[1]*t+r[4]*i+r[7]*n,this.b=r[2]*t+r[5]*i+r[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ht=new Xe;Xe.NAMES=zc;class su extends Mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ji,this.environmentIntensity=1,this.environmentRotation=new Ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const oi=new k,Ti=new k,Fr=new k,wi=new k,xn=new k,_n=new k,cl=new k,Or=new k,kr=new k,Br=new k,Hr=new ht,Vr=new ht,zr=new ht;class ci{constructor(e=new k,t=new k,i=new k){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),oi.subVectors(e,t),n.cross(oi);const r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(e,t,i,n,r){oi.subVectors(n,t),Ti.subVectors(i,t),Fr.subVectors(e,t);const a=oi.dot(oi),o=oi.dot(Ti),c=oi.dot(Fr),l=Ti.dot(Ti),h=Ti.dot(Fr),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(l*c-o*h)*u,g=(a*h-o*c)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(e,t,i,n,r,a,o,c){return this.getBarycoord(e,t,i,n,wi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,wi.x),c.addScaledVector(a,wi.y),c.addScaledVector(o,wi.z),c)}static getInterpolatedAttribute(e,t,i,n,r,a){return Hr.setScalar(0),Vr.setScalar(0),zr.setScalar(0),Hr.fromBufferAttribute(e,t),Vr.fromBufferAttribute(e,i),zr.fromBufferAttribute(e,n),a.setScalar(0),a.addScaledVector(Hr,r.x),a.addScaledVector(Vr,r.y),a.addScaledVector(zr,r.z),a}static isFrontFacing(e,t,i,n){return oi.subVectors(i,t),Ti.subVectors(e,t),oi.cross(Ti).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return oi.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),oi.cross(Ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ci.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ci.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,r){return ci.getInterpolation(e,this.a,this.b,this.c,t,i,n,r)}containsPoint(e){return ci.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ci.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,n=this.b,r=this.c;let a,o;xn.subVectors(n,i),_n.subVectors(r,i),Or.subVectors(e,i);const c=xn.dot(Or),l=_n.dot(Or);if(c<=0&&l<=0)return t.copy(i);kr.subVectors(e,n);const h=xn.dot(kr),d=_n.dot(kr);if(h>=0&&d<=h)return t.copy(n);const u=c*d-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(i).addScaledVector(xn,a);Br.subVectors(e,r);const f=xn.dot(Br),g=_n.dot(Br);if(g>=0&&f<=g)return t.copy(r);const M=f*l-c*g;if(M<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(i).addScaledVector(_n,o);const m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return cl.subVectors(r,n),o=(d-h)/(d-h+(f-g)),t.copy(n).addScaledVector(cl,o);const p=1/(m+M+u);return a=M*p,o=u*p,t.copy(i).addScaledVector(xn,a).addScaledVector(_n,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ji{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(li.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(li.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=li.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,li):li.fromBufferAttribute(r,a),li.applyMatrix4(e.matrixWorld),this.expandByPoint(li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ps.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ps.copy(i.boundingBox)),Ps.applyMatrix4(e.matrixWorld),this.union(Ps)}const n=e.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,li),li.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qn),Cs.subVectors(this.max,qn),Sn.subVectors(e.a,qn),bn.subVectors(e.b,qn),Mn.subVectors(e.c,qn),Vi.subVectors(bn,Sn),zi.subVectors(Mn,bn),sn.subVectors(Sn,Mn);let t=[0,-Vi.z,Vi.y,0,-zi.z,zi.y,0,-sn.z,sn.y,Vi.z,0,-Vi.x,zi.z,0,-zi.x,sn.z,0,-sn.x,-Vi.y,Vi.x,0,-zi.y,zi.x,0,-sn.y,sn.x,0];return!Gr(t,Sn,bn,Mn,Cs)||(t=[1,0,0,0,1,0,0,0,1],!Gr(t,Sn,bn,Mn,Cs))?!1:(Ds.crossVectors(Vi,zi),t=[Ds.x,Ds.y,Ds.z],Gr(t,Sn,bn,Mn,Cs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ei),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ei=[new k,new k,new k,new k,new k,new k,new k,new k],li=new k,Ps=new ji,Sn=new k,bn=new k,Mn=new k,Vi=new k,zi=new k,sn=new k,qn=new k,Cs=new k,Ds=new k,rn=new k;function Gr(s,e,t,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){rn.fromArray(s,r);const o=n.x*Math.abs(rn.x)+n.y*Math.abs(rn.y)+n.z*Math.abs(rn.z),c=e.dot(rn),l=t.dot(rn),h=i.dot(rn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const wt=new k,Is=new $e;let ru=0;class Ui extends un{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ru++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=kc,this.updateRanges=[],this.gpuType=ni,this.version=0,this._normalizationScale=e!==void 0?_r(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Is.fromBufferAttribute(this,t),Is.applyMatrix3(e),this.setXY(t,Is.x,Is.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix3(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix4(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.applyNormalMatrix(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.transformDirection(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):co(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):ho(e,this.array)}}class Gc extends Ui{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Wc extends Ui{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class qt extends Ui{constructor(e,t,i){super(new Float32Array(e),t,i)}}const au=new ji,Zn=new k,Wr=new k;class Fi{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):au.setFromPoints(e).getCenter(i);let n=0;for(let r=0,a=e.length;r<a;r++)n=Math.max(n,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zn.subVectors(e,this.center);const t=Zn.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(Zn,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zn.copy(e.center).add(Wr)),this.expandByPoint(Zn.copy(e.center).sub(Wr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let ou=0;const ii=new We,Xr=new Mt,yn=new k,Jt=new ji,Jn=new ji,Lt=new k;class fi extends un{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ou++}),this.uuid=bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wd(e)?Wc:Gc)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new ke().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ii.makeRotationFromQuaternion(e),this.applyMatrix4(ii),this}rotateX(e){return ii.makeRotationX(e),this.applyMatrix4(ii),this}rotateY(e){return ii.makeRotationY(e),this.applyMatrix4(ii),this}rotateZ(e){return ii.makeRotationZ(e),this.applyMatrix4(ii),this}translate(e,t,i){return ii.makeTranslation(e,t,i),this.applyMatrix4(ii),this}scale(e,t,i){return ii.makeScale(e,t,i),this.applyMatrix4(ii),this}lookAt(e){return Xr.lookAt(e),Xr.updateMatrix(),this.applyMatrix4(Xr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yn).negate(),this.translate(yn.x,yn.y,yn.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let n=0,r=e.length;n<r;n++){const a=e[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new qt(i,3))}else{const i=Math.min(e.length,t.count);for(let n=0;n<i;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&Ce("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ji);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){const r=t[i];Jt.setFromBufferAttribute(r),this.morphTargetsRelative?(Lt.addVectors(this.boundingBox.min,Jt.min),this.boundingBox.expandByPoint(Lt),Lt.addVectors(this.boundingBox.max,Jt.max),this.boundingBox.expandByPoint(Lt)):(this.boundingBox.expandByPoint(Jt.min),this.boundingBox.expandByPoint(Jt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){const i=this.boundingSphere.center;if(Jt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Jn.setFromBufferAttribute(o),this.morphTargetsRelative?(Lt.addVectors(Jt.min,Jn.min),Jt.expandByPoint(Lt),Lt.addVectors(Jt.max,Jn.max),Jt.expandByPoint(Lt)):(Jt.expandByPoint(Jn.min),Jt.expandByPoint(Jn.max))}Jt.getCenter(i);let n=0;for(let r=0,a=e.count;r<a;r++)Lt.fromBufferAttribute(e,r),n=Math.max(n,i.distanceToSquared(Lt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Lt.fromBufferAttribute(o,l),c&&(yn.fromBufferAttribute(e,l),Lt.add(yn)),n=Math.max(n,i.distanceToSquared(Lt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,n=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ui(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],c=[],l=new Uint8Array(i.count);for(let H=0;H<i.count;H++)o[H]=new k,c[H]=new k;const h=new k,d=new k,u=new k,f=new $e,g=new $e,M=new $e,m=new k,p=new k;function y(H,U,O){l[H]=l[U]=l[O]=1,h.fromBufferAttribute(i,H),d.fromBufferAttribute(i,U),u.fromBufferAttribute(i,O),f.fromBufferAttribute(r,H),g.fromBufferAttribute(r,U),M.fromBufferAttribute(r,O),d.sub(h),u.sub(h),g.sub(f),M.sub(f);const W=1/(g.x*M.y-M.x*g.y);isFinite(W)&&(m.copy(d).multiplyScalar(M.y).addScaledVector(u,-g.y).multiplyScalar(W),p.copy(u).multiplyScalar(g.x).addScaledVector(d,-M.x).multiplyScalar(W),o[H].add(m),o[U].add(m),o[O].add(m),c[H].add(p),c[U].add(p),c[O].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let H=0,U=E.length;H<U;++H){const O=E[H],W=O.start,q=O.count;for(let I=W,$=W+q;I<$;I+=3)y(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const T=new k,P=new k,R=new k,v=new k;function w(H){R.fromBufferAttribute(n,H),v.copy(R);const U=o[H];T.copy(U),T.sub(R.multiplyScalar(R.dot(U))).normalize(),P.crossVectors(v,U);const W=P.dot(c[H])<0?-1:1;a.setXYZW(H,T.x,T.y,T.z,W)}for(let H=0,U=i.count;H<U;++H)l[H]&&w(H);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Ui(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);const n=new k,r=new k,a=new k,o=new k,c=new k,l=new k,h=new k,d=new k;if(e)for(let u=0,f=e.count;u<f;u+=3){const g=e.getX(u+0),M=e.getX(u+1),m=e.getX(u+2);n.fromBufferAttribute(t,g),r.fromBufferAttribute(t,M),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(n,r),h.cross(d),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,M),l.fromBufferAttribute(i,m),o.add(h),c.add(h),l.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(M,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,f=t.count;u<f;u+=3)n.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(n,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Lt.fromBufferAttribute(e,t),Lt.normalize(),e.setXYZ(t,Lt.x,Lt.y,Lt.z)}toNonIndexed(){function e(o,c){const l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h);let f=0,g=0;for(let M=0,m=c.length;M<m;M++){o.isInterleavedBufferAttribute?f=c[M]*o.data.stride+o.offset:f=c[M]*h;for(let p=0;p<h;p++)u[g++]=l[f++]}return new Ui(u,h,d)}if(this.index===null)return Ce("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new fi,i=this.index.array,n=this.attributes;for(const o in n){const c=n[o],l=e(c,i);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){const u=l[h],f=e(u,i);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const n={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){const f=l[d];h.push(f.toJSON(e.data))}h.length>0&&(n[c]=h,r=!0)}r&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const n=e.attributes;for(const l in n){const h=n[l];this.setAttribute(l,h.clone(t))}const r=e.morphAttributes;for(const l in r){const h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,h=a.length;l<h;l++){const d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Lv{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=kc,this.updateRanges=[],this.version=0,this.uuid=bi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let n=0,r=this.stride;n<r;n++)this.array[e+n]=t.array[i+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=hl(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=hl(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function hl(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=bi()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}const Gt=new k;class Xc{constructor(e,t,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=n,this._normalizationScale=e!==void 0?_r(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this.data.array[e+3]=r,this}clone(e){if(e===void 0){dr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[n+r])}return new Ui(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Xc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){dr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):co(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):ho(e,this.data.array)}}const Yr=new k,lu=new k,cu=new ke;class Pi{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const n=Yr.subVectors(i,t).cross(lu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const n=e.delta(Yr),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||cu.getNormalMatrix(e),n=this.coplanarPoint(Yr).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let hu=0;class fn extends un{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hu++}),this.uuid=bi(),this.name="",this.type="Material",this.blending=ls,this.side=hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xc,this.blendDst=_c,this.blendEquation=In,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rr,this.stencilZFail=Rr,this.stencilZPass=Rr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Ce(`Material: parameter '${t}' has value of undefined.`);continue}const n=this[t];if(n===void 0){Ce(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=n(e.textures),a=n(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Pi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new $e().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new $e().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const n=t.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Ai=new k,Kr=new k,Ls=new k,Ns=new k;class xs{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ai.copy(this.origin).addScaledVector(this.direction,t),Ai.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){Kr.copy(e).add(t).multiplyScalar(.5),Ls.copy(t).sub(e).normalize(),Ns.copy(this.origin).sub(Kr);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Ls),o=Ns.dot(this.direction),c=-Ns.dot(Ls),l=Ns.lengthSq(),h=Math.abs(1-a*a);let d,u,f,g;if(h>0)if(d=a*c-o,u=a*o-c,g=r*h,d>=0)if(u>=-g)if(u<=g){const M=1/h;d*=M,u*=M,f=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=g?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(Kr).addScaledVector(Ls,u),f}intersectSphere(e,t){if(e.radius<0)return null;Ai.subVectors(e.center,this.origin);const i=Ai.dot(this.direction),n=Ai.dot(Ai)-i*i,r=e.radius*e.radius;if(n>r)return null;const a=Math.sqrt(r-n),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,n=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,n=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),d>=0?(o=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),i>c||o>n)||((o>i||i!==i)&&(i=o),(c<n||n!==n)&&(n=c),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,Ai)!==null}intersectTriangle(e,t,i,n,r){const a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,g=t.x-a.x,M=t.y-a.y,m=t.z-a.z,p=i.x-a.x,y=i.y-a.y,E=i.z-a.z,T=Math.abs(c),P=Math.abs(l),R=Math.abs(h);let v,w,H,U,O,W,q,I,$,J,X,se;if(T>=P&&T>=R?(H=c,W=d,$=g,se=p,c>=0?(v=l,w=h,U=u,O=f,q=M,I=m,J=y,X=E):(v=h,w=l,U=f,O=u,q=m,I=M,J=E,X=y)):P>=R?(H=l,W=u,$=M,se=y,l>=0?(v=h,w=c,U=f,O=d,q=m,I=g,J=E,X=p):(v=c,w=h,U=d,O=f,q=g,I=m,J=p,X=E)):(H=h,W=f,$=m,se=E,h>=0?(v=c,w=l,U=d,O=u,q=g,I=M,J=p,X=y):(v=l,w=c,U=u,O=d,q=M,I=g,J=y,X=p)),H===0)return null;const B=v/H,C=w/H,L=1/H,ie=U-B*W,ne=O-C*W,K=q-B*$,re=I-C*$,ve=J-B*se,Te=X-C*se,le=ve*re-Te*K,De=ie*Te-ne*ve,Be=K*ne-re*ie;if(n){if(le<0||De<0||Be<0)return null}else if((le<0||De<0||Be<0)&&(le>0||De>0||Be>0))return null;const be=le+De+Be;if(be===0)return null;const Ne=L*(le*W+De*$+Be*se);return(be>0?Ne<0:Ne>0)?null:this.at(Ne/be,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Kt extends fn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.combine=Sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const dl=new We,an=new xs,Us=new Fi,ul=new k,Fs=new k,Os=new k,ks=new k,$r=new k,Bs=new k,fl=new k,Hs=new k;class yt extends Mt{constructor(e=new fi,t=new Kt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){const o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);const o=this.morphTargetInfluences;if(r&&o){Bs.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],d=r[c];h!==0&&($r.fromBufferAttribute(d,e),a?Bs.addScaledVector($r,h):Bs.addScaledVector($r.sub(t),h))}t.add(Bs)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Us.copy(i.boundingSphere),Us.applyMatrix4(r),an.copy(e.ray).recast(e.near),!(Us.containsPoint(an.origin)===!1&&(an.intersectSphere(Us,ul)===null||an.origin.distanceToSquared(ul)>(e.far-e.near)**2))&&(dl.copy(r).invert(),an.copy(e.ray).applyMatrix4(dl),!(i.boundingBox!==null&&an.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,an)))}_computeIntersections(e,t,i){let n;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,M=u.length;g<M;g++){const m=u[g],p=a[m.materialIndex],y=Math.max(m.start,f.start),E=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let T=y,P=E;T<P;T+=3){const R=o.getX(T),v=o.getX(T+1),w=o.getX(T+2);n=Vs(this,p,e,i,l,h,d,R,v,w),n&&(n.faceIndex=Math.floor(T/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{const g=Math.max(0,f.start),M=Math.min(o.count,f.start+f.count);for(let m=g,p=M;m<p;m+=3){const y=o.getX(m),E=o.getX(m+1),T=o.getX(m+2);n=Vs(this,a,e,i,l,h,d,y,E,T),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,M=u.length;g<M;g++){const m=u[g],p=a[m.materialIndex],y=Math.max(m.start,f.start),E=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let T=y,P=E;T<P;T+=3){const R=T,v=T+1,w=T+2;n=Vs(this,p,e,i,l,h,d,R,v,w),n&&(n.faceIndex=Math.floor(T/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{const g=Math.max(0,f.start),M=Math.min(c.count,f.start+f.count);for(let m=g,p=M;m<p;m+=3){const y=m,E=m+1,T=m+2;n=Vs(this,a,e,i,l,h,d,y,E,T),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}}}function du(s,e,t,i,n,r,a,o){let c;if(e.side===$t?c=i.intersectTriangle(a,r,n,!0,o):c=i.intersectTriangle(n,r,a,e.side===hn,o),c===null)return null;Hs.copy(o),Hs.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(Hs);return l<t.near||l>t.far?null:{distance:l,point:Hs.clone(),object:s}}function Vs(s,e,t,i,n,r,a,o,c,l){s.getVertexPosition(o,Fs),s.getVertexPosition(c,Os),s.getVertexPosition(l,ks);const h=du(s,e,t,i,Fs,Os,ks,fl);if(h){const d=new k;ci.getBarycoord(fl,Fs,Os,ks,d),n&&(h.uv=ci.getInterpolatedAttribute(n,o,c,l,d,new $e)),r&&(h.uv1=ci.getInterpolatedAttribute(r,o,c,l,d,new $e)),a&&(h.normal=ci.getInterpolatedAttribute(a,o,c,l,d,new k),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:c,c:l,normal:new k,materialIndex:0};ci.getNormal(Fs,Os,ks,u.normal),h.face=u,h.barycoord=d}return h}const Qn=new ht,pl=new ht,ml=new ht,uu=new ht,gl=new We,zs=new k,qr=new Fi,vl=new We,Zr=new xs;class Nv extends yt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Xo,this.bindMatrix=new We,this.bindMatrixInverse=new We,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ji),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,zs),this.boundingBox.expandByPoint(zs)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Fi),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,zs),this.boundingSphere.expandByPoint(zs)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qr.copy(this.boundingSphere),qr.applyMatrix4(n),e.ray.intersectsSphere(qr)!==!1&&(vl.copy(n).invert(),Zr.copy(e.ray).applyMatrix4(vl),!(this.boundingBox!==null&&Zr.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Zr)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new ht,t=this.geometry.attributes.skinWeight;for(let i=0,n=t.count;i<n;i++){e.fromBufferAttribute(t,i);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Xo?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===fd?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ce("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const i=this.skeleton,n=this.geometry;pl.fromBufferAttribute(n.attributes.skinIndex,e),ml.fromBufferAttribute(n.attributes.skinWeight,e),t.isVector4?(Qn.copy(t),t.set(0,0,0,0)):(Qn.set(t.x,t.y,t.z,1),t.set(0,0,0)),Qn.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const a=ml.getComponent(r);if(a!==0){const o=pl.getComponent(r);gl.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(uu.copy(Qn).applyMatrix4(gl),a)}}return t.isVector4&&(t.w=Qn.w),t.applyMatrix4(this.bindMatrixInverse)}}class fu extends Mt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class po extends Et{constructor(e=null,t=1,i=1,n,r,a,o,c,l=Ft,h=Ft,d,u){super(null,a,o,c,l,h,n,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const xl=new We,pu=new We;class Yc{constructor(e=[],t=[]){this.uuid=bi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ce("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new We)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const i=new We;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const e=this.bones,t=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:pu;xl.multiplyMatrices(o,t[r]),xl.toArray(i,r*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new Yc(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const i=new po(t,e,e,hi,ni);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){const n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,n=e.bones.length;i<n;i++){const r=e.bones[i];let a=t[r];a===void 0&&(Ce("Skeleton: No bone found with UUID:",r),a=new fu),this.bones.push(a),this.boneInverses.push(new We().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,i=this.boneInverses;for(let n=0,r=t.length;n<r;n++){const a=t[n];e.bones.push(a.uuid);const o=i[n];e.boneInverses.push(o.toArray())}return e}}class Ka extends Ui{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Tn=new We,_l=new We,Gs=[],Sl=new ji,mu=new We,jn=new yt,es=new Fi;class gu extends yt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ka(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,mu)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ji),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Tn),Sl.copy(e.boundingBox).applyMatrix4(Tn),this.boundingBox.union(Sl)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Tn),es.copy(e.boundingSphere).applyMatrix4(Tn),this.boundingSphere.union(es)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(e,t){const i=this.matrixWorld,n=this.count;if(jn.geometry=this.geometry,jn.material=this.material,jn.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),es.copy(this.boundingSphere),es.applyMatrix4(i),e.ray.intersectsSphere(es)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,Tn),_l.multiplyMatrices(i,Tn),jn.matrixWorld=_l,jn.raycast(e,Gs);for(let a=0,o=Gs.length;a<o;a++){const c=Gs[a];c.instanceId=r,c.object=this,t.push(c)}Gs.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ka(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new po(new Float32Array(n*this.count),n,this.count,so,ni));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<i.length;l++)a+=i[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=n*e;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const on=new Fi,vu=new $e(.5,.5),Ws=new k;class vs{constructor(e=new Pi,t=new Pi,i=new Pi,n=new Pi,r=new Pi,a=new Pi){this.planes=[e,t,i,n,r,a]}set(e,t,i,n,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=di,i=!1){const n=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],M=r[9],m=r[10],p=r[11],y=r[12],E=r[13],T=r[14],P=r[15];if(n[0].setComponents(l-a,f-h,p-g,P-y).normalize(),n[1].setComponents(l+a,f+h,p+g,P+y).normalize(),n[2].setComponents(l+o,f+d,p+M,P+E).normalize(),n[3].setComponents(l-o,f-d,p-M,P-E).normalize(),i)n[4].setComponents(c,u,m,T).normalize(),n[5].setComponents(l-c,f-u,p-m,P-T).normalize();else if(n[4].setComponents(l-c,f-u,p-m,P-T).normalize(),t===di)n[5].setComponents(l+c,f+u,p+m,P+T).normalize();else if(t===ms)n[5].setComponents(c,u,m,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),on.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),on.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(on)}intersectsSprite(e){on.center.set(0,0,0);const t=vu.distanceTo(e.center);return on.radius=.7071067811865476+t,on.applyMatrix4(e.matrixWorld),this.intersectsSphere(on)}intersectsSphere(e){const t=this.planes,i=e.center,n=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const n=t[i];if(Ws.x=n.normal.x>0?e.max.x:e.min.x,Ws.y=n.normal.y>0?e.max.y:e.min.y,Ws.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(Ws)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const bl=new We;class mo{constructor(){this.coordinateSystem=di,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let n=0;n<t.length;n++){const r=t[n];bl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new vs),i[n].setFromProjectionMatrix(bl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let n=0;n<e._count;n++)t[n]===void 0&&(t[n]=new vs),t[n].copy(i[n]);return this._count=e._count,this}clone(){return new mo().copy(this)}}class Kc extends fn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ur=new k,fr=new k,Ml=new We,ts=new xs,Xs=new Fi,Jr=new k,yl=new k;class go extends Mt{constructor(e=new fi,t=new Kc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let n=1,r=t.count;n<r;n++)ur.fromBufferAttribute(t,n-1),fr.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=ur.distanceTo(fr);e.setAttribute("lineDistance",new qt(i,1))}else Ce("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,n=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Xs.copy(i.boundingSphere),Xs.applyMatrix4(n),Xs.radius+=r,e.ray.intersectsSphere(Xs)===!1)return;Ml.copy(n).invert(),ts.copy(e.ray).applyMatrix4(Ml);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){const f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let M=f,m=g-1;M<m;M+=l){const p=h.getX(M),y=h.getX(M+1),E=Ys(this,e,ts,c,p,y,M);E&&t.push(E)}if(this.isLineLoop){const M=h.getX(g-1),m=h.getX(f),p=Ys(this,e,ts,c,M,m,g-1);p&&t.push(p)}}else{const f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let M=f,m=g-1;M<m;M+=l){const p=Ys(this,e,ts,c,M,M+1,M);p&&t.push(p)}if(this.isLineLoop){const M=Ys(this,e,ts,c,g-1,f,g-1);M&&t.push(M)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){const o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Ys(s,e,t,i,n,r,a){const o=s.geometry.attributes.position;if(ur.fromBufferAttribute(o,n),fr.fromBufferAttribute(o,r),t.distanceSqToSegment(ur,fr,Jr,yl)>i)return;Jr.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(Jr);if(!(l<e.near||l>e.far))return{distance:l,point:yl.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}const Tl=new k,wl=new k;class Uv extends go{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let n=0,r=t.count;n<r;n+=2)Tl.fromBufferAttribute(t,n),wl.fromBufferAttribute(t,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Tl.distanceTo(wl);e.setAttribute("lineDistance",new qt(i,1))}else Ce("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Fv extends go{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class xu extends fn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const El=new We,$a=new xs,Ks=new Fi,$s=new k;class Ov extends Mt{constructor(e=new fi,t=new xu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,n=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ks.copy(i.boundingSphere),Ks.applyMatrix4(n),Ks.radius+=r,e.ray.intersectsSphere(Ks)===!1)return;El.copy(n).invert(),$a.copy(e.ray).applyMatrix4(El);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,d=i.attributes.position;if(l!==null){const u=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=u,M=f;g<M;g++){const m=l.getX(g);$s.fromBufferAttribute(d,m),Al($s,m,c,n,e,t,this)}}else{const u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=u,M=f;g<M;g++)$s.fromBufferAttribute(d,g),Al($s,g,c,n,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){const o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Al(s,e,t,i,n,r,a){const o=$a.distanceSqToPoint(s);if(o<t){const c=new k;$a.closestPointToPoint(s,c),c.applyMatrix4(i);const l=n.ray.origin.distanceTo(c);if(l<n.near||l>n.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class pr extends Et{constructor(e,t,i,n,r=bt,a=bt,o,c,l){super(e,t,i,n,r,a,o,c,l),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;const h=this;function d(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=e.requestVideoFrameCallback(d)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(d))}clone(){return new this.constructor(this.image).copy(this)}update(){const e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}}class $c extends Et{constructor(e=[],t=kn,i,n,r,a,o,c,l,h){super(e,t,i,n,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ln extends Et{constructor(e,t,i,n,r,a,o,c,l){super(e,t,i,n,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Vn extends Et{constructor(e,t,i=_i,n,r,a,o=Ft,c=Ft,l,h=Zi,d=1){if(h!==Zi&&h!==qi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:d};super(u,n,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new uo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class qc extends Vn{constructor(e,t=_i,i=kn,n,r,a=Ft,o=Ft,c,l=Zi){const h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,i,n,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Zc extends Et{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class _s extends fi{constructor(e=1,t=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};const o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],d=[];let u=0,f=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,n,a,2),g("x","z","y",1,-1,e,i,-t,n,a,3),g("x","y","z",1,-1,e,t,i,n,r,4),g("x","y","z",-1,-1,e,t,-i,n,r,5),this.setIndex(c),this.setAttribute("position",new qt(l,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(d,2));function g(M,m,p,y,E,T,P,R,v,w,H){const U=T/v,O=P/w,W=T/2,q=P/2,I=R/2,$=v+1,J=w+1;let X=0,se=0;const B=new k;for(let C=0;C<J;C++){const L=C*O-q;for(let ie=0;ie<$;ie++){const ne=ie*U-W;B[M]=ne*y,B[m]=L*E,B[p]=I,l.push(B.x,B.y,B.z),B[M]=0,B[m]=0,B[p]=R>0?1:-1,h.push(B.x,B.y,B.z),d.push(ie/v),d.push(1-C/w),X+=1}}for(let C=0;C<w;C++)for(let L=0;L<v;L++){const ie=u+L+$*C,ne=u+L+$*(C+1),K=u+(L+1)+$*(C+1),re=u+(L+1)+$*C;c.push(ie,ne,re),c.push(ne,K,re),se+=6}o.addGroup(f,se,H),f+=se,u+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class si extends fi{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};const r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(n),l=o+1,h=c+1,d=e/o,u=t/c,f=[],g=[],M=[],m=[];for(let p=0;p<h;p++){const y=p*u-a;for(let E=0;E<l;E++){const T=E*d-r;g.push(T,-y,0),M.push(0,0,1),m.push(E/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<o;y++){const E=y+l*p,T=y+l*(p+1),P=y+1+l*(p+1),R=y+1+l*p;f.push(E,T,R),f.push(T,P,R)}this.setIndex(f),this.setAttribute("position",new qt(g,3)),this.setAttribute("normal",new qt(M,3)),this.setAttribute("uv",new qt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new si(e.width,e.height,e.widthSegments,e.heightSegments)}}class vo extends fi{constructor(e=1,t=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(a+o,Math.PI);let l=0;const h=[],d=new k,u=new k,f=[],g=[],M=[],m=[];for(let p=0;p<=i;p++){const y=[],E=p/i,T=a+E*o,P=e*Math.cos(T),R=Math.sqrt(e*e-P*P);let v=0;p===0&&a===0?v=.5/t:p===i&&c===Math.PI&&(v=-.5/t);for(let w=0;w<=t;w++){const H=w/t,U=n+H*r;d.x=-R*Math.cos(U),d.y=P,d.z=R*Math.sin(U),g.push(d.x,d.y,d.z),u.copy(d).normalize(),M.push(u.x,u.y,u.z),m.push(H+v,1-E),y.push(l++)}h.push(y)}for(let p=0;p<i;p++)for(let y=0;y<t;y++){const E=h[p][y+1],T=h[p][y],P=h[p+1][y],R=h[p+1][y+1];(p!==0||a>0)&&f.push(E,T,R),(p!==i-1||c<Math.PI)&&f.push(T,P,R)}this.setIndex(f),this.setAttribute("position",new qt(g,3)),this.setAttribute("normal",new qt(M,3)),this.setAttribute("uv",new qt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vo(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function zn(s){const e={};for(const t in s){e[t]={};for(const i in s[t]){const n=s[t][i];if(Rl(n))n.isRenderTargetTexture?(Ce("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone();else if(Array.isArray(n))if(Rl(n[0])){const r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();e[t][i]=r}else e[t][i]=n.slice();else e[t][i]=n}}return e}function Xt(s){const e={};for(let t=0;t<s.length;t++){const i=zn(s[t]);for(const n in i)e[n]=i[n]}return e}function Rl(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function _u(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Jc(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:je.workingColorSpace}const Su={clone:zn,merge:Xt};var bu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qi extends fn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bu,this.fragmentShader=Mu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zn(e.uniforms),this.uniformsGroups=_u(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const n in this.uniforms){const a=this.uniforms[n].value;a&&a.isTexture?t.uniforms[n]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[n]={type:"m4",value:a.toArray()}:t.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const n=e.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=t[n.value]||null;break;case"c":this.uniforms[i].value=new Xe().setHex(n.value);break;case"v2":this.uniforms[i].value=new $e().fromArray(n.value);break;case"v3":this.uniforms[i].value=new k().fromArray(n.value);break;case"v4":this.uniforms[i].value=new ht().fromArray(n.value);break;case"m3":this.uniforms[i].value=new ke().fromArray(n.value);break;case"m4":this.uniforms[i].value=new We().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class yu extends Qi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Tu extends fn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ya,this.normalScale=new $e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class kv extends Tu{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new $e(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ze(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Fn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Fn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class wu extends fn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Eu extends fn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Yi(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function as(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function Au(s){function e(n,r){return s[n]-s[r]}const t=s.length,i=new Array(t);for(let n=0;n!==t;++n)i[n]=n;return i.sort(e),i}function Pl(s,e,t){const i=s.length,n=new s.constructor(i);for(let r=0,a=0;a!==i;++r){const o=t[r]*e;for(let c=0;c!==e;++c)n[a++]=s[o+c]}return n}function Ru(s,e,t,i){let n=1,r=s[0];for(;r!==void 0&&r[i]===void 0;)r=s[n++];if(r===void 0)return;let a=r[i];if(a!==void 0)if(Array.isArray(a))do a=r[i],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[n++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[i],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[n++];while(r!==void 0);else do a=r[i],a!==void 0&&(e.push(r.time),t.push(a)),r=s[n++];while(r!==void 0)}class Ss{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let i=this._cachedIndex,n=t[i],r=t[i-1];i:{e:{let a;t:{n:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<r)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=t[++i],e<n)break e}a=t.length;break t}if(!(e>=r)){const o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(n=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break i}for(;i<a;){const o=i+a>>>1;e<t[o]?a=o:i=o+1}if(n=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=e*n;for(let a=0;a!==n;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Pu extends Ss{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ko,endingEnd:Ko}}intervalChanged_(e,t,i){const n=this.parameterPositions;let r=e-2,a=e+1,o=n[r],c=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case $o:r=e,o=2*t-i;break;case qo:r=n.length-2,o=t+n[r]-n[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case $o:a=e,c=2*i-t;break;case qo:a=1,c=i+n[1]-n[0];break;default:a=e-1,c=t}const l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,n){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(i-t)/(n-t),M=g*g,m=M*g,p=-u*m+2*u*M-u*g,y=(1+u)*m+(-1.5-2*u)*M+(-.5+u)*g+1,E=(-1-f)*m+(1.5+f)*M+.5*g,T=f*m-f*M;for(let P=0;P!==o;++P)r[P]=p*a[h+P]+y*a[l+P]+E*a[c+P]+T*a[d+P];return r}}class Cu extends Ss{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-t)/(n-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*d+a[c+u]*h;return r}}class Du extends Ss{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}}class Iu extends Ss{interpolate_(e,t,i,n){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,d=this.outTangents;if(!h||!d){const g=(i-t)/(n-t),M=1-g;for(let m=0;m!==o;++m)r[m]=a[l+m]*M+a[c+m]*g;return r}const u=o*2,f=e-1;for(let g=0;g!==o;++g){const M=a[l+g],m=a[c+g],p=f*u+g*2,y=d[p],E=d[p+1],T=e*u+g*2,P=h[T],R=h[T+1],v=Nu(i,t,y,P,n);r[g]=Qc(v,M,E,R,m)}return r}}function Qc(s,e,t,i,n){const r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*i+s*s*s*n}function Lu(s,e,t,i,n){const r=1-s;return 3*r*r*(t-e)+6*r*s*(i-t)+3*s*s*(n-i)}function Nu(s,e,t,i,n){let r=(s-e)/(n-e);for(let a=0;a<8;a++){const o=Qc(r,e,t,i,n)-s;if(Math.abs(o)<1e-10)break;const c=Lu(r,e,t,i,n);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}class pi{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Yi(t,this.TimeBufferType),this.values=Yi(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Yi(e.times,Array),values:Yi(e.values,Array)};const n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n),as(e.settings)&&(i.settings={inTangents:Yi(e.settings.inTangents,Array),outTangents:Yi(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Du(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Cu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Pu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new Iu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case lr:t=this.InterpolantFactoryMethodDiscrete;break;case Xa:t=this.InterpolantFactoryMethodLinear;break;case Ar:t=this.InterpolantFactoryMethodSmooth;break;case Yo:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ce("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lr;case this.InterpolantFactoryMethodLinear:return Xa;case this.InterpolantFactoryMethodSmooth:return Ar;case this.InterpolantFactoryMethodBezier:return Yo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e;as(this.settings)&&(Cl(this.settings.inTangents,e),Cl(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e;as(this.settings)&&(Dl(this.settings.inTangents,e),Dl(this.settings.outTangents,e))}return this}trim(e,t){const i=this.times,n=i.length;let r=0,a=n-1;for(;r!==n&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(Fe("KeyframeTrack: Invalid value size in track.",this),e=!1);const i=this.times,n=this.values,r=i.length;r===0&&(Fe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const c=i[o];if(typeof c=="number"&&isNaN(c)){Fe("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Fe("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(n!==void 0&&Ed(n))for(let o=0,c=n.length;o!==c;++o){const l=n[o];if(isNaN(l)){Fe("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Ar,r=e.length-1;let a=1;for(let o=1;o<r;++o){let c=!1;const l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(n)c=!0;else{const d=o*i,u=d-i,f=d+i;for(let g=0;g!==i;++g){const M=t[d+g];if(M!==t[u+g]||M!==t[f+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];const d=o*i,u=a*i;for(let f=0;f!==i;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),i=this.constructor,n=new i(this.name,e,t);return n.createInterpolant=this.createInterpolant,as(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}}function Cl(s,e){for(let t=0,i=s.length;t!==i;t+=2)s[t]+=e}function Dl(s,e){for(let t=0,i=s.length;t!==i;t+=2)s[t]*=e}pi.prototype.ValueTypeName="";pi.prototype.TimeBufferType=Float32Array;pi.prototype.ValueBufferType=Float32Array;pi.prototype.DefaultInterpolation=Xa;class Gn extends pi{constructor(e,t,i){super(e,t,i)}}Gn.prototype.ValueTypeName="bool";Gn.prototype.ValueBufferType=Array;Gn.prototype.DefaultInterpolation=lr;Gn.prototype.InterpolantFactoryMethodLinear=void 0;Gn.prototype.InterpolantFactoryMethodSmooth=void 0;class jc extends pi{constructor(e,t,i,n){super(e,t,i,n)}}jc.prototype.ValueTypeName="color";class xo extends pi{constructor(e,t,i,n){super(e,t,i,n)}}xo.prototype.ValueTypeName="number";class Uu extends Ss{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(n-t);let l=e*o;for(let h=l+o;l!==h;l+=4)ui.slerpFlat(r,0,a,l-o,a,l,c);return r}}class _o extends pi{constructor(e,t,i,n){super(e,t,i,n)}InterpolantFactoryMethodLinear(e){return new Uu(this.times,this.values,this.getValueSize(),e)}}_o.prototype.ValueTypeName="quaternion";_o.prototype.InterpolantFactoryMethodSmooth=void 0;class Wn extends pi{constructor(e,t,i){super(e,t,i)}}Wn.prototype.ValueTypeName="string";Wn.prototype.ValueBufferType=Array;Wn.prototype.DefaultInterpolation=lr;Wn.prototype.InterpolantFactoryMethodLinear=void 0;Wn.prototype.InterpolantFactoryMethodSmooth=void 0;class eh extends pi{constructor(e,t,i,n){super(e,t,i,n)}}eh.prototype.ValueTypeName="vector";class Bv{constructor(e="",t=-1,i=[],n=md){this.name=e,this.tracks=i,this.duration=t,this.blendMode=n,this.uuid=bi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],i=e.tracks,n=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(Ou(i[a]).scale(n));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],i=e.tracks,n={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=i.length;r!==a;++r)t.push(pi.toJSON(i[r]));return n}static CreateFromMorphTargetSequence(e,t,i,n){const r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);const h=Au(c);c=Pl(c,1,h),l=Pl(l,1,h),!n&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new xo(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){const n=e;i=n.geometry&&n.geometry.animations||n.animations}for(let n=0;n<i.length;n++)if(i[n].name===t)return i[n];return null}static CreateClipsFromMorphTargetSequences(e,t,i){const n={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){const l=e[o],h=l.name.match(r);if(h&&h.length>1){const d=h[1];let u=n[d];u||(n[d]=u=[]),u.push(l)}}const a=[];for(const o in n)a.push(this.CreateFromMorphTargetSequence(o,n[o],t,i));return a}resetDuration(){const e=this.tracks;let t=0;for(let i=0,n=e.length;i!==n;++i){const r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function Fu(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return xo;case"vector":case"vector2":case"vector3":case"vector4":return eh;case"color":return jc;case"quaternion":return _o;case"bool":case"boolean":return Gn;case"string":return Wn}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Ou(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Fu(s.type);if(s.times===void 0){const i=[],n=[];Ru(s.keys,i,n,"value"),s.times=i,s.values=n}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),as(s.settings)&&(t.settings={inTangents:Yi(s.settings.inTangents,Float32Array),outTangents:Yi(s.settings.outTangents,Float32Array)}),t}const Di={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(Il(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!Il(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Il(s){try{const e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class ku{constructor(e,t,i){const n=this;let r=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){const d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){const f=l[d],g=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Bu=new ku;class bs{constructor(e){this.manager=e!==void 0?e:Bu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const i=this;return new Promise(function(n,r){i.load(e,n,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}bs.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ri={};class Hu extends Error{constructor(e,t){super(e),this.response=t}}class Hv extends bs{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Di.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Ri[e]!==void 0){Ri[e].push({onLoad:t,onProgress:i,onError:n});return}Ri[e]=[],Ri[e].push({onLoad:t,onProgress:i,onError:n});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Ce("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=Ri[e],d=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=u?parseInt(u):0,g=f!==0;let M=0;const m=new ReadableStream({start(p){y();function y(){d.read().then(({done:E,value:T})=>{if(E)p.close();else{M+=T.byteLength;const P=new ProgressEvent("progress",{lengthComputable:g,loaded:M,total:f});for(let R=0,v=h.length;R<v;R++){const w=h[R];w.onProgress&&w.onProgress(P)}p.enqueue(T),y()}},E=>{p.error(E)})}}});return new Response(m)}else throw new Hu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{const d=/charset="?([^;"\s]*)"?/i.exec(o),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{Di.add(`file:${e}`,l);const h=Ri[e];delete Ri[e];for(let d=0,u=h.length;d<u;d++){const f=h[d];f.onLoad&&f.onLoad(l)}}).catch(l=>{const h=Ri[e];if(h===void 0)throw this.manager.itemError(e),l;delete Ri[e];for(let d=0,u=h.length;d<u;d++){const f=h[d];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const wn=new WeakMap;class Vu extends bs{constructor(e){super(e)}load(e,t,i,n){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Di.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=wn.get(a);d===void 0&&(d=[],wn.set(a,d)),d.push({onLoad:t,onError:n})}return a}const o=gs("img");function c(){h(),t&&t(this);const d=wn.get(this)||[];for(let u=0;u<d.length;u++){const f=d[u];f.onLoad&&f.onLoad(this)}wn.delete(this),r.manager.itemEnd(e)}function l(d){h(),n&&n(d),Di.remove(`image:${e}`);const u=wn.get(this)||[];for(let f=0;f<u.length;f++){const g=u[f];g.onError&&g.onError(d)}wn.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Di.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class Vv extends bs{constructor(e){super(e)}load(e,t,i,n){const r=new Et,a=new Vu(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,n),r}}class So extends Mt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const Qr=new We,Ll=new k,Nl=new k;class bo{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $e(512,512),this.mapType=ei,this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vs,this._frameExtents=new $e(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Ll.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ll),Nl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Nl),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,n){Qr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Qr,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=n?n.z/r.x:1,o=n?n.w/r.y:1,c=n?n.x/r.x:0,l=n?n.y/r.y:0;e.coordinateSystem===ms||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Qr)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const qs=new k,Zs=new ui,mi=new k;class th extends Mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(qs,Zs,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qs,Zs,mi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(qs,Zs,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qs,Zs,mi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Gi=new k,Ul=new $e,Fl=new $e;class jt extends th{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Hn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(cs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hn*2*Math.atan(Math.tan(cs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gi.x,Gi.y).multiplyScalar(-e/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Gi.x,Gi.y).multiplyScalar(-e/Gi.z)}getViewSize(e,t){return this.getViewBounds(e,Ul,Fl),t.subVectors(Fl,Ul)}setViewOffset(e,t,i,n,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(cs*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,r=-.5*n;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*n/c,t-=a.offsetY*i/l,n*=a.width/c,i*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class zu extends bo{constructor(){super(new jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=Hn*2*e.angle*this.focus,n=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||n!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=n,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class zv extends So{constructor(e,t,i=0,n=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.distance=i,this.angle=n,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new zu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class Gu extends bo{constructor(){super(new jt(90,1,.5,500)),this.isPointLightShadow=!0}}class Gv extends So{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Gu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class ih extends th{constructor(e=-1,t=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=n+t,c=n-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Wu extends bo{constructor(){super(new ih(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Wv extends So{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.shadow=new Wu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Xv{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const jr=new WeakMap;class Yv extends bs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ce("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ce("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Di.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{jr.has(a)===!0?(n&&n(jr.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}const o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Di.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){n&&n(l),jr.set(c,l),Di.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Di.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const En=-90,An=1;class qa extends Mt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new jt(En,An,e,t);n.layers=this.layers,this.add(n);const r=new jt(En,An,e,t);r.layers=this.layers,this.add(r);const a=new jt(En,An,e,t);a.layers=this.layers,this.add(a);const o=new jt(En,An,e,t);o.layers=this.layers,this.add(o);const c=new jt(En,An,e,t);c.layers=this.layers,this.add(c);const l=new jt(En,An,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,n,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===di)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ms)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=M,e.setRenderTarget(i,5,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Xu extends jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Mo="\\[\\]\\.:\\/",Yu=new RegExp("["+Mo+"]","g"),yo="[^"+Mo+"]",Ku="[^"+Mo.replace("\\.","")+"]",$u=/((?:WC+[\/:])*)/.source.replace("WC",yo),qu=/(WCOD+)?/.source.replace("WCOD",Ku),Zu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yo),Ju=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yo),Qu=new RegExp("^"+$u+qu+Zu+Ju+"$"),ju=["material","materials","bones","map"];class ef{constructor(e,t,i){const n=i||ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,n)}getValue(e,t){this.bind();const i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(e,t)}setValue(e,t){const i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}}class ct{constructor(e,t,i){this.path=t,this.parsedPath=i||ct.parseTrackName(t),this.node=ct.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new ct.Composite(e,t,i):new ct(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Yu,"")}static parseTrackName(e){const t=Qu.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){const r=i.nodeName.substring(n+1);ju.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){const i=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const c=i(o.children);if(c)return c}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,i=t.objectName,n=t.propertyName;let r=t.propertyIndex;if(e||(e=ct.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ce("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){Fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Fe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Fe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Fe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Fe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){Fe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const a=e[n];if(a===void 0){const l=t.nodeName;Fe("PropertyBinding: Trying to update property for track: "+l+"."+n+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry){Fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ct.Composite=ef;ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ct.prototype.GetterByBindingType=[ct.prototype._getValue_direct,ct.prototype._getValue_array,ct.prototype._getValue_arrayElement,ct.prototype._getValue_toArray];ct.prototype.SetterByBindingTypeAndVersioning=[[ct.prototype._setValue_direct,ct.prototype._setValue_direct_setNeedsUpdate,ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_array,ct.prototype._setValue_array_setNeedsUpdate,ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_arrayElement,ct.prototype._setValue_arrayElement_setNeedsUpdate,ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_fromArray,ct.prototype._setValue_fromArray_setNeedsUpdate,ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const Ol=new We;class tf{constructor(e,t,i=0,n=1/0){this.ray=new xs(e,t),this.near=i,this.far=n,this.camera=null,this.layers=new fo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Fe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ol.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ol),this}intersectObject(e,t=!0,i=[]){return Za(e,this,i,t),i.sort(kl),i}intersectObjects(e,t=!0,i=[]){for(let n=0,r=e.length;n<r;n++)Za(e[n],this,i,t);return i.sort(kl),i}}function kl(s,e){return s.distance-e.distance}function Za(s,e,t,i){let n=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(n=!1),n===!0&&i===!0){const r=s.children;for(let a=0,o=r.length;a<o;a++)Za(r[a],e,t,!0)}}function Bl(s,e,t,i){const n=nf(i);switch(t){case Lc:return s*e;case so:return s*e/n.components*n.byteLength;case ro:return s*e/n.components*n.byteLength;case dn:return s*e*2/n.components*n.byteLength;case ao:return s*e*2/n.components*n.byteLength;case Nc:return s*e*3/n.components*n.byteLength;case hi:return s*e*4/n.components*n.byteLength;case oo:return s*e*4/n.components*n.byteLength;case tr:case ir:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case nr:case sr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ga:case xa:return Math.max(s,16)*Math.max(e,8)/4;case ma:case va:return Math.max(s,8)*Math.max(e,8)/2;case _a:case Sa:case Ma:case ya:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ba:case ar:case Ta:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case wa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ea:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Aa:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Ra:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Pa:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Ca:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Da:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Ia:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case La:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Na:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Ua:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Fa:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Oa:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case ka:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Ba:case Ha:case Va:return Math.ceil(s/4)*Math.ceil(e/4)*16;case za:case Ga:return Math.ceil(s/4)*Math.ceil(e/4)*8;case or:case Wa:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function nf(s){switch(s){case ei:case Pc:return{byteLength:1,components:1};case ps:case Cc:case Si:return{byteLength:2,components:1};case io:case no:return{byteLength:2,components:4};case _i:case to:case ni:return{byteLength:4,components:1};case Dc:case Ic:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:eo}}));typeof window<"u"&&(window.__THREE__?Ce("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=eo);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function nh(){let s=null,e=!1,t=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(i=s.requestAnimationFrame(n),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function sf(s){const e=new WeakMap;function t(o,c){const l=o.array,h=o.usage,d=l.byteLength,u=s.createBuffer();s.bindBuffer(c,u),s.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=s.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,l){const h=c.array,d=c.updateRanges;if(s.bindBuffer(l,o),d.length===0)s.bufferSubData(l,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){const g=d[u],M=d[f];M.start<=g.start+g.count+1?g.count=Math.max(g.count,M.start+M.count-g.start):(++u,d[u]=M)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){const M=d[f];s.bufferSubData(l,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(s.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:n,remove:r,update:a}}var rf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,af=`#ifdef USE_ALPHAHASH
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
#endif`,of=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,df=`#ifdef USE_AOMAP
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
#endif`,uf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ff=`#ifdef USE_BATCHING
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
#endif`,pf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xf=`#ifdef USE_IRIDESCENCE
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
#endif`,_f=`#ifdef USE_BUMPMAP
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
#endif`,Sf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,wf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ef=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Af=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Rf=`#define PI 3.141592653589793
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
} // validated`,Pf=`vec3 transformedNormal = objectNormal;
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
#endif`,Cf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Df=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,If=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Nf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Uf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ff=`#ifdef USE_ENVMAP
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
#endif`,Of=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,kf=`#ifdef USE_ENVMAP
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
#endif`,Bf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hf=`#ifdef USE_ENVMAP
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
#endif`,Vf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xf=`#ifdef USE_GRADIENTMAP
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
}`,Yf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$f=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Zf=`#ifdef USE_ENVMAP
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
#endif`,Jf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tp=`PhysicalMaterial material;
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
#endif`,ip=`uniform sampler2D dfgLUT;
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
}`,np=`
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
#endif`,sp=`#if defined( RE_IndirectDiffuse )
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
#endif`,rp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ap=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,op=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,up=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pp=`#if defined( USE_POINTS_UV )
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
#endif`,mp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xp=`#if defined( USE_MORPHCOLORS )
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
#endif`,_p=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sp=`#ifdef USE_MORPHTARGETS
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
#endif`,bp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ep=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ap=`#ifdef USE_NORMALMAP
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
#endif`,Rp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ip=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Np=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Up=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Op=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gp=`float getShadowMask() {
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
}`,Wp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xp=`#ifdef USE_SKINNING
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
#endif`,Yp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kp=`#ifdef USE_SKINNING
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
#endif`,$p=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qp=`#ifdef USE_TRANSMISSION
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
#endif`,jp=`#ifdef USE_TRANSMISSION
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
#endif`,em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const sm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rm=`uniform sampler2D t2D;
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
}`,am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,om=`uniform float backgroundBlurriness;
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
}`,lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hm=`#include <common>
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
}`,dm=`#if DEPTH_PACKING == 3200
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
}`,um=`#define DISTANCE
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
}`,fm=`#define DISTANCE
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
}`,pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gm=`uniform float scale;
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
}`,vm=`uniform vec3 diffuse;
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
}`,xm=`#include <common>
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
}`,_m=`uniform vec3 diffuse;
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
}`,Sm=`#define LAMBERT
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
}`,bm=`#define LAMBERT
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
}`,Mm=`#define MATCAP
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
}`,ym=`#define MATCAP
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
}`,Tm=`#define NORMAL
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
}`,wm=`#define NORMAL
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
}`,Em=`#define PHONG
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
}`,Am=`#define PHONG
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
}`,Rm=`#define STANDARD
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
}`,Pm=`#define STANDARD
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
}`,Cm=`#define TOON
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
}`,Dm=`#define TOON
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
}`,Im=`uniform float size;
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
}`,Lm=`uniform vec3 diffuse;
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
}`,Nm=`#include <common>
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
}`,Um=`uniform vec3 color;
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
}`,Fm=`uniform float rotation;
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
}`,Om=`uniform vec3 diffuse;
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
}`,Ge={alphahash_fragment:rf,alphahash_pars_fragment:af,alphamap_fragment:of,alphamap_pars_fragment:lf,alphatest_fragment:cf,alphatest_pars_fragment:hf,aomap_fragment:df,aomap_pars_fragment:uf,batching_pars_vertex:ff,batching_vertex:pf,begin_vertex:mf,beginnormal_vertex:gf,bsdfs:vf,iridescence_fragment:xf,bumpmap_pars_fragment:_f,clipping_planes_fragment:Sf,clipping_planes_pars_fragment:bf,clipping_planes_pars_vertex:Mf,clipping_planes_vertex:yf,color_fragment:Tf,color_pars_fragment:wf,color_pars_vertex:Ef,color_vertex:Af,common:Rf,defaultnormal_vertex:Pf,displacementmap_pars_vertex:Cf,displacementmap_vertex:Df,emissivemap_fragment:If,emissivemap_pars_fragment:Lf,colorspace_fragment:Nf,colorspace_pars_fragment:Uf,envmap_fragment:Ff,envmap_common_pars_fragment:Of,envmap_pars_fragment:kf,envmap_pars_vertex:Bf,envmap_physical_pars_fragment:Zf,envmap_vertex:Hf,fog_vertex:Vf,fog_pars_vertex:zf,fog_fragment:Gf,fog_pars_fragment:Wf,gradientmap_pars_fragment:Xf,lightmap_pars_fragment:Yf,lights_lambert_fragment:Kf,lights_lambert_pars_fragment:$f,lights_pars_begin:qf,lights_toon_fragment:Jf,lights_toon_pars_fragment:Qf,lights_phong_fragment:jf,lights_phong_pars_fragment:ep,lights_physical_fragment:tp,lights_physical_pars_fragment:ip,lights_fragment_begin:np,lights_fragment_maps:sp,lights_fragment_end:rp,lightprobes_pars_fragment:ap,logdepthbuf_fragment:op,logdepthbuf_pars_fragment:lp,logdepthbuf_pars_vertex:cp,logdepthbuf_vertex:hp,map_fragment:dp,map_pars_fragment:up,map_particle_fragment:fp,map_particle_pars_fragment:pp,metalnessmap_fragment:mp,metalnessmap_pars_fragment:gp,morphinstance_vertex:vp,morphcolor_vertex:xp,morphnormal_vertex:_p,morphtarget_pars_vertex:Sp,morphtarget_vertex:bp,normal_fragment_begin:Mp,normal_fragment_maps:yp,normal_pars_fragment:Tp,normal_pars_vertex:wp,normal_vertex:Ep,normalmap_pars_fragment:Ap,clearcoat_normal_fragment_begin:Rp,clearcoat_normal_fragment_maps:Pp,clearcoat_pars_fragment:Cp,iridescence_pars_fragment:Dp,opaque_fragment:Ip,packing:Lp,premultiplied_alpha_fragment:Np,project_vertex:Up,dithering_fragment:Fp,dithering_pars_fragment:Op,roughnessmap_fragment:kp,roughnessmap_pars_fragment:Bp,shadowmap_pars_fragment:Hp,shadowmap_pars_vertex:Vp,shadowmap_vertex:zp,shadowmask_pars_fragment:Gp,skinbase_vertex:Wp,skinning_pars_vertex:Xp,skinning_vertex:Yp,skinnormal_vertex:Kp,specularmap_fragment:$p,specularmap_pars_fragment:qp,tonemapping_fragment:Zp,tonemapping_pars_fragment:Jp,transmission_fragment:Qp,transmission_pars_fragment:jp,uv_pars_fragment:em,uv_pars_vertex:tm,uv_vertex:im,worldpos_vertex:nm,background_vert:sm,background_frag:rm,backgroundCube_vert:am,backgroundCube_frag:om,cube_vert:lm,cube_frag:cm,depth_vert:hm,depth_frag:dm,distance_vert:um,distance_frag:fm,equirect_vert:pm,equirect_frag:mm,linedashed_vert:gm,linedashed_frag:vm,meshbasic_vert:xm,meshbasic_frag:_m,meshlambert_vert:Sm,meshlambert_frag:bm,meshmatcap_vert:Mm,meshmatcap_frag:ym,meshnormal_vert:Tm,meshnormal_frag:wm,meshphong_vert:Em,meshphong_frag:Am,meshphysical_vert:Rm,meshphysical_frag:Pm,meshtoon_vert:Cm,meshtoon_frag:Dm,points_vert:Im,points_frag:Lm,shadow_vert:Nm,shadow_frag:Um,sprite_vert:Fm,sprite_frag:Om},Se={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new $e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new $e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},vi={basic:{uniforms:Xt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:Xt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Xe(0)},envMapIntensity:{value:1}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:Xt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:Xt([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:Xt([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Xe(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:Xt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:Xt([Se.points,Se.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:Xt([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:Xt([Se.common,Se.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:Xt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:Xt([Se.sprite,Se.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distance:{uniforms:Xt([Se.common,Se.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distance_vert,fragmentShader:Ge.distance_frag},shadow:{uniforms:Xt([Se.lights,Se.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};vi.physical={uniforms:Xt([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new $e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new $e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new $e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};const Js={r:0,b:0,g:0},km=new We,sh=new ke;sh.set(-1,0,0,0,1,0,0,0,1);function Bm(s,e,t,i,n,r){const a=new Xe(0);let o=n===!0?0:1,c,l,h=null,d=0,u=null;function f(y){let E=y.isScene===!0?y.background:null;if(E&&E.isTexture){const T=y.backgroundBlurriness>0;E=e.get(E,T)}return E}function g(y){let E=!1;const T=f(y);T===null?m(a,o):T&&T.isColor&&(m(T,1),E=!0);const P=s.xr.getEnvironmentBlendMode();P==="additive"?t.buffers.color.setClear(0,0,0,1,r):P==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function M(y,E){const T=f(E);T&&T.isCubeTexture?(l===void 0&&(l=new yt(new _s(1,1,1),new Qi({name:"BackgroundCubeMaterial",uniforms:zn(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(P,R,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=T,l.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(km.makeRotationFromEuler(E.backgroundRotation)).transpose(),T.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(sh),l.material.toneMapped=je.getTransfer(T.colorSpace)!==ot,(h!==T||d!==T.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=T,d=T.version,u=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new yt(new si(2,2),new Qi({name:"BackgroundMaterial",uniforms:zn(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=je.getTransfer(T.colorSpace)!==ot,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||d!==T.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=T,d=T.version,u=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,E){y.getRGB(Js,Jc(s)),t.buffers.color.setClear(Js.r,Js.g,Js.b,E,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,E=1){a.set(y),o=E,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,m(a,o)},render:g,addToRenderList:M,dispose:p}}function Hm(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=u(null);let r=n,a=!1;function o(O,W,q,I,$){let J=!1;const X=d(O,I,q,W);r!==X&&(r=X,l(r.object)),J=f(O,I,q,$),J&&g(O,I,q,$),$!==null&&e.update($,s.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,T(O,W,q,I),$!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function c(){return s.createVertexArray()}function l(O){return s.bindVertexArray(O)}function h(O){return s.deleteVertexArray(O)}function d(O,W,q,I){const $=I.wireframe===!0;let J=i[W.id];J===void 0&&(J={},i[W.id]=J);const X=O.isInstancedMesh===!0?O.id:0;let se=J[X];se===void 0&&(se={},J[X]=se);let B=se[q.id];B===void 0&&(B={},se[q.id]=B);let C=B[$];return C===void 0&&(C=u(c()),B[$]=C),C}function u(O){const W=[],q=[],I=[];for(let $=0;$<t;$++)W[$]=0,q[$]=0,I[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:q,attributeDivisors:I,object:O,attributes:{},index:null}}function f(O,W,q,I){const $=r.attributes,J=W.attributes;let X=0;const se=q.getAttributes();for(const B in se)if(se[B].location>=0){const L=$[B];let ie=J[B];if(ie===void 0&&(B==="instanceMatrix"&&O.instanceMatrix&&(ie=O.instanceMatrix),B==="instanceColor"&&O.instanceColor&&(ie=O.instanceColor)),L===void 0||L.attribute!==ie||ie&&L.data!==ie.data)return!0;X++}return r.attributesNum!==X||r.index!==I}function g(O,W,q,I){const $={},J=W.attributes;let X=0;const se=q.getAttributes();for(const B in se)if(se[B].location>=0){let L=J[B];L===void 0&&(B==="instanceMatrix"&&O.instanceMatrix&&(L=O.instanceMatrix),B==="instanceColor"&&O.instanceColor&&(L=O.instanceColor));const ie={};ie.attribute=L,L&&L.data&&(ie.data=L.data),$[B]=ie,X++}r.attributes=$,r.attributesNum=X,r.index=I}function M(){const O=r.newAttributes;for(let W=0,q=O.length;W<q;W++)O[W]=0}function m(O){p(O,0)}function p(O,W){const q=r.newAttributes,I=r.enabledAttributes,$=r.attributeDivisors;q[O]=1,I[O]===0&&(s.enableVertexAttribArray(O),I[O]=1),$[O]!==W&&(s.vertexAttribDivisor(O,W),$[O]=W)}function y(){const O=r.newAttributes,W=r.enabledAttributes;for(let q=0,I=W.length;q<I;q++)W[q]!==O[q]&&(s.disableVertexAttribArray(q),W[q]=0)}function E(O,W,q,I,$,J,X){X===!0?s.vertexAttribIPointer(O,W,q,$,J):s.vertexAttribPointer(O,W,q,I,$,J)}function T(O,W,q,I){M();const $=I.attributes,J=q.getAttributes(),X=W.defaultAttributeValues;for(const se in J){const B=J[se];if(B.location>=0){let C=$[se];if(C===void 0&&(se==="instanceMatrix"&&O.instanceMatrix&&(C=O.instanceMatrix),se==="instanceColor"&&O.instanceColor&&(C=O.instanceColor)),C!==void 0){const L=C.normalized,ie=C.itemSize,ne=e.get(C);if(ne===void 0)continue;const K=ne.buffer,re=ne.type,ve=ne.bytesPerElement,Te=re===s.INT||re===s.UNSIGNED_INT||C.gpuType===to;if(C.isInterleavedBufferAttribute){const le=C.data,De=le.isInterleavedBuffer===!0?le.stride:le.itemSize,Be=C.offset;if(le.isInstancedInterleavedBuffer||le.isInstancedBufferAttribute){for(let be=0;be<B.locationSize;be++)p(B.location+be,le.meshPerAttribute);O.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let be=0;be<B.locationSize;be++)m(B.location+be);s.bindBuffer(s.ARRAY_BUFFER,K);for(let be=0;be<B.locationSize;be++)E(B.location+be,ie/B.locationSize,re,L,De*ve,(Be+ie/B.locationSize*be)*ve,Te)}else{if(C.isInstancedBufferAttribute){for(let le=0;le<B.locationSize;le++)p(B.location+le,C.meshPerAttribute);O.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=C.meshPerAttribute*C.count)}else for(let le=0;le<B.locationSize;le++)m(B.location+le);s.bindBuffer(s.ARRAY_BUFFER,K);for(let le=0;le<B.locationSize;le++)E(B.location+le,ie/B.locationSize,re,L,ie*ve,ie/B.locationSize*le*ve,Te)}}else if(X!==void 0){const L=X[se];if(L!==void 0)switch(L.length){case 2:s.vertexAttrib2fv(B.location,L);break;case 3:s.vertexAttrib3fv(B.location,L);break;case 4:s.vertexAttrib4fv(B.location,L);break;default:s.vertexAttrib1fv(B.location,L)}}}}y()}function P(){H();for(const O in i){const W=i[O];for(const q in W){const I=W[q];for(const $ in I){const J=I[$];for(const X in J)h(J[X].object),delete J[X];delete I[$]}}delete i[O]}}function R(O){if(i[O.id]===void 0)return;const W=i[O.id];for(const q in W){const I=W[q];for(const $ in I){const J=I[$];for(const X in J)h(J[X].object),delete J[X];delete I[$]}}delete i[O.id]}function v(O){for(const W in i){const q=i[W];for(const I in q){const $=q[I];if($[O.id]===void 0)continue;const J=$[O.id];for(const X in J)h(J[X].object),delete J[X];delete $[O.id]}}}function w(O){for(const W in i){const q=i[W],I=O.isInstancedMesh===!0?O.id:0,$=q[I];if($!==void 0){for(const J in $){const X=$[J];for(const se in X)h(X[se].object),delete X[se];delete $[J]}delete q[I],Object.keys(q).length===0&&delete i[W]}}}function H(){U(),a=!0,r!==n&&(r=n,l(r.object))}function U(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:H,resetDefaultState:U,dispose:P,releaseStatesOfGeometry:R,releaseStatesOfObject:w,releaseStatesOfProgram:v,initAttributes:M,enableAttribute:m,disableUnusedAttributes:y}}function Vm(s,e,t){let i;function n(c){i=c}function r(c,l){s.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,h){h!==0&&(s.drawArraysInstanced(i,c,l,h),t.update(l,i,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let u=0;for(let f=0;f<h;f++)u+=l[f];t.update(u,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function zm(s,e,t,i){let n;function r(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(v){return!(v!==hi&&i.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){const w=v===Si&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==ei&&v!==ni&&!w&&i.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(Ce("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ce("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ce("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),E=s.getParameter(s.MAX_VARYING_VECTORS),T=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),P=s.getParameter(s.MAX_SAMPLES),R=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:T,maxSamples:P,samples:R}}function Gm(s){const e=this;let t=null,i=0,n=!1,r=!1;const a=new Pi,o=new ke,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||i!==0||n;return n=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){const g=d.clippingPlanes,M=d.clipIntersection,m=d.clipShadows,p=s.get(d);if(!n||g===null||g.length===0||r&&!m)r?h(null):l();else{const y=r?0:i,E=y*4;let T=p.clippingState||null;c.value=T,T=h(g,u,E,f);for(let P=0;P!==E;++P)T[P]=t[P];p.clippingState=T,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,f,g){const M=d!==null?d.length:0;let m=null;if(M!==0){if(m=c.value,g!==!0||m===null){const p=f+M*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let E=0,T=f;E!==M;++E,T+=4)a.copy(d[E]).applyMatrix4(y,o),a.normal.toArray(m,T),m[T+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,m}}class To extends xi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new $c(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new _s(5,5,5),r=new Qi({name:"CubemapFromEquirect",uniforms:zn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:$t,blending:Un});r.uniforms.tEquirect.value=t;const a=new yt(n,r),o=t.minFilter;return t.minFilter===$i&&(t.minFilter=bt),new qa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(r)}}const Hl=256,Wm=3,Xm=20,rh=256,ah=16,Ym=3,Km=new k,$m=new Xe;class mr{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new qa(1,10,null),this._boxMesh=new yt(new _s(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,n=100,r={}){const{size:a=256,position:o=Km}=r,c=this._renderer;this._setSize(a);const l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const d=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,g=c.autoClearStencil,M=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,M===null&&(e.background=c.getClearColor($m));const m=new qa(i,n,h);return m.position.copy(o),m.update(c,e),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=g,e.background=M,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Hl,Hc(e))}_fromTexture(e,t){e.mapping===kn||e.mapping===fs?this._setSize(e.image.length===0?Hl:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Vl(e,!1,!1),i=Math.log2(e)-Wm;for(let n=0;n<=i;n++)t.texture.mipmaps.push({width:e>>n,height:e>>n});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Vl(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,n),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===kn||e.mapping===fs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gl()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zl()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=qm(),this._integrationMaterial=Zm());const t=this._cubeSize,i=e.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/ah);for(let a=0;a<=i;a++){const o=mr.lodToRoughness(a,i);if(a>i-Ym)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const c=o>0?Math.log2(t)+.5*Math.log2(6/(rh*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Jm());const i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._renderCube(e,0,i),n.envMap.value=e.texture,this._renderCube(r,0,i)}}function Vl(s,e,t){return new To(s,{minFilter:$i,generateMipmaps:e,type:Si,colorSpace:cr,depthBuffer:t})}function Ms(s,e,t){return new Qi({name:s,uniforms:e,vertexShader:Ge.cube_vert,fragmentShader:t,side:$t,blending:Un,depthTest:!1,depthWrite:!1})}function qm(){return Ms("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${rh}u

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
	`)}function Zm(){return Ms("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ah}},`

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
	`)}function Jm(){return Ms("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Xm}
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
	`)}function zl(){return Ms("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Gl(){return Ms("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Qm(s){let e=new WeakMap,t=new WeakMap,i=null;function n(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){const f=u.mapping;if(f===Tr||f===wr)if(e.has(u)){const g=e.get(u).texture;return o(g,u.mapping)}else{const g=u.image;if(g&&g.height>0){const M=new To(g.height);return M.fromEquirectangularTexture(s,u),e.set(u,M),u.addEventListener("dispose",l),o(M.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const f=u.mapping,g=f===Tr||f===wr,M=f===kn||f===fs;if(g||M){let m=t.get(u);const p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new mr(s)),m=g?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{const y=u.image;return g&&y&&y.height>0||M&&y&&c(y)?(i===null&&(i=new mr(s)),m=g?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===Tr?u.mapping=kn:f===wr&&(u.mapping=fs),u}function c(u){let f=0;const g=6;for(let M=0;M<g;M++)u[M]!==void 0&&f++;return f===g}function l(u){const f=u.target;f.removeEventListener("dispose",l);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(u){const f=u.target;f.removeEventListener("dispose",h);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:d}}function jm(s){const e={};function t(i){if(e[i]!==void 0)return e[i];const n=s.getExtension(i);return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const n=t(i);return n===null&&Fn("WebGLRenderer: "+i+" extension not supported."),n}}}function eg(s,e,t,i){const n={},r=new WeakMap,a=new FinalizationRegistry(g=>delete n[g]);function o(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(const m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete n[g.id],a.unregister(g);const M=r.get(g);M&&(e.remove(M),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,M){return n[M.id]!==void 0||(M.addEventListener("dispose",o),n[M.id]=new WeakRef(M),a.register(M,M.id,M),t.memory.geometries++),M}function h(g){const M=g.attributes;for(const m in M)e.update(M[m],s.ARRAY_BUFFER)}function d(g){const M=g.index,m=g.attributes.position;let p=0;if(m===void 0)return;const y=M!==null?M.array.length:m.array.length/3-1,E=m.count>=65535?Wc:Gc,T=new E(Math.ceil(y/3)*6,1),P=T.array;if(M!==null){const v=M.array;p=M.version;for(let w=0,H=0;w<y;w+=3){const U=v[w+0],O=v[w+1],W=v[w+2];P[H++]=U,P[H++]=O,P[H++]=O,P[H++]=W,P[H++]=W,P[H++]=U}}else{p=m.version;for(let v=0,w=0;v<y;v+=3){const H=v+0,U=v+1,O=v+2;P[w++]=H,P[w++]=U,P[w++]=U,P[w++]=O,P[w++]=O,P[w++]=H}}T.version=p;const R=r.get(g);R&&e.remove(R),r.set(g,T)}function u(g){const M=r.get(g);if(M){const m=g.index;m!==null&&M.version<m.version&&d(g)}else d(g);return r.get(g)}function f(){for(const g in n){const M=n[g].deref();M!==void 0&&c(M)}}return{get:l,update:h,getWireframeAttribute:u,dispose:f}}function tg(s,e,t){let i;function n(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,u){s.drawElements(i,u,r,d*a),t.update(u,i,1)}function l(d,u,f){f!==0&&(s.drawElementsInstanced(i,u,r,d*a,f),t.update(u,i,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let M=0;for(let m=0;m<f;m++)M+=u[m];t.update(M,i,1)}this.setMode=n,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function ig(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:Fe("WebGLInfo: Unknown draw mode:",a);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function ng(s,e,t){const i=new WeakMap,n=new ht;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=i.get(o);if(u===void 0||u.count!==d){let H=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",H)};u!==void 0&&u.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let E=0;f===!0&&(E=1),g===!0&&(E=2),M===!0&&(E=3);let T=o.attributes.position.count*E,P=1;T>e.maxTextureSize&&(P=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const R=new Float32Array(T*P*4*d),v=new Vc(R,T,P,d);v.type=ni,v.needsUpdate=!0;const w=E*4;for(let U=0;U<d;U++){const O=m[U],W=p[U],q=y[U],I=T*P*4*U;for(let $=0;$<O.count;$++){const J=$*w;f===!0&&(n.fromBufferAttribute(O,$),R[I+J+0]=n.x,R[I+J+1]=n.y,R[I+J+2]=n.z,R[I+J+3]=0),g===!0&&(n.fromBufferAttribute(W,$),R[I+J+4]=n.x,R[I+J+5]=n.y,R[I+J+6]=n.z,R[I+J+7]=0),M===!0&&(n.fromBufferAttribute(q,$),R[I+J+8]=n.x,R[I+J+9]=n.y,R[I+J+10]=n.z,R[I+J+11]=q.itemSize===4?n.w:1)}}u={count:d,texture:v,size:new $e(T,P)},i.set(o,u),o.addEventListener("dispose",H)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let M=0;M<l.length;M++)f+=l[M];const g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function sg(s,e,t,i,n){let r=new WeakMap;function a(l){const h=n.render.frame,d=l.geometry,u=e.get(l,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function c(l){const h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}const rg={[bc]:"LINEAR_TONE_MAPPING",[Mc]:"REINHARD_TONE_MAPPING",[yc]:"CINEON_TONE_MAPPING",[Tc]:"ACES_FILMIC_TONE_MAPPING",[Ec]:"AGX_TONE_MAPPING",[Ac]:"NEUTRAL_TONE_MAPPING",[wc]:"CUSTOM_TONE_MAPPING"};function ag(s,e,t,i,n,r){const a=new xi(e,t,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,l=null;const h=new fi;h.setAttribute("position",new qt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new qt([0,2,0,0,2,0],2));const d=new yu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new yt(h,d),f=new ih(-1,1,1,-1,0,1);let g=null,M=null,m=!1,p,y=null,E=[],T=!1;this.setSize=function(P,R){a.setSize(P,R),o!==null&&o.setSize(P,R),c!==null&&c.setSize(P,R);for(let v=0;v<E.length;v++){const w=E[v];w.setSize&&w.setSize(P,R)}},this.setEffects=function(P){E=P,T=E.length>0&&E[0].isRenderPass===!0;const R=a.width,v=a.height;E.length>0&&o===null&&(o=new xi(R,v,{type:Si,depthBuffer:!1,stencilBuffer:!1}),c=new xi(R,v,{type:Si,depthBuffer:!1,stencilBuffer:!1}));const w=n===!0&&E.some(H=>H.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&l===null&&(l=new Vn(R,v),r===!0&&(l.format=qi,l.type=Bn)),a.dispose(),a.depthTexture=w?l:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let H=0;H<E.length;H++){const U=E[H];U.setSize&&U.setSize(R,v),w&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(l)}},this.begin=function(P,R){if(m||P.toneMapping===Li&&E.length===0)return!1;if(y=R,R!==null){const v=R.width,w=R.height;(a.width!==v||a.height!==w)&&this.setSize(v,w)}return T===!1&&P.setRenderTarget(a),p=P.toneMapping,P.toneMapping=Li,!0},this.hasRenderPass=function(){return T},this.end=function(P,R){P.toneMapping=p,m=!0;let v=a,w=o;for(let H=0;H<E.length;H++){const U=E[H];U.enabled!==!1&&(U.render(P,w,v,R),U.needsSwap!==!1&&(v=w,w=w===o?c:o))}if(g!==P.outputColorSpace||M!==P.toneMapping){g=P.outputColorSpace,M=P.toneMapping,d.defines={},je.getTransfer(g)===ot&&(d.defines.SRGB_TRANSFER="");const H=rg[M];H&&(d.defines[H]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=v.texture,P.setRenderTarget(y),P.render(u,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}const oh=new Et,lh=new Vn(1,1),ch=new qc(1),hh=new Vc,dh=new Zd,uh=new $c,Wl=[],Xl=[],Yl=new Float32Array(16),Kl=new Float32Array(9),$l=new Float32Array(4);function Xn(s,e,t){const i=s[0];if(i<=0||i>0)return s;const n=e*t;let r=Wl[n];if(r===void 0&&(r=new Float32Array(n),Wl[n]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Rt(s,e){if(s.length!==e.length)return!1;for(let t=0,i=s.length;t<i;t++)if(s[t]!==e[t])return!1;return!0}function Pt(s,e){for(let t=0,i=e.length;t<i;t++)s[t]=e[t]}function Sr(s,e){let t=Xl[e];t===void 0&&(t=new Int32Array(e),Xl[e]=t);for(let i=0;i!==e;++i)t[i]=s.allocateTextureUnit();return t}function og(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function lg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;s.uniform2fv(this.addr,e),Pt(t,e)}}function cg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Rt(t,e))return;s.uniform3fv(this.addr,e),Pt(t,e)}}function hg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;s.uniform4fv(this.addr,e),Pt(t,e)}}function dg(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(Rt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Pt(t,e)}else{if(Rt(t,i))return;$l.set(i),s.uniformMatrix2fv(this.addr,!1,$l),Pt(t,i)}}function ug(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(Rt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Pt(t,e)}else{if(Rt(t,i))return;Kl.set(i),s.uniformMatrix3fv(this.addr,!1,Kl),Pt(t,i)}}function fg(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(Rt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Pt(t,e)}else{if(Rt(t,i))return;Yl.set(i),s.uniformMatrix4fv(this.addr,!1,Yl),Pt(t,i)}}function pg(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function mg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;s.uniform2iv(this.addr,e),Pt(t,e)}}function gg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;s.uniform3iv(this.addr,e),Pt(t,e)}}function vg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;s.uniform4iv(this.addr,e),Pt(t,e)}}function xg(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function _g(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;s.uniform2uiv(this.addr,e),Pt(t,e)}}function Sg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;s.uniform3uiv(this.addr,e),Pt(t,e)}}function bg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;s.uniform4uiv(this.addr,e),Pt(t,e)}}function br(s){return s.version===0&&(s.compareFunction=Oc,s.needsUpdate=!0),s}function Mg(s,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=br(lh):r=oh,t.setTexture2D(e||r,n)}function yg(s,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||dh,n)}function Tg(s,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=br(ch):r=uh,t.setTextureCube(e||r,n)}function wg(s,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||hh,n)}function Eg(s){switch(s){case 5126:return og;case 35664:return lg;case 35665:return cg;case 35666:return hg;case 35674:return dg;case 35675:return ug;case 35676:return fg;case 5124:case 35670:return pg;case 35667:case 35671:return mg;case 35668:case 35672:return gg;case 35669:case 35673:return vg;case 5125:return xg;case 36294:return _g;case 36295:return Sg;case 36296:return bg;case 35678:case 36198:case 36298:case 36306:case 35682:return Mg;case 35679:case 36299:case 36307:return yg;case 35680:case 36300:case 36308:case 36293:return Tg;case 36289:case 36303:case 36311:case 36292:return wg}}function Ag(s,e){s.uniform1fv(this.addr,e)}function Rg(s,e){const t=Xn(e,this.size,2);s.uniform2fv(this.addr,t)}function Pg(s,e){const t=Xn(e,this.size,3);s.uniform3fv(this.addr,t)}function Cg(s,e){const t=Xn(e,this.size,4);s.uniform4fv(this.addr,t)}function Dg(s,e){const t=Xn(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Ig(s,e){const t=Xn(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Lg(s,e){const t=Xn(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Ng(s,e){s.uniform1iv(this.addr,e)}function Ug(s,e){s.uniform2iv(this.addr,e)}function Fg(s,e){s.uniform3iv(this.addr,e)}function Og(s,e){s.uniform4iv(this.addr,e)}function kg(s,e){s.uniform1uiv(this.addr,e)}function Bg(s,e){s.uniform2uiv(this.addr,e)}function Hg(s,e){s.uniform3uiv(this.addr,e)}function Vg(s,e){s.uniform4uiv(this.addr,e)}function zg(s,e,t){const i=this.cache,n=e.length,r=Sr(t,n);Rt(i,r)||(s.uniform1iv(this.addr,r),Pt(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=br(lh):a=oh;for(let o=0;o!==n;++o)t.setTexture2D(e[o]||a,r[o])}function Gg(s,e,t){const i=this.cache,n=e.length,r=Sr(t,n);Rt(i,r)||(s.uniform1iv(this.addr,r),Pt(i,r));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||dh,r[a])}function Wg(s,e,t){const i=this.cache,n=e.length,r=Sr(t,n);Rt(i,r)||(s.uniform1iv(this.addr,r),Pt(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=br(ch):a=uh;for(let o=0;o!==n;++o)t.setTextureCube(e[o]||a,r[o])}function Xg(s,e,t){const i=this.cache,n=e.length,r=Sr(t,n);Rt(i,r)||(s.uniform1iv(this.addr,r),Pt(i,r));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||hh,r[a])}function Yg(s){switch(s){case 5126:return Ag;case 35664:return Rg;case 35665:return Pg;case 35666:return Cg;case 35674:return Dg;case 35675:return Ig;case 35676:return Lg;case 5124:case 35670:return Ng;case 35667:case 35671:return Ug;case 35668:case 35672:return Fg;case 35669:case 35673:return Og;case 5125:return kg;case 36294:return Bg;case 36295:return Hg;case 36296:return Vg;case 35678:case 36198:case 36298:case 36306:case 35682:return zg;case 35679:case 36299:case 36307:return Gg;case 35680:case 36300:case 36308:case 36293:return Wg;case 36289:case 36303:case 36311:case 36292:return Xg}}class Kg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Eg(t.type)}}class $g{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Yg(t.type)}}class qg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const n=this.seq;for(let r=0,a=n.length;r!==a;++r){const o=n[r];o.setValue(e,t[o.id],i)}}}const ea=/(\w+)(\])?(\[|\.)?/g;function ql(s,e){s.seq.push(e),s.map[e.id]=e}function Zg(s,e,t){const i=s.name,n=i.length;for(ea.lastIndex=0;;){const r=ea.exec(i),a=ea.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===n){ql(t,l===void 0?new Kg(o,s,e):new $g(o,s,e));break}else{let d=t.map[o];d===void 0&&(d=new qg(o),ql(t,d)),t=d}}}class rr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Zg(o,c,this)}const n=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(e,t,i,n){const r=this.map[t];r!==void 0&&r.setValue(e,i,n)}setOptional(e,t,i){const n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,n)}}static seqWithValue(e,t){const i=[];for(let n=0,r=e.length;n!==r;++n){const a=e[n];a.id in t&&i.push(a)}return i}}function Zl(s,e,t){const i=s.createShader(e);return s.shaderSource(i,t),s.compileShader(i),i}const Jg=37297;let Qg=0;function jg(s,e){const t=s.split(`
`),i=[],n=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=n;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Jl=new ke;function e0(s){je._getMatrix(Jl,je.workingColorSpace,s);const e=`mat3( ${Jl.elements.map(t=>t.toFixed(4))} )`;switch(je.getTransfer(s)){case hr:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return Ce("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Ql(s,e,t){const i=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+jg(s.getShaderSource(e),o)}else return r}function t0(s,e){const t=e0(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const i0={[bc]:"Linear",[Mc]:"Reinhard",[yc]:"Cineon",[Tc]:"ACESFilmic",[Ec]:"AgX",[Ac]:"Neutral",[wc]:"Custom"};function n0(s,e){const t=i0[e];return t===void 0?(Ce("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Qs=new k;function s0(){je.getLuminanceCoefficients(Qs);const s=Qs.x.toFixed(4),e=Qs.y.toFixed(4),t=Qs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function r0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(os).join(`
`)}function a0(s){const e=[];for(const t in s){const i=s[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function o0(s,e){const t={},i=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const r=s.getActiveAttrib(e,n),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function os(s){return s!==""}function jl(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ec(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const l0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ja(s){return s.replace(l0,c0)}function c0(s,e){const t=Ge[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ja(t)}const h0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tc(s){return s.replace(h0,d0)}function d0(s,e,t,i){let n="";for(let r=parseInt(e);r<parseInt(t);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function ic(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const u0={[er]:"SHADOWMAP_TYPE_PCF",[rs]:"SHADOWMAP_TYPE_VSM"};function f0(s){return u0[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const p0={[fs]:"ENVMAP_MODE_REFRACTION"};function m0(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":p0[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const g0={[Sc]:"ENVMAP_BLENDING_MULTIPLY",[dd]:"ENVMAP_BLENDING_MIX",[ud]:"ENVMAP_BLENDING_ADD"};function v0(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":g0[s.combine]||"ENVMAP_BLENDING_NONE"}function x0(s,e,t,i){const n=s.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=f0(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=m0(t),d=v0(t),u=r0(t),f=a0(r),g=n.createProgram();let M,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(os).join(`
`),M.length>0&&(M+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(os).join(`
`),m.length>0&&(m+=`
`)):(M=[ic(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(os).join(`
`),m=[ic(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Li?"#define TONE_MAPPING":"",t.toneMapping!==Li?Ge.tonemapping_pars_fragment:"",t.toneMapping!==Li?n0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,t0("linearToOutputTexel",t.outputColorSpace),s0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(os).join(`
`)),a=Ja(a),a=jl(a,t),a=ec(a,t),o=Ja(o),o=jl(o,t),o=ec(o,t),a=tc(a),o=tc(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,m=["#define varying in",t.glslVersion===Zo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=p+M+a,E=p+m+o,T=Zl(n,n.VERTEX_SHADER,y),P=Zl(n,n.FRAGMENT_SHADER,E);n.attachShader(g,T),n.attachShader(g,P),t.index0AttributeName!==void 0?n.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&n.bindAttribLocation(g,0,"position"),n.linkProgram(g);function R(U){if(s.debug.checkShaderErrors){const O=n.getProgramInfoLog(g)||"",W=n.getShaderInfoLog(T)||"",q=n.getShaderInfoLog(P)||"",I=O.trim(),$=W.trim(),J=q.trim();let X=!0,se=!0;if(n.getProgramParameter(g,n.LINK_STATUS)===!1)if(X=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,g,T,P);else{const B=Ql(n,T,"vertex"),C=Ql(n,P,"fragment");Fe("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(g,n.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+I+`
`+B+`
`+C)}else I!==""?Ce("WebGLProgram: Program Info Log:",I):($===""||J==="")&&(se=!1);se&&(U.diagnostics={runnable:X,programLog:I,vertexShader:{log:$,prefix:M},fragmentShader:{log:J,prefix:m}})}n.deleteShader(T),n.deleteShader(P),v=new rr(n,g),w=o0(n,g)}let v;this.getUniforms=function(){return v===void 0&&R(this),v};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let H=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=n.getProgramParameter(g,Jg)),H},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Qg++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=T,this.fragmentShader=P,this}let _0=0;class S0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const n=this._getShaderCacheForMaterial(e);return n.has(t)===!1&&(n.add(t),t.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new b0(e),t.set(e,i)),i}}class b0{constructor(e){this.id=_0++,this.code=e,this.usedTimes=0}}function M0(s){return s===dn||s===ar||s===or}function y0(s,e,t,i,n,r){const a=new fo,o=new S0,c=new Set,l=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return c.add(v),v===0?"uv":`uv${v}`}function g(v,w,H,U,O,W){const q=U.fog,I=O.geometry,$=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?U.environment:null,J=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,X=e.get(v.envMap||$,J),se=u[v.type];let B=i.precision;v.precision!==null&&(B=i.getMaxPrecision(v.precision),B!==v.precision&&Ce("WebGLProgram.getParameters:",v.precision,"not supported, using",B,"instead."));const C=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,L=C!==void 0?C.length:0;let ie=0;I.morphAttributes.position!==void 0&&(ie=1),I.morphAttributes.normal!==void 0&&(ie=2),I.morphAttributes.color!==void 0&&(ie=3);let ne,K,re,ve;if(se){const _e=vi[se];ne=_e.vertexShader,K=_e.fragmentShader}else{ne=v.vertexShader,K=v.fragmentShader;const _e=o.getVertexShaderStage(v),at=o.getFragmentShaderStage(v);o.update(v,_e,at),re=_e.id,ve=at.id}const Te=s.getRenderTarget(),le=s.state.buffers.depth.getReversed(),De=O.isInstancedMesh===!0,Be=O.isBatchedMesh===!0,be=!!v.map,Ne=!!v.matcap,qe=!!X,ye=qe&&X.isPMREMTexture===!0,Ye=!!v.aoMap,it=!!v.lightMap,et=!!v.bumpMap&&v.wireframe===!1,Ke=!!v.normalMap,ft=!!v.displacementMap,lt=!!v.emissiveMap,dt=!!v.metalnessMap,pt=!!v.roughnessMap,gt=v.anisotropy>0,F=v.clearcoat>0,Ct=v.diffuseRoughness>0,rt=v.dispersion>0,vt=v.retroreflectivity>0,xe=v.iridescence>0,At=v.sheen>0,Le=v.transmission>0,Oe=gt&&!!v.anisotropyMap,A=F&&!!v.clearcoatMap,_=F&&!!v.clearcoatNormalMap,z=F&&!!v.clearcoatRoughnessMap,ae=Ct&&!!v.diffuseRoughnessMap,te=xe&&!!v.iridescenceMap,he=xe&&!!v.iridescenceThicknessMap,me=At&&!!v.sheenColorMap,Q=At&&!!v.sheenRoughnessMap,j=!!v.specularMap,ue=!!v.specularColorMap,D=!!v.specularIntensityMap,ee=Le&&!!v.transmissionMap,Z=Le&&!!v.thicknessMap,fe=!!v.gradientMap,ce=!!v.alphaMap,de=v.alphaTest>0,Pe=!!v.alphaHash,ze=!!v.extensions;let oe=Li;v.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(oe=s.toneMapping);const Ie=ye?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Ve={shaderID:se,shaderType:v.type,shaderName:v.name,vertexShader:ne,fragmentShader:K,defines:v.defines,customVertexShaderID:re,customFragmentShaderID:ve,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:B,batching:Be,batchingColor:Be&&O._colorsTexture!==null,instancing:De,instancingColor:De&&O.instanceColor!==null,instancingMorph:De&&O.morphTexture!==null,outputColorSpace:Te===null?s.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:je.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:be,matcap:Ne,envMap:qe,envMapMode:qe&&X.mapping,envMapPMREM:ye,envMapMaxLod:ye?Ie.length-1:null,envMapSize:ye?Ie[0].width:null,aoMap:Ye,lightMap:it,bumpMap:et,normalMap:Ke,displacementMap:ft,emissiveMap:lt,normalMapObjectSpace:Ke&&v.normalMapType===vd,normalMapTangentSpace:Ke&&v.normalMapType===Ya,packedNormalMap:Ke&&v.normalMapType===Ya&&M0(v.normalMap.format),metalnessMap:dt,roughnessMap:pt,anisotropy:gt,anisotropyMap:Oe,clearcoat:F,clearcoatMap:A,clearcoatNormalMap:_,clearcoatRoughnessMap:z,diffuseRoughness:Ct,diffuseRoughnessMap:ae,dispersion:rt,retroreflection:vt,iridescence:xe,iridescenceMap:te,iridescenceThicknessMap:he,sheen:At,sheenColorMap:me,sheenRoughnessMap:Q,specularMap:j,specularColorMap:ue,specularIntensityMap:D,transmission:Le,transmissionMap:ee,thicknessMap:Z,gradientMap:fe,opaque:v.transparent===!1&&v.blending===ls&&v.alphaToCoverage===!1,alphaMap:ce,alphaTest:de,alphaHash:Pe,combine:v.combine,mapUv:be&&f(v.map.channel),aoMapUv:Ye&&f(v.aoMap.channel),lightMapUv:it&&f(v.lightMap.channel),bumpMapUv:et&&f(v.bumpMap.channel),normalMapUv:Ke&&f(v.normalMap.channel),displacementMapUv:ft&&f(v.displacementMap.channel),emissiveMapUv:lt&&f(v.emissiveMap.channel),metalnessMapUv:dt&&f(v.metalnessMap.channel),roughnessMapUv:pt&&f(v.roughnessMap.channel),anisotropyMapUv:Oe&&f(v.anisotropyMap.channel),clearcoatMapUv:A&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:_&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:te&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:he&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:me&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(v.sheenRoughnessMap.channel),specularMapUv:j&&f(v.specularMap.channel),specularColorMapUv:ue&&f(v.specularColorMap.channel),specularIntensityMapUv:D&&f(v.specularIntensityMap.channel),transmissionMapUv:ee&&f(v.transmissionMap.channel),thicknessMapUv:Z&&f(v.thicknessMap.channel),alphaMapUv:ce&&f(v.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Ke||gt),vertexNormals:!!I.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!I.attributes.uv&&(be||ce),fog:!!q,useFog:v.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||I.attributes.normal===void 0&&Ke===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:le,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:L,morphTextureStride:ie,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:W.filter(_e=>_e.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&H.length>0,shadowMapType:s.shadowMap.type,toneMapping:oe,decodeVideoTexture:be&&v.map.isVideoTexture===!0&&je.getTransfer(v.map.colorSpace)===ot,decodeVideoTextureEmissive:lt&&v.emissiveMap.isVideoTexture===!0&&je.getTransfer(v.emissiveMap.colorSpace)===ot,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===St,flipSided:v.side===$t,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ze&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&v.extensions.multiDraw===!0||Be)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ve.vertexUv1s=c.has(1),Ve.vertexUv2s=c.has(2),Ve.vertexUv3s=c.has(3),c.clear(),Ve}function M(v){const w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(const H in v.defines)w.push(H),w.push(v.defines[H]);return v.isRawShaderMaterial===!1&&(m(w,v),p(w,v),w.push(s.outputColorSpace)),w.push(v.customProgramCacheKey),w.join()}function m(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapPMREM),v.push(w.envMapMaxLod),v.push(w.envMapSize),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.diffuseRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.numSunLights),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numSunLightShadows),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbes),v.push(w.numLightProbeGrids),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function p(v,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function y(v){const w=u[v.type];let H;if(w){const U=vi[w];H=Su.clone(U.uniforms)}else H=v.uniforms;return H}function E(v,w){let H=h.get(w);return H!==void 0?++H.usedTimes:(H=new x0(s,w,v,n),l.push(H),h.set(w,H)),H}function T(v){if(--v.usedTimes===0){const w=l.indexOf(v);l[w]=l[l.length-1],l.pop(),h.delete(v.cacheKey),v.destroy()}}function P(v){o.remove(v)}function R(){o.dispose()}return{getParameters:g,getProgramCacheKey:M,getUniforms:y,acquireProgram:E,releaseProgram:T,releaseShaderCache:P,programs:l,dispose:R}}function T0(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:r}}function w0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function nc(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function sc(){const s=[];let e=0;const t=[],i=[],n=[];function r(){e=0,t.length=0,i.length=0,n.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,M,m,p){let y=s[e];return y===void 0?(y={id:u.id,object:u,geometry:f,material:g,materialVariant:a(u),groupOrder:M,renderOrder:u.renderOrder,z:m,group:p},s[e]=y):(y.id=u.id,y.object=u,y.geometry=f,y.material=g,y.materialVariant=a(u),y.groupOrder=M,y.renderOrder=u.renderOrder,y.z=m,y.group=p),e++,y}function c(u,f,g,M,m,p,y){y.reversedDepth===!0&&(m=-m);const E=o(u,f,g,M,m,p);g.transmission>0?i.push(E):g.transparent===!0?n.push(E):t.push(E)}function l(u,f,g,M,m,p){const y=o(u,f,g,M,m,p);g.transmission>0?i.unshift(y):g.transparent===!0?n.unshift(y):t.unshift(y)}function h(u,f){t.length>1&&t.sort(u||w0),i.length>1&&i.sort(f||nc),n.length>1&&n.sort(f||nc)}function d(){for(let u=e,f=s.length;u<f;u++){const g=s[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:n,init:r,push:c,unshift:l,finish:d,sort:h}}function E0(){let s=new WeakMap;function e(i,n){const r=s.get(i);let a;return r===void 0?(a=new sc,s.set(i,[a])):n>=r.length?(a=new sc,r.push(a)):a=r[n],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function A0(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new Xe};break;case"SpotLight":t={position:new k,direction:new k,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new k,halfWidth:new k,halfHeight:new k};break}return s[e.id]=t,t}}}function R0(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let P0=0;function C0(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function D0(s){const e=new A0,t=R0(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new k);const n=new k,r=new We,a=new We;function o(l){let h=0,d=0,u=0;for(let W=0;W<9;W++)i.probe[W].set(0,0,0);let f=0,g=0,M=0,m=0,p=0,y=0,E=0,T=0,P=0,R=0,v=0,w=0,H=0,U=0;l.sort(C0);for(let W=0,q=l.length;W<q;W++){const I=l[W],$=I.color,J=I.intensity,X=I.distance;let se=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===dn?se=I.shadow.map.texture:se=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=$.r*J,d+=$.g*J,u+=$.b*J;else if(I.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(I.sh.coefficients[B],J);U++}else if(I.isSunLight){const B=e.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const C=I.shadow,L=t.get(I);L.shadowIntensity=C.intensity,L.shadowBias=C.bias,L.shadowNormalBias=C.normalBias,L.shadowRadius=C.radius,L.shadowMapSize.copy(C.mapSize).multiply(C.getFrameExtents()),i.sunShadow[g]=L,i.sunShadowMap[g]=se;const ie=C.getViewportCount();for(let ne=0;ne<ie;ne++)i.sunShadowMatrix[M+ne]=C.getMatrix(ne),i.sunShadowCascade[M+ne]=C._cascadeData[ne];M+=ie,g++}i.sun[f]=B,f++}else if(I.isDirectionalLight){const B=e.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const C=I.shadow,L=t.get(I);L.shadowIntensity=C.intensity,L.shadowBias=C.bias,L.shadowNormalBias=C.normalBias,L.shadowRadius=C.radius,L.shadowMapSize=C.mapSize,i.directionalShadow[m]=L,i.directionalShadowMap[m]=se,i.directionalShadowMatrix[m]=I.shadow.matrix,P++}i.directional[m]=B,m++}else if(I.isSpotLight){const B=e.get(I);B.position.setFromMatrixPosition(I.matrixWorld),B.color.copy($).multiplyScalar(J),B.distance=X,B.coneCos=Math.cos(I.angle),B.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),B.decay=I.decay,i.spot[y]=B;const C=I.shadow;if(I.map&&(i.spotLightMap[w]=I.map,w++,C.updateMatrices(I),I.castShadow&&H++),i.spotLightMatrix[y]=C.matrix,I.castShadow){const L=t.get(I);L.shadowIntensity=C.intensity,L.shadowBias=C.bias,L.shadowNormalBias=C.normalBias,L.shadowRadius=C.radius,L.shadowMapSize=C.mapSize,i.spotShadow[y]=L,i.spotShadowMap[y]=se,v++}y++}else if(I.isRectAreaLight){const B=e.get(I);B.color.copy($).multiplyScalar(J),B.halfWidth.set(I.width*.5,0,0),B.halfHeight.set(0,I.height*.5,0),i.rectArea[E]=B,E++}else if(I.isPointLight){const B=e.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),B.distance=I.distance,B.decay=I.decay,I.castShadow){const C=I.shadow,L=t.get(I);L.shadowIntensity=C.intensity,L.shadowBias=C.bias,L.shadowNormalBias=C.normalBias,L.shadowRadius=C.radius,L.shadowMapSize=C.mapSize,L.shadowCameraNear=C.camera.near,L.shadowCameraFar=C.camera.far,i.pointShadow[p]=L,i.pointShadowMap[p]=se,i.pointShadowMatrix[p]=I.shadow.matrix,R++}i.point[p]=B,p++}else if(I.isHemisphereLight){const B=e.get(I);B.skyColor.copy(I.color).multiplyScalar(J),B.groundColor.copy(I.groundColor).multiplyScalar(J),i.hemi[T]=B,T++}}E>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Se.LTC_FLOAT_1,i.rectAreaLTC2=Se.LTC_FLOAT_2):(i.rectAreaLTC1=Se.LTC_HALF_1,i.rectAreaLTC2=Se.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;const O=i.hash;(O.sunLength!==f||O.directionalLength!==m||O.pointLength!==p||O.spotLength!==y||O.rectAreaLength!==E||O.hemiLength!==T||O.numSunShadows!==g||O.numDirectionalShadows!==P||O.numPointShadows!==R||O.numSpotShadows!==v||O.numSpotMaps!==w||O.numLightProbes!==U)&&(i.sun.length=f,i.directional.length=m,i.spot.length=y,i.rectArea.length=E,i.point.length=p,i.hemi.length=T,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=P,i.directionalShadowMap.length=P,i.directionalShadowMatrix.length=P,i.pointShadow.length=R,i.pointShadowMap.length=R,i.pointShadowMatrix.length=R,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+w-H,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=H,i.numLightProbes=U,O.sunLength=f,O.directionalLength=m,O.pointLength=p,O.spotLength=y,O.rectAreaLength=E,O.hemiLength=T,O.numSunShadows=g,O.numDirectionalShadows=P,O.numPointShadows=R,O.numSpotShadows=v,O.numSpotMaps=w,O.numLightProbes=U,i.version=P0++)}function c(l,h){let d=0,u=0,f=0,g=0,M=0,m=0;const p=h.matrixWorldInverse;for(let y=0,E=l.length;y<E;y++){const T=l[y];if(T.isSunLight){const P=i.sun[d];P.direction.setFromMatrixPosition(T.matrixWorld),P.direction.transformDirection(p),d++}else if(T.isDirectionalLight){const P=i.directional[u];P.direction.setFromMatrixPosition(T.matrixWorld),n.setFromMatrixPosition(T.target.matrixWorld),P.direction.sub(n),P.direction.transformDirection(p),u++}else if(T.isSpotLight){const P=i.spot[g];P.position.setFromMatrixPosition(T.matrixWorld),P.position.applyMatrix4(p),P.direction.setFromMatrixPosition(T.matrixWorld),n.setFromMatrixPosition(T.target.matrixWorld),P.direction.sub(n),P.direction.transformDirection(p),g++}else if(T.isRectAreaLight){const P=i.rectArea[M];P.position.setFromMatrixPosition(T.matrixWorld),P.position.applyMatrix4(p),a.identity(),r.copy(T.matrixWorld),r.premultiply(p),a.extractRotation(r),P.halfWidth.set(T.width*.5,0,0),P.halfHeight.set(0,T.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),M++}else if(T.isPointLight){const P=i.point[f];P.position.setFromMatrixPosition(T.matrixWorld),P.position.applyMatrix4(p),f++}else if(T.isHemisphereLight){const P=i.hemi[m];P.direction.setFromMatrixPosition(T.matrixWorld),P.direction.transformDirection(p),m++}}}return{setup:o,setupView:c,state:i}}function rc(s){const e=new D0(s),t=[],i=[],n=[];function r(d){h.camera=d,t.length=0,i.length=0,n.length=0}function a(d){d.isLightProbeGrid?n.push(d):t.push(d)}function o(d){i.push(d)}function c(){e.setup(t),n.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function l(d){e.setupView(t,d)}const h={lightsArray:t,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function I0(s){let e=new WeakMap;function t(n,r=0){const a=e.get(n);let o;return a===void 0?(o=new rc(s),e.set(n,[o])):r>=a.length?(o=new rc(s),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const L0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,N0=`uniform sampler2D shadow_pass;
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
}`,U0=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],F0=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],ac=new We,is=new k,ta=new k;function O0(s,e,t){let i=new vs;const n=new $e,r=new $e,a=new ht,o=new wu,c=new Eu,l={},h=t.maxTextureSize,d={[hn]:$t,[$t]:hn,[St]:St},u=new Qi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $e},radius:{value:4}},vertexShader:L0,fragmentShader:N0}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new fi;g.setAttribute("position",new Ui(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new yt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=er;let p=this.type;this.render=function(R,v,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;this.type===Yh&&(Ce("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=er);const H=s.getRenderTarget(),U=s.getActiveCubeFace(),O=s.getActiveMipmapLevel(),W=s.state;W.setBlending(Un),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);const q=p!==this.type;q&&v.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach($=>$.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,$=R.length;I<$;I++){const J=R[I],X=J.shadow;if(X===void 0){Ce("WebGLShadowMap:",J,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;n.copy(X.mapSize);const se=X.getFrameExtents();n.multiply(se),r.copy(X.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/se.x),n.x=r.x*se.x,X.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/se.y),n.y=r.y*se.y,X.mapSize.y=r.y));const B=s.state.buffers.depth.getReversed();if(X.camera._reversedDepth=B,X.map===null||q===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===rs){if(J.isPointLight){Ce("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new xi(n.x,n.y,{format:dn,type:Si,minFilter:bt,magFilter:bt,generateMipmaps:!1}),X.map.texture.name=J.name+".shadowMap",X.map.depthTexture=new Vn(n.x,n.y,ni),X.map.depthTexture.name=J.name+".shadowMapDepth",X.map.depthTexture.format=Zi,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Ft,X.map.depthTexture.magFilter=Ft}else J.isPointLight?(X.map=new To(n.x),X.map.depthTexture=new qc(n.x,_i)):(X.map=new xi(n.x,n.y),X.map.depthTexture=new Vn(n.x,n.y,_i)),X.map.depthTexture.name=J.name+".shadowMap",X.map.depthTexture.format=Zi,this.type===er?(X.map.depthTexture.compareFunction=B?Fc:Uc,X.map.depthTexture.minFilter=bt,X.map.depthTexture.magFilter=bt):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Ft,X.map.depthTexture.magFilter=Ft);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==n.x||X.map.height!==n.y)&&X.map.setSize(n.x,n.y);const C=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();J.isPointLight!==!0&&X.updateMatrices(J,w);const L=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:w.layers;for(let ie=0;ie<C;ie++){const ne=X.getCamera(ie);if(J.isPointLight){const K=X.camera,re=X.matrix,ve=J.distance||K.far;ve!==K.far&&(K.far=ve,K.updateProjectionMatrix()),is.setFromMatrixPosition(J.matrixWorld),K.position.copy(is),ta.copy(K.position),ta.add(U0[ie]),K.up.copy(F0[ie]),K.lookAt(ta),K.updateMatrixWorld(),re.makeTranslation(-is.x,-is.y,-is.z),ac.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),X._frustum.setFromProjectionMatrix(ac,K.coordinateSystem,K.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)s.setRenderTarget(X.map,ie),s.clear();else{ie===0&&(s.setRenderTarget(X.map),s.clear());const K=X.getViewport(ie);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),W.viewport(a)}i=X.getFrustum(ie),T(v,w,ne,J,L,this.type)}X.isPointLightShadow!==!0&&this.type===rs&&y(X,w),X.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(H,U,O)};function y(R,v){const w=e.update(M);u.defines.VSM_SAMPLES!==R.blurSamples&&(u.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null?R.mapPass=new xi(n.x,n.y,{format:dn,type:Si}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),u.uniforms.shadow_pass.value=R.map.depthTexture,u.uniforms.resolution.value.set(R.map.width,R.map.height),u.uniforms.radius.value=R.radius,s.setRenderTarget(R.mapPass),s.clear(),s.renderBufferDirect(v,null,w,u,M,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value.set(R.map.width,R.map.height),f.uniforms.radius.value=R.radius,s.setRenderTarget(R.map),s.clear(),s.renderBufferDirect(v,null,w,f,M,null)}function E(R,v,w,H){let U=null;const O=w.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(O!==void 0)U=O;else if(U=w.isPointLight===!0?c:o,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const W=U.uuid,q=v.uuid;let I=l[W];I===void 0&&(I={},l[W]=I);let $=I[q];$===void 0&&($=U.clone(),I[q]=$,v.addEventListener("dispose",P)),U=$}if(U.visible=v.visible,U.wireframe=v.wireframe,H===rs?U.side=v.shadowSide!==null?v.shadowSide:v.side:U.side=v.shadowSide!==null?v.shadowSide:d[v.side],U.alphaMap=v.alphaMap,U.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,U.map=v.map,U.clipShadows=v.clipShadows,U.clippingPlanes=v.clippingPlanes,U.clipIntersection=v.clipIntersection,U.displacementMap=v.displacementMap,U.displacementScale=v.displacementScale,U.displacementBias=v.displacementBias,U.wireframeLinewidth=v.wireframeLinewidth,U.linewidth=v.linewidth,w.isPointLight===!0&&U.isMeshDistanceMaterial===!0){const W=s.properties.get(U);W.light=w}return U}function T(R,v,w,H,U,O){if(R.visible===!1)return;if(R.layers.test(U)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&O===rs)&&(!R.frustumCulled||R.intersectsFrustum(i))){R.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,R.matrixWorld);const I=e.update(R),$=R.material;if(Array.isArray($)){const J=I.groups;for(let X=0,se=J.length;X<se;X++){const B=J[X],C=$[B.materialIndex];if(C&&C.visible){const L=E(R,C,H,O);R.onBeforeShadow(s,R,v,w,I,L,B),s.renderBufferDirect(w,null,I,L,R,B),R.onAfterShadow(s,R,v,w,I,L,B)}}}else if($.visible){const J=E(R,$,H,O);R.onBeforeShadow(s,R,v,w,I,J,null),s.renderBufferDirect(w,null,I,J,R,null),R.onAfterShadow(s,R,v,w,I,J,null)}}const q=R.children;for(let I=0,$=q.length;I<$;I++)T(q[I],v,w,H,U,O)}function P(R){R.target.removeEventListener("dispose",P);for(const w in l){const H=l[w],U=R.target.uuid;U in H&&(H[U].dispose(),delete H[U])}}}function k0(s,e){function t(){let D=!1;const ee=new ht;let Z=null;const fe=new ht(0,0,0,0);return{setMask:function(ce){Z!==ce&&!D&&(s.colorMask(ce,ce,ce,ce),Z=ce)},setLocked:function(ce){D=ce},setClear:function(ce,de,Pe,ze,oe){oe===!0&&(ce*=ze,de*=ze,Pe*=ze),ee.set(ce,de,Pe,ze),fe.equals(ee)===!1&&(s.clearColor(ce,de,Pe,ze),fe.copy(ee))},reset:function(){D=!1,Z=null,fe.set(-1,0,0,0)}}}function i(){let D=!1,ee=!1,Z=null,fe=null,ce=null;return{setReversed:function(de){if(ee!==de){const Pe=e.get("EXT_clip_control");de?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),ee=de;const ze=ce;ce=null,this.setClear(ze)}},getReversed:function(){return ee},setTest:function(de){de?le(s.DEPTH_TEST):De(s.DEPTH_TEST)},setMask:function(de){Z!==de&&!D&&(s.depthMask(de),Z=de)},setFunc:function(de){if(ee&&(de=Pd[de]),fe!==de){switch(de){case aa:s.depthFunc(s.NEVER);break;case oa:s.depthFunc(s.ALWAYS);break;case la:s.depthFunc(s.LESS);break;case us:s.depthFunc(s.LEQUAL);break;case ca:s.depthFunc(s.EQUAL);break;case ha:s.depthFunc(s.GEQUAL);break;case da:s.depthFunc(s.GREATER);break;case ua:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}fe=de}},setLocked:function(de){D=de},setClear:function(de){ce!==de&&(ce=de,ee&&(de=1-de),s.clearDepth(de))},reset:function(){D=!1,Z=null,fe=null,ce=null,ee=!1}}}function n(){let D=!1,ee=null,Z=null,fe=null,ce=null,de=null,Pe=null,ze=null,oe=null;return{setTest:function(Ie){D||(Ie?le(s.STENCIL_TEST):De(s.STENCIL_TEST))},setMask:function(Ie){ee!==Ie&&!D&&(s.stencilMask(Ie),ee=Ie)},setFunc:function(Ie,Ve,_e){(Z!==Ie||fe!==Ve||ce!==_e)&&(s.stencilFunc(Ie,Ve,_e),Z=Ie,fe=Ve,ce=_e)},setOp:function(Ie,Ve,_e){(de!==Ie||Pe!==Ve||ze!==_e)&&(s.stencilOp(Ie,Ve,_e),de=Ie,Pe=Ve,ze=_e)},setLocked:function(Ie){D=Ie},setClear:function(Ie){oe!==Ie&&(s.clearStencil(Ie),oe=Ie)},reset:function(){D=!1,ee=null,Z=null,fe=null,ce=null,de=null,Pe=null,ze=null,oe=null}}}const r=new t,a=new i,o=new n;let c={};const l=new WeakMap;let h={},d={},u={},f=new WeakMap,g=[],M=null,m=!1,p=null,y=null,E=null,T=null,P=null,R=null,v=null,w=new Xe(0,0,0),H=0,U=!1,O=null,W=null,q=null,I=null,$=null;const J=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,se=0;const B=s.getParameter(s.VERSION);B.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(B)[1]),X=se>=1):B.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),X=se>=2);let C=null,L={};const ie=s.getParameter(s.SCISSOR_BOX),ne=s.getParameter(s.VIEWPORT),K=new ht().fromArray(ie),re=new ht().fromArray(ne);function ve(D,ee,Z,fe){const ce=new Uint8Array(4),de=s.createTexture();s.bindTexture(D,de),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Pe=0;Pe<Z;Pe++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(ee,0,s.RGBA,1,1,fe,0,s.RGBA,s.UNSIGNED_BYTE,ce):s.texImage2D(ee+Pe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ce);return de}const Te={};Te[s.TEXTURE_2D]=ve(s.TEXTURE_2D,s.TEXTURE_2D,1),Te[s.TEXTURE_CUBE_MAP]=ve(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Te[s.TEXTURE_2D_ARRAY]=ve(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Te[s.TEXTURE_3D]=ve(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),le(s.DEPTH_TEST),a.setFunc(us),et(!1),Ke(Vo),le(s.CULL_FACE),Ye(Un);function le(D){h[D]!==!0&&(s.enable(D),h[D]=!0)}function De(D){h[D]!==!1&&(s.disable(D),h[D]=!1)}function Be(D,ee){return u[D]!==ee?(s.bindFramebuffer(D,ee),u[D]=ee,D===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ee),D===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ee),!0):!1}function be(D,ee){let Z=g,fe=!1;if(D){Z=f.get(ee),Z===void 0&&(Z=[],f.set(ee,Z));const ce=D.textures;if(Z.length!==ce.length||Z[0]!==s.COLOR_ATTACHMENT0){for(let de=0,Pe=ce.length;de<Pe;de++)Z[de]=s.COLOR_ATTACHMENT0+de;Z.length=ce.length,fe=!0}}else Z[0]!==s.BACK&&(Z[0]=s.BACK,fe=!0);fe&&s.drawBuffers(Z)}function Ne(D){return M!==D?(s.useProgram(D),M=D,!0):!1}const qe={[In]:s.FUNC_ADD,[$h]:s.FUNC_SUBTRACT,[qh]:s.FUNC_REVERSE_SUBTRACT};qe[Zh]=s.MIN,qe[Jh]=s.MAX;const ye={[Qh]:s.ZERO,[jh]:s.ONE,[ed]:s.SRC_COLOR,[xc]:s.SRC_ALPHA,[ad]:s.SRC_ALPHA_SATURATE,[sd]:s.DST_COLOR,[id]:s.DST_ALPHA,[td]:s.ONE_MINUS_SRC_COLOR,[_c]:s.ONE_MINUS_SRC_ALPHA,[rd]:s.ONE_MINUS_DST_COLOR,[nd]:s.ONE_MINUS_DST_ALPHA,[od]:s.CONSTANT_COLOR,[ld]:s.ONE_MINUS_CONSTANT_COLOR,[cd]:s.CONSTANT_ALPHA,[hd]:s.ONE_MINUS_CONSTANT_ALPHA};function Ye(D,ee,Z,fe,ce,de,Pe,ze,oe,Ie){if(D===Un){m===!0&&(De(s.BLEND),m=!1);return}if(m===!1&&(le(s.BLEND),m=!0),D!==Kh){if(D!==p||Ie!==U){if((y!==In||P!==In)&&(s.blendEquation(s.FUNC_ADD),y=In,P=In),Ie)switch(D){case ls:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case zo:s.blendFunc(s.ONE,s.ONE);break;case Go:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Wo:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Fe("WebGLState: Invalid blending: ",D);break}else switch(D){case ls:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case zo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Go:Fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wo:Fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Fe("WebGLState: Invalid blending: ",D);break}E=null,T=null,R=null,v=null,w.set(0,0,0),H=0,p=D,U=Ie}return}ce=ce||ee,de=de||Z,Pe=Pe||fe,(ee!==y||ce!==P)&&(s.blendEquationSeparate(qe[ee],qe[ce]),y=ee,P=ce),(Z!==E||fe!==T||de!==R||Pe!==v)&&(s.blendFuncSeparate(ye[Z],ye[fe],ye[de],ye[Pe]),E=Z,T=fe,R=de,v=Pe),(ze.equals(w)===!1||oe!==H)&&(s.blendColor(ze.r,ze.g,ze.b,oe),w.copy(ze),H=oe),p=D,U=!1}function it(D,ee){D.side===St?De(s.CULL_FACE):le(s.CULL_FACE);let Z=D.side===$t;ee&&(Z=!Z),et(Z),D.blending===ls&&D.transparent===!1?Ye(Un):Ye(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);const fe=D.stencilWrite;o.setTest(fe),fe&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),lt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?le(s.SAMPLE_ALPHA_TO_COVERAGE):De(s.SAMPLE_ALPHA_TO_COVERAGE)}function et(D){O!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),O=D)}function Ke(D){D!==Wh?(le(s.CULL_FACE),D!==W&&(D===Vo?s.cullFace(s.BACK):D===Xh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):De(s.CULL_FACE),W=D}function ft(D){D!==q&&(X&&s.lineWidth(D),q=D)}function lt(D,ee,Z){D?(le(s.POLYGON_OFFSET_FILL),(I!==ee||$!==Z)&&(I=ee,$=Z,a.getReversed()&&(ee=-ee,Z=-Z),s.polygonOffset(ee,Z))):De(s.POLYGON_OFFSET_FILL)}function dt(D){D?le(s.SCISSOR_TEST):De(s.SCISSOR_TEST)}function pt(D){D===void 0&&(D=s.TEXTURE0+J-1),C!==D&&(s.activeTexture(D),C=D)}function gt(D,ee,Z){Z===void 0&&(C===null?Z=s.TEXTURE0+J-1:Z=C);let fe=L[Z];fe===void 0&&(fe={type:void 0,texture:void 0},L[Z]=fe),(fe.type!==D||fe.texture!==ee)&&(C!==Z&&(s.activeTexture(Z),C=Z),s.bindTexture(D,ee||Te[D]),fe.type=D,fe.texture=ee)}function F(){const D=L[C];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Ct(){try{s.compressedTexImage2D(...arguments)}catch(D){Fe("WebGLState:",D)}}function rt(){try{s.compressedTexImage3D(...arguments)}catch(D){Fe("WebGLState:",D)}}function vt(){try{s.texSubImage2D(...arguments)}catch(D){Fe("WebGLState:",D)}}function xe(){try{s.texSubImage3D(...arguments)}catch(D){Fe("WebGLState:",D)}}function At(){try{s.compressedTexSubImage2D(...arguments)}catch(D){Fe("WebGLState:",D)}}function Le(){try{s.compressedTexSubImage3D(...arguments)}catch(D){Fe("WebGLState:",D)}}function Oe(){try{s.texStorage2D(...arguments)}catch(D){Fe("WebGLState:",D)}}function A(){try{s.texStorage3D(...arguments)}catch(D){Fe("WebGLState:",D)}}function _(){try{s.texImage2D(...arguments)}catch(D){Fe("WebGLState:",D)}}function z(){try{s.texImage3D(...arguments)}catch(D){Fe("WebGLState:",D)}}function ae(D){return d[D]!==void 0?d[D]:s.getParameter(D)}function te(D,ee){d[D]!==ee&&(s.pixelStorei(D,ee),d[D]=ee)}function he(D){K.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),K.copy(D))}function me(D){re.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),re.copy(D))}function Q(D,ee){let Z=l.get(ee);Z===void 0&&(Z=new WeakMap,l.set(ee,Z));let fe=Z.get(D);fe===void 0&&(fe=s.getUniformBlockIndex(ee,D.name),s.uniformBlockBinding(ee,fe,fe),Z.set(D,fe))}function j(D,ee,Z){const ce=l.get(ee).get(D);c[ce]!==Z&&(s.bindBufferBase(s.UNIFORM_BUFFER,ce,Z),c[ce]=Z)}function ue(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},C=null,L={},u={},c={},f=new WeakMap,g=[],M=null,m=!1,p=null,y=null,E=null,T=null,P=null,R=null,v=null,w=new Xe(0,0,0),H=0,U=!1,O=null,W=null,q=null,I=null,$=null,K.set(0,0,s.canvas.width,s.canvas.height),re.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:le,disable:De,bindFramebuffer:Be,drawBuffers:be,useProgram:Ne,setBlending:Ye,setMaterial:it,setFlipSided:et,setCullFace:Ke,setLineWidth:ft,setPolygonOffset:lt,setScissorTest:dt,activeTexture:pt,bindTexture:gt,unbindTexture:F,compressedTexImage2D:Ct,compressedTexImage3D:rt,texImage2D:_,texImage3D:z,pixelStorei:te,getParameter:ae,updateUBOMapping:Q,uniformBlockBinding:j,texStorage2D:Oe,texStorage3D:A,texSubImage2D:vt,texSubImage3D:xe,compressedTexSubImage2D:At,compressedTexSubImage3D:Le,scissor:he,viewport:me,reset:ue}}function B0(s,e,t,i,n,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new $e,h=new WeakMap,d=new Set;let u;const f=new WeakMap,g=new Set,M=new FinalizationRegistry(A=>g.delete(A));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(A,_){return m?new OffscreenCanvas(A,_):gs("canvas")}function y(A,_,z){let ae=1;const te=Oe(A);if((te.width>z||te.height>z)&&(ae=z/Math.max(te.width,te.height)),ae<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const he=Math.floor(ae*te.width),me=Math.floor(ae*te.height);u===void 0&&(u=p(he,me));const Q=_?p(he,me):u;return Q.width=he,Q.height=me,Q.getContext("2d").drawImage(A,0,0,he,me),Ce("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+he+"x"+me+")."),Q}else return"data"in A&&Ce("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),A;return A}function E(A){return A.generateMipmaps}function T(A){s.generateMipmap(A)}function P(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function R(A,_,z,ae,te,he=!1){if(A!==null){if(s[A]!==void 0)return s[A];Ce("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let me;ae&&(me=e.get("EXT_texture_norm16"),me||Ce("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=_;if(_===s.RED&&(z===s.FLOAT&&(Q=s.R32F),z===s.HALF_FLOAT&&(Q=s.R16F),z===s.UNSIGNED_BYTE&&(Q=s.R8),z===s.UNSIGNED_SHORT&&me&&(Q=me.R16_EXT),z===s.SHORT&&me&&(Q=me.R16_SNORM_EXT)),_===s.RED_INTEGER&&(z===s.UNSIGNED_BYTE&&(Q=s.R8UI),z===s.UNSIGNED_SHORT&&(Q=s.R16UI),z===s.UNSIGNED_INT&&(Q=s.R32UI),z===s.BYTE&&(Q=s.R8I),z===s.SHORT&&(Q=s.R16I),z===s.INT&&(Q=s.R32I)),_===s.RG&&(z===s.FLOAT&&(Q=s.RG32F),z===s.HALF_FLOAT&&(Q=s.RG16F),z===s.UNSIGNED_BYTE&&(Q=s.RG8),z===s.UNSIGNED_SHORT&&me&&(Q=me.RG16_EXT),z===s.SHORT&&me&&(Q=me.RG16_SNORM_EXT)),_===s.RG_INTEGER&&(z===s.UNSIGNED_BYTE&&(Q=s.RG8UI),z===s.UNSIGNED_SHORT&&(Q=s.RG16UI),z===s.UNSIGNED_INT&&(Q=s.RG32UI),z===s.BYTE&&(Q=s.RG8I),z===s.SHORT&&(Q=s.RG16I),z===s.INT&&(Q=s.RG32I)),_===s.RGB_INTEGER&&(z===s.UNSIGNED_BYTE&&(Q=s.RGB8UI),z===s.UNSIGNED_SHORT&&(Q=s.RGB16UI),z===s.UNSIGNED_INT&&(Q=s.RGB32UI),z===s.BYTE&&(Q=s.RGB8I),z===s.SHORT&&(Q=s.RGB16I),z===s.INT&&(Q=s.RGB32I)),_===s.RGBA_INTEGER&&(z===s.UNSIGNED_BYTE&&(Q=s.RGBA8UI),z===s.UNSIGNED_SHORT&&(Q=s.RGBA16UI),z===s.UNSIGNED_INT&&(Q=s.RGBA32UI),z===s.BYTE&&(Q=s.RGBA8I),z===s.SHORT&&(Q=s.RGBA16I),z===s.INT&&(Q=s.RGBA32I)),_===s.RGB&&(z===s.UNSIGNED_SHORT&&me&&(Q=me.RGB16_EXT),z===s.SHORT&&me&&(Q=me.RGB16_SNORM_EXT),z===s.UNSIGNED_INT_5_9_9_9_REV&&(Q=s.RGB9_E5),z===s.UNSIGNED_INT_10F_11F_11F_REV&&(Q=s.R11F_G11F_B10F)),_===s.RGBA){const j=he?hr:je.getTransfer(te);z===s.FLOAT&&(Q=s.RGBA32F),z===s.HALF_FLOAT&&(Q=s.RGBA16F),z===s.UNSIGNED_BYTE&&(Q=j===ot?s.SRGB8_ALPHA8:s.RGBA8),z===s.UNSIGNED_SHORT&&me&&(Q=me.RGBA16_EXT),z===s.SHORT&&me&&(Q=me.RGBA16_SNORM_EXT),z===s.UNSIGNED_SHORT_4_4_4_4&&(Q=s.RGBA4),z===s.UNSIGNED_SHORT_5_5_5_1&&(Q=s.RGB5_A1)}return(Q===s.R16F||Q===s.R32F||Q===s.RG16F||Q===s.RG32F||Q===s.RGBA16F||Q===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function v(A,_){let z;return A?_===null||_===_i||_===Bn?z=s.DEPTH24_STENCIL8:_===ni?z=s.DEPTH32F_STENCIL8:_===ps&&(z=s.DEPTH24_STENCIL8,Ce("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===_i||_===Bn?z=s.DEPTH_COMPONENT24:_===ni?z=s.DEPTH_COMPONENT32F:_===ps&&(z=s.DEPTH_COMPONENT16),z}function w(A,_){return E(A)===!0||A.isFramebufferTexture&&A.minFilter!==Ft&&A.minFilter!==bt?Math.log2(Math.max(_.width,_.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?_.mipmaps.length:1}function H(A){const _=new WeakRef(A);i.get(A).__ref=_,g.add(_),M.register(A,_,_)}function U(A){const _=i.get(A).__ref;_!==void 0&&(g.delete(_),M.unregister(_))}function O(A){q(A.target)}function W(A){I(A.target)}function q(A){A.removeEventListener("dispose",O),U(A),J(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&d.delete(A)}function I(A){A.removeEventListener("dispose",W),U(A),se(A)}function $(){for(const A of g){const _=A.deref();_!==void 0&&(_.isRenderTarget===!0?I(_):q(_))}g.clear(),d.clear()}function J(A){const _=i.get(A);if(_.__webglInit===void 0)return;const z=A.source,ae=f.get(z);if(ae){const te=ae[_.__cacheKey];te.usedTimes--,te.usedTimes===0&&X(A),Object.keys(ae).length===0&&f.delete(z)}i.remove(A)}function X(A){const _=i.get(A);s.deleteTexture(_.__webglTexture);const z=A.source,ae=f.get(z);delete ae[_.__cacheKey],a.memory.textures--}function se(A){const _=i.get(A);_.__depthDisposeCallback&&_.__depthDisposeCallback();const z=A.depthTexture;if(z&&z.renderTarget===A&&q(z),A.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(_.__webglFramebuffer[te]))for(let he=0;he<_.__webglFramebuffer[te].length;he++)s.deleteFramebuffer(_.__webglFramebuffer[te][he]);else s.deleteFramebuffer(_.__webglFramebuffer[te]);_.__webglDepthbuffer&&s.deleteRenderbuffer(_.__webglDepthbuffer[te])}else{if(Array.isArray(_.__webglFramebuffer))for(let te=0;te<_.__webglFramebuffer.length;te++)s.deleteFramebuffer(_.__webglFramebuffer[te]);else s.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&s.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&s.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let te=0;te<_.__webglColorRenderbuffer.length;te++)_.__webglColorRenderbuffer[te]&&s.deleteRenderbuffer(_.__webglColorRenderbuffer[te]);_.__webglDepthRenderbuffer&&s.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const ae=A.textures;for(let te=0,he=ae.length;te<he;te++){const me=i.get(ae[te]);me.__webglTexture&&(s.deleteTexture(me.__webglTexture),a.memory.textures--),i.remove(ae[te])}i.remove(A)}let B=0;function C(){B=0}function L(){return B}function ie(A){B=A}function ne(){const A=B;return A>=n.maxTextures&&Ce("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+n.maxTextures),B+=1,A}function K(A){const _=[];return _.push(A.wrapS),_.push(A.wrapT),_.push(A.wrapR||0),_.push(A.magFilter),_.push(A.minFilter),_.push(A.anisotropy),_.push(A.internalFormat),_.push(A.format),_.push(A.type),_.push(A.generateMipmaps),_.push(A.mipmapsAutoUpdate),_.push(A.premultiplyAlpha),_.push(A.flipY),_.push(A.unpackAlignment),_.push(A.colorSpace),_.join()}function re(A,_){const z=i.get(A);if(A.isVideoTexture&&At(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&z.__version!==A.version){const ae=A.image;if(ae===null)Ce("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)Ce("WebGLRenderer: Texture marked for update but image is incomplete");else{it(z,A,_);return}}else A.isExternalTexture&&(z.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,z.__webglTexture,s.TEXTURE0+_)}function ve(A,_){const z=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){it(z,A,_);return}else A.isExternalTexture&&(z.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,z.__webglTexture,s.TEXTURE0+_)}function Te(A,_){const z=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){it(z,A,_);return}t.bindTexture(s.TEXTURE_3D,z.__webglTexture,s.TEXTURE0+_)}function le(A,_){const z=i.get(A);if(A.version>0&&z.__version!==A.version){et(z,A,_);return}t.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+_)}const De={[fa]:s.REPEAT,[Ci]:s.CLAMP_TO_EDGE,[pa]:s.MIRRORED_REPEAT},Be={[Ft]:s.NEAREST,[pd]:s.NEAREST_MIPMAP_NEAREST,[ws]:s.NEAREST_MIPMAP_LINEAR,[bt]:s.LINEAR,[Er]:s.LINEAR_MIPMAP_NEAREST,[$i]:s.LINEAR_MIPMAP_LINEAR},be={[_d]:s.NEVER,[Oc]:s.ALWAYS,[Sd]:s.LESS,[Uc]:s.LEQUAL,[bd]:s.EQUAL,[Fc]:s.GEQUAL,[Md]:s.GREATER,[yd]:s.NOTEQUAL};function Ne(A,_){if(_.type===ni&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===bt||_.magFilter===Er||_.magFilter===ws||_.magFilter===$i||_.minFilter===bt||_.minFilter===Er||_.minFilter===ws||_.minFilter===$i)&&Ce("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,De[_.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,De[_.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,De[_.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,Be[_.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,Be[_.minFilter]),_.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,be[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Ft||_.minFilter!==ws&&_.minFilter!==$i||_.type===ni&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){const z=e.get("EXT_texture_filter_anisotropic");s.texParameterf(A,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,n.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function qe(A,_){let z=!1;A.__webglInit===void 0&&(A.__webglInit=!0,_.addEventListener("dispose",O),H(_));const ae=_.source;let te=f.get(ae);te===void 0&&(te={},f.set(ae,te));const he=K(_);if(he!==A.__cacheKey){te[he]===void 0&&(te[he]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,z=!0),te[he].usedTimes++;const me=te[A.__cacheKey];me!==void 0&&(te[A.__cacheKey].usedTimes--,me.usedTimes===0&&X(_)),A.__cacheKey=he,A.__webglTexture=te[he].texture}return z}function ye(A,_,z){return Math.floor(Math.floor(A/z)/_)}function Ye(A,_,z,ae){const he=A.updateRanges;if(he.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,_.width,_.height,z,ae,_.data);else{he.sort((D,ee)=>D.start-ee.start);let me=0;for(let D=1;D<he.length;D++){const ee=he[me],Z=he[D],fe=ee.start+ee.count,ce=ye(Z.start,_.width,4),de=ye(ee.start,_.width,4);Z.start<=fe+1&&ce===de&&ye(Z.start+Z.count-1,_.width,4)===ce?ee.count=Math.max(ee.count,Z.start+Z.count-ee.start):(++me,he[me]=Z)}he.length=me+1;const Q=t.getParameter(s.UNPACK_ROW_LENGTH),j=t.getParameter(s.UNPACK_SKIP_PIXELS),ue=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,_.width);for(let D=0,ee=he.length;D<ee;D++){const Z=he[D],fe=Math.floor(Z.start/4),ce=Math.ceil(Z.count/4),de=fe%_.width,Pe=Math.floor(fe/_.width),ze=ce,oe=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,de),t.pixelStorei(s.UNPACK_SKIP_ROWS,Pe),t.texSubImage2D(s.TEXTURE_2D,0,de,Pe,ze,oe,z,ae,_.data)}A.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,Q),t.pixelStorei(s.UNPACK_SKIP_PIXELS,j),t.pixelStorei(s.UNPACK_SKIP_ROWS,ue)}}function it(A,_,z){let ae=s.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(ae=s.TEXTURE_2D_ARRAY),_.isData3DTexture&&(ae=s.TEXTURE_3D);const te=qe(A,_),he=_.source;t.bindTexture(ae,A.__webglTexture,s.TEXTURE0+z);const me=i.get(he);if(he.version!==me.__version||te===!0){if(t.activeTexture(s.TEXTURE0+z),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){const oe=je.getPrimaries(je.workingColorSpace),Ie=_.colorSpace===Ki?null:je.getPrimaries(_.colorSpace),Ve=_.colorSpace===Ki||oe===Ie?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}t.pixelStorei(s.UNPACK_ALIGNMENT,_.unpackAlignment);let j=y(_.image,!1,n.maxTextureSize);j=Le(_,j);const ue=r.convert(_.format,_.colorSpace),D=r.convert(_.type);let ee=R(_.internalFormat,ue,D,_.normalized,_.colorSpace,_.isVideoTexture);Ne(ae,_);let Z;const fe=_.mipmaps,ce=_.isVideoTexture!==!0,de=me.__version===void 0||te===!0,Pe=he.dataReady,ze=w(_,j);if(_.isDepthTexture)ee=v(_.format===qi,_.type),de&&(ce?t.texStorage2D(s.TEXTURE_2D,1,ee,j.width,j.height):t.texImage2D(s.TEXTURE_2D,0,ee,j.width,j.height,0,ue,D,null));else if(_.isDataTexture)if(fe.length>0){ce&&de&&t.texStorage2D(s.TEXTURE_2D,ze,ee,fe[0].width,fe[0].height);for(let oe=0,Ie=fe.length;oe<Ie;oe++)Z=fe[oe],ce?Pe&&t.texSubImage2D(s.TEXTURE_2D,oe,0,0,Z.width,Z.height,ue,D,Z.data):t.texImage2D(s.TEXTURE_2D,oe,ee,Z.width,Z.height,0,ue,D,Z.data);_.generateMipmaps=!1}else ce?(de&&t.texStorage2D(s.TEXTURE_2D,ze,ee,j.width,j.height),Pe&&Ye(_,j,ue,D)):t.texImage2D(s.TEXTURE_2D,0,ee,j.width,j.height,0,ue,D,j.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){ce&&de&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ze,ee,fe[0].width,fe[0].height,j.depth);for(let oe=0,Ie=fe.length;oe<Ie;oe++)if(Z=fe[oe],_.format!==hi)if(ue!==null)if(ce){if(Pe)if(_.layerUpdates.size>0){const Ve=Bl(Z.width,Z.height,_.format,_.type);for(const _e of _.layerUpdates){const at=Z.data.subarray(_e*Ve/Z.data.BYTES_PER_ELEMENT,(_e+1)*Ve/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,oe,0,0,_e,Z.width,Z.height,1,ue,at)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,oe,0,0,0,Z.width,Z.height,j.depth,ue,Z.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,oe,ee,Z.width,Z.height,j.depth,0,Z.data,0,0);else Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?Pe&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,oe,0,0,0,Z.width,Z.height,j.depth,ue,D,Z.data):t.texImage3D(s.TEXTURE_2D_ARRAY,oe,ee,Z.width,Z.height,j.depth,0,ue,D,Z.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{ce&&de&&t.texStorage2D(s.TEXTURE_2D,ze,ee,fe[0].width,fe[0].height);for(let oe=0,Ie=fe.length;oe<Ie;oe++)Z=fe[oe],_.format!==hi?ue!==null?ce?Pe&&t.compressedTexSubImage2D(s.TEXTURE_2D,oe,0,0,Z.width,Z.height,ue,Z.data):t.compressedTexImage2D(s.TEXTURE_2D,oe,ee,Z.width,Z.height,0,Z.data):Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?Pe&&t.texSubImage2D(s.TEXTURE_2D,oe,0,0,Z.width,Z.height,ue,D,Z.data):t.texImage2D(s.TEXTURE_2D,oe,ee,Z.width,Z.height,0,ue,D,Z.data)}else if(_.isDataArrayTexture)if(ce){if(de&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ze,ee,j.width,j.height,j.depth),Pe)if(_.layerUpdates.size>0){const oe=Bl(j.width,j.height,_.format,_.type);for(const Ie of _.layerUpdates){const Ve=j.data.subarray(Ie*oe/j.data.BYTES_PER_ELEMENT,(Ie+1)*oe/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ie,j.width,j.height,1,ue,D,Ve)}_.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ue,D,j.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,ee,j.width,j.height,j.depth,0,ue,D,j.data);else if(_.isData3DTexture)ce?(de&&t.texStorage3D(s.TEXTURE_3D,ze,ee,j.width,j.height,j.depth),Pe&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ue,D,j.data)):t.texImage3D(s.TEXTURE_3D,0,ee,j.width,j.height,j.depth,0,ue,D,j.data);else if(_.isFramebufferTexture){if(de)if(ce)t.texStorage2D(s.TEXTURE_2D,ze,ee,j.width,j.height);else{let oe=j.width,Ie=j.height;for(let Ve=0;Ve<ze;Ve++)t.texImage2D(s.TEXTURE_2D,Ve,ee,oe,Ie,0,ue,D,null),oe>>=1,Ie>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in s){const oe=s.canvas;if(oe.hasAttribute("layoutsubtree")||oe.setAttribute("layoutsubtree","true"),j.parentNode!==oe){oe.appendChild(j),d.add(_),oe.onpaint=Ie=>{const Ve=Ie.changedElements;for(const _e of d)Ve.includes(_e.image)&&(_e.needsUpdate=!0)},oe.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,j);else{const Ve=s.RGBA,_e=s.RGBA,at=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Ve,_e,at,j)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(fe.length>0){if(ce&&de){const oe=Oe(fe[0]);t.texStorage2D(s.TEXTURE_2D,ze,ee,oe.width,oe.height)}for(let oe=0,Ie=fe.length;oe<Ie;oe++)Z=fe[oe],ce?Pe&&t.texSubImage2D(s.TEXTURE_2D,oe,0,0,ue,D,Z):t.texImage2D(s.TEXTURE_2D,oe,ee,ue,D,Z);_.generateMipmaps=!1}else if(ce){if(de){const oe=Oe(j);t.texStorage2D(s.TEXTURE_2D,ze,ee,oe.width,oe.height)}Pe&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ue,D,j)}else t.texImage2D(s.TEXTURE_2D,0,ee,ue,D,j);E(_)&&_.mipmapsAutoUpdate===!0&&T(ae),me.__version=he.version,_.onUpdate&&_.onUpdate(_)}A.__version=_.version}function et(A,_,z){if(_.image.length!==6)return;const ae=qe(A,_),te=_.source;t.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+z);const he=i.get(te);if(te.version!==he.__version||ae===!0){t.activeTexture(s.TEXTURE0+z);const me=je.getPrimaries(je.workingColorSpace),Q=_.colorSpace===Ki?null:je.getPrimaries(_.colorSpace),j=_.colorSpace===Ki||me===Q?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);const ue=_.isCompressedTexture||_.image[0].isCompressedTexture,D=_.image[0]&&_.image[0].isDataTexture,ee=[];for(let _e=0;_e<6;_e++)!ue&&!D?ee[_e]=y(_.image[_e],!0,n.maxCubemapSize):ee[_e]=D?_.image[_e].image:_.image[_e],ee[_e]=Le(_,ee[_e]);const Z=ee[0],fe=r.convert(_.format,_.colorSpace),ce=r.convert(_.type);let de=R(_.internalFormat,fe,ce,_.normalized,_.colorSpace);const Pe=_.isVideoTexture!==!0,ze=he.__version===void 0||ae===!0,oe=te.dataReady;let Ie=w(_,Z);Ne(s.TEXTURE_CUBE_MAP,_);let Ve;if(_.isDepthTexture){if(de=v(_.format===qi,_.type),ze)if(Pe)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,de,Z.width,Z.height);else for(let _e=0;_e<6;_e++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,de,Z.width,Z.height,0,fe,ce,null)}else if(ue){Pe&&ze&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ie,de,Z.width,Z.height);for(let _e=0;_e<6;_e++){Ve=ee[_e].mipmaps;for(let at=0;at<Ve.length;at++){const Dt=Ve[at];_.format!==hi?fe!==null?Pe?oe&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,at,0,0,Dt.width,Dt.height,fe,Dt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,at,de,Dt.width,Dt.height,0,Dt.data):Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?oe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,at,0,0,Dt.width,Dt.height,fe,ce,Dt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,at,de,Dt.width,Dt.height,0,fe,ce,Dt.data)}}}else{if(Ve=_.mipmaps,Pe&&ze){Ve.length>0&&Ie++;const _e=Oe(ee[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ie,de,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(D){Pe?oe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,ee[_e].width,ee[_e].height,fe,ce,ee[_e].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,de,ee[_e].width,ee[_e].height,0,fe,ce,ee[_e].data);for(let at=0;at<Ve.length;at++){const Oi=Ve[at].image[_e].image;Pe?oe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,at+1,0,0,Oi.width,Oi.height,fe,ce,Oi.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,at+1,de,Oi.width,Oi.height,0,fe,ce,Oi.data)}}else{Pe?oe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,fe,ce,ee[_e]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,de,fe,ce,ee[_e]);for(let at=0;at<Ve.length;at++){const Dt=Ve[at];Pe?oe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,at+1,0,0,fe,ce,Dt.image[_e]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,at+1,de,fe,ce,Dt.image[_e])}}}E(_)&&_.mipmapsAutoUpdate===!0&&T(s.TEXTURE_CUBE_MAP),he.__version=te.version,_.onUpdate&&_.onUpdate(_)}A.__version=_.version}function Ke(A,_,z,ae,te,he){const me=r.convert(z.format,z.colorSpace),Q=r.convert(z.type),j=R(z.internalFormat,me,Q,z.normalized,z.colorSpace),ue=i.get(_),D=i.get(z);if(D.__renderTarget=_,!ue.__hasExternalTextures){const ee=Math.max(1,_.width>>he),Z=Math.max(1,_.height>>he);te===s.TEXTURE_3D||te===s.TEXTURE_2D_ARRAY?t.texImage3D(te,he,j,ee,Z,_.depth,0,me,Q,null):t.texImage2D(te,he,j,ee,Z,0,me,Q,null)}t.bindFramebuffer(s.FRAMEBUFFER,A),xe(_)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ae,te,D.__webglTexture,0,vt(_)):(te===s.TEXTURE_2D||te>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ae,te,D.__webglTexture,he),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ft(A,_,z){if(s.bindRenderbuffer(s.RENDERBUFFER,A),_.depthBuffer){const ae=_.depthTexture,te=ae&&ae.isDepthTexture?ae.type:null,he=v(_.stencilBuffer,te),me=_.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;xe(_)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,vt(_),he,_.width,_.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,vt(_),he,_.width,_.height):s.renderbufferStorage(s.RENDERBUFFER,he,_.width,_.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,me,s.RENDERBUFFER,A)}else{const ae=_.textures;for(let te=0;te<ae.length;te++){const he=ae[te],me=r.convert(he.format,he.colorSpace),Q=r.convert(he.type),j=R(he.internalFormat,me,Q,he.normalized,he.colorSpace);xe(_)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,vt(_),j,_.width,_.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,vt(_),j,_.width,_.height):s.renderbufferStorage(s.RENDERBUFFER,j,_.width,_.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function lt(A,_,z){const ae=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,A),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const te=i.get(_.depthTexture);te.__renderTarget=_;const he=ae?_.depthTexture.image[0]:_.depthTexture.image;(!te.__webglTexture||he.width!==_.width||he.height!==_.height)&&(he.width=_.width,he.height=_.height,_.depthTexture.needsUpdate=!0),ae?le(_.depthTexture,0):re(_.depthTexture,0);const me=te.__webglTexture,Q=vt(_),j=ae?s.TEXTURE_CUBE_MAP_POSITIVE_X+z:s.TEXTURE_2D,ue=_.depthTexture.format===qi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(_.depthTexture.format===Zi)xe(_)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ue,j,me,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,ue,j,me,0);else if(_.depthTexture.format===qi)xe(_)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ue,j,me,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,ue,j,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function dt(A){const _=i.get(A),z=A.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==A.depthTexture){const ae=A.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),ae){const te=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,ae.removeEventListener("dispose",te)};ae.addEventListener("dispose",te),_.__depthDisposeCallback=te}_.__boundDepthTexture=ae}if(A.depthTexture&&!_.__autoAllocateDepthBuffer)if(z)for(let ae=0;ae<6;ae++)lt(_.__webglFramebuffer[ae],A,ae);else A.texture.mipmaps.length>0?lt(_.__webglFramebuffer[0],A,0):lt(_.__webglFramebuffer,A,0);else if(z){_.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer[ae]),_.__webglDepthbuffer[ae]===void 0)_.__webglDepthbuffer[ae]=s.createRenderbuffer(),ft(_.__webglDepthbuffer[ae],A,!1);else{const te=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,he=_.__webglDepthbuffer[ae];s.bindRenderbuffer(s.RENDERBUFFER,he),s.framebufferRenderbuffer(s.FRAMEBUFFER,te,s.RENDERBUFFER,he)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=s.createRenderbuffer(),ft(_.__webglDepthbuffer,A,!1);else{const te=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,he=_.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,he),s.framebufferRenderbuffer(s.FRAMEBUFFER,te,s.RENDERBUFFER,he)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function pt(A,_,z){const ae=i.get(A);_!==void 0&&Ke(ae.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),z!==void 0&&dt(A)}function gt(A){const _=A.texture,z=i.get(A),ae=i.get(_);A.addEventListener("dispose",W),H(A);const te=A.textures,he=A.isWebGLCubeRenderTarget===!0,me=te.length>1;if(me||(ae.__webglTexture===void 0&&(ae.__webglTexture=s.createTexture()),ae.__version=_.version,a.memory.textures++),he){z.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(_.mipmaps.length>0){z.__webglFramebuffer[Q]=[];for(let j=0;j<_.mipmaps.length;j++)z.__webglFramebuffer[Q][j]=s.createFramebuffer()}else z.__webglFramebuffer[Q]=s.createFramebuffer()}else{if(_.mipmaps.length>0){z.__webglFramebuffer=[];for(let Q=0;Q<_.mipmaps.length;Q++)z.__webglFramebuffer[Q]=s.createFramebuffer()}else z.__webglFramebuffer=s.createFramebuffer();if(me)for(let Q=0,j=te.length;Q<j;Q++){const ue=i.get(te[Q]);ue.__webglTexture===void 0&&(ue.__webglTexture=s.createTexture(),a.memory.textures++)}if(A.samples>0&&xe(A)===!1){z.__webglMultisampledFramebuffer=s.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Q=0;Q<te.length;Q++){const j=te[Q];z.__webglColorRenderbuffer[Q]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,z.__webglColorRenderbuffer[Q]);const ue=r.convert(j.format,j.colorSpace),D=r.convert(j.type),ee=R(j.internalFormat,ue,D,j.normalized,j.colorSpace,A.isXRRenderTarget===!0),Z=vt(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,Z,ee,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Q,s.RENDERBUFFER,z.__webglColorRenderbuffer[Q])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(z.__webglDepthRenderbuffer=s.createRenderbuffer(),ft(z.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(he){t.bindTexture(s.TEXTURE_CUBE_MAP,ae.__webglTexture),Ne(s.TEXTURE_CUBE_MAP,_);for(let Q=0;Q<6;Q++)if(_.mipmaps.length>0)for(let j=0;j<_.mipmaps.length;j++)Ke(z.__webglFramebuffer[Q][j],A,_,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,j);else Ke(z.__webglFramebuffer[Q],A,_,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);E(_)?T(s.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(me){for(let Q=0,j=te.length;Q<j;Q++){const ue=te[Q],D=i.get(ue);let ee=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ee=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ee,D.__webglTexture),Ne(ee,ue),Ke(z.__webglFramebuffer,A,ue,s.COLOR_ATTACHMENT0+Q,ee,0),E(ue)&&T(ee)}t.unbindTexture()}else{let Q=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Q=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Q,ae.__webglTexture),Ne(Q,_),_.mipmaps.length>0)for(let j=0;j<_.mipmaps.length;j++)Ke(z.__webglFramebuffer[j],A,_,s.COLOR_ATTACHMENT0,Q,j);else Ke(z.__webglFramebuffer,A,_,s.COLOR_ATTACHMENT0,Q,0);E(_)?T(Q):_.mipmaps.length>0&&s.texParameteri(Q,s.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&dt(A)}function F(A){const _=A.textures;for(let z=0,ae=_.length;z<ae;z++){const te=_[z];if(E(te)&&te.mipmapsAutoUpdate===!0){const he=P(A),me=i.get(te).__webglTexture;t.bindTexture(he,me),T(he),t.unbindTexture()}}}const Ct=[];function rt(A){if(A.samples>0){if(xe(A)===!1){const _=A.textures,z=A.width,ae=A.height;let te=s.COLOR_BUFFER_BIT;const he=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,me=i.get(A),Q=_.length>1;if(Q)for(let ue=0;ue<_.length;ue++)t.bindFramebuffer(s.FRAMEBUFFER,me.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,me.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let ue=0;ue<_.length;ue++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(te|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(te|=s.STENCIL_BUFFER_BIT)),Q){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,me.__webglColorRenderbuffer[ue]);const D=i.get(_[ue]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,D,0)}s.blitFramebuffer(0,0,z,ae,0,0,z,ae,te,s.NEAREST),c===!0&&(Ct.length=0,Ct.push(s.COLOR_ATTACHMENT0+ue),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Ct.push(he),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ct))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Q)for(let ue=0;ue<_.length;ue++){t.bindFramebuffer(s.FRAMEBUFFER,me.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.RENDERBUFFER,me.__webglColorRenderbuffer[ue]);const D=i.get(_[ue]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,me.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.TEXTURE_2D,D,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&c){const _=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[_])}}}function vt(A){return Math.min(n.maxSamples,A.samples)}function xe(A){const _=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function At(A){const _=a.render.frame;h.get(A)!==_&&(h.set(A,_),A.update())}function Le(A,_){const z=A.colorSpace,ae=A.format,te=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||z!==cr&&z!==Ki&&(je.getTransfer(z)===ot?(ae!==hi||te!==ei)&&Ce("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Fe("WebGLTextures: Unsupported texture color space:",z)),_}function Oe(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=ne,this.resetTextureUnits=C,this.getTextureUnits=L,this.setTextureUnits=ie,this.setTexture2D=re,this.setTexture2DArray=ve,this.setTexture3D=Te,this.setTextureCube=le,this.rebindTextures=pt,this.setupRenderTarget=gt,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=dt,this.setupFrameBufferTexture=Ke,this.useMultisampledRTT=xe,this.dispose=$}function H0(s,e){function t(i,n=Ki){let r;const a=je.getTransfer(n);if(i===ei)return s.UNSIGNED_BYTE;if(i===io)return s.UNSIGNED_SHORT_4_4_4_4;if(i===no)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Dc)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Ic)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Pc)return s.BYTE;if(i===Cc)return s.SHORT;if(i===ps)return s.UNSIGNED_SHORT;if(i===to)return s.INT;if(i===_i)return s.UNSIGNED_INT;if(i===ni)return s.FLOAT;if(i===Si)return s.HALF_FLOAT;if(i===Lc)return s.ALPHA;if(i===Nc)return s.RGB;if(i===hi)return s.RGBA;if(i===Zi)return s.DEPTH_COMPONENT;if(i===qi)return s.DEPTH_STENCIL;if(i===so)return s.RED;if(i===ro)return s.RED_INTEGER;if(i===dn)return s.RG;if(i===ao)return s.RG_INTEGER;if(i===oo)return s.RGBA_INTEGER;if(i===tr||i===ir||i===nr||i===sr)if(a===ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===tr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===tr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ir)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===nr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===sr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ma||i===ga||i===va||i===xa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ma)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ga)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===va)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===xa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===_a||i===Sa||i===ba||i===Ma||i===ya||i===ar||i===Ta)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===_a||i===Sa)return a===ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ba)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ma)return r.COMPRESSED_R11_EAC;if(i===ya)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ar)return r.COMPRESSED_RG11_EAC;if(i===Ta)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===wa||i===Ea||i===Aa||i===Ra||i===Pa||i===Ca||i===Da||i===Ia||i===La||i===Na||i===Ua||i===Fa||i===Oa||i===ka)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===wa)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ea)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Aa)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ra)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Pa)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ca)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Da)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ia)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===La)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Na)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ua)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Fa)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Oa)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ka)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ba||i===Ha||i===Va)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Ba)return a===ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ha)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Va)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===za||i===Ga||i===or||i===Wa)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===za)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ga)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===or)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Wa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Bn?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:t}}const V0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,z0=`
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

}`;class G0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Zc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Qi({vertexShader:V0,fragmentShader:z0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new yt(new si(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class W0 extends un{constructor(e,t){super();const i=this;let n=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,g=null;const M=typeof XRWebGLBinding<"u",m=new G0,p={},y=t.getContextAttributes();let E=null,T=null;const P=[],R=[],v=new $e;let w=null,H=null;const U=new jt;U.viewport=new ht;const O=new jt;O.viewport=new ht;const W=[U,O],q=new Xu;let I=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let re=P[K];return re===void 0&&(re=new Nr,P[K]=re),re.getTargetRaySpace()},this.getControllerGrip=function(K){let re=P[K];return re===void 0&&(re=new Nr,P[K]=re),re.getGripSpace()},this.getHand=function(K){let re=P[K];return re===void 0&&(re=new Nr,P[K]=re),re.getHandSpace()};function J(K){const re=R.indexOf(K.inputSource);if(re===-1)return;const ve=P[re];ve!==void 0&&(ve.update(K.inputSource,K.frame,l||a),ve.dispatchEvent({type:K.type,data:K.inputSource}))}function X(){n.removeEventListener("select",J),n.removeEventListener("selectstart",J),n.removeEventListener("selectend",J),n.removeEventListener("squeeze",J),n.removeEventListener("squeezestart",J),n.removeEventListener("squeezeend",J),n.removeEventListener("end",X),n.removeEventListener("inputsourceschange",se);for(let K=0;K<P.length;K++){const re=R[K];re!==null&&(R[K]=null,P[K].disconnect(re))}I=null,$=null,m.reset();for(const K in p)delete p[K];if(e.setRenderTarget(E),f=null,u=null,d=null,n=null,T=null,ne.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(v.width,v.height,!1),H!==null){const K=H.camera;K.fov=H.fov,K.zoom=H.zoom,K.updateProjectionMatrix(),H=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&Ce("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&Ce("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&M&&(d=new XRWebGLBinding(n,t)),d},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(K){if(n=K,n!==null){if(E=e.getRenderTarget(),n.addEventListener("select",J),n.addEventListener("selectstart",J),n.addEventListener("selectend",J),n.addEventListener("squeeze",J),n.addEventListener("squeezestart",J),n.addEventListener("squeezeend",J),n.addEventListener("end",X),n.addEventListener("inputsourceschange",se),y.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(v),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,Te=null,le=null;y.depth&&(le=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=y.stencil?qi:Zi,Te=y.stencil?Bn:_i);const De={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(De),n.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),T=new xi(u.textureWidth,u.textureHeight,{format:hi,type:ei,depthTexture:new Vn(u.textureWidth,u.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const ve={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,t,ve),n.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),T=new xi(f.framebufferWidth,f.framebufferHeight,{format:hi,type:ei,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await n.requestReferenceSpace(o),ne.setContext(n),ne.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function se(K){for(let re=0;re<K.removed.length;re++){const ve=K.removed[re],Te=R.indexOf(ve);Te>=0&&(R[Te]=null,P[Te].disconnect(ve))}for(let re=0;re<K.added.length;re++){const ve=K.added[re];let Te=R.indexOf(ve);if(Te===-1){for(let De=0;De<P.length;De++)if(De>=R.length){R.push(ve),Te=De;break}else if(R[De]===null){R[De]=ve,Te=De;break}if(Te===-1)break}const le=P[Te];le&&le.connect(ve)}}function B(K,re){re===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(re.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(n===null)return;let re=K.near,ve=K.far;m.texture!==null&&(m.depthNear>0&&(re=m.depthNear),m.depthFar>0&&(ve=m.depthFar)),q.near=O.near=U.near=re,q.far=O.far=U.far=ve,(I!==q.near||$!==q.far)&&(n.updateRenderState({depthNear:q.near,depthFar:q.far}),I=q.near,$=q.far),q.layers.mask=K.layers.mask|6,U.layers.mask=q.layers.mask&-5,O.layers.mask=q.layers.mask&-3;const Te=K.parent,le=q.cameras;B(q,Te);for(let De=0;De<le.length;De++)B(le[De],Te);q.projectionMatrix.copy(U.projectionMatrix),q.projectionMatrixInverse.copy(U.projectionMatrixInverse),H===null&&K.isPerspectiveCamera&&(H={camera:K,fov:K.fov,zoom:K.zoom}),C(K,q,Te)};function C(K,re,ve){ve===null?K.matrix.copy(re.matrixWorld):(K.matrix.copy(ve.matrixWorld),K.matrix.invert(),K.matrix.multiply(re.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(re.projectionMatrix),K.projectionMatrixInverse.copy(re.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Hn*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(K){c=K,u!==null&&(u.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(q)},this.getCameraTexture=function(K){return p[K]};let L=null;function ie(K,re){if(h=re.getViewerPose(l||a),g=re,h!==null){const ve=h.views;f!==null&&(e.setRenderTargetFramebuffer(T,f.framebuffer),e.setRenderTarget(T));let Te=!1;ve.length!==q.cameras.length&&(q.cameras.length=0,Te=!0);for(let be=0;be<ve.length;be++){const Ne=ve[be];let qe=null;if(f!==null)qe=f.getViewport(Ne);else{const Ye=d.getViewSubImage(u,Ne);qe=Ye.viewport,be===0&&(e.setRenderTargetTextures(T,Ye.colorTexture,Ye.depthStencilTexture),e.setRenderTarget(T))}let ye=W[be];ye===void 0&&(ye=new jt,ye.layers.enable(be),ye.viewport=new ht,W[be]=ye),ye.matrix.fromArray(Ne.transform.matrix),ye.matrix.decompose(ye.position,ye.quaternion,ye.scale),ye.projectionMatrix.fromArray(Ne.projectionMatrix),ye.projectionMatrixInverse.copy(ye.projectionMatrix).invert(),ye.viewport.set(qe.x,qe.y,qe.width,qe.height),be===0&&(q.matrix.copy(ye.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),Te===!0&&q.cameras.push(ye)}const le=n.enabledFeatures;if(le&&le.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&M){d=i.getBinding();const be=d.getDepthInformation(ve[0]);be&&be.isValid&&be.texture&&m.init(be,n.renderState)}if(le&&le.includes("camera-access")&&M){e.state.unbindTexture(),d=i.getBinding();for(let be=0;be<ve.length;be++){const Ne=ve[be].camera;if(Ne){let qe=p[Ne];qe||(qe=new Zc,p[Ne]=qe);const ye=d.getCameraImage(Ne);qe.sourceTexture=ye}}}}for(let ve=0;ve<P.length;ve++){const Te=R[ve],le=P[ve];Te!==null&&le!==void 0&&le.update(Te,re,l||a)}L&&L(K,re),re.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:re}),g=null}const ne=new nh;ne.setAnimationLoop(ie),this.setAnimationLoop=function(K){L=K},this.dispose=function(){}}}const X0=new We,fh=new ke;fh.set(-1,0,0,0,1,0,0,0,1);function Y0(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Jc(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function n(m,p,y,E,T){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,T)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),M(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,y,E):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===$t&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===$t&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=e.get(p),E=y.envMap,T=y.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(X0.makeRotationFromEuler(T)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(fh),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,E){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=E*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===$t&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function M(m,p){const y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function K0(s,e,t,i){let n={},r={};function a(y,E){const T=E.program;i.uniformBlockBinding(y,T,n[y.id])}function o(y,E){let T=n[y.id];T===void 0&&(g(y),T=c(y),n[y.id]=T,y.addEventListener("dispose",m));const P=E.program;i.updateUBOMapping(y,P);const R=e.render.frame;r[y.id]!==R&&(l(y),r[y.id]=R)}function c(y){const E=s.createBuffer(),T=y.__size,P=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,E),s.bufferData(s.UNIFORM_BUFFER,T,P),s.bindBuffer(s.UNIFORM_BUFFER,null),E}function l(y){const E=n[y.id],T=y.uniforms,P=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,E);for(let R=0,v=T.length;R<v;R++){const w=T[R];if(Array.isArray(w))for(let H=0,U=w.length;H<U;H++)h(w[H],R,H,P);else h(w,R,0,P)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(y,E,T,P){if(u(y,E,T,P)===!0){const R=y.__offset,v=y.value;if(Array.isArray(v)){let w=0;for(let H=0;H<v.length;H++){const U=v[H],O=M(U,!0);d(U,y.__data,w),w+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,R,y.__data)}}function d(y,E,T){typeof y=="number"||typeof y=="boolean"?E[T]=y:y.isMatrix3?(E[T]=y.elements[0],E[T+1]=y.elements[1],E[T+2]=y.elements[2],E[T+3]=0,E[T+4]=y.elements[3],E[T+5]=y.elements[4],E[T+6]=y.elements[5],E[T+7]=0,E[T+8]=y.elements[6],E[T+9]=y.elements[7],E[T+10]=y.elements[8],E[T+11]=0):ArrayBuffer.isView(y)?E.set(y.subarray(0,E.length-T),T):y.toArray(E,T)}function u(y,E,T,P){const R=y.value,v=E+"_"+T;if(Array.isArray(R)){P[v]===void 0&&(P[v]=[]);const w=P[v];let H=!1;for(let U=0;U<R.length;U++)f(R[U],w,U)===!0&&(H=!0);return H}return f(R,P,v)}function f(y,E,T){if(E[T]===void 0)return typeof y=="number"||typeof y=="boolean"?E[T]=y:ArrayBuffer.isView(y)?E[T]=y.slice():E[T]=y.clone(),!0;{const P=E[T];if(typeof y=="number"||typeof y=="boolean"){if(P!==y)return E[T]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(P.equals(y)===!1)return P.copy(y),!0}}return!1}function g(y){const E=y.uniforms;let T=0;const P=16;for(let v=0,w=E.length;v<w;v++){const H=Array.isArray(E[v])?E[v]:[E[v]];for(let U=0,O=H.length;U<O;U++){const W=H[U],q=Array.isArray(W.value)?W.value:[W.value],I=Array.isArray(E[v])||Array.isArray(W.value);let $=T;for(let X=0,se=q.length;X<se;X++){const B=q[X],C=M(B,I),L=T%P,ie=L%C.boundary,ne=L+ie;T+=ie,ne!==0&&P-ne<C.storage&&(T+=P-ne),X===0&&($=T),T+=C.storage}const J=W.type==="int"?Int32Array:W.type==="uint"?Uint32Array:Float32Array;W.__data=new J((T-$)/Float32Array.BYTES_PER_ELEMENT),W.__offset=$}}const R=T%P;return R>0&&(T+=P-R),y.__size=T,y.__cache={},this}function M(y,E){const T={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(T.boundary=4,T.storage=4):y.isVector2?(T.boundary=8,T.storage=8):y.isVector3||y.isColor?(T.boundary=16,T.storage=12):y.isVector4?(T.boundary=16,T.storage=16):y.isMatrix3?(T.boundary=16,T.storage=48):y.isMatrix4?(T.boundary=16,T.storage=64):y.isTexture?Ce("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(T.boundary=16,T.storage=y.byteLength):Ce("WebGLRenderer: Unsupported uniform value type.",y),E===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function m(y){const E=y.target;E.removeEventListener("dispose",m),s.deleteBuffer(n[E.id]),delete n[E.id],delete r[E.id]}function p(){for(const y in n)s.deleteBuffer(n[y]);n={},r={}}return{bind:a,update:o,dispose:p}}const $0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let gi=null;function q0(){return gi===null&&(gi=new po($0,16,16,dn,Si),gi.name="DFG_LUT",gi.minFilter=bt,gi.magFilter=bt,gi.wrapS=Ci,gi.wrapT=Ci,gi.generateMipmaps=!1,gi.needsUpdate=!0),gi}class Z0{constructor(e={}){const{canvas:t=Ad(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=ei}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;const M=f,m=new Set([oo,ao,ro]),p=new Set([ei,_i,ps,Bn,io,no]),y=new Uint32Array(4),E=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[]};let P=null,R=null;const v=[],w=[];let H=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const U=this;let O=!1,W=null,q=null,I=null,$=null;this._outputColorSpace=Ut;let J=0,X=0,se=null,B=-1,C=null;const L=new ht,ie=new ht;let ne=null;const K=new Xe(0);let re=0,ve=t.width,Te=t.height,le=1,De=null,Be=null;const be=new ht(0,0,ve,Te),Ne=new ht(0,0,ve,Te);let qe=!1;const ye=new vs,Ye=new mo;let it=!1,et=!1;const Ke=new We,ft=new k,lt=new ht,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let pt=!1;function gt(){return se===null?le:1}let F=i;function Ct(b,N){return t.getContext(b,N)}let rt,vt,xe,At,Le,Oe,A,_,z,ae,te,he,me,Q,j,ue,D,ee,Z,fe,ce,de,Pe;try{const b={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${eo}`),t.addEventListener("webglcontextlost",Ie,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",_e,!1),F===null){const N="webgl2";if(F=Ct(N,b),F===null)throw Ct(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ze()}catch(b){throw t.removeEventListener("webglcontextlost",Ie,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),Fe("WebGLRenderer: "+b.message),b}function ze(){rt=new jm(F),rt.init(),ce=new H0(F,rt),vt=new zm(F,rt,e,ce),xe=new k0(F,rt),vt.reversedDepthBuffer&&u&&xe.buffers.depth.setReversed(!0),q=F.createFramebuffer(),I=F.createFramebuffer(),$=F.createFramebuffer(),At=new ig(F),Le=new T0,Oe=new B0(F,rt,xe,Le,vt,ce,At),A=new Qm(U),_=new sf(F),de=new Hm(F,_),z=new eg(F,_,At,de),ae=new sg(F,z,_,de,At),ee=new ng(F,vt,Oe),j=new Gm(Le),te=new y0(U,A,rt,vt,de,j),he=new Y0(U,Le),me=new E0,Q=new I0(rt),D=new Bm(U,A,xe,ae,g,c),ue=new O0(U,ae,vt),Pe=new K0(F,At,vt,xe),Z=new Vm(F,rt,At),fe=new tg(F,rt,At),At.programs=te.programs,U.capabilities=vt,U.extensions=rt,U.properties=Le,U.renderLists=me,U.shadowMap=ue,U.state=xe,U.info=At}M!==ei&&(H=new ag(M,t.width,t.height,o,n,r));const oe=new W0(U,F);this.xr=oe,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const b=rt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=rt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(b){b!==void 0&&(le=b,this.setSize(ve,Te,!1))},this.getSize=function(b){return b.set(ve,Te)},this.setSize=function(b,N,Y=!0){if(oe.isPresenting){Ce("WebGLRenderer: Can't change size while VR device is presenting.");return}ve=b,Te=N,t.width=Math.floor(b*le),t.height=Math.floor(N*le),Y===!0&&(t.style.width=b+"px",t.style.height=N+"px"),H!==null&&H.setSize(t.width,t.height),this.setViewport(0,0,b,N)},this.getDrawingBufferSize=function(b){return b.set(ve*le,Te*le).floor()},this.setDrawingBufferSize=function(b,N,Y){ve=b,Te=N,le=Y,t.width=Math.floor(b*Y),t.height=Math.floor(N*Y),this.setViewport(0,0,b,N)},this.setEffects=function(b){if(M===ei){Fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let N=0;N<b.length;N++)if(b[N].isOutputPass===!0){Ce("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}H.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(L)},this.getViewport=function(b){return b.copy(be)},this.setViewport=function(b,N,Y,V){b.isVector4?be.set(b.x,b.y,b.z,b.w):be.set(b,N,Y,V),xe.viewport(L.copy(be).multiplyScalar(gt()).round())},this.getScissor=function(b){return b.copy(Ne)},this.setScissor=function(b,N,Y,V){b.isVector4?Ne.set(b.x,b.y,b.z,b.w):Ne.set(b,N,Y,V),xe.scissor(ie.copy(Ne).multiplyScalar(gt()).round())},this.getScissorTest=function(){return qe},this.setScissorTest=function(b){xe.setScissorTest(qe=b)},this.setOpaqueSort=function(b){De=b},this.setTransparentSort=function(b){Be=b},this.getClearColor=function(b){return b.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(b=!0,N=!0,Y=!0){let V=0;if(b){let G=!1;if(se!==null){const ge=se.texture.format;G=m.has(ge)}if(G){const ge=se.texture.type,we=p.has(ge),pe=D.getClearColor(),Me=D.getClearAlpha(),Re=pe.r,He=pe.g,Je=pe.b;we?(y[0]=Re,y[1]=He,y[2]=Je,y[3]=Me,F.clearBufferuiv(F.COLOR,0,y)):(E[0]=Re,E[1]=He,E[2]=Je,E[3]=Me,F.clearBufferiv(F.COLOR,0,E))}else V|=F.COLOR_BUFFER_BIT}N&&(V|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(V|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&F.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),W=b},this.dispose=function(){t.removeEventListener("webglcontextlost",Ie,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),D.dispose(),me.dispose(),Q.dispose(),Oe.dispose(),Le.dispose(),A.dispose(),ae.dispose(),z.dispose(),de.dispose(),Pe.dispose(),te.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",Do),oe.removeEventListener("sessionend",Io),en.stop()};function Ie(b){b.preventDefault(),dr("WebGLRenderer: Context Lost."),O=!0}function Ve(){dr("WebGLRenderer: Context Restored."),O=!1;const b=At.autoReset,N=ue.enabled,Y=ue.autoUpdate,V=ue.needsUpdate,G=ue.type;ze(),At.autoReset=b,ue.enabled=N,ue.autoUpdate=Y,ue.needsUpdate=V,ue.type=G}function _e(b){Fe("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function at(b){const N=b.target;N.removeEventListener("dispose",at),Dt(N)}function Dt(b){Oi(b),Le.remove(b)}function Oi(b){const N=Le.get(b).programs;N!==void 0&&(N.forEach(function(Y){te.releaseProgram(Y)}),b.isShaderMaterial&&te.releaseShaderCache(b))}this.renderBufferDirect=function(b,N,Y,V,G,ge){N===null&&(N=dt);const we=G.isMesh&&G.matrixWorld.determinantAffine()<0,pe=bh(b,N,Y,V,G);xe.setMaterial(V,we);let Me=Y.index,Re=1;if(V.wireframe===!0){if(Me=z.getWireframeAttribute(Y),Me===void 0)return;Re=2}const He=Y.drawRange,Je=Y.attributes.position;let Ee=He.start*Re,Qe=(He.start+He.count)*Re;ge!==null&&(Ee=Math.max(Ee,ge.start*Re),Qe=Math.min(Qe,(ge.start+ge.count)*Re)),Me!==null?(Ee=Math.max(Ee,0),Qe=Math.min(Qe,Me.count)):Je!=null&&(Ee=Math.max(Ee,0),Qe=Math.min(Qe,Je.count));const Tt=Qe-Ee;if(Tt<0||Tt===1/0)return;de.setup(G,V,pe,Y,Me);let mt,ut=Z;if(Me!==null&&(mt=_.get(Me),ut=fe,ut.setIndex(mt)),G.isMesh)V.wireframe===!0?(xe.setLineWidth(V.wireframeLinewidth*gt()),ut.setMode(F.LINES)):ut.setMode(F.TRIANGLES);else if(G.isLine){let Ot=V.linewidth;Ot===void 0&&(Ot=1),xe.setLineWidth(Ot*gt()),G.isLineSegments?ut.setMode(F.LINES):G.isLineLoop?ut.setMode(F.LINE_LOOP):ut.setMode(F.LINE_STRIP)}else G.isPoints?ut.setMode(F.POINTS):G.isSprite&&ut.setMode(F.TRIANGLES);if(G.isBatchedMesh)if(rt.get("WEBGL_multi_draw"))ut.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Ot=G._multiDrawStarts,Ae=G._multiDrawCounts,zt=G._multiDrawCount,st=Me?_.get(Me).bytesPerElement:1,tn=Le.get(V).currentProgram.getUniforms();for(let kt=0;kt<zt;kt++)tn.setValue(F,"_gl_DrawID",kt),ut.render(Ot[kt]/st,Ae[kt])}else if(G.isInstancedMesh)ut.renderInstances(Ee,Tt,G.count);else if(Y.isInstancedBufferGeometry){const Ot=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ae=Math.min(Y.instanceCount,Ot);ut.renderInstances(Ee,Tt,Ae)}else ut.render(Ee,Tt)};function Co(b,N,Y,V){W!==null&&b.isNodeMaterial&&W.setObject(V,b),it===!0&&j.setState(b,Y,!1),b.transparent===!0&&b.side===St&&b.forceSinglePass===!1?(b.side=$t,b.needsUpdate=!0,Kn(b,N,V),b.side=hn,b.needsUpdate=!0,Kn(b,N,V),b.side=St):Kn(b,N,V)}this.compile=function(b,N,Y=null){Y===null&&(Y=b),W!==null&&W.renderStart(b,N,Y),R=Q.get(Y),R.init(N),w.push(R),Y.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(R.pushLight(G),G.castShadow&&R.pushShadow(G))}),b!==Y&&b.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(R.pushLight(G),G.castShadow&&R.pushShadow(G))}),R.setupLights(),W!==null&&W.updateLights(R.state.lightsArray),et=this.localClippingEnabled,it=j.init(this.clippingPlanes,et),it===!0&&j.setGlobalState(this.clippingPlanes,N),W!==null&&ue.render(R.state.shadowsArray,Y,N);const V=new Set;return b.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const ge=G.material;if(ge)if(Array.isArray(ge))for(let we=0;we<ge.length;we++){const pe=ge[we];Co(pe,Y,N,G),V.add(pe)}else Co(ge,Y,N,G),V.add(ge)}),R=w.pop(),W!==null&&W.renderEnd(),V},this.compileAsync=function(b,N,Y=null){const V=this.compile(b,N,Y);return new Promise(G=>{function ge(){if(V.forEach(function(we){const Me=Le.get(we).currentProgram;(Me===void 0||Me.isReady())&&V.delete(we)}),V.size===0){G(b);return}setTimeout(ge,10)}rt.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let Mr=null;function _h(b){Mr&&Mr(b)}function Do(){en.stop()}function Io(){en.start()}const en=new nh;en.setAnimationLoop(_h),typeof self<"u"&&en.setContext(self),this.setAnimationLoop=function(b){Mr=b,oe.setAnimationLoop(b),b===null?en.stop():en.start()},oe.addEventListener("sessionstart",Do),oe.addEventListener("sessionend",Io),this.render=function(b,N){if(N!==void 0&&N.isCamera!==!0){Fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;W!==null&&W.renderStart(b,N);const Y=oe.enabled===!0&&oe.isPresenting===!0,V=H!==null&&(se===null||Y)&&H.begin(U,se);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(H===null||H.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(N),N=oe.getCamera()),b.isScene===!0&&b.onBeforeRender(U,b,N,se),R=Q.get(b,w.length),R.init(N),R.state.textureUnits=Oe.getTextureUnits(),w.push(R),Ke.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Ye.setFromArrayCamera(N):ye.setFromProjectionMatrix(Ke,di,N.reversedDepth),et=this.localClippingEnabled,it=j.init(this.clippingPlanes,et),P=me.get(b,v.length),P.init(),v.push(P),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){const we=U.xr.getDepthSensingMesh();we!==null&&yr(we,N,-1/0,U.sortObjects)}yr(b,N,0,U.sortObjects),P.finish(),W!==null&&W.updateLights(R.state.lightsArray),U.sortObjects===!0&&P.sort(De,Be),pt=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,pt&&D.addToRenderList(P,b),this.info.autoReset===!0&&this.info.reset(),it===!0&&j.beginShadows();const G=R.state.shadowsArray;if(ue.render(G,b,N),it===!0&&j.endShadows(),(V&&H.hasRenderPass())===!1){const we=P.opaque,pe=P.transmissive;if(R.setupLights(),N.isArrayCamera){const Me=N.cameras;if(pe.length>0)for(let Re=0,He=Me.length;Re<He;Re++){const Je=Me[Re];No(we,pe,b,Je)}pt&&D.render(b);for(let Re=0,He=Me.length;Re<He;Re++){const Je=Me[Re];Lo(P,b,Je,Je.viewport)}}else pe.length>0&&No(we,pe,b,N),pt&&D.render(b),Lo(P,b,N)}se!==null&&X===0&&(Oe.updateMultisampleRenderTarget(se),Oe.updateRenderTargetMipmap(se)),V&&H.end(U),b.isScene===!0&&b.onAfterRender(U,b,N),de.resetDefaultState(),B=-1,C=null,w.pop(),w.length>0?(R=w[w.length-1],Oe.setTextureUnits(R.state.textureUnits),it===!0&&j.setGlobalState(U.clippingPlanes,R.state.camera)):R=null,v.pop(),v.length>0?P=v[v.length-1]:P=null,W!==null&&W.renderEnd()};function yr(b,N,Y,V){if(b.visible===!1)return;if(b.layers.test(N.layers)){if(b.isGroup)Y=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(N);else if(b.isLight)R.pushLight(b),b.castShadow&&R.pushShadow(b);else if(b.isSprite){const we=N.isArrayCamera?Ye:ye;if(!b.frustumCulled||b.intersectsFrustum(we)){V&&lt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Ke);const pe=ae.update(b),Me=b.material;Me.visible&&P.push(b,pe,Me,Y,lt.z,null,N)}}else if(b.isMesh||b.isLine||b.isPoints){const we=N.isArrayCamera?Ye:ye;if(!b.frustumCulled||b.intersectsFrustum(we)){const pe=ae.update(b),Me=b.material;if(V&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),lt.copy(b.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),lt.copy(pe.boundingSphere.center)),lt.applyMatrix4(b.matrixWorld).applyMatrix4(Ke)),Array.isArray(Me)){const Re=pe.groups;for(let He=0,Je=Re.length;He<Je;He++){const Ee=Re[He],Qe=Me[Ee.materialIndex];Qe&&Qe.visible&&P.push(b,pe,Qe,Y,lt.z,Ee,N)}}else Me.visible&&P.push(b,pe,Me,Y,lt.z,null,N)}}}const ge=b.children;for(let we=0,pe=ge.length;we<pe;we++)yr(ge[we],N,Y,V)}function Lo(b,N,Y,V){const{opaque:G,transmissive:ge,transparent:we}=b;R.setupLightsView(Y),it===!0&&j.setGlobalState(U.clippingPlanes,Y),V&&xe.viewport(L.copy(V)),G.length>0&&ys(G,N,Y),ge.length>0&&ys(ge,N,Y),we.length>0&&ys(we,N,Y),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function No(b,N,Y,V){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[V.id]===void 0){const Ee=rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[V.id]=new xi(1,1,{generateMipmaps:!0,type:Ee?Si:ei,minFilter:$i,samples:Math.max(4,vt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:je.workingColorSpace})}const ge=R.state.transmissionRenderTarget[V.id],we=V.viewport||L;ge.setSize(we.z*U.transmissionResolutionScale,we.w*U.transmissionResolutionScale);const pe=U.getRenderTarget(),Me=U.getActiveCubeFace(),Re=U.getActiveMipmapLevel();U.setRenderTarget(ge),U.getClearColor(K),re=U.getClearAlpha(),re<1&&U.setClearColor(16777215,.5),U.clear(),pt&&D.render(Y);const He=U.toneMapping;U.toneMapping=Li;const Je=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),R.setupLightsView(V),it===!0&&j.setGlobalState(U.clippingPlanes,V),ys(b,Y,V),Oe.updateMultisampleRenderTarget(ge),Oe.updateRenderTargetMipmap(ge),rt.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let Qe=0,Tt=N.length;Qe<Tt;Qe++){const mt=N[Qe],{object:ut,geometry:Ot,material:Ae,group:zt}=mt;if(Ae.side===St&&ut.layers.test(V.layers)){const st=Ae.side;Ae.side=$t,Ae.needsUpdate=!0,Uo(ut,Y,V,Ot,Ae,zt),Ae.side=st,Ae.needsUpdate=!0,Ee=!0}}Ee===!0&&(Oe.updateMultisampleRenderTarget(ge),Oe.updateRenderTargetMipmap(ge))}U.setRenderTarget(pe,Me,Re),U.setClearColor(K,re),Je!==void 0&&(V.viewport=Je),U.toneMapping=He}function ys(b,N,Y){const V=N.isScene===!0?N.overrideMaterial:null;for(let G=0,ge=b.length;G<ge;G++){const we=b[G],{object:pe,geometry:Me,group:Re}=we;let He=we.material;He.allowOverride===!0&&V!==null&&(He=V),pe.layers.test(Y.layers)&&Uo(pe,N,Y,Me,He,Re)}}function Uo(b,N,Y,V,G,ge){W!==null&&G.isNodeMaterial&&W.setObject(b,G),b.onBeforeRender(U,N,Y,V,G,ge),b.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),G.onBeforeRender(U,N,Y,V,b,ge),G.transparent===!0&&G.side===St&&G.forceSinglePass===!1?(G.side=$t,G.needsUpdate=!0,U.renderBufferDirect(Y,N,V,G,b,ge),G.side=hn,G.needsUpdate=!0,U.renderBufferDirect(Y,N,V,G,b,ge),G.side=St):U.renderBufferDirect(Y,N,V,G,b,ge),b.onAfterRender(U,N,Y,V,G,ge)}function Fo(b){let N=0;for(const Y of b)Y.texture!==null&&N++;return N}function Kn(b,N,Y){N.isScene!==!0&&(N=dt);const V=Le.get(b),G=R.state.lights,ge=R.state.shadowsArray,we=G.state.version,pe=te.getParameters(b,G.state,ge,N,Y,R.state.lightProbeGridArray),Me=te.getProgramCacheKey(pe);let Re=V.programs;V.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?N.environment:null,V.fog=N.fog;const He=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;V.envMap=A.get(b.envMap||V.environment,He),V.envMapRotation=V.environment!==null&&b.envMap===null?N.environmentRotation:b.envMapRotation,Re===void 0&&(b.addEventListener("dispose",at),Re=new Map,V.programs=Re,V.programVariants=new Map);let Je=Re.get(Me);if(Je!==void 0){if(V.currentProgram===Je&&V.lightsStateVersion===we)return ko(b,pe),Je}else pe.uniforms=te.getUniforms(b),W!==null&&b.isNodeMaterial&&W.build(b,Y,pe),b.onBeforeCompile(pe,U),Je=te.acquireProgram(pe,Me),Re.set(Me,Je),V.uniforms=pe.uniforms;const Ee=V.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ee.clippingPlanes=j.uniform),ko(b,pe),V.needsLights=yh(b),V.lightsStateVersion=we,V.needsLights&&(Ee.ambientLightColor.value=G.state.ambient,Ee.lightProbe.value=G.state.probe,Ee.sunLights.value=G.state.sun,Ee.sunLightShadows.value=G.state.sunShadow,Ee.directionalLights.value=G.state.directional,Ee.directionalLightShadows.value=G.state.directionalShadow,Ee.spotLights.value=G.state.spot,Ee.spotLightShadows.value=G.state.spotShadow,Ee.rectAreaLights.value=G.state.rectArea,Ee.ltc_1.value=G.state.rectAreaLTC1,Ee.ltc_2.value=G.state.rectAreaLTC2,Ee.pointLights.value=G.state.point,Ee.pointLightShadows.value=G.state.pointShadow,Ee.hemisphereLights.value=G.state.hemi,Ee.sunShadowMatrix.value=G.state.sunShadowMatrix,Ee.sunShadowCascade.value=G.state.sunShadowCascade,Ee.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ee.spotLightMatrix.value=G.state.spotLightMatrix,Ee.spotLightMap.value=G.state.spotLightMap,Ee.pointShadowMatrix.value=G.state.pointShadowMatrix),V.numLightProbeGrids=Fo(R.state.lightProbeGridArray),V.currentProgram=Je,V.uniformsList=null,Je}function Sh(b,N,Y,V,G){const ge=Le.get(b),we=ge.currentProgram.id+","+V+","+G;let pe=ge.programVariants.get(we);return pe===void 0?(pe=Kn(b,N,Y),ge.programVariants.set(we,pe)):(ge.currentProgram=pe,ge.uniformsList=null,ge.outputColorSpace=V,ge.toneMapping=G),pe}function Oo(b){if(b.uniformsList===null){const N=b.currentProgram.getUniforms();b.uniformsList=rr.seqWithValue(N.seq,b.uniforms)}return b.uniformsList}function ko(b,N){const Y=Le.get(b);Y.outputColorSpace=N.outputColorSpace,Y.batching=N.batching,Y.batchingColor=N.batchingColor,Y.instancing=N.instancing,Y.instancingColor=N.instancingColor,Y.instancingMorph=N.instancingMorph,Y.skinning=N.skinning,Y.morphTargets=N.morphTargets,Y.morphNormals=N.morphNormals,Y.morphColors=N.morphColors,Y.morphTargetsCount=N.morphTargetsCount,Y.numClippingPlanes=N.numClippingPlanes,Y.numIntersection=N.numClipIntersection,Y.vertexAlphas=N.vertexAlphas,Y.vertexTangents=N.vertexTangents,Y.toneMapping=N.toneMapping}function bh(b,N,Y,V,G){N.isScene!==!0&&(N=dt),Oe.resetTextureUnits();const ge=N.fog,we=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?N.environment:null,pe=se===null?U.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:je.workingColorSpace,Me=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Re=A.get(V.envMap||we,Me),He=V.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Je=!!Y.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ee=!!Y.morphAttributes.position,Qe=!!Y.morphAttributes.normal,Tt=!!Y.morphAttributes.color;let mt=Li;V.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(mt=U.toneMapping);const ut=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Ot=ut!==void 0?ut.length:0,Ae=Le.get(V),zt=R.state.lights;if(it===!0&&(et===!0||b!==C)){const xt=b===C&&V.id===B;j.setState(V,b,xt)}let st=!1,tn=!1;V.version===Ae.__version?Ae.needsLights&&Ae.lightsStateVersion!==zt.state.version||G.isBatchedMesh&&Ae.batching===!1||!G.isBatchedMesh&&Ae.batching===!0||G.isBatchedMesh&&Ae.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Ae.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Ae.instancing===!1||!G.isInstancedMesh&&Ae.instancing===!0||G.isSkinnedMesh&&Ae.skinning===!1||!G.isSkinnedMesh&&Ae.skinning===!0||G.isInstancedMesh&&Ae.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ae.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ae.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ae.instancingMorph===!1&&G.morphTexture!==null||Ae.envMap!==Re||V.fog===!0&&Ae.fog!==ge||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==j.numPlanes||Ae.numIntersection!==j.numIntersection)||Ae.vertexAlphas!==He||Ae.vertexTangents!==Je||Ae.morphTargets!==Ee||Ae.morphNormals!==Qe||Ae.morphColors!==Tt||Ae.morphTargetsCount!==Ot||Ae.numLightProbeGrids!==Fo(R.state.lightProbeGridArray)?st=!0:(Ae.outputColorSpace!==pe||Ae.toneMapping!==mt)&&(tn=!0):(st=!0,Ae.__version=V.version);let kt=Ae.currentProgram;(st===!0||tn===!0)&&(kt=tn===!0?Sh(V,N,G,pe,mt):Kn(V,N,G),W&&V.isNodeMaterial&&W.onUpdateProgram(V,kt,Ae));let Ts=!1,ki=!1,nn=!1;const tt=kt.getUniforms(),Nt=Ae.uniforms;if(xe.useProgram(kt.program)&&(Ts=!0,ki=!0,nn=!0),V.id!==B&&(B=V.id,ki=!0),Ts||C!==b){xe.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),tt.setValue(F,"projectionMatrix",b.projectionMatrix),tt.setValue(F,"viewMatrix",b.matrixWorldInverse);const It=tt.map.cameraPosition;It!==void 0&&It.setValue(F,ft.setFromMatrixPosition(b.matrixWorld)),vt.logarithmicDepthBuffer&&tt.setValue(F,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&tt.setValue(F,"isOrthographic",b.isOrthographicCamera===!0),C!==b&&(C=b,ki=!0,nn=!0)}if(Ae.needsLights&&(zt.state.sunShadowMap.length>0&&tt.setValue(F,"sunShadowMap",zt.state.sunShadowMap,Oe),zt.state.directionalShadowMap.length>0&&tt.setValue(F,"directionalShadowMap",zt.state.directionalShadowMap,Oe),zt.state.spotShadowMap.length>0&&tt.setValue(F,"spotShadowMap",zt.state.spotShadowMap,Oe),zt.state.pointShadowMap.length>0&&tt.setValue(F,"pointShadowMap",zt.state.pointShadowMap,Oe)),G.isSkinnedMesh){tt.setOptional(F,G,"bindMatrix"),tt.setOptional(F,G,"bindMatrixInverse");const xt=G.skeleton;xt&&(xt.boneTexture===null&&xt.computeBoneTexture(),tt.setValue(F,"boneTexture",xt.boneTexture,Oe))}G.isBatchedMesh&&(tt.setOptional(F,G,"batchingTexture"),tt.setValue(F,"batchingTexture",G._matricesTexture,Oe),tt.setOptional(F,G,"batchingIdTexture"),tt.setValue(F,"batchingIdTexture",G._indirectTexture,Oe),tt.setOptional(F,G,"batchingColorTexture"),G._colorsTexture!==null&&tt.setValue(F,"batchingColorTexture",G._colorsTexture,Oe));const ri=Y.morphAttributes;if((ri.position!==void 0||ri.normal!==void 0||ri.color!==void 0)&&ee.update(G,Y,kt),(ki||Ae.receiveShadow!==G.receiveShadow)&&(Ae.receiveShadow=G.receiveShadow,tt.setValue(F,"receiveShadow",G.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&N.environment!==null&&(Nt.envMapIntensity.value=N.environmentIntensity),Nt.dfgLUT!==void 0&&(Nt.dfgLUT.value=q0()),ki){if(tt.setValue(F,"toneMappingExposure",U.toneMappingExposure),Ae.needsLights&&Mh(Nt,nn),ge&&V.fog===!0&&he.refreshFogUniforms(Nt,ge),he.refreshMaterialUniforms(Nt,V,le,Te,R.state.transmissionRenderTarget[b.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){const xt=T;let It=0;for(const Mi of R.state.lightProbeGridArray)Mi.texture!==null&&(xt.textures[It]=Mi.texture,xt.min[It]=Mi.boundingBox.min,xt.max[It]=Mi.boundingBox.max,xt.resolution[It]=Mi.resolution,It++);for(const Mi in xt)xt[Mi].length=It;Nt.probesSH.value=xt.textures,Nt.probesMin.value=xt.min,Nt.probesMax.value=xt.max,Nt.probesResolution.value=xt.resolution}rr.upload(F,Oo(Ae),Nt,Oe)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(rr.upload(F,Oo(Ae),Nt,Oe),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&tt.setValue(F,"center",G.center),tt.setValue(F,"modelViewMatrix",G.modelViewMatrix),tt.setValue(F,"normalMatrix",G.normalMatrix),tt.setValue(F,"modelMatrix",G.matrixWorld),V.uniformsGroups!==void 0){const xt=V.uniformsGroups;for(let It=0,Mi=xt.length;It<Mi;It++){const Ho=xt[It];Pe.update(Ho,kt),Pe.bind(Ho,kt)}}return kt}function Mh(b,N){b.ambientLightColor.needsUpdate=N,b.lightProbe.needsUpdate=N,b.sunLights.needsUpdate=N,b.sunLightShadows.needsUpdate=N,b.directionalLights.needsUpdate=N,b.directionalLightShadows.needsUpdate=N,b.pointLights.needsUpdate=N,b.pointLightShadows.needsUpdate=N,b.spotLights.needsUpdate=N,b.spotLightShadows.needsUpdate=N,b.rectAreaLights.needsUpdate=N,b.hemisphereLights.needsUpdate=N}function yh(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(b,N,Y){const V=Le.get(b);V.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Le.get(b.texture).__webglTexture=N,Le.get(b.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Y,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,N){const Y=Le.get(b);Y.__webglFramebuffer=N,Y.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(b,N=0,Y=0){se=b,J=N,X=Y;let V=null,G=!1,ge=!1;if(b){const pe=Le.get(b);if(pe.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(F.FRAMEBUFFER,pe.__webglFramebuffer),L.copy(b.viewport),ie.copy(b.scissor),ne=b.scissorTest,xe.viewport(L),xe.scissor(ie),xe.setScissorTest(ne),B=-1;return}else if(pe.__webglFramebuffer===void 0)Oe.setupRenderTarget(b);else if(pe.__hasExternalTextures)Oe.rebindTextures(b,Le.get(b.texture).__webglTexture,Le.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const He=b.depthTexture;if(pe.__boundDepthTexture!==He){if(He!==null&&Le.has(He)&&(b.width!==He.image.width||b.height!==He.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Oe.setupDepthRenderbuffer(b)}}const Me=b.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(ge=!0);const Re=Le.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Re[N])?V=Re[N][Y]:V=Re[N],G=!0):b.samples>0&&Oe.useMultisampledRTT(b)===!1?V=Le.get(b).__webglMultisampledFramebuffer:Array.isArray(Re)?V=Re[Y]:V=Re,L.copy(b.viewport),ie.copy(b.scissor),ne=b.scissorTest}else L.copy(be).multiplyScalar(le).floor(),ie.copy(Ne).multiplyScalar(le).floor(),ne=qe;if(Y!==0&&(V=q),xe.bindFramebuffer(F.FRAMEBUFFER,V)&&xe.drawBuffers(b,V),xe.viewport(L),xe.scissor(ie),xe.setScissorTest(ne),G){const pe=Le.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+N,pe.__webglTexture,Y)}else if(ge){const pe=N;for(let Me=0;Me<b.textures.length;Me++){const Re=Le.get(b.textures[Me]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Me,Re.__webglTexture,Y,pe)}}else if(b!==null&&Y!==0){const pe=Le.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,pe.__webglTexture,Y)}B=-1};function Bo(b){const N=Le.get(b);return(N.__readFormat!==b.format||N.__readType!==b.type)&&(N.__readFormat=b.format,N.__readType=b.type,N.__formatReadable=vt.textureFormatReadable(b.format),N.__typeReadable=vt.textureTypeReadable(b.type)),N}this.readRenderTargetPixels=function(b,N,Y,V,G,ge,we,pe=0){if(!(b&&b.isWebGLRenderTarget)){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Le.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&we!==void 0&&(Me=Me[we],Array.isArray(Me)&&(Me=Me[0])),Me){xe.bindFramebuffer(F.FRAMEBUFFER,Me);try{const Re=b.textures[pe],He=Re.format,Je=Re.type;b.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+pe);const Ee=Bo(Re);if(Ee.__formatReadable===!1){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ee.__typeReadable===!1){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=b.width-V&&Y>=0&&Y<=b.height-G&&F.readPixels(N,Y,V,G,ce.convert(He),ce.convert(Je),ge)}finally{const Re=se!==null?Le.get(se).__webglFramebuffer:null;xe.bindFramebuffer(F.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(b,N,Y,V,G,ge,we,pe=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Le.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&we!==void 0&&(Me=Me[we],Array.isArray(Me)&&(Me=Me[0])),Me)if(N>=0&&N<=b.width-V&&Y>=0&&Y<=b.height-G){xe.bindFramebuffer(F.FRAMEBUFFER,Me);const Re=b.textures[pe],He=Re.format,Je=Re.type;b.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+pe);const Ee=Bo(Re);if(Ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Qe=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Qe),F.bufferData(F.PIXEL_PACK_BUFFER,ge.byteLength,F.STREAM_READ),F.readPixels(N,Y,V,G,ce.convert(He),ce.convert(Je),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);const Tt=se!==null?Le.get(se).__webglFramebuffer:null;xe.bindFramebuffer(F.FRAMEBUFFER,Tt);const mt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Rd(F,mt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Qe),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ge),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Qe),F.deleteSync(mt),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,N=null,Y=0){const V=Math.pow(2,-Y),G=Math.floor(b.image.width*V),ge=Math.floor(b.image.height*V),we=N!==null?N.x:0,pe=N!==null?N.y:0;Oe.setTexture2D(b,0),F.copyTexSubImage2D(F.TEXTURE_2D,Y,0,0,we,pe,G,ge),xe.unbindTexture()},this.copyTextureToTexture=function(b,N,Y=null,V=null,G=0,ge=0){let we,pe,Me,Re,He,Je,Ee,Qe,Tt;const mt=b.isCompressedTexture?b.mipmaps[ge]:b.image;if(Y!==null)we=Y.max.x-Y.min.x,pe=Y.max.y-Y.min.y,Me=Y.isBox3?Y.max.z-Y.min.z:1,Re=Y.min.x,He=Y.min.y,Je=Y.isBox3?Y.min.z:0;else{const tt=Math.pow(2,-G);we=Math.floor(mt.width*tt),pe=Math.floor(mt.height*tt),b.isDataArrayTexture?Me=mt.depth:b.isData3DTexture?Me=Math.floor(mt.depth*tt):Me=1,Re=0,He=0,Je=0}V!==null?(Ee=V.x,Qe=V.y,Tt=V.z):(Ee=0,Qe=0,Tt=0);const ut=ce.convert(N.format),Ot=ce.convert(N.type);let Ae;N.isData3DTexture?(Oe.setTexture3D(N,0),Ae=F.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Oe.setTexture2DArray(N,0),Ae=F.TEXTURE_2D_ARRAY):(Oe.setTexture2D(N,0),Ae=F.TEXTURE_2D),xe.activeTexture(F.TEXTURE0),xe.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,N.flipY),xe.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),xe.pixelStorei(F.UNPACK_ALIGNMENT,N.unpackAlignment);const zt=xe.getParameter(F.UNPACK_ROW_LENGTH),st=xe.getParameter(F.UNPACK_IMAGE_HEIGHT),tn=xe.getParameter(F.UNPACK_SKIP_PIXELS),kt=xe.getParameter(F.UNPACK_SKIP_ROWS),Ts=xe.getParameter(F.UNPACK_SKIP_IMAGES);xe.pixelStorei(F.UNPACK_ROW_LENGTH,mt.width),xe.pixelStorei(F.UNPACK_IMAGE_HEIGHT,mt.height),xe.pixelStorei(F.UNPACK_SKIP_PIXELS,Re),xe.pixelStorei(F.UNPACK_SKIP_ROWS,He),xe.pixelStorei(F.UNPACK_SKIP_IMAGES,Je);const ki=b.isDataArrayTexture||b.isData3DTexture,nn=N.isDataArrayTexture||N.isData3DTexture;if(b.isDepthTexture){const tt=Le.get(b),Nt=Le.get(N),ri=Le.get(tt.__renderTarget),xt=Le.get(Nt.__renderTarget);xe.bindFramebuffer(F.READ_FRAMEBUFFER,ri.__webglFramebuffer),xe.bindFramebuffer(F.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let It=0;It<Me;It++)ki&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Le.get(b).__webglTexture,G,Je+It),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Le.get(N).__webglTexture,ge,Tt+It)),F.blitFramebuffer(Re,He,Re+we,He+pe,Ee,Qe,Ee+we,Qe+pe,F.DEPTH_BUFFER_BIT,F.NEAREST);xe.bindFramebuffer(F.READ_FRAMEBUFFER,null),xe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(G!==0||b.isRenderTargetTexture||Le.has(b)){const tt=Le.get(b),Nt=Le.get(N);xe.bindFramebuffer(F.READ_FRAMEBUFFER,I),xe.bindFramebuffer(F.DRAW_FRAMEBUFFER,$);for(let ri=0;ri<Me;ri++)ki?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,tt.__webglTexture,G,Je+ri):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,tt.__webglTexture,G),nn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Nt.__webglTexture,ge,Tt+ri):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Nt.__webglTexture,ge),G!==0?F.blitFramebuffer(Re,He,Re+we,He+pe,Ee,Qe,Ee+we,Qe+pe,F.COLOR_BUFFER_BIT,F.NEAREST):nn?F.copyTexSubImage3D(Ae,ge,Ee,Qe,Tt+ri,Re,He,we,pe):F.copyTexSubImage2D(Ae,ge,Ee,Qe,Re,He,we,pe);xe.bindFramebuffer(F.READ_FRAMEBUFFER,null),xe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else nn?b.isDataTexture||b.isData3DTexture?F.texSubImage3D(Ae,ge,Ee,Qe,Tt,we,pe,Me,ut,Ot,mt.data):N.isCompressedArrayTexture?F.compressedTexSubImage3D(Ae,ge,Ee,Qe,Tt,we,pe,Me,ut,mt.data):F.texSubImage3D(Ae,ge,Ee,Qe,Tt,we,pe,Me,ut,Ot,mt):b.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ge,Ee,Qe,we,pe,ut,Ot,mt.data):b.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ge,Ee,Qe,mt.width,mt.height,ut,mt.data):F.texSubImage2D(F.TEXTURE_2D,ge,Ee,Qe,we,pe,ut,Ot,mt);xe.pixelStorei(F.UNPACK_ROW_LENGTH,zt),xe.pixelStorei(F.UNPACK_IMAGE_HEIGHT,st),xe.pixelStorei(F.UNPACK_SKIP_PIXELS,tn),xe.pixelStorei(F.UNPACK_SKIP_ROWS,kt),xe.pixelStorei(F.UNPACK_SKIP_IMAGES,Ts),ge===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&F.generateMipmap(Ae),xe.unbindTexture()},this.initRenderTarget=function(b){Le.get(b).__webglFramebuffer===void 0&&Oe.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Oe.setTextureCube(b,0):b.isData3DTexture?Oe.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Oe.setTexture2DArray(b,0):Oe.setTexture2D(b,0),xe.unbindTexture()},this.resetState=function(){J=0,X=0,se=null,xe.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=je._getDrawingBufferColorSpace(e),t.unpackColorSpace=je._getUnpackColorSpace()}}const S={bg:"#0a0a0a",surface:"#171717",surfaceHover:"#222222",surfaceActive:"#2a2a2a",border:"rgba(255, 255, 255, 0.10)",borderStrong:"rgba(255, 255, 255, 0.22)",text:"#f5f5f5",textSecondary:"#a8a8a8",textMuted:"#8a8a8a",accent:"#f5f5f5",accentText:"#0a0a0a",star:"#e5a93c",heart:"#e5484d",online:"#4cc38a",warn:"#e5a93c",danger:"#e5484d",fontSans:'Geist, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',fontMono:'"Geist Mono", ui-monospace, SFMono-Regular, Menlo, monospace'};function Ue(s,e,t,i,n,r){const a=Math.max(0,Math.min(r,i*.5,n*.5));s.beginPath(),s.moveTo(e+a,t),s.arcTo(e+i,t,e+i,t+n,a),s.arcTo(e+i,t+n,e,t+n,a),s.arcTo(e,t+n,e,t,a),s.arcTo(e,t,e+i,t,a),s.closePath()}function Yt(s,e,t){if(t<=8||!e)return"";if(s.measureText(e).width<=t)return e;const i="…";if(s.measureText(i).width>t)return"";const n=Array.from(e);let r=0,a=n.length;for(;r<a;){const o=r+a+1>>>1;s.measureText(n.slice(0,o).join("")+i).width<=t?r=o:a=o-1}return n.slice(0,r).join("")+i}function J0(s,e,t){if(t<=8||!e)return"";if(s.measureText(e).width<=t)return e;const i="…";if(s.measureText(i).width>t)return"";const n=Array.from(e);let r=0,a=n.length;for(;r<a;){const o=r+a+1>>>1;s.measureText(i+n.slice(n.length-o).join("")).width<=t?r=o:a=o-1}return i+n.slice(n.length-r).join("")}function nt(s,e,t){const i=t.radius??14,n=e.globalAlpha;if(t.alpha!==void 0&&(e.globalAlpha=t.alpha),e.fillStyle=t.bg,Ue(e,t.x,t.y,t.w,t.h,i),e.fill(),t.alpha!==void 0&&(e.globalAlpha=n),t.border!==null&&t.border!==void 0&&(e.strokeStyle=t.border,e.lineWidth=t.lineWidth??1.5,e.stroke()),t.label!==void 0){e.fillStyle=t.fg??S.text,e.font=t.font??`600 20px ${S.fontSans}`;const r=t.textAlign??"center";e.textAlign=r,e.textBaseline="middle";const a=t.truncatePadding??20,o=t.truncate===!1?t.label:Yt(e,t.label,Math.max(0,t.w-a)),c=r==="left"?t.x+(t.textOffsetX??20):r==="right"?t.x+t.w-(t.textOffsetX??20):t.x+t.w*.5+(t.textOffsetX??0),l=t.y+t.h*.5+(t.textOffsetY??0);e.fillText(o,c,l)}s.addRegion({id:t.id,x:t.x,y:t.y,w:t.w,h:t.h,kind:t.kind??"button",data:t.data})}function wo(s,e,t,i,n,r){s.save(),s.translate(e,t);const a=i*.5;s.beginPath(),s.moveTo(0,a*.72),s.bezierCurveTo(-a*1.1,a*.05,-a*1.05,-a*.9,-a*.42,-a*.85),s.bezierCurveTo(-a*.1,-a*.82,0,-a*.48,0,-a*.48),s.bezierCurveTo(0,-a*.48,a*.1,-a*.82,a*.42,-a*.85),s.bezierCurveTo(a*1.05,-a*.9,a*1.1,a*.05,0,a*.72),s.closePath(),n&&(s.fillStyle=r,s.fill()),s.strokeStyle=r,s.lineWidth=Math.max(1.5,i*.11),s.lineJoin="round",s.stroke(),s.restore()}function ph(s,e,t,i,n,r){s.save(),s.translate(e,t);const a=i*.5,o=a*.44;s.beginPath();for(let c=0;c<10;c++){const l=-Math.PI/2+c*Math.PI/5,h=c%2===0?a:o,d=Math.cos(l)*h,u=Math.sin(l)*h;c===0?s.moveTo(d,u):s.lineTo(d,u)}s.closePath(),n&&(s.fillStyle=r,s.fill()),s.strokeStyle=r,s.lineWidth=Math.max(1.4,i*.09),s.lineJoin="round",s.stroke(),s.restore()}function gr(s,e,t,i,n){s.save(),s.translate(e,t);const r=i*.46;s.beginPath(),s.moveTo(-r*.65,-r*.85),s.lineTo(r*.9,0),s.lineTo(-r*.65,r*.85),s.closePath(),s.fillStyle=n,s.fill(),s.restore()}function mh(s,e,t,i,n){s.save(),s.translate(e,t);const r=i*.24,a=i*.72,o=i*.16;s.fillStyle=n,Ue(s,-o*.5-r,-a*.5,r,a,r*.35),s.fill(),Ue(s,o*.5,-a*.5,r,a,r*.35),s.fill(),s.restore()}function gh(s,e,t,i,n,r){s.save(),s.translate(e,t);const a=i*.45;s.strokeStyle=r,s.fillStyle=r,s.lineWidth=Math.max(1.8,i*.09),s.lineCap="round",s.lineJoin="round",s.beginPath(),s.moveTo(-a*.85,-a*.3),s.lineTo(-a*.4,-a*.3),s.lineTo(a*.1,-a*.72),s.lineTo(a*.1,a*.72),s.lineTo(-a*.4,a*.3),s.lineTo(-a*.85,a*.3),s.closePath(),s.stroke(),n?(s.beginPath(),s.moveTo(a*.38,-a*.32),s.lineTo(a*.92,a*.32),s.moveTo(a*.92,-a*.32),s.lineTo(a*.38,a*.32),s.stroke()):(s.beginPath(),s.arc(a*.22,0,a*.42,-.7,.7),s.stroke(),s.beginPath(),s.arc(a*.22,0,a*.72,-.75,.75),s.stroke()),s.restore()}function ds(s,e,t,i,n){s.save(),s.translate(e,t);const r=i*.34;s.strokeStyle=n,s.lineWidth=Math.max(1.8,i*.11),s.lineCap="round",s.beginPath(),s.moveTo(-r,-r),s.lineTo(r,r),s.moveTo(r,-r),s.lineTo(-r,r),s.stroke(),s.restore()}function Qa(s,e,t,i,n,r){s.save(),s.translate(e,t);const a=n==="right"?0:n==="down"?Math.PI/2:n==="left"?Math.PI:-Math.PI/2;s.rotate(a);const o=i*.3;s.strokeStyle=r,s.lineWidth=Math.max(2,i*.11),s.lineCap="round",s.lineJoin="round",s.beginPath(),s.moveTo(-o*.45,-o),s.lineTo(o*.55,0),s.lineTo(-o*.45,o),s.stroke(),s.restore()}const Q0={images:["M18 22H4a2 2 0 0 1-2-2V6","m22 13-1.296-1.296a2.41 2.41 0 0 0-3.408 0L11 18","M8 2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z","M12 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"],"folder-heart":["M11 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v1.5","M13.9 17.45c-1.2-1.2-1.14-2.8-.2-3.73a2.43 2.43 0 0 1 3.44 0l.36.34.34-.34a2.43 2.43 0 0 1 3.45-.01c.95.95 1 2.53-.2 3.74L17.5 21Z"],search:["M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z","m21 21-4.3-4.3"],"message-circle":["M7.9 20A9 9 0 1 0 4 16.1L2 22Z"],"arrow-left":["m12 19-7-7 7-7","M19 12H5"],sort:["m3 8 4-4 4 4","M7 4v16","m21 16-4 4-4-4","M17 20V4"],filter:["M3 6h18","M7 12h10","M10 18h4"],sliders:["M21 4h-7","M10 4H3","M21 12h-9","M8 12H3","M21 20h-5","M12 20H3","M14 2v4","M8 10v4","M16 18v4"],radio:["M4.9 19.1C1 15.2 1 8.8 4.9 4.9","M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5","M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z","M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5","M19.1 4.9C23 8.8 23 15.1 19.1 19"],video:["m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5","M4 6h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z"],eye:["M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0","M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"],"eye-off":["M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49","M14.084 14.158a3 3 0 0 1-4.242-4.242","M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143","m2 2 20 20"],glasses:["M6 19a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z","M18 19a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z","M14 15a2 2 0 0 0-2-2 2 2 0 0 0-2 2","M2.5 13 5 7c.7-1.3 1.4-2 3-2","M21.5 13 19 7c-.7-1.3-1.5-2-3-2"],sparkles:["M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z","M20 3v4","M22 5h-4"],"log-out":["M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4","m16 17 5-5-5-5","M21 12H9"],grip:["M5 9h14","M5 15h14"],music:["M9 18V5l12-2v13","M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z","M21 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"],"skip-back":["M19 20 9 12l10-8v16Z","M5 19V5"],"skip-forward":["m5 4 10 8-10 8V4Z","M19 5v14"],repeat:["m17 2 4 4-4 4","M3 11v-1a4 4 0 0 1 4-4h14","m7 22-4-4 4-4","M21 13v1a4 4 0 0 1-4 4H3"],"repeat-1":["m17 2 4 4-4 4","M3 11v-1a4 4 0 0 1 4-4h14","m7 22-4-4 4-4","M21 13v1a4 4 0 0 1-4 4H3","M11 10h1v4"],shuffle:["m18 14 4 4-4 4","m18 2 4 4-4 4","M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22","M2 6h1.972a4 4 0 0 1 3.6 2.2","M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45"],check:["M20 6 9 17l-5-5"]},oc=new Map;function ln(s,e,t,i,n,r,a=1.9){let o=oc.get(e);o||(o=Q0[e].map(l=>new Path2D(l)),oc.set(e,o)),s.save(),s.translate(t-n*.5,i-n*.5);const c=n/24;s.scale(c,c),s.strokeStyle=r,s.lineWidth=a,s.lineCap="round",s.lineJoin="round";for(const l of o)s.stroke(l);s.restore()}function j0(s,e,t,i,n){s.save(),s.translate(e,t);const r=i*.42;s.strokeStyle=n,s.lineWidth=Math.max(2,i*.1),s.lineJoin="round",s.lineCap="round",s.beginPath(),s.arc(0,-r*.06,r,.72*Math.PI,2.52*Math.PI),s.lineTo(-r*.85,r*.88),s.closePath(),s.stroke();const a=r*.36;s.beginPath(),s.moveTo(-a,-r*.06),s.lineTo(a,-r*.06),s.moveTo(0,-r*.06-a),s.lineTo(0,-r*.06+a),s.stroke(),s.restore()}class Vt{constructor(e){x(this,"canvas");x(this,"ctx");x(this,"texture");x(this,"geometry");x(this,"material");x(this,"mesh");x(this,"pixelWidth");x(this,"pixelHeight");x(this,"worldWidth");x(this,"worldHeight");x(this,"regions",[]);this.pixelWidth=e.pixelWidth,this.pixelHeight=e.pixelHeight,this.worldWidth=e.worldWidth,this.worldHeight=e.worldHeight,this.canvas=document.createElement("canvas"),this.canvas.width=e.pixelWidth,this.canvas.height=e.pixelHeight;const t=this.canvas.getContext("2d");if(!t)throw new Error("Failed to create 2D context for VR UI panel");this.ctx=t,this.texture=new Ln(this.canvas),this.texture.colorSpace=Ut,this.texture.minFilter=bt,this.texture.magFilter=bt,this.texture.generateMipmaps=!1,this.geometry=new si(e.worldWidth,e.worldHeight),this.material=new Kt({map:this.texture,transparent:!0,side:St,depthWrite:!1,depthTest:e.depthTest??!0}),this.mesh=new yt(this.geometry,this.material),this.mesh.name=e.name,typeof e.renderOrder=="number"&&(this.mesh.renderOrder=e.renderOrder)}beginDraw(){return this.regions.length=0,this.ctx.clearRect(0,0,this.pixelWidth,this.pixelHeight),this.ctx}addRegion(e){this.regions.push(e)}endDraw(){this.texture.needsUpdate=!0}hitTestUv(e){const t=e.x*this.pixelWidth,i=(1-e.y)*this.pixelHeight;for(let n=this.regions.length-1;n>=0;n--){const r=this.regions[n];if(t>=r.x&&t<=r.x+r.w&&i>=r.y&&i<=r.y+r.h)return{region:r,rx:r.w>0?Math.min(1,Math.max(0,(t-r.x)/r.w)):0,ry:r.h>0?Math.min(1,Math.max(0,(i-r.y)/r.h)):0,px:t,py:i}}return null}dispose(){this.regions.length=0,this.geometry.dispose(),this.material.dispose(),this.texture.dispose(),this.canvas.width=0,this.canvas.height=0}}const lc=84,ev=6,tv=512;function Ii(s){s.colorSpace=Ut,s.minFilter=bt,s.magFilter=bt,s.generateMipmaps=!1}class iv{constructor(){x(this,"thumbCache",new Map);x(this,"inFlightThumbs",new Map);x(this,"thumbQueue",[]);x(this,"activeThumbLoads",0);x(this,"activeGifPlayers",new Set);x(this,"hoverVideoEl",null);x(this,"hoverVideoTexture",null);x(this,"hoverVideoAssetId",null);x(this,"hoverVideoSeq",0);x(this,"hoverVideoReadyCallback",null);x(this,"disposed",!1)}getCachedAspect(e,t=0,i=0){return Eh(e,t,i)}clearCaches(){var e;this.detachHoverVideo();for(const t of this.inFlightThumbs.values())t.abortCtrl.abort(),t.callbacks.clear();this.inFlightThumbs.clear(),this.thumbQueue=[];for(const t of this.thumbCache.values())t.texture.dispose(),(e=t.bitmap)==null||e.close();this.thumbCache.clear()}peekThumbnail(e){const t=this.thumbCache.get(e);return t?(this.thumbCache.delete(e),this.thumbCache.set(e,t),{texture:t.texture,aspect:t.aspect}):null}setActiveThumbKeys(e){for(const[t,i]of this.thumbCache.entries())i.pinned=e.has(t);for(const[t,i]of this.inFlightThumbs.entries())e.has(t)||(i.abortCtrl.abort(),i.callbacks.clear(),this.inFlightThumbs.delete(t));this.thumbQueue.length>0&&(this.thumbQueue=this.thumbQueue.filter(t=>e.has(t.key))),this.evictThumbsIfNeeded()}requestThumbnail(e,t,i,n){if(this.disposed||!i)return;const r=this.peekThumbnail(e);if(r){n(r.texture,r.aspect);return}const a=this.inFlightThumbs.get(e);if(a){a.callbacks.add(n);return}const o={key:e,assetId:t,fallbackUrl:i,abortCtrl:new AbortController,callbacks:new Set([n])};this.inFlightThumbs.set(e,o),this.thumbQueue.push(o),this.pumpThumbQueue()}pumpThumbQueue(){for(;!this.disposed&&this.activeThumbLoads<ev&&this.thumbQueue.length>0;){const e=this.thumbQueue.pop();e.abortCtrl.signal.aborted||!this.inFlightThumbs.has(e.key)||(this.activeThumbLoads++,this.runThumbJob(e).finally(()=>{this.activeThumbLoads=Math.max(0,this.activeThumbLoads-1),this.pumpThumbQueue()}))}}async runThumbJob(e){var t;try{const i=await this.decodeImageToTexture(e.fallbackUrl,e.abortCtrl.signal,tv);if(this.disposed||e.abortCtrl.signal.aborted||!i){i&&(i.texture.dispose(),(t=i.bitmap)==null||t.close());return}const n=Dn(e.key,i.width,i.height);this.evictThumbsIfNeeded(1),this.thumbCache.set(e.key,{texture:i.texture,aspect:n,bitmap:i.bitmap,pinned:!0});for(const r of e.callbacks)r(i.texture,n)}catch{}finally{this.inFlightThumbs.get(e.key)===e&&this.inFlightThumbs.delete(e.key),e.callbacks.clear()}}evictThumbsIfNeeded(e=0){var t;if(!(this.thumbCache.size+e<=lc))for(const[i,n]of this.thumbCache.entries()){if(this.thumbCache.size+e<=lc)break;n.pinned||(this.thumbCache.delete(i),n.texture.dispose(),(t=n.bitmap)==null||t.close())}}async decodeImageToTexture(e,t,i){var n;if(t.aborted)return null;if(typeof createImageBitmap=="function")try{const r=await fetch(e,{signal:t});if(!r.ok||t.aborted)return(n=r.body)==null||n.cancel().catch(()=>{}),null;const a=await r.blob();if(t.aborted)return null;let o=await createImageBitmap(a,{imageOrientation:"flipY",premultiplyAlpha:"none"});if(t.aborted)return o.close(),null;const c=o.width,l=o.height;if(i&&(c>i||l>i)){const d=i/Math.max(c,l),u=Math.max(1,Math.round(c*d)),f=Math.max(1,Math.round(l*d));try{const g=await createImageBitmap(o,{resizeWidth:u,resizeHeight:f,resizeQuality:"medium"});if(o.close(),t.aborted)return g.close(),null;o=g}catch{}}const h=new Et(o);return Ii(h),h.flipY=!1,h.needsUpdate=!0,{texture:h,width:c,height:l,bitmap:o}}catch{if(t.aborted)return null}return await new Promise(r=>{const a=new Image;a.crossOrigin="anonymous",a.decoding="async";const o=()=>{a.src="",r(null)};t.addEventListener("abort",o,{once:!0}),a.onload=()=>{if(t.removeEventListener("abort",o),t.aborted||a.naturalWidth<=0){r(null);return}const c=new Et(a);Ii(c),c.needsUpdate=!0,r({texture:c,width:a.naturalWidth,height:a.naturalHeight})},a.onerror=()=>{t.removeEventListener("abort",o),r(null)},a.src=e})}async loadFullscreenImage(e,t,i){var a;if(this.disposed||t.aborted)return null;let n,r=null;try{if(e.mediaUrl===e.thumbUrl)n=e.mediaUrl,i(100);else{const l=Bh(e.mediaUrl,{skipImageDecode:!0});if(l)n=l.blobUrl,r=l.release,i(100);else{const h=new AbortController,d=()=>h.abort();t.addEventListener("abort",d,{once:!0}),r=()=>{t.removeEventListener("abort",d),h.abort()};try{n=(await Hh(e.mediaUrl,h.signal,i,{skipImageDecode:!0})).blobUrl}catch{if(t.aborted)return null;n=e.mediaUrl}}}if(this.disposed||t.aborted)return null;if(e.type==="gif"&&typeof globalThis.ImageDecoder=="function"){const l=await this.tryCreateAnimatedGif(n,e.id,t);if(l)return l}const o=await this.decodeImageToTexture(n,t);if(!o||this.disposed||t.aborted)return o==null||o.texture.dispose(),(a=o==null?void 0:o.bitmap)==null||a.close(),null;const c=Dn(e.id,o.width,o.height);return{texture:o.texture,aspect:c,isAnimatedGif:!1,dispose:()=>{var l;o.texture.dispose(),(l=o.bitmap)==null||l.close()}}}finally{r==null||r()}}async tryCreateAnimatedGif(e,t,i){var r,a;let n=null;try{const o=await fetch(e,{signal:i});if(!o.ok||!o.body||this.disposed||i.aborted)return(r=o.body)==null||r.cancel().catch(()=>{}),null;const c=globalThis.ImageDecoder;if(n=new c({data:o.body,type:"image/gif"}),await n.completed,this.disposed||i.aborted)return n.close(),n=null,null;const l=((a=n.tracks.selectedTrack)==null?void 0:a.frameCount)??1;if(l<=1)return n.close(),n=null,null;const h=await n.decode({frameIndex:0});if(this.disposed||i.aborted)return h.image.close(),n.close(),n=null,null;const d=h.image.displayWidth||h.image.codedWidth||512,u=h.image.displayHeight||h.image.codedHeight||512,f=document.createElement("canvas");f.width=d,f.height=u;const g=f.getContext("2d");if(!g)return h.image.close(),n.close(),n=null,null;g.drawImage(h.image,0,0,d,u);const M=Math.max(20,(h.image.duration??1e5)/1e3);h.image.close();const m=new Ln(f);Ii(m),m.needsUpdate=!0;const p=n;n=null;const y={canvas:f,ctx:g,texture:m,decoder:p,frameIndex:0,frameCount:l,elapsedMs:0,currentDurationMs:M,consecutiveFailures:0,decoding:!1,disposed:!1};this.activeGifPlayers.add(y);const E=Dn(t,d,u);return{texture:m,aspect:E,isAnimatedGif:!0,dispose:()=>{y.disposed=!0,this.activeGifPlayers.delete(y);try{p.close()}catch{}m.dispose(),f.width=0,f.height=0}}}catch{if(n)try{n.close()}catch{}return null}}preloadAdjacentAsset(e,t){!e||e.type==="video"||e.mediaUrl!==e.thumbUrl&&Vh(e.mediaUrl,t,{skipImageDecode:!0}).catch(()=>{})}attachHoverVideo(e,t){if(this.disposed||e.type!=="video")return;if(this.hoverVideoAssetId===e.id&&this.hoverVideoTexture&&this.hoverVideoEl){if(this.hoverVideoEl.readyState>=2){const a=Dn(e.id,this.hoverVideoEl.videoWidth||e.width,this.hoverVideoEl.videoHeight||e.height);t(this.hoverVideoTexture,a)}else this.hoverVideoReadyCallback=t;return}this.detachHoverVideo(),this.hoverVideoAssetId=e.id,this.hoverVideoReadyCallback=t;const i=++this.hoverVideoSeq;if(!this.hoverVideoEl){const a=document.createElement("video");a.muted=!0,a.loop=!0,a.playsInline=!0,a.crossOrigin="anonymous",a.preload="auto",this.hoverVideoEl=a}if(!this.hoverVideoTexture){const a=new pr(this.hoverVideoEl);Ii(a),this.hoverVideoTexture=a}const n=this.hoverVideoEl,r=this.hoverVideoTexture;n.onloadeddata=()=>{var o;if(i!==this.hoverVideoSeq||this.disposed)return;const a=Dn(e.id,n.videoWidth||e.width,n.videoHeight||e.height);n.play().catch(()=>{}),(o=this.hoverVideoReadyCallback)==null||o.call(this,r,a)},n.src=e.mediaUrl,n.load(),n.play().catch(()=>{})}detachHoverVideo(e){e&&this.hoverVideoAssetId!==e||(this.hoverVideoSeq++,this.hoverVideoAssetId=null,this.hoverVideoReadyCallback=null,this.hoverVideoEl&&(this.hoverVideoEl.onloadeddata=null,na(this.hoverVideoEl)))}update(e){if(this.activeGifPlayers.size===0)return;const t=Math.min(100,e*1e3);for(const i of this.activeGifPlayers){if(i.disposed||i.decoding||(i.elapsedMs+=t,i.elapsedMs<i.currentDurationMs))continue;i.elapsedMs=0,i.decoding=!0;const n=(i.frameIndex+1)%i.frameCount;i.decoder.decode({frameIndex:n}).then(({image:r})=>{if(i.disposed){r.close();return}i.ctx.clearRect(0,0,i.canvas.width,i.canvas.height),i.ctx.drawImage(r,0,0,i.canvas.width,i.canvas.height),i.currentDurationMs=Math.max(20,(r.duration??1e5)/1e3),r.close(),i.frameIndex=n,i.consecutiveFailures=0,i.texture.needsUpdate=!0}).catch(()=>{i.disposed||(i.frameIndex=n,i.consecutiveFailures++,i.consecutiveFailures>=i.frameCount&&(i.disposed=!0,this.activeGifPlayers.delete(i)))}).finally(()=>{i.decoding=!1})}}dispose(){this.disposed=!0,this.clearCaches(),this.hoverVideoTexture&&(this.hoverVideoTexture.dispose(),this.hoverVideoTexture=null),this.hoverVideoEl=null;for(const e of this.activeGifPlayers){e.disposed=!0;try{e.decoder.close()}catch{}e.texture.dispose(),e.canvas.width=0,e.canvas.height=0}this.activeGifPlayers.clear()}}function Wt(s,e,t){const i=s.map!==null,n=e!==null;s.map=e,s.color.setHex(t),i!==n&&(s.needsUpdate=!0)}const cn=72,Rn=1.32;function js(s,e,t){const i=Math.max(0,Math.min(1,(t-s)/(e-s)));return i*i*(3-2*i)}function Pn(s,e){let t=Math.imul(s+1,374761393)^Math.imul(e+17,668265263);return t=Math.imul(t^t>>>13,1274126177),t=(t^t>>>16)>>>0,t/4294967295*2-1}class nv{constructor(e){x(this,"root",new ti);x(this,"interactables",[]);x(this,"planeGeo",new si(1,1));x(this,"frameInstancedGeo");x(this,"frameInstancedMat");x(this,"frameInstancedMesh");x(this,"frameInstanceColors",new Float32Array(cn*4));x(this,"frameInstanceColorAttr");x(this,"promotedFrameMat");x(this,"promotedFrameMesh");x(this,"heartTexCache",new Map);x(this,"sharedGifFooterTex",null);x(this,"sharedGifFooterCanvas",null);x(this,"sharedVideoIconFooterTex",null);x(this,"sharedVideoIconFooterCanvas",null);x(this,"lastAlbumsInputRef",null);x(this,"lastLikedCountForAlbums",-1);x(this,"lastLikedCoverForAlbums",null);x(this,"lastReqMinBucketIdx",-1);x(this,"lastReqMaxBucketIdx",-1);x(this,"lastReqSpansRef",null);x(this,"lastRenderedEyeHeight",Number.NaN);x(this,"carouselIdleClean",!1);x(this,"tmpFrameMat4",new We);x(this,"tmpFramePos",new k);x(this,"tmpFrameOffset",new k);x(this,"tmpFrameScale",new k);x(this,"textures");x(this,"options");x(this,"slots",[]);x(this,"slotByKey",new Map);x(this,"candidatePool",[]);x(this,"visibleKeys",new Set);x(this,"freeSlots",[]);x(this,"activeThumbKeys",new Set);x(this,"prevActiveThumbKeys",new Set);x(this,"orderedBuckets",[]);x(this,"mode","photos");x(this,"lastTab","all");x(this,"lastAlbumId",null);x(this,"flatAssets",[]);x(this,"timelineBuckets",[]);x(this,"loadedBuckets",{});x(this,"bucketSpans",[]);x(this,"totalVirtualPhotos",0);x(this,"albumEntries",[]);x(this,"likedSet",new Set);x(this,"ratings",{});x(this,"hasMore",!1);x(this,"loading",!1);x(this,"scrollX",0);x(this,"scrollY",0);x(this,"targetScrollX",0);x(this,"targetScrollY",0);x(this,"velX",0);x(this,"velY",0);x(this,"dimmed",!1);x(this,"dimFactor",0);x(this,"elapsedTime",0);x(this,"layoutSolverForceDirty",!0);x(this,"lastSolverScrollX",NaN);x(this,"lastSolverScrollY",NaN);x(this,"lastSolverDimFactor",NaN);x(this,"lastSolverCount",-1);x(this,"remoteDriving",!1);x(this,"suppressEmitUntil",0);x(this,"lastEmittedIdx",-999);x(this,"lastEmitAt",0);x(this,"lastRequestedBucketsSig","");x(this,"lastLoadMoreCount",-1);x(this,"pendingRemoteAnchorId",null);x(this,"pendingRemoteScrollRatio",null);x(this,"hoveredSlot",null);x(this,"hoveredHeartSlot",null);x(this,"onEmitScroll");x(this,"onRequestBuckets");x(this,"onLoadMore");x(this,"tmpLookTarget",new k);this.textures=e.textures,this.options={...e.options},this.onEmitScroll=e.onEmitScroll,this.onRequestBuckets=e.onRequestBuckets,this.onLoadMore=e.onLoadMore,this.root.name="vr-carousel-root",this.frameInstancedGeo=new si(1,1),this.frameInstanceColorAttr=new Ka(this.frameInstanceColors,4),this.frameInstanceColorAttr.setUsage(Td),this.frameInstancedGeo.setAttribute("aInstanceColor",this.frameInstanceColorAttr),this.frameInstancedMat=new Qi({vertexShader:`
				attribute vec4 aInstanceColor;
				varying vec4 vColor;
				void main() {
					vColor = aInstanceColor;
					gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
				}
			`,fragmentShader:`
				varying vec4 vColor;
				void main() {
					gl_FragColor = vColor;
					#include <colorspace_fragment>
				}
			`,transparent:!0,depthWrite:!1,side:St}),this.frameInstancedMesh=new gu(this.frameInstancedGeo,this.frameInstancedMat,cn),this.frameInstancedMesh.count=0,this.frameInstancedMesh.renderOrder=0,this.frameInstancedMesh.frustumCulled=!1,this.root.add(this.frameInstancedMesh),this.promotedFrameMat=new Kt({color:16119285,transparent:!0,opacity:.94,side:St}),this.promotedFrameMesh=new yt(this.planeGeo,this.promotedFrameMat),this.promotedFrameMesh.renderOrder=6,this.promotedFrameMesh.visible=!1,this.root.add(this.promotedFrameMesh);for(let t=0;t<cn;t++){const i=this.createSlot(t);this.slots.push(i),this.root.add(i.group),this.candidatePool.push({slot:null,key:"",kind:"placeholder",virtualIdx:-1,asset:null,loadedFlatIndex:-1,albumEntry:null,theta:0,phi:0,solvedTheta:0,solvedPhi:0,prevVirtualIdx:-1,prevAspect:-1,prevHoverAmount:-1,halfAngW:0,halfAngH:0,cardW:0,cardH:0,rDist:0,lensWeight:0,driftX:0,driftY:0,driftZ:0})}}createSlot(e){const t=new ti;t.visible=!1;const i=new Kt({color:2236962,transparent:!0,opacity:1,side:St}),n=new yt(this.planeGeo,i);n.userData={vrRole:"carousel-card",slotIndex:e},t.add(n);const r=new Kt({map:null,transparent:!0,depthWrite:!1,side:St}),a=new yt(this.planeGeo,r);a.position.z=.006,a.visible=!1,a.userData={vrRole:"carousel-heart",slotIndex:e},t.add(a);const o=new Kt({map:null,transparent:!0,depthWrite:!1,side:St}),c=new yt(this.planeGeo,o);return c.position.z=.005,c.visible=!1,t.add(c),{group:t,mediaMesh:n,mediaMat:i,heartMesh:a,heartMat:r,footerMesh:c,footerMat:o,footerCanvas:null,footerCtx:null,footerTex:null,slotIndex:e,boundKey:null,boundKind:null,boundAsset:null,boundAssetIndex:-1,boundAlbum:null,boundCoverKey:"",aspect:1.33,hovered:!1,hoverAmount:0,heartHovered:!1,showingHoverVideo:!1,lastHeartSig:"",lastFooterSig:"",footerKind:"none",footerAspect:4,inActiveFov:!1}}getHeartBadgeTexture(e,t,i){const n=`${e?1:0}:${t}:${i?1:0}`,r=this.heartTexCache.get(n);if(r)return r;const a=document.createElement("canvas");a.width=96,a.height=96;const o=a.getContext("2d"),c=a.width,l=a.height;o.fillStyle=i?"rgba(28,28,28,0.75)":"rgba(10,10,10,0.52)",Ue(o,8,8,c-16,l-16,22),o.fill(),o.strokeStyle=i?"rgba(255,255,255,0.28)":"rgba(255,255,255,0.12)",o.lineWidth=2,o.stroke(),e&&t>0&&t<5?(ph(o,c*.5,l*.42,34,!0,S.star),o.fillStyle=S.star,o.font=`600 20px ${S.fontMono}`,o.textAlign="center",o.textBaseline="middle",o.fillText(`${t}`,c*.5,l*.76)):wo(o,c*.5,l*.52,40,e,e?S.heart:S.text);const h=new Ln(a);return Ii(h),h.needsUpdate=!0,this.heartTexCache.set(n,h),h}ensureSlotFooterTexture(e,t,i){var r;const n=e.footerCanvas!==null&&(e.footerCanvas.width!==t||e.footerCanvas.height!==i);if(!e.footerCanvas||!e.footerCtx||!e.footerTex||n){(r=e.footerTex)==null||r.dispose();const a=e.footerCanvas??document.createElement("canvas");a.width=t,a.height=i;const o=e.footerCtx??a.getContext("2d"),c=new Ln(a);Ii(c),e.footerCanvas=a,e.footerCtx=o,e.footerTex=c}return e.footerMat.map!==e.footerTex&&Wt(e.footerMat,e.footerTex,16777215),{canvas:e.footerCanvas,ctx:e.footerCtx,tex:e.footerTex}}getHoneycombConfig(){const e=this.options.density,t=Math.max(.45,Math.min(2.6,this.options.fovDeg/130)),i=this.mode==="albums"?2+e:2+e*1.15;let n=Math.round(i*t);n%2===0&&(n+=1);const r=Math.max(3,Math.min(15,n)),a=Math.max(3,Math.floor(cn/r)),o=this.mode==="albums"||e<=1?3:e<=3?4:5,c=Math.min(a,o);return{stride:r,visibleRows:c}}getTotalItemCount(){return this.mode==="albums"?this.albumEntries.length:this.bucketSpans.length>0?this.totalVirtualPhotos:this.flatAssets.length}normalizeScrollCoords(e){const t=Math.floor(this.scrollX/e);t!==0&&(this.scrollX-=t*e,this.scrollY+=t,this.targetScrollX-=t*e,this.targetScrollY+=t)}getCurrentFocalIndex(){const{stride:e}=this.getHoneycombConfig(),t=Math.max(0,this.getTotalItemCount()-1);return Math.min(t,Math.max(0,this.scrollY*e+this.scrollX))}setScrollToLinearIndex(e,t){const{stride:i}=this.getHoneycombConfig();this.normalizeScrollCoords(i);const n=Math.max(0,this.getTotalItemCount()-1),r=Math.min(n,Math.max(0,e)),a=Math.floor(r/i),o=r-a*i;if(t){this.scrollX=o,this.scrollY=a,this.targetScrollX=o,this.targetScrollY=a,this.layoutSolverForceDirty=!0;return}let c=o,l=a,h=Math.hypot(o-this.scrollX,a-this.scrollY);for(const d of[-1,1]){const u=o+d*i,f=a-d,g=Math.hypot(u-this.scrollX,f-this.scrollY);g<h&&(h=g,c=u,l=f)}this.targetScrollX=c,this.targetScrollY=l}clampScrollBounds(){const{stride:e}=this.getHoneycombConfig();this.normalizeScrollCoords(e);const t=Math.max(0,this.getTotalItemCount()-1),i=this.scrollY*e+this.scrollX;i<0?this.setScrollToLinearIndex(0,!0):i>t&&this.setScrollToLinearIndex(t,!0);const n=this.targetScrollY*e+this.targetScrollX;n<0?this.setScrollToLinearIndex(0,!1):n>t&&this.setScrollToLinearIndex(t,!1)}findVirtualIndexByAssetId(e){return Ah(e,this.bucketSpans,this.loadedBuckets,this.flatAssets)}unbindSlot(e){e.boundKey!==null&&this.slotByKey.get(e.boundKey)===e&&this.slotByKey.delete(e.boundKey),e.showingHoverVideo&&e.boundAsset&&(e.showingHoverVideo=!1,this.textures.detachHoverVideo(e.boundAsset.id)),this.hoveredSlot===e&&(this.hoveredSlot=null),this.hoveredHeartSlot===e&&(this.hoveredHeartSlot=null),e.hovered=!1,e.heartHovered=!1,e.hoverAmount=0,e.group.visible=!1,e.inActiveFov=!1,e.boundKey=null,e.boundKind=null,e.boundAsset=null,e.boundAssetIndex=-1,e.boundAlbum=null,e.boundCoverKey="",e.lastHeartSig="",e.lastFooterSig="",e.footerKind="none",Wt(e.mediaMat,null,2236962),e.heartMesh.visible=!1,e.footerMesh.visible=!1}resetBindings(){this.clearHover();for(const e of this.slots)this.unbindSlot(e);this.slotByKey.clear(),this.prevActiveThumbKeys.clear(),this.interactables.length=0,this.lastRequestedBucketsSig="",this.lastLoadMoreCount=-1,this.layoutSolverForceDirty=!0}setOptions(e){const t=this.getCurrentFocalIndex(),i=e.density!==this.options.density||e.fovDeg!==this.options.fovDeg;this.options={...e},this.layoutSolverForceDirty=!0,i?this.setScrollToLinearIndex(t,!0):this.clampScrollBounds()}setDimmed(e){this.dimmed!==e&&(this.carouselIdleClean=!1),this.dimmed=e,e&&this.clearHover()}updateSnapshot(e){var o,c;const t=e.activeTab==="albums"&&!e.activeAlbumId?"albums":"photos",i=t!==this.mode,n=i||e.activeTab!==this.lastTab||e.activeAlbumId!==this.lastAlbumId,r=this.likedSet!==e.likedSet||this.ratings!==e.ratings;if((n||r)&&(this.carouselIdleClean=!1),this.mode=t,this.lastTab=e.activeTab,this.lastAlbumId=e.activeAlbumId,this.likedSet=e.likedSet,this.ratings=e.ratings,t==="albums"){if(e.albums!==this.lastAlbumsInputRef||e.likedCount!==this.lastLikedCountForAlbums||e.likedCoverAsset!==this.lastLikedCoverForAlbums){this.lastAlbumsInputRef=e.albums,this.lastLikedCountForAlbums=e.likedCount,this.lastLikedCoverForAlbums=e.likedCoverAsset;const l=[];if(e.likedCount>0){const h=((o=e.likedCoverAsset)==null?void 0:o.thumbUrl)??null,d=((c=e.likedCoverAsset)==null?void 0:c.id)??void 0,u=Rh(e.likedCount,h,d??null);l.push({album:u,coverAssetId:d,coverUrl:h,thumbKey:h?d||`alb-cover:${u.id}:${h}`:null})}for(const h of e.albums){const d=h.coverAssetId??void 0;l.push({album:h,coverAssetId:d,coverUrl:h.coverUrl,thumbKey:h.coverUrl?d||`alb-cover:${h.id}:${h.coverUrl}`:null})}this.albumEntries=l,this.carouselIdleClean=!1}this.hasMore=!1,this.loading=e.loadingAlbums}else{const l=e.activeTab==="search",h=e.activeAlbumId===Ph;if(!l&&!h&&e.timelineBuckets.length>0){if(e.timelineBuckets!==this.timelineBuckets||e.loadedBuckets!==this.loadedBuckets||i){this.timelineBuckets=e.timelineBuckets,this.loadedBuckets=e.loadedBuckets;const u=Ch(e.timelineBuckets,e.loadedBuckets);this.bucketSpans=u.spans,this.totalVirtualPhotos=u.totalVirtual}this.flatAssets=[],this.hasMore=!1,this.loading=e.loadingAssets}else this.timelineBuckets=[],this.loadedBuckets={},this.bucketSpans=[],this.totalVirtualPhotos=0,this.flatAssets=l?e.searchResults:e.assets,this.hasMore=l?e.searchHasMore:e.hasMore,this.loading=l?e.loadingSearch:e.loadingAssets}n&&(this.clearHover(),this.velX=0,this.velY=0,this.lastRequestedBucketsSig="",this.lastLoadMoreCount=-1,this.pendingRemoteAnchorId=null,this.pendingRemoteScrollRatio=null,this.layoutSolverForceDirty=!0),this.clampScrollBounds();const a=Math.max(0,this.getTotalItemCount()-1);if(this.pendingRemoteAnchorId){const l=this.findVirtualIndexByAssetId(this.pendingRemoteAnchorId);l>=0&&(this.setScrollToLinearIndex(l,!0),this.pendingRemoteAnchorId=null,this.pendingRemoteScrollRatio=null)}else this.pendingRemoteScrollRatio!==null&&a>0&&(this.setScrollToLinearIndex(this.pendingRemoteScrollRatio*a,!0),this.pendingRemoteScrollRatio=null);if(t==="albums")for(const l of this.albumEntries){const h=this.slotByKey.get(`album:${l.album.id}`);!h||!h.group.visible||(h.boundAlbum=l.album,this.updateSlotFooterBadge(h))}else if(r||n)for(const l of this.slots)l.group.visible&&l.boundKind==="photo"&&l.boundAsset&&(this.updateSlotHeartBadge(l),this.updateSlotFooterBadge(l))}applyRemoteScroll(e,t){this.suppressEmitUntil=performance.now()+260,this.velX=0,this.velY=0;const i=Math.max(0,this.getTotalItemCount()-1);if(this.mode==="albums"){const r=Math.min(i,Math.max(0,(e.scrollRatio||0)*i));this.setScrollToLinearIndex(r,t),this.remoteDriving=!t;return}if(e.anchorAssetId){const r=this.findVirtualIndexByAssetId(e.anchorAssetId);if(r>=0){this.setScrollToLinearIndex(r,t),this.remoteDriving=!t,this.pendingRemoteAnchorId=null,this.pendingRemoteScrollRatio=null;return}this.pendingRemoteAnchorId=e.anchorAssetId}else this.pendingRemoteAnchorId=null;const n=Math.min(1,Math.max(0,e.scrollRatio||0));if(i<=0){this.pendingRemoteScrollRatio=n;return}this.setScrollToLinearIndex(n*i,t),this.remoteDriving=!t}scrollBy(e,t=0,i=0,n=0){if(this.dimmed)return;const r=Math.max(0,this.getTotalItemCount()-1);if(r<=0)return;this.carouselIdleClean=!1;const{stride:a}=this.getHoneycombConfig();this.remoteDriving=!1,this.pendingRemoteAnchorId=null,this.pendingRemoteScrollRatio=null;const o=this.scrollY*a+this.scrollX;let c=this.scrollX+e,l=this.scrollY+t;const h=l*a+c;if(h<0){if(o<=0&&h<=o){this.velX=0,this.velY=0;return}const d=o>0?o/Math.max(1e-5,o-h):0;c=this.scrollX+e*d,l=this.scrollY+t*d,this.velX=0,this.velY=0}else if(h>r){if(o>=r&&h>=o){this.velX=0,this.velY=0;return}const d=o<r?(r-o)/Math.max(1e-5,h-o):0;c=this.scrollX+e*d,l=this.scrollY+t*d,this.velX=0,this.velY=0}else i!==0&&(this.velX=i),n!==0&&(this.velY=n);this.scrollX=c,this.scrollY=l,this.targetScrollX=c,this.targetScrollY=l,this.normalizeScrollCoords(a),this.maybeEmitScroll()}scrollToAssetIfNeeded(e){const t=this.slotByKey.get(`asset:${e}`);if(t&&t.group.visible&&t.inActiveFov)return;const i=this.findVirtualIndexByAssetId(e);if(i<0)return;const{stride:n,visibleRows:r}=this.getHoneycombConfig(),a=this.getCurrentFocalIndex(),o=Math.max(1,Math.floor(n*Math.max(1,r-1)*.35)),c=i>a?Math.max(a,i-o):Math.min(a,i+o);Math.abs(c-a)<.5||(this.setScrollToLinearIndex(c,!1),this.remoteDriving=!0,this.suppressEmitUntil=performance.now()+120)}resolveHit(e){var r,a;if(!e||this.dimmed)return null;const t=(r=e.userData)==null?void 0:r.vrRole,i=(a=e.userData)==null?void 0:a.slotIndex;if(typeof i!="number")return null;const n=this.slots[i];if(!n||!n.group.visible)return null;if(t==="carousel-heart"&&n.boundKind==="photo"&&n.boundAsset)return{kind:"photo-heart",asset:n.boundAsset,index:n.boundAssetIndex,slotMesh:n.heartMesh};if(t==="carousel-card"){if(n.boundKind==="photo"&&n.boundAsset)return{kind:"photo",asset:n.boundAsset,index:n.boundAssetIndex,slotMesh:n.mediaMesh};if(n.boundKind==="album"&&n.boundAlbum)return{kind:"album",album:n.boundAlbum,slotMesh:n.mediaMesh}}return null}setHoveredObject(e){var r,a;const t=this.resolveHit(e),i=t&&typeof((r=e==null?void 0:e.userData)==null?void 0:r.slotIndex)=="number"?this.slots[e.userData.slotIndex]:null,n=(t==null?void 0:t.kind)==="photo-heart"?i:null;if(this.hoveredHeartSlot!==n){const o=this.hoveredHeartSlot;this.hoveredHeartSlot=n,o&&(o.heartHovered=!1,this.updateSlotHeartBadge(o)),n&&(n.heartHovered=!0,this.updateSlotHeartBadge(n))}if(this.hoveredSlot!==i){this.carouselIdleClean=!1;const o=this.hoveredSlot;if(this.hoveredSlot=i,o){if(o.hovered=!1,o.showingHoverVideo&&o.boundAsset){o.showingHoverVideo=!1,this.textures.detachHoverVideo(o.boundAsset.id);const c=this.textures.peekThumbnail(o.boundAsset.id);Wt(o.mediaMat,(c==null?void 0:c.texture)??null,c?16777215:2236962)}this.updateSlotHeartBadge(o)}if(i&&(i.hovered=!0,this.updateSlotHeartBadge(i),!this.dimmed&&i.boundKind==="photo"&&((a=i.boundAsset)==null?void 0:a.type)==="video")){const c=i.boundAsset;this.textures.attachHoverVideo(c,(l,h)=>{var d;this.hoveredSlot!==i||((d=i.boundAsset)==null?void 0:d.id)!==c.id||this.dimmed||(i.showingHoverVideo=!0,i.aspect=h,this.carouselIdleClean=!1,Wt(i.mediaMat,l,16777215))})}}}clearHover(){this.setHoveredObject(null)}getCardWorldPosition(e,t=.5,i=.5,n=new k){const r=this.slotByKey.get(e);if(!r||!r.group.visible)return null;const a=(t-.5)*r.mediaMesh.scale.x,o=(.5-i)*r.mediaMesh.scale.y;return n.set(a,o,.04),r.group.localToWorld(n),n}updateSlotHeartBadge(e){if(e.boundKind!=="photo"||!e.boundAsset){e.heartMesh.visible=!1;return}const t=e.boundAsset.id,i=vc(t,this.ratings,this.likedSet),n=i>0||this.likedSet.has(t),r=n||e.hovered||e.heartHovered;if(e.heartMesh.visible=r,!r)return;const a=`${n?1:0}:${i}:${e.heartHovered?1:0}`;a!==e.lastHeartSig&&(e.lastHeartSig=a,Wt(e.heartMat,this.getHeartBadgeTexture(n,i,e.heartHovered),16777215))}updateSlotFooterBadge(e){var t,i;if(e.boundKind==="album"&&e.boundAlbum){const n=e.boundAlbum,r=`alb:${n.id}:${n.name}:${n.assetCount}`;if(e.footerMesh.visible=!0,e.footerKind="album",e.footerAspect=384/96,r===e.lastFooterSig&&e.footerMat.map===e.footerTex)return;e.lastFooterSig=r;const{canvas:a,ctx:o,tex:c}=this.ensureSlotFooterTexture(e,384,96),l=a.width,h=a.height;o.clearRect(0,0,l,h);const d=o.createLinearGradient(0,0,0,h);d.addColorStop(0,"rgba(10,10,10,0)"),d.addColorStop(.35,"rgba(10,10,10,0.72)"),d.addColorStop(1,"rgba(10,10,10,0.94)"),o.fillStyle=d,o.fillRect(0,0,l,h),o.fillStyle=S.text,o.font=`600 26px ${S.fontSans}`,o.textAlign="left",o.textBaseline="middle",o.fillText(Yt(o,n.name,l-36),18,h*.46),o.fillStyle=S.textSecondary,o.font=`500 20px ${S.fontMono}`,o.fillText(Dh(n.assetCount),18,h*.78),c.needsUpdate=!0;return}if(e.boundKind==="photo"&&((t=e.boundAsset)==null?void 0:t.type)==="video"){const n=e.boundAsset.duration;if(!(typeof n=="number"&&Number.isFinite(n)&&n>0)){const u="vid:icon";if(e.footerMesh.visible=!0,e.footerKind="pill",e.footerAspect=52/52,u===e.lastFooterSig&&e.footerMat.map===this.sharedVideoIconFooterTex)return;if(e.lastFooterSig=u,!this.sharedVideoIconFooterTex){const M=document.createElement("canvas");M.width=52,M.height=52;const m=M.getContext("2d");m.fillStyle="rgba(10,10,10,0.52)",Ue(m,2,2,48,48,12),m.fill(),m.strokeStyle="rgba(255,255,255,0.12)",m.lineWidth=2,m.stroke(),gr(m,52*.5,52*.5,22,S.text);const p=new Ln(M);Ii(p),p.needsUpdate=!0,this.sharedVideoIconFooterCanvas=M,this.sharedVideoIconFooterTex=p}Wt(e.footerMat,this.sharedVideoIconFooterTex,16777215);return}const a=Nn(Math.max(1,Math.round(n)),"round"),o=`vid:${a}`,c=a.length>5?196:a.length>4?156:140,l=52;if(e.footerMesh.visible=!0,e.footerKind="pill",e.footerAspect=c/l,o===e.lastFooterSig&&e.footerMat.map===e.footerTex)return;e.lastFooterSig=o;const{ctx:h,tex:d}=this.ensureSlotFooterTexture(e,c,l);h.clearRect(0,0,c,l),h.fillStyle="rgba(10,10,10,0.52)",Ue(h,2,2,c-4,l-4,12),h.fill(),h.strokeStyle="rgba(255,255,255,0.12)",h.lineWidth=2,h.stroke(),gr(h,28,l*.5,20,S.text),h.fillStyle=S.text,h.font=`500 22px ${S.fontMono}`,h.textAlign="left",h.textBaseline="middle",h.fillText(a,48,l*.52),d.needsUpdate=!0;return}if(e.boundKind==="photo"&&((i=e.boundAsset)==null?void 0:i.type)==="gif"){if(e.footerMesh.visible=!0,e.footerKind="pill",e.footerAspect=88/48,e.lastFooterSig==="gif"&&e.footerMat.map===this.sharedGifFooterTex)return;if(e.lastFooterSig="gif",!this.sharedGifFooterTex){const o=document.createElement("canvas");o.width=88,o.height=48;const c=o.getContext("2d");c.fillStyle="rgba(10,10,10,0.52)",Ue(c,2,2,84,44,12),c.fill(),c.strokeStyle="rgba(255,255,255,0.12)",c.lineWidth=2,c.stroke(),c.fillStyle=S.text,c.font=`600 21px ${S.fontMono}`,c.textAlign="center",c.textBaseline="middle",c.fillText("GIF",88*.5,48*.52);const l=new Ln(o);Ii(l),l.needsUpdate=!0,this.sharedGifFooterCanvas=o,this.sharedGifFooterTex=l}Wt(e.footerMat,this.sharedGifFooterTex,16777215);return}e.footerKind="none",e.footerMesh.visible=!1}bindAlbumToSlot(e,t,i){const n=t.thumbKey??"",r=e.boundKey!==i,a=e.boundCoverKey!==n;if(e.boundKey=i,e.boundKind="album",e.boundAsset=null,e.boundAssetIndex=-1,e.boundAlbum=t.album,e.boundCoverKey=n,r&&(e.showingHoverVideo=!1,e.aspect=1.2,e.lastHeartSig="",e.lastFooterSig=""),r||a)if(t.coverUrl&&t.thumbKey){const o=this.textures.peekThumbnail(t.thumbKey);if(o)e.aspect=Math.max(.75,Math.min(1.6,o.aspect)),Wt(e.mediaMat,o.texture,16777215);else{Wt(e.mediaMat,null,2039583);const c=i,l=n;this.textures.requestThumbnail(t.thumbKey,t.coverAssetId,t.coverUrl,(h,d)=>{e.boundKey!==c||e.boundCoverKey!==l||(e.aspect=Math.max(.75,Math.min(1.6,d)),this.carouselIdleClean=!1,Wt(e.mediaMat,h,16777215))})}}else Wt(e.mediaMat,null,2039583);this.updateSlotHeartBadge(e),this.updateSlotFooterBadge(e)}bindPhotoToSlot(e,t,i,n){const r=e.boundKey!==n,a=e.boundAsset!==t;if(e.boundKey=n,e.boundKind="photo",e.boundAsset=t,e.boundAssetIndex=i,e.boundAlbum=null,e.boundCoverKey="",r){e.showingHoverVideo=!1,e.aspect=this.textures.getCachedAspect(t.id,t.width,t.height),e.lastHeartSig="",e.lastFooterSig="";const o=this.textures.peekThumbnail(t.id);if(o)e.aspect=o.aspect,Wt(e.mediaMat,o.texture,16777215);else{Wt(e.mediaMat,null,1973790);const c=n;this.textures.requestThumbnail(t.id,t.id,t.thumbUrl,(l,h)=>{e.boundKey!==c||e.showingHoverVideo||(e.aspect=h,this.carouselIdleClean=!1,Wt(e.mediaMat,l,16777215))})}this.updateSlotHeartBadge(e),this.updateSlotFooterBadge(e)}else a&&(this.updateSlotHeartBadge(e),this.updateSlotFooterBadge(e))}bindPlaceholderToSlot(e,t){e.boundKey!==t&&(e.boundKey=t,e.boundKind="placeholder",e.boundAsset=null,e.boundAssetIndex=-1,e.boundAlbum=null,e.boundCoverKey="",e.showingHoverVideo=!1,e.aspect=1.33,e.lastHeartSig="",e.lastFooterSig="",Wt(e.mediaMat,null,1842204),e.heartMesh.visible=!1,e.footerMesh.visible=!1)}maybeEmitScroll(){var c;const e=performance.now();if(e<this.suppressEmitUntil)return;const t=this.getCurrentFocalIndex();if(Math.abs(t-this.lastEmittedIdx)<.08&&e-this.lastEmitAt<120||e-this.lastEmitAt<40)return;this.lastEmitAt=e,this.lastEmittedIdx=t;const i=Math.max(0,this.getTotalItemCount()-1),n=i>0?Math.min(1,Math.max(0,t/i)):0,r=Math.round(n*1e4);if(this.mode==="albums"){this.onEmitScroll("albums",r,n,null,.35);return}const a=Math.round(t),o=Ih(a,this.bucketSpans,this.loadedBuckets,this.flatAssets);this.onEmitScroll("photos",r,n,((c=o.asset)==null?void 0:c.id)??null,.35)}activeThumbKeysChanged(){if(this.activeThumbKeys.size!==this.prevActiveThumbKeys.size)return!0;for(const e of this.activeThumbKeys)if(!this.prevActiveThumbKeys.has(e))return!0;return!1}update(e,t=1.55){const i=Math.min(.05,Math.max(.001,e));this.elapsedTime+=i;const n=this.dimmed?1:0,r=this.dimFactor;this.dimFactor+=(n-this.dimFactor)*Math.min(1,i*9),Math.abs(n-this.dimFactor)<1e-4&&(this.dimFactor=n);const{stride:a,visibleRows:o}=this.getHoneycombConfig(),c=this.scrollX,l=this.scrollY;if(this.remoteDriving){const B=this.targetScrollX-this.scrollX,C=this.targetScrollY-this.scrollY;if(Math.sqrt(B*B+C*C)<.005)this.scrollX=this.targetScrollX,this.scrollY=this.targetScrollY,this.remoteDriving=!1,this.normalizeScrollCoords(a);else{const L=Math.min(1,i*9.5);this.scrollX+=B*L,this.scrollY+=C*L,this.normalizeScrollCoords(a)}}else if(Math.abs(this.velX)>.008||Math.abs(this.velY)>.008){this.scrollBy(this.velX*i,this.velY*i);const B=Math.pow(.05,i);this.velX*=B,this.velY*=B}const h=Math.abs(t-this.lastRenderedEyeHeight)>1e-4;if(this.carouselIdleClean&&!this.layoutSolverForceDirty&&this.options.floatSpeed===0&&!h&&this.scrollX===c&&this.scrollY===l&&this.dimFactor===r&&!this.remoteDriving&&Math.abs(this.velX)<=.008&&Math.abs(this.velY)<=.008)return;this.lastRenderedEyeHeight=t;const d=this.getTotalItemCount(),u=Math.round(this.scrollX),f=Math.round(this.scrollY),g=Math.floor(a/2),M=-Math.floor((o-1)/2),m=M+o-1;this.visibleKeys.clear(),this.activeThumbKeys.clear();const p=this.options.fovDeg*Math.PI/180,y=p*.5,E=Math.min(1.12,Math.max(.55,y*.72)),T=(this.mode==="albums"?.5:.4)*this.options.cardScale,P=this.options.radius+this.dimFactor*.65,R=t+this.options.heightOffset,v=1-this.dimFactor*.78,w=this.elapsedTime*this.options.floatSpeed;let H=p/Math.max(3,a)*this.options.spread,U=E*2/Math.max(2.5,o)*this.options.spread;if(!this.options.allowOverlap){const B=Math.max(1.25,P-.35),C=T*1.42*(1+(this.options.focalBoost-1)*.65),L=T*(1+(this.options.focalBoost-1)*.65);H=Math.max(H,C/B*1.12),U=Math.max(U,L/B*1.15)}let O=0,W=0,q=1/0,I=-1;for(let B=M;B<=m;B++){const C=f+B;for(let L=-g;L<=g&&!(O>=cn);L++){const ie=u+L,ne=C*a+ie;if(ne<0||ne>=d)continue;ne>W&&(W=ne);const K=(ie+C&1)!==0?.48:0,re=(ne>>1&1)!==0?.14:-.14,ve=ie-this.scrollX+re,Te=C-this.scrollY+K,le=this.options.allowOverlap?.25:.11,De=Pn(ne,1)*H*le,Be=Pn(ne,2)*U*le;let be=ve*H+De,Ne=-Te*U+Be;if(Math.abs(be)>y*1.08||Math.abs(Ne)>E*1.12)continue;const qe=Ne*1.15,ye=Math.sqrt(be*be+qe*qe),Ye=Math.min(1.32,Math.max(.65,y*.85)),it=js(Ye,0,ye);if(ye>.08&&ye<Ye){const gt=Math.sin(ye/Ye*Math.PI)*.09*(this.options.focalBoost-1);be+=be/ye*gt,Ne+=Ne/ye*gt*.85}Ne=Math.max(-Rn,Math.min(Rn,Ne));let et,Ke,ft=null,lt=-1,dt=null;if(this.mode==="albums")dt=this.albumEntries[ne],et=`album:${dt.album.id}`,Ke="album",dt.thumbKey&&this.activeThumbKeys.add(dt.thumbKey);else{if(this.bucketSpans.length>0){const gt=Lh(this.bucketSpans,ne),F=gt<this.bucketSpans.length?this.bucketSpans[gt]:void 0;if(F&&ne>=F.start&&ne<F.end){gt<q&&(q=gt),gt>I&&(I=gt);const Ct=this.loadedBuckets[F.bucket];if(Ct){const rt=ne-F.start;ft=Ct[rt]??null,lt=ft?F.loadedFlatStart+rt:-1}}}else ft=this.flatAssets[ne]??null,lt=ft?ne:-1;ft?(et=`asset:${ft.id}`,Ke="photo",this.activeThumbKeys.add(ft.id)):(et=`ph:${ne}`,Ke="placeholder")}if(this.visibleKeys.has(et))continue;this.visibleKeys.add(et);const pt=this.candidatePool[O++];pt.slot=this.slotByKey.get(et)??null,pt.key=et,pt.kind=Ke,pt.virtualIdx=ne,pt.asset=ft,pt.loadedFlatIndex=lt,pt.albumEntry=dt,pt.theta=be,pt.phi=Ne,pt.lensWeight=it}}this.freeSlots.length=0;for(let B=0;B<cn;B++){const C=this.slots[B];C.boundKey!==null&&!this.visibleKeys.has(C.boundKey)&&this.unbindSlot(C),C.boundKey===null&&this.freeSlots.push(C)}let $=this.layoutSolverForceDirty||this.scrollX!==this.lastSolverScrollX||this.scrollY!==this.lastSolverScrollY||Math.abs(this.dimFactor-this.lastSolverDimFactor)>1e-4||O!==this.lastSolverCount,J=!1;for(let B=0;B<O;B++){const C=this.candidatePool[B];let L=C.slot;if(!L){if(L=this.freeSlots.pop()??null,!L)continue;C.slot=L,this.slotByKey.set(C.key,L),$=!0}C.kind==="album"&&C.albumEntry?this.bindAlbumToSlot(L,C.albumEntry,C.key):C.kind==="photo"&&C.asset?this.bindPhotoToSlot(L,C.asset,C.loadedFlatIndex,C.key):this.bindPlaceholderToSlot(L,C.key);const ie=L.hovered&&!this.dimmed?1:0;L.hoverAmount+=(ie-L.hoverAmount)*Math.min(1,i*13),L.hoverAmount<.002&&ie===0&&(L.hoverAmount=0),L.hoverAmount>.998&&ie===1&&(L.hoverAmount=1),L.hoverAmount!==ie&&(J=!0),(C.virtualIdx!==C.prevVirtualIdx||Math.abs(L.aspect-C.prevAspect)>1e-4||Math.abs(L.hoverAmount-C.prevHoverAmount)>1e-4)&&($=!0);const ne=Pn(C.virtualIdx,3)*(this.options.allowOverlap?.42:.16),K=1+Pn(C.virtualIdx,4)*(this.options.allowOverlap?.1:.05),re=C.phi*1.15,ve=Math.sqrt(C.theta*C.theta+re*re),le=(.68+.32*js(y*1.1,.3,ve))*(1+(this.options.focalBoost-1)*C.lensWeight),De=1+.14*L.hoverAmount,Be=Math.max(.45,Math.min(2.4,L.aspect)),be=T*le*De*(1+(K-1)*(1-C.lensWeight*.7))*(Be>1.7?1.7/Be:1),Ne=be*Be,qe=this.options.allowOverlap?1:.45,ye=this.options.floatSpeed>0?(1-C.lensWeight*.55)*qe:0,Ye=Pn(C.virtualIdx,5)*Math.PI*2,it=Pn(C.virtualIdx,6)*Math.PI*2;C.driftX=Math.sin(w*.72+Ye)*.042*ye,C.driftY=Math.cos(w*1.05+it)*.05*ye,C.driftZ=Math.sin(w*.58+Ye*1.3+it)*.042*ye;const et=ne*(1-C.lensWeight*.75),Ke=C.lensWeight*.38+L.hoverAmount*.42;C.rDist=Math.max(1.1,P+et-Ke);const ft=Math.max(1.2,P+et-C.lensWeight*.38),lt=Math.max(.25,Math.cos(C.phi));C.halfAngW=Ne*.53/(ft*lt),C.halfAngH=be*.54/ft,C.cardW=Ne,C.cardH=be}if(!this.options.allowOverlap&&O>1)if($){for(let C=0;C<4;C++){let L=!1;for(let ie=0;ie<O;ie++){const ne=this.candidatePool[ie];for(let K=ie+1;K<O;K++){const re=this.candidatePool[K],ve=re.theta-ne.theta,Te=re.phi-ne.phi,le=ne.halfAngW+re.halfAngW+.014,De=ne.halfAngH+re.halfAngH+.014,Be=le-Math.abs(ve),be=De-Math.abs(Te);if(Be>0&&be>0)if(L=!0,Be<be){const Ne=Be*.52*(ve>=0?1:-1);ne.theta-=Ne,re.theta+=Ne}else{const Ne=be*.52*(Te>=0?1:-1);ne.phi=Math.max(-Rn,Math.min(Rn,ne.phi-Ne)),re.phi=Math.max(-Rn,Math.min(Rn,re.phi+Ne))}}}if(!L)break}for(let C=0;C<O;C++){const L=this.candidatePool[C];L.solvedTheta=L.theta,L.solvedPhi=L.phi,L.prevVirtualIdx=L.virtualIdx,L.prevAspect=L.slot?L.slot.aspect:-1,L.prevHoverAmount=L.slot?L.slot.hoverAmount:-1}}else for(let B=0;B<O;B++){const C=this.candidatePool[B];C.theta=C.solvedTheta,C.phi=C.solvedPhi}else if($)for(let B=0;B<O;B++){const C=this.candidatePool[B];C.solvedTheta=C.theta,C.solvedPhi=C.phi,C.prevVirtualIdx=C.virtualIdx,C.prevAspect=C.slot?C.slot.aspect:-1,C.prevHoverAmount=C.slot?C.slot.hoverAmount:-1}this.layoutSolverForceDirty=!1,this.lastSolverScrollX=this.scrollX,this.lastSolverScrollY=this.scrollY,this.lastSolverDimFactor=this.dimFactor,this.lastSolverCount=O,this.interactables.length=0;let X=0,se=!1;for(let B=0;B<O;B++){const C=this.candidatePool[B],L=C.slot;if(!L)continue;const ie=js(y*1.08,y*.84,Math.abs(C.theta))*js(E*1.12,E*.84,Math.abs(C.phi)),ne=v*Math.max(L.hoverAmount,ie);if(ne<=.01){L.group.visible=!1,L.inActiveFov=!1;continue}L.group.visible=!0;const K=Math.cos(C.phi),re=Math.sin(C.theta)*K*C.rDist+C.driftX,ve=R+Math.sin(C.phi)*C.rDist+C.driftY,Te=-Math.cos(C.theta)*K*C.rDist+C.driftZ;L.group.position.set(re,ve,Te),L.group.rotation.set(C.phi,-C.theta,0,"YXZ"),L.mediaMesh.scale.set(C.cardW,C.cardH,1);const le=.012+.018*L.hoverAmount,De=C.cardW+le,Be=C.cardH+le,be=L.hoverAmount>.08;L.mediaMesh.renderOrder=be?7:1,L.heartMesh.renderOrder=be?8:2,L.footerMesh.renderOrder=be?8:2,L.inActiveFov=Math.abs(C.theta)<=y*.9&&Math.abs(C.phi)<=E*.9;const Ne=ne>.985,qe=ne>.92;if(L.mediaMat.opacity=ne,L.mediaMat.transparent=!Ne,L.mediaMat.depthWrite=qe,this.tmpFrameOffset.set(0,0,-.004).applyQuaternion(L.group.quaternion),this.tmpFramePos.set(re+this.tmpFrameOffset.x,ve+this.tmpFrameOffset.y,Te+this.tmpFrameOffset.z),be&&!se)se=!0,this.promotedFrameMesh.visible=!0,this.promotedFrameMesh.position.copy(this.tmpFramePos),this.promotedFrameMesh.quaternion.copy(L.group.quaternion),this.promotedFrameMesh.scale.set(De,Be,1),this.promotedFrameMat.opacity=ne*.92,this.promotedFrameMat.depthWrite=qe,this.promotedFrameMat.color.setHex(L.hoverAmount>.25?16119285:C.lensWeight>.65?3355443:1579032);else if(X<cn){this.tmpFrameScale.set(De,Be,1),this.tmpFrameMat4.compose(this.tmpFramePos,L.group.quaternion,this.tmpFrameScale),this.frameInstancedMesh.setMatrixAt(X,this.tmpFrameMat4);const ye=L.hoverAmount>.25?.913:C.lensWeight>.65?.033:.009,Ye=X*4;this.frameInstanceColors[Ye]=ye,this.frameInstanceColors[Ye+1]=ye,this.frameInstanceColors[Ye+2]=ye,this.frameInstanceColors[Ye+3]=ne*.92,X++}if(this.interactables.push(L.mediaMesh),L.heartMesh.visible){const ye=Math.max(.085,Math.min(.145,C.cardH*.23));L.heartMesh.scale.set(ye,ye,1),L.heartMesh.position.set(C.cardW*.5-ye*.62,C.cardH*.5-ye*.62,.008),L.heartMat.opacity=ne,this.interactables.push(L.heartMesh)}if(L.footerMesh.visible){if(L.footerKind==="pill"){const ye=L.footerAspect||2.8,Ye=Math.max(.012,Math.min(.024,Math.min(C.cardW,C.cardH)*.055));let it=Math.max(.044,Math.min(.088,C.cardH*.145)),et=it*ye;const Ke=Math.max(.05,C.cardW-Ye*2);et>Ke&&(et=Ke,it=et/ye),L.footerMesh.scale.set(et,it,1),L.footerMesh.position.set(C.cardW*.5-Ye-et*.5,-C.cardH*.5+Ye+it*.5,.007)}else{const ye=Math.max(.08,C.cardH*.25);L.footerMesh.scale.set(C.cardW,ye,1),L.footerMesh.position.set(0,-C.cardH*.5+ye*.5,.006)}L.footerMat.opacity=ne}}if(this.frameInstancedMesh.count=X,this.frameInstancedMesh.visible=X>0,X>0&&(this.frameInstancedMesh.instanceMatrix.needsUpdate=!0,this.frameInstanceColorAttr.needsUpdate=!0),se||(this.promotedFrameMesh.visible=!1),this.carouselIdleClean=!J&&this.dimFactor===n&&!this.remoteDriving&&Math.abs(this.velX)<=.008&&Math.abs(this.velY)<=.008,this.activeThumbKeysChanged()){this.textures.setActiveThumbKeys(this.activeThumbKeys);const B=this.prevActiveThumbKeys;this.prevActiveThumbKeys=this.activeThumbKeys,this.activeThumbKeys=B}if(this.mode==="photos"&&this.bucketSpans.length>0&&I>=q){const B=Math.max(0,q-1),C=Math.min(this.bucketSpans.length-1,I+1);if(B!==this.lastReqMinBucketIdx||C!==this.lastReqMaxBucketIdx||this.bucketSpans!==this.lastReqSpansRef){this.lastReqMinBucketIdx=B,this.lastReqMaxBucketIdx=C,this.lastReqSpansRef=this.bucketSpans,this.orderedBuckets.length=0;for(let L=B;L<=C;L++)this.orderedBuckets.push(this.bucketSpans[L].bucket);this.orderedBuckets.length>0&&this.onRequestBuckets([...this.orderedBuckets])}}this.mode==="photos"&&this.bucketSpans.length===0&&this.hasMore&&!this.loading&&d>0&&W>=d-a*2&&this.lastLoadMoreCount!==d&&(this.lastLoadMoreCount=d,this.onLoadMore())}dispose(){var e;this.clearHover(),this.slotByKey.clear(),this.interactables.length=0;for(const t of this.slots)t.mediaMat.dispose(),t.heartMat.dispose(),t.footerMat.dispose(),(e=t.footerTex)==null||e.dispose(),t.footerCanvas&&(t.footerCanvas.width=0,t.footerCanvas.height=0,t.footerCanvas=null,t.footerCtx=null,t.footerTex=null);for(const t of this.heartTexCache.values()){const i=t.image;t.dispose(),i&&typeof i.width=="number"&&(i.width=0,i.height=0)}this.heartTexCache.clear(),this.sharedGifFooterTex&&(this.sharedGifFooterTex.dispose(),this.sharedGifFooterTex=null),this.sharedGifFooterCanvas&&(this.sharedGifFooterCanvas.width=0,this.sharedGifFooterCanvas.height=0,this.sharedGifFooterCanvas=null),this.sharedVideoIconFooterTex&&(this.sharedVideoIconFooterTex.dispose(),this.sharedVideoIconFooterTex=null),this.sharedVideoIconFooterCanvas&&(this.sharedVideoIconFooterCanvas.width=0,this.sharedVideoIconFooterCanvas.height=0,this.sharedVideoIconFooterCanvas=null),this.frameInstancedMesh.dispose(),this.frameInstancedGeo.dispose(),this.frameInstancedMat.dispose(),this.promotedFrameMat.dispose(),this.planeGeo.dispose(),this.slots=[]}}const vh="gallery-party:vr-options:v2",Qt={fovDeg:{min:70,max:360,step:10},density:{min:1,max:5,step:1},radius:{min:1.8,max:5,step:.1},heightOffset:{min:-1.2,max:1.2,step:.05},spread:{min:.6,max:1.8,step:.05},cardScale:{min:.6,max:1.8,step:.05},focalBoost:{min:1,max:2,step:.05},floatSpeed:{min:0,max:2,step:.1}},_t={density:3,fovDeg:130,radius:2.9,heightOffset:0,spread:1,cardScale:1,focalBoost:1.4,floatSpeed:.55,allowOverlap:!1,freeMove:!1,environment:"obsidian"};function Yn(s){const e=Math.sin(s),t=Math.cos(s);return{fx:-e,fz:-t,rx:t,rz:-e}}function Wi(s,e,t,i){return Number.isFinite(s)?Math.min(t,Math.max(e,s)):i}function vr(s){const e=s??{},t=Qt,i=Wi(e.fovDeg??_t.fovDeg,t.fovDeg.min,t.fovDeg.max,_t.fovDeg);return{density:Math.round(Wi(e.density??_t.density,t.density.min,t.density.max,_t.density)),fovDeg:Math.round(i/t.fovDeg.step)*t.fovDeg.step,radius:Wi(e.radius??_t.radius,t.radius.min,t.radius.max,_t.radius),heightOffset:Wi(e.heightOffset??_t.heightOffset,t.heightOffset.min,t.heightOffset.max,_t.heightOffset),spread:Wi(e.spread??_t.spread,t.spread.min,t.spread.max,_t.spread),cardScale:Wi(e.cardScale??_t.cardScale,t.cardScale.min,t.cardScale.max,_t.cardScale),focalBoost:Wi(e.focalBoost??_t.focalBoost,t.focalBoost.min,t.focalBoost.max,_t.focalBoost),floatSpeed:Wi(e.floatSpeed??_t.floatSpeed,t.floatSpeed.min,t.floatSpeed.max,_t.floatSpeed),allowOverlap:typeof e.allowOverlap=="boolean"?e.allowOverlap:_t.allowOverlap,freeMove:typeof e.freeMove=="boolean"?e.freeMove:_t.freeMove,environment:e.environment==="passthrough"||e.environment==="obsidian"?e.environment:_t.environment}}function sv(){if(typeof window>"u")return{..._t};try{const s=window.localStorage.getItem(vh);return s?vr(JSON.parse(s)):{..._t}}catch{return{..._t}}}function ja(s){if(!(typeof window>"u"))try{window.localStorage.setItem(vh,JSON.stringify(vr(s)))}catch{}}function rv(s="obsidian"){const e={..._t,environment:s};return ja(e),e}const av=2.05,cc=1.38,Cn=400,ov=320;class lv{constructor(e){x(this,"root",new ti);x(this,"interactables",[]);x(this,"textures");x(this,"callbacks");x(this,"videoSync");x(this,"frameMesh");x(this,"frameMat");x(this,"mediaMesh");x(this,"mediaMat");x(this,"topBarPanel");x(this,"controlsPanel");x(this,"prevPanel");x(this,"nextPanel");x(this,"spinnerPanel");x(this,"heartPopPanel");x(this,"currentAsset",null);x(this,"currentIndex",0);x(this,"totalCount",1);x(this,"rating",0);x(this,"muted",!0);x(this,"aspect",1.33);x(this,"openProgress",0);x(this,"userRepositioned",!1);x(this,"fullResAbort",null);x(this,"fullResHandle",null);x(this,"fullResLoading",!1);x(this,"fullResLoadStartedAt",0);x(this,"fullResProgress",null);x(this,"lastSpinnerPct",null);x(this,"adjAbort",null);x(this,"lastPreloadedPrevId",null);x(this,"lastPreloadedNextId",null);x(this,"videoEl",null);x(this,"videoTex",null);x(this,"videoAbort",null);x(this,"videoPaused",!1);x(this,"videoCurrentTime",0);x(this,"videoDuration",0);x(this,"videoBufferedPct",0);x(this,"videoBuffering",!1);x(this,"pendingVideoTapTimer",null);x(this,"zoom",{scale:1,offsetX:0,offsetY:0});x(this,"panningMedia",!1);x(this,"panStartQuad",new $e);x(this,"panStartOffset",{x:0,y:0});x(this,"lastZoomEmitAt",0);x(this,"tmpLocalHit",new k);x(this,"hoveredControlId",null);x(this,"hoveredTopId",null);x(this,"hoveredPrev",!1);x(this,"hoveredNext",!1);x(this,"controlsDirty",!0);x(this,"topBarDirty",!0);x(this,"navDirty",!0);x(this,"lastControlsDrawAt",0);x(this,"heartPopTimer",0);x(this,"heartPopUv",new $e(.5,.5));x(this,"mediaW",1.6);x(this,"mediaH",1.1);x(this,"indeterminateSpinnerDrawn",!1);this.textures=e.textures,this.callbacks=e.callbacks,this.root.name="vr-fullscreen-stage",this.root.visible=!1,this.videoSync=new zh({onSync:t=>this.callbacks.onVideoSync(t),onStateChange:t=>{this.videoCurrentTime=t.currentTime,this.videoDuration=t.duration,this.videoPaused=t.paused,this.videoBuffering=t.buffering,this.videoBufferedPct=t.bufferedPct,this.controlsDirty=!0},onMetadata:(t,i)=>{var n;((n=this.currentAsset)==null?void 0:n.id)===i&&t.videoWidth>0&&t.videoHeight>0&&(this.aspect=Dn(i,t.videoWidth,t.videoHeight),this.updateStageLayout())}}),this.frameMat=new Kt({color:1118481,transparent:!0,opacity:.94,side:St}),this.frameMesh=new yt(new si(1,1),this.frameMat),this.frameMesh.position.z=-.008,this.root.add(this.frameMesh),this.mediaMat=new Kt({color:1710618,transparent:!0,opacity:1,side:St}),this.mediaMesh=new yt(new si(1,1),this.mediaMat),this.mediaMesh.name="vr-fullscreen-media",this.mediaMesh.userData={vrRole:"fs-media",vrGrabbableId:"fullscreen",vrDoubleClickable:!0},this.root.add(this.mediaMesh),this.topBarPanel=new Vt({pixelWidth:960,pixelHeight:96,worldWidth:1.5,worldHeight:.15,name:"vr-fullscreen-topbar",renderOrder:20,depthTest:!1}),this.topBarPanel.mesh.userData={vrRole:"fs-topbar",vrGrabbableId:"fullscreen"},this.root.add(this.topBarPanel.mesh),this.controlsPanel=new Vt({pixelWidth:1024,pixelHeight:200,worldWidth:1.6,worldHeight:.3125,name:"vr-fullscreen-controls",renderOrder:20,depthTest:!1}),this.controlsPanel.mesh.userData={vrRole:"fs-controls",vrGrabbableId:"fullscreen"},this.root.add(this.controlsPanel.mesh),this.prevPanel=new Vt({pixelWidth:112,pixelHeight:112,worldWidth:.17,worldHeight:.17,name:"vr-fullscreen-prev",renderOrder:20,depthTest:!1}),this.prevPanel.mesh.userData={vrRole:"fs-prev"},this.root.add(this.prevPanel.mesh),this.nextPanel=new Vt({pixelWidth:112,pixelHeight:112,worldWidth:.17,worldHeight:.17,name:"vr-fullscreen-next",renderOrder:20,depthTest:!1}),this.nextPanel.mesh.userData={vrRole:"fs-next"},this.root.add(this.nextPanel.mesh),this.spinnerPanel=new Vt({pixelWidth:160,pixelHeight:160,worldWidth:.24,worldHeight:.24,name:"vr-fullscreen-spinner",renderOrder:22,depthTest:!1}),this.spinnerPanel.mesh.position.z=.025,this.spinnerPanel.mesh.visible=!1,this.root.add(this.spinnerPanel.mesh),this.heartPopPanel=new Vt({pixelWidth:192,pixelHeight:192,worldWidth:.28,worldHeight:.28,name:"vr-fullscreen-heartpop",renderOrder:24,depthTest:!1}),this.heartPopPanel.mesh.visible=!1,this.drawHeartPop(),this.root.add(this.heartPopPanel.mesh),this.interactables.push(this.mediaMesh,this.topBarPanel.mesh,this.controlsPanel.mesh,this.prevPanel.mesh,this.nextPanel.mesh)}drawHeartPop(){const e=this.heartPopPanel.beginDraw();wo(e,96,100,118,!0,S.heart),this.heartPopPanel.endDraw()}clearPendingVideoTap(){this.pendingVideoTapTimer!==null&&(clearTimeout(this.pendingVideoTapTimer),this.pendingVideoTapTimer=null)}isActive(){return!!this.currentAsset}getCurrentAsset(){return this.currentAsset}markRepositioned(){this.userRepositioned=!0}positionInFrontOfViewer(e,t,i=!1){if(this.userRepositioned&&!i)return;this.userRepositioned=!1;const n=1.65,{fx:r,fz:a}=Yn(t);this.root.position.set(e.x+r*n,e.y-.04,e.z+a*n),this.root.rotation.set(0,t,0),this.root.scale.setScalar(1)}getMediaWorldPosition(e,t,i=new k){if(!this.currentAsset||!this.root.visible)return null;const n=(e-.5)*this.mediaW,r=(.5-t)*this.mediaH;return i.set(n,r,.045),this.root.localToWorld(i),i}getMediaQuadCoords(e){return this.mediaMesh.worldToLocal(this.tmpLocalHit.copy(e.point)),{qx:Math.max(0,Math.min(1,this.tmpLocalHit.x+.5)),qy:Math.max(0,Math.min(1,this.tmpLocalHit.y+.5))}}updateSnapshot(e,t,i){var l,h,d;const n=e.selectedAsset,r=((l=this.currentAsset)==null?void 0:l.id)??null,a=(n==null?void 0:n.id)??null,o=this.currentIndex!==e.selectedIndex||this.totalCount!==e.totalDisplayed;this.currentIndex=Math.max(0,e.selectedIndex),this.totalCount=Math.max(1,e.totalDisplayed);const c=n?vc(n.id,e.ratings,e.likedSet):0;if(c!==this.rating&&(this.rating=c,this.controlsDirty=!0),e.videoMuted!==this.muted&&(this.muted=e.videoMuted,this.videoEl&&(this.videoEl.muted=this.muted),this.controlsDirty=!0),!this.panningMedia&&(Math.abs(e.syncedZoom.scale-this.zoom.scale)>.005||Math.abs(e.syncedZoom.offsetX-this.zoom.offsetX)>.002||Math.abs(e.syncedZoom.offsetY-this.zoom.offsetY)>.002)&&(this.zoom={...e.syncedZoom},this.applyZoomToMediaUvs(),this.controlsDirty=!0),r!==a){if(this.currentAsset=n,!n){this.teardownActiveMedia(!0),this.root.visible=!1,this.openProgress=0,this.userRepositioned=!1;return}r||(this.openProgress=0,this.userRepositioned=!1,this.positionInFrontOfViewer(t,i,!0)),this.root.visible=!0,this.loadMediaForAsset(n),this.topBarDirty=!0,this.controlsDirty=!0,this.navDirty=!0}else o&&(this.topBarDirty=!0,this.navDirty=!0);if(n){const u=((h=e.prevAsset)==null?void 0:h.id)??null,f=((d=e.nextAsset)==null?void 0:d.id)??null;(u!==this.lastPreloadedPrevId||f!==this.lastPreloadedNextId)&&(this.lastPreloadedPrevId=u,this.lastPreloadedNextId=f,this.preloadAdjacent(e.prevAsset,e.nextAsset))}e.remoteSyncedVideo&&n&&n.type==="video"&&e.remoteSyncedVideo.assetId===n.id&&this.videoSync.applyRemoteState(e.remoteSyncedVideo)}teardownActiveMedia(e=!0){var t,i,n;this.clearPendingVideoTap(),(t=this.fullResAbort)==null||t.abort(),this.fullResAbort=null,(i=this.fullResHandle)==null||i.dispose(),this.fullResHandle=null,this.fullResLoading=!1,this.fullResProgress=null,this.lastSpinnerPct=null,e&&((n=this.adjAbort)==null||n.abort(),this.adjAbort=null,this.lastPreloadedPrevId=null,this.lastPreloadedNextId=null),this.teardownVideo(),this.mediaMat.map=null,this.mediaMat.needsUpdate=!0,this.spinnerPanel.mesh.visible=!1}teardownVideo(){var e;(e=this.videoAbort)==null||e.abort(),this.videoAbort=null,this.videoSync.detach(!0),this.videoBuffering=!1,this.videoCurrentTime=0,this.videoDuration=0,this.videoBufferedPct=0,this.videoPaused=!1,this.videoTex&&(this.videoTex.dispose(),this.videoTex=null)}loadMediaForAsset(e){const t=this.adjAbort;this.adjAbort=null,this.lastPreloadedPrevId=null,this.lastPreloadedNextId=null,this.teardownActiveMedia(!1),this.zoom={scale:1,offsetX:0,offsetY:0},this.applyZoomToMediaUvs(),this.aspect=this.textures.getCachedAspect(e.id,e.width,e.height),this.updateStageLayout();const i=this.textures.peekThumbnail(e.id);if(i?(this.aspect=i.aspect,this.mediaMat.map=i.texture,this.mediaMat.color.setHex(16777215),this.mediaMat.needsUpdate=!0,this.updateStageLayout()):(this.mediaMat.map=null,this.mediaMat.color.setHex(1776411),this.mediaMat.needsUpdate=!0),e.type==="video"){t==null||t.abort(),this.startVideoPlayback(e);return}const n=new AbortController;this.fullResAbort=n,this.fullResLoading=!0,this.fullResLoadStartedAt=performance.now(),this.fullResProgress=null,this.lastSpinnerPct=null,this.spinnerPanel.mesh.visible=!1;const r=this.textures.loadFullscreenImage(e,n.signal,a=>{n.signal.aborted||this.fullResAbort!==n||!this.fullResLoading||(this.fullResProgress=a!==null?Math.min(99,a):null)});t==null||t.abort(),r.then(a=>{if(n.signal.aborted||this.fullResAbort!==n){a==null||a.dispose();return}a&&(this.fullResHandle=a,this.aspect=a.aspect,this.mediaMat.map=a.texture,this.mediaMat.color.setHex(16777215),this.mediaMat.needsUpdate=!0,this.applyZoomToMediaUvs(),this.updateStageLayout())}).catch(()=>{}).finally(()=>{this.fullResAbort===n&&(this.fullResAbort=null,this.fullResLoading=!1,this.fullResProgress=null,this.lastSpinnerPct=null,this.spinnerPanel.mesh.visible=!1)})}startVideoPlayback(e){const t=new AbortController;if(this.videoAbort=t,this.lastSpinnerPct=null,!this.videoEl){const a=document.createElement("video");a.playsInline=!0,a.loop=!0,a.crossOrigin="anonymous",a.preload="auto",this.videoEl=a}const i=this.videoEl;i.muted=this.muted;const n=new pr(i);Ii(n),this.videoTex=n;const r=()=>{var a;t.signal.aborted||((a=this.currentAsset)==null?void 0:a.id)!==e.id||this.videoTex!==n||i.readyState<2||(i.removeEventListener("loadeddata",r),i.removeEventListener("canplay",r),this.mediaMat.map=n,this.mediaMat.color.setHex(16777215),this.mediaMat.needsUpdate=!0,this.applyZoomToMediaUvs())};i.addEventListener("loadeddata",r,{signal:t.signal}),i.addEventListener("canplay",r,{signal:t.signal}),this.videoSync.attach(i,e.id,e.duration||0),i.src=e.mediaUrl,i.load(),this.videoSync.requestAutoplay()}preloadAdjacent(e,t){var n;(n=this.adjAbort)==null||n.abort();const i=new AbortController;this.adjAbort=i,this.textures.preloadAdjacentAsset(e,i.signal),this.textures.preloadAdjacentAsset(t,i.signal)}updateStageLayout(){const e=Math.max(.4,Math.min(2.6,this.aspect));let t=av,i=t/e;i>cc&&(i=cc,t=i*e),this.mediaW=t,this.mediaH=i,this.mediaMesh.scale.set(t,i,1),this.frameMesh.scale.set(t+.04,i+.04,1),this.topBarPanel.mesh.position.set(0,i*.5+.115,.01),this.controlsPanel.mesh.position.set(0,-i*.5-.19,.012),this.prevPanel.mesh.position.set(-t*.5-.15,0,.012),this.nextPanel.mesh.position.set(t*.5+.15,0,.012)}applyZoomToMediaUvs(){const e=this.mediaMesh.geometry.getAttribute("uv");if(!e)return;const t=Math.max(1,Math.min(5,this.zoom.scale)),i=1/t,n=(1-i)*.5,r=Math.max(-n,Math.min(n,this.zoom.offsetX/(t*Cn))),a=Math.max(-n,Math.min(n,this.zoom.offsetY/(t*Cn))),o=Math.max(0,Math.min(1-i,(1-i)*.5-r)),c=Math.max(0,Math.min(1-i,(1-i)*.5+a)),l=o+i,h=c+i;e.setXY(0,o,h),e.setXY(1,l,h),e.setXY(2,o,c),e.setXY(3,l,c),e.needsUpdate=!0}adjustZoom(e){this.currentAsset&&this.setZoom(this.zoom.scale+e)}setZoom(e){const t=Math.max(1,Math.min(5,Math.round(e*20)/20));if(t<=1.01)this.zoom={scale:1,offsetX:0,offsetY:0};else{const i=(t-1)*Cn*.5;this.zoom={scale:t,offsetX:Math.max(-i,Math.min(i,this.zoom.offsetX)),offsetY:Math.max(-i,Math.min(i,this.zoom.offsetY))}}this.applyZoomToMediaUvs(),this.controlsDirty=!0,this.callbacks.onZoomChange({...this.zoom})}isTriggerGrabHit(e){if(e.object===this.topBarPanel.mesh){if(!e.uv)return!0;const t=this.topBarPanel.hitTestUv(e.uv);return(t==null?void 0:t.region.id)!=="close"}return!1}handleHover(e){var o,c,l;const t=(o=e==null?void 0:e.object.userData)==null?void 0:o.vrRole;let i=null,n=null,r=!1,a=!1;t==="fs-controls"&&(e!=null&&e.uv)?i=((c=this.controlsPanel.hitTestUv(e.uv))==null?void 0:c.region.id)??null:t==="fs-topbar"&&(e!=null&&e.uv)?n=((l=this.topBarPanel.hitTestUv(e.uv))==null?void 0:l.region.id)??null:t==="fs-prev"?r=!0:t==="fs-next"&&(a=!0),i!==this.hoveredControlId&&(this.hoveredControlId=i,this.controlsDirty=!0),n!==this.hoveredTopId&&(this.hoveredTopId=n,this.topBarDirty=!0),(r!==this.hoveredPrev||a!==this.hoveredNext)&&(this.hoveredPrev=r,this.hoveredNext=a,this.navDirty=!0)}handlePointerDown(e){var i;if(!e||!this.currentAsset)return!1;const t=(i=e.object.userData)==null?void 0:i.vrRole;if(t==="fs-controls"&&e.uv){const n=this.controlsPanel.hitTestUv(e.uv);if((n==null?void 0:n.region.id)==="seekbar"&&this.currentAsset.type==="video"){const r=this.getEffectiveVideoDuration();return r>0&&this.videoSync.previewSeek(n.rx*r),!0}return!!n}if(t==="fs-media"&&this.zoom.scale>1.02){const n=this.getMediaQuadCoords(e);return this.panningMedia=!0,this.panStartQuad.set(n.qx,n.qy),this.panStartOffset={x:this.zoom.offsetX,y:this.zoom.offsetY},!0}return t==="fs-topbar"||t==="fs-prev"||t==="fs-next"}handlePointerMove(e){if(this.videoSync.isCurrentlySeeking()&&(e==null?void 0:e.object)===this.controlsPanel.mesh&&e.uv){const t=this.controlsPanel.hitTestUv(e.uv);if((t==null?void 0:t.region.id)==="seekbar"){const i=this.getEffectiveVideoDuration();i>0&&this.videoSync.previewSeek(t.rx*i)}return}if(this.panningMedia&&(e==null?void 0:e.object)===this.mediaMesh){const t=this.getMediaQuadCoords(e),i=t.qx-this.panStartQuad.x,n=t.qy-this.panStartQuad.y,r=(this.zoom.scale-1)*Cn*.5;this.zoom={scale:this.zoom.scale,offsetX:Math.max(-r,Math.min(r,this.panStartOffset.x+i*Cn)),offsetY:Math.max(-r,Math.min(r,this.panStartOffset.y-n*Cn))},this.applyZoomToMediaUvs();const a=performance.now();a-this.lastZoomEmitAt>45&&(this.lastZoomEmitAt=a,this.callbacks.onZoomChange({...this.zoom}))}}handlePointerUp(e){if(this.videoSync.isCurrentlySeeking()){let t=this.videoCurrentTime;if((e==null?void 0:e.object)===this.controlsPanel.mesh&&e.uv){const i=this.controlsPanel.hitTestUv(e.uv);if((i==null?void 0:i.region.id)==="seekbar"){const n=this.getEffectiveVideoDuration();n>0&&(t=i.rx*n)}}this.videoSync.setSeeking(!1),this.videoSync.seekTo(t,!0)}this.panningMedia&&(this.panningMedia=!1,this.callbacks.onZoomChange({...this.zoom}))}handleClick(e){var i;if(!this.currentAsset)return!1;if(!e)return this.callbacks.onCloseFullscreen(),!0;const t=(i=e.object.userData)==null?void 0:i.vrRole;if(t==="fs-prev")return this.currentIndex>0&&this.callbacks.onPrevFullscreen(),!0;if(t==="fs-next")return this.currentIndex<this.totalCount-1&&this.callbacks.onNextFullscreen(),!0;if(t==="fs-topbar"&&e.uv){const n=this.topBarPanel.hitTestUv(e.uv);return(n==null?void 0:n.region.id)==="close"&&this.callbacks.onCloseFullscreen(),!0}if(t==="fs-controls"&&e.uv){const n=this.controlsPanel.hitTestUv(e.uv);if(!n)return!0;const r=n.region.id;if(r.startsWith("star:")){const a=Number.parseInt(r.slice(5),10),o=a===this.rating?0:a,c=o>0?sa(`media:${this.currentAsset.id}`,{x:50,y:50,rx:.5,ry:.5}):void 0;return this.callbacks.onSetRating(this.currentAsset,o,c),o>0&&this.triggerHeartPop(.5,.5),!0}return r==="playpause"?(this.clearPendingVideoTap(),this.videoSync.togglePlay(),!0):r==="mute"?(this.callbacks.onToggleMute(),!0):r==="seekbar"?!0:r==="zoom-out"?(this.setZoom(this.zoom.scale-.5),!0):r==="zoom-reset"?(this.setZoom(1),!0):(r==="zoom-in"&&this.setZoom(this.zoom.scale+.5),!0)}if(t==="fs-media"){if(this.currentAsset.type==="video"){this.clearPendingVideoTap();const n=this.currentAsset.id;this.pendingVideoTapTimer=setTimeout(()=>{var r;this.pendingVideoTapTimer=null,((r=this.currentAsset)==null?void 0:r.id)===n&&this.currentAsset.type==="video"&&this.videoSync.togglePlay()},ov)}return!0}return!1}handleDoubleClick(e){if(!this.currentAsset||(e==null?void 0:e.object)!==this.mediaMesh)return!1;this.clearPendingVideoTap();const t=this.getMediaQuadCoords(e),i=t.qx,n=1-t.qy,r=sa(`media:${this.currentAsset.id}`,{x:i*100,y:n*100,rx:i,ry:n});return this.callbacks.onSetRating(this.currentAsset,5,r),this.triggerHeartPop(i,n),!0}getEffectiveVideoDuration(){if(this.videoDuration>0)return this.videoDuration;const e=this.videoEl;return e&&Number.isFinite(e.duration)&&e.duration>0?e.duration:0}triggerHeartPop(e,t){this.heartPopUv.set(e,t),this.heartPopTimer=.72,this.heartPopPanel.mesh.visible=!0}redrawTopBar(){if(!this.currentAsset)return;const e=this.topBarPanel.beginDraw(),t=this.topBarPanel.pixelWidth,i=this.topBarPanel.pixelHeight;e.fillStyle="rgba(10, 10, 10, 0.88)",Ue(e,4,4,t-8,i-8,22),e.fill(),e.strokeStyle=S.border,e.lineWidth=2,e.stroke(),e.fillStyle="rgba(255,255,255,0.22)",Ue(e,t*.5-38,12,76,6,3),e.fill(),e.fillStyle=S.textMuted,e.font=`500 22px ${S.fontMono}`,e.textAlign="left",e.textBaseline="middle";const n=`${this.currentIndex+1} / ${this.totalCount}`;e.fillText(n,28,i*.56);const r=e.measureText(n).width;e.fillStyle=S.text,e.font=`500 24px ${S.fontSans}`,e.fillText(Yt(e,this.currentAsset.fileName,t-r-150),44+r,i*.56);const a=t-78,o=18,c=60;e.fillStyle=this.hoveredTopId==="close"?S.surfaceHover:S.surface,Ue(e,a,o,c,c,16),e.fill(),e.strokeStyle=S.border,e.lineWidth=2,e.stroke(),ds(e,a+c*.5,o+c*.5,28,S.text),this.topBarPanel.addRegion({id:"close",x:a,y:o,w:c,h:c,kind:"button"}),this.topBarPanel.endDraw(),this.topBarDirty=!1}redrawControls(){if(!this.currentAsset)return;const e=this.currentAsset.type==="video",t=this.controlsPanel.beginDraw(),i=this.controlsPanel.pixelWidth,n=this.controlsPanel.pixelHeight,r=e?6:92,a=n-r-6;if(t.fillStyle="rgba(10, 10, 10, 0.88)",Ue(t,4,r,i-8,a,24),t.fill(),t.strokeStyle=S.border,t.lineWidth=2,t.stroke(),e){t.fillStyle=this.hoveredControlId==="playpause"?S.surfaceHover:S.surface,Ue(t,24,22,62,62,14),t.fill(),this.videoPaused?gr(t,24+62*.52,22+62*.5,28,S.text):mh(t,24+62*.5,22+62*.5,28,S.text),this.controlsPanel.addRegion({id:"playpause",x:24,y:22,w:62,h:62,kind:"button"}),t.fillStyle=S.text,t.font=`500 22px ${S.fontMono}`,t.textAlign="left",t.textBaseline="middle";const m=Nn(this.videoCurrentTime,"floor");t.fillText(m,102,22+62*.5);const p=i-86;t.fillStyle=this.hoveredControlId==="mute"?S.surfaceHover:S.surface,Ue(t,p,22,62,62,14),t.fill(),gh(t,p+62*.5,22+62*.5,30,this.muted,S.text),this.controlsPanel.addRegion({id:"mute",x:p,y:22,w:62,h:62,kind:"button"}),t.fillStyle=S.textSecondary,t.textAlign="right";const y=Nn(this.videoDuration,"floor");t.fillText(y,p-18,22+62*.5);const E=190,T=p-108-E,P=22+62*.5,R=10;t.fillStyle="rgba(255,255,255,0.18)",Ue(t,E,P-R*.5,T,R,5),t.fill();const v=T*(this.videoBufferedPct/100);v>2&&(t.fillStyle="rgba(255,255,255,0.38)",Ue(t,E,P-R*.5,v,R,5),t.fill());const w=this.videoDuration>0?Math.min(1,Math.max(0,this.videoCurrentTime/this.videoDuration)):0,H=T*w;H>2&&(t.fillStyle=S.text,Ue(t,E,P-R*.5,H,R,5),t.fill()),t.fillStyle=S.text,t.beginPath(),t.arc(E+H,P,this.videoSync.isCurrentlySeeking()||this.hoveredControlId==="seekbar"?14:11,0,Math.PI*2),t.fill(),this.controlsPanel.addRegion({id:"seekbar",x:E-8,y:22,w:T+16,h:62,kind:"slider"})}const o=112,c=66;for(let f=1;f<=5;f++){const g=24+(f-1)*62,M=`star:${f}`,m=f<=this.rating,p=this.hoveredControlId===M;t.fillStyle=p?S.surfaceHover:"transparent",Ue(t,g,o,56,c,14),t.fill(),ph(t,g+28,o+c*.5,34,m,m?S.star:p?S.text:"rgba(255,255,255,0.4)"),this.controlsPanel.addRegion({id:M,x:g,y:o,w:56,h:c,kind:"button"})}this.rating>0&&(t.fillStyle=S.star,t.font=`600 22px ${S.fontMono}`,t.textAlign="left",t.textBaseline="middle",t.fillText(`${this.rating}/5`,346,o+c*.5));const l=i-86,h=l-116,d=h-70,u=(f,g,M,m,p=!1)=>{t.fillStyle=!p&&this.hoveredControlId===f?S.surfaceHover:S.surface,Ue(t,g,o+4,M,c-8,14),t.fill(),t.strokeStyle=S.border,t.lineWidth=1.5,t.stroke(),t.fillStyle=p?"rgba(255,255,255,0.28)":S.text,t.font=`500 24px ${S.fontMono}`,t.textAlign="center",t.textBaseline="middle",t.fillText(m,g+M*.5,o+c*.5),this.controlsPanel.addRegion({id:f,x:g,y:o,w:M,h:c,kind:"button"})};u("zoom-out",d,62,"−",this.zoom.scale<=1.01),u("zoom-reset",h,108,`${Math.round(this.zoom.scale*100)}%`),u("zoom-in",l,62,"+",this.zoom.scale>=4.99),this.controlsPanel.endDraw(),this.controlsDirty=!1,this.lastControlsDrawAt=performance.now()}redrawNavButtons(){const e=(t,i,n,r)=>{const a=t.beginDraw();a.fillStyle=n?"rgba(15,15,15,0.35)":r?"rgba(42,42,42,0.95)":"rgba(18,18,18,0.86)",Ue(a,8,8,96,96,26),a.fill(),a.strokeStyle=r&&!n?S.borderStrong:S.border,a.lineWidth=2,a.stroke(),Qa(a,56,56,40,i,n?"rgba(255,255,255,0.2)":S.text),t.endDraw()};e(this.prevPanel,"left",this.currentIndex<=0,this.hoveredPrev),e(this.nextPanel,"right",this.currentIndex>=this.totalCount-1,this.hoveredNext),this.navDirty=!1}redrawSpinner(e){const t=this.fullResProgress!==null&&!this.videoBuffering;if(t){const o=Math.max(0,Math.min(100,Math.round(this.fullResProgress)));if(this.spinnerPanel.mesh.rotation.z=0,o===this.lastSpinnerPct)return;this.lastSpinnerPct=o,this.indeterminateSpinnerDrawn=!1}else{if(this.lastSpinnerPct=null,this.spinnerPanel.mesh.rotation.z=-e*5,this.indeterminateSpinnerDrawn)return;this.indeterminateSpinnerDrawn=!0}const i=this.spinnerPanel.beginDraw(),n=80,r=80,a=46;if(i.fillStyle="rgba(10,10,10,0.65)",i.beginPath(),i.arc(n,r,62,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(255,255,255,0.22)",i.lineWidth=6,i.beginPath(),i.arc(n,r,a,0,Math.PI*2),i.stroke(),i.strokeStyle="#ffffff",i.lineWidth=6,i.lineCap="round",i.beginPath(),t&&this.lastSpinnerPct!==null){const o=this.lastSpinnerPct;i.arc(n,r,a,-Math.PI/2,-Math.PI/2+o/100*Math.PI*2),i.stroke(),i.fillStyle="#ffffff",i.font=`600 24px ${S.fontMono}`,i.textAlign="center",i.textBaseline="middle",i.fillText(`${o}%`,n,r)}else i.arc(n,r,a,0,Math.PI*1.25),i.stroke();this.spinnerPanel.endDraw()}update(e,t,i=performance.now()){if(!this.currentAsset||!this.root.visible)return;const n=Math.min(.05,e);if(this.openProgress<1){this.openProgress=Math.min(1,this.openProgress+n*6.5);const a=1-Math.pow(1-this.openProgress,3);this.userRepositioned||this.root.scale.setScalar(.84+.16*a)}this.topBarDirty&&this.redrawTopBar(),this.controlsDirty&&this.redrawControls(),this.navDirty&&this.redrawNavButtons();const r=this.currentAsset.type==="video"&&this.videoBuffering||this.currentAsset.type!=="video"&&this.fullResLoading&&i-this.fullResLoadStartedAt>180;if(this.spinnerPanel.mesh.visible=r,r?this.redrawSpinner(t):this.lastSpinnerPct=null,this.heartPopTimer>0){this.heartPopTimer=Math.max(0,this.heartPopTimer-n);const a=1-this.heartPopTimer/.72,o=a<.3?.4+a/.3*.85:1.25-(a-.3)*.35;this.heartPopPanel.mesh.scale.setScalar(o),this.heartPopPanel.material.opacity=a>.6?Math.max(0,(1-a)/.4):1,this.heartPopPanel.mesh.position.set((this.heartPopUv.x-.5)*this.mediaW,(.5-this.heartPopUv.y)*this.mediaH+a*.08,.06),this.heartPopTimer<=0&&(this.heartPopPanel.mesh.visible=!1)}}dispose(){this.teardownActiveMedia(!0),this.videoSync.dispose(),this.videoEl=null,this.frameMesh.geometry.dispose(),this.frameMat.dispose(),this.mediaMesh.geometry.dispose(),this.mediaMat.dispose(),this.topBarPanel.dispose(),this.controlsPanel.dispose(),this.prevPanel.dispose(),this.nextPanel.dispose(),this.spinnerPanel.dispose(),this.heartPopPanel.dispose()}}const hc=420,dc=320,uc=.22,cv=.032,hv=3e3,dv=5e3,uv=.015*.015,fv=Math.cos(2.5*Math.PI/180),pv=.045*.045,mv=Math.cos(8*Math.PI/180);class gv{constructor(e){x(this,"rig",new ti);x(this,"camera");x(this,"renderer");x(this,"domEl");x(this,"callbacks");x(this,"options");x(this,"raycaster",new tf);x(this,"xrPointers",[]);x(this,"sharedRayGeo",null);x(this,"sharedDotGeo",null);x(this,"visibleTargets",[]);x(this,"lastXrHoverPointerId","xr-0");x(this,"previewYaw",0);x(this,"previewPitch",0);x(this,"previewDraggingMode","none");x(this,"previewPointerId",null);x(this,"previewDownX",0);x(this,"previewDownY",0);x(this,"previewLastX",0);x(this,"previewLastY",0);x(this,"previewMoved",!1);x(this,"previewLongPressTimer",null);x(this,"previewLongPressFired",!1);x(this,"previewLastClickAt",0);x(this,"previewLastClickObj",null);x(this,"previewDownHit",null);x(this,"previewGrab",null);x(this,"previewLastHit",null);x(this,"pendingHoverClientX",0);x(this,"pendingHoverClientY",0);x(this,"hasPendingHover",!1);x(this,"cachedDomRect",null);x(this,"activeTouches",new Map);x(this,"lastPinchDist",0);x(this,"twoHandScaleState",null);x(this,"tmpMatrix",new We);x(this,"tmpOrigin",new k);x(this,"tmpDir",new k);x(this,"tmpForward",new k);x(this,"tmpRight",new k);x(this,"tmpQuat",new ui);x(this,"tmpQuat2",new ui);x(this,"tmpQuat3",new ui);x(this,"tmpVec",new k);x(this,"tmpVec2",new k);x(this,"tmpNdc",new $e);x(this,"tmpRaycastHits",[]);x(this,"tmpRayAngles",{yaw:0,pitch:0});x(this,"tmpViewerPose",{position:new k,yaw:0});x(this,"lastEmittedXrHoverObj",null);x(this,"lastEmittedXrHoverPtr","");x(this,"lastEmittedXrHoverUvX",-1);x(this,"lastEmittedXrHoverUvY",-1);x(this,"hasPendingUiDragMove",!1);x(this,"pendingUiDragClientX",0);x(this,"pendingUiDragClientY",0);x(this,"handleDomResize",()=>{this.cachedDomRect=null});x(this,"handleDomPointerDown",e=>{var i,n,r,a,o;if(this.renderer.xr.isPresenting||e.pointerType==="mouse"&&e.button!==0&&e.button!==2)return;try{(n=(i=this.domEl).setPointerCapture)==null||n.call(i,e.pointerId)}catch{}if(e.pointerType==="touch"&&(this.activeTouches.set(e.pointerId,{x:e.clientX,y:e.clientY}),this.activeTouches.size>=2)){if(this.activeTouches.size===2){const c=this.activeTouches.values(),l=c.next().value,h=c.next().value;this.lastPinchDist=Math.hypot(h.x-l.x,h.y-l.y)}this.previewGrab&&((a=(r=this.previewGrab.target).onGrabEnd)==null||a.call(r),this.previewGrab=null),this.previewPointerId=null,this.previewDraggingMode="none",this.previewMoved=!0,this.previewDownHit=null,this.clearPreviewLongPress();return}this.previewPointerId=e.pointerId,this.previewDownX=e.clientX,this.previewDownY=e.clientY,this.previewLastX=e.clientX,this.previewLastY=e.clientY,this.previewMoved=!1,this.previewLongPressFired=!1;const t=this.raycastPreviewClient(e.clientX,e.clientY,!0);if(this.previewDownHit=t,this.previewLastHit=t,this.hasPendingHover=!1,t&&(e.button===2||this.callbacks.shouldTriggerGrab(t))){const c=this.callbacks.getGrabbableForObject(t.object);if(c){const l=this.camera.getWorldDirection(this.tmpForward),h=new Pi().setFromNormalAndCoplanarPoint(l,t.point),d=c.object.getWorldPosition(new k);this.previewGrab={target:c,plane:h,offset:d.sub(t.point)},this.previewDraggingMode="grab",(o=c.onGrabStart)==null||o.call(c);return}}t?(this.previewDraggingMode="ui",this.callbacks.onPointerDown(t,"preview"),this.clearPreviewLongPress(),this.previewLongPressTimer=setTimeout(()=>{this.previewLongPressTimer=null,!this.previewMoved&&this.previewPointerId===e.pointerId&&(this.previewLongPressFired=!0,this.callbacks.onLongPress(this.previewDownHit,"preview"))},hc)):this.previewDraggingMode=e.shiftKey?"scroll":"orbit"});x(this,"handleDomPointerMove",e=>{var n,r,a,o;if(this.renderer.xr.isPresenting)return;if(e.pointerType==="touch"&&this.activeTouches.has(e.pointerId)&&(this.activeTouches.set(e.pointerId,{x:e.clientX,y:e.clientY}),this.activeTouches.size>=2)){if(this.activeTouches.size===2){const c=this.activeTouches.values(),l=c.next().value,h=c.next().value,d=Math.hypot(h.x-l.x,h.y-l.y),u=d-this.lastPinchDist;this.lastPinchDist=d,this.callbacks.isFullscreenActive()?this.callbacks.onFullscreenZoomDelta(u*.008):this.callbacks.onAdjustOption(-u*.005,0)}return}if(this.previewPointerId!==e.pointerId){this.pendingHoverClientX=e.clientX,this.pendingHoverClientY=e.clientY,this.hasPendingHover=!0;return}const t=e.clientX-this.previewLastX,i=e.clientY-this.previewLastY;if(this.previewLastX=e.clientX,this.previewLastY=e.clientY,Math.hypot(e.clientX-this.previewDownX,e.clientY-this.previewDownY)>7&&(this.previewMoved=!0,this.clearPreviewLongPress()),this.previewDraggingMode==="grab"&&this.previewGrab){if(!this.previewMoved)return;const c=this.getCachedDomRect();if(c.width<=0||c.height<=0)return;if(this.tmpNdc.set((e.clientX-c.left)/c.width*2-1,-((e.clientY-c.top)/c.height)*2+1),this.raycaster.setFromCamera(this.tmpNdc,this.camera),this.raycaster.ray.intersectPlane(this.previewGrab.plane,this.tmpVec)){this.tmpVec.add(this.previewGrab.offset);const l=this.previewGrab.target.object.parent;l&&(l.worldToLocal(this.tmpVec),this.previewGrab.target.object.position.copy(this.tmpVec),(r=(n=this.previewGrab.target).onGrabMove)==null||r.call(n,this.previewGrab.target.object))}return}if(this.previewDraggingMode==="orbit"){this.previewYaw+=t*.0045,this.previewPitch=Math.max(-1.15,Math.min(1.15,this.previewPitch+i*.004)),this.applyPreviewCameraRotation();return}if(this.previewDraggingMode==="scroll"){this.callbacks.onScrollCarousel(-t*.015,-i*.0085,-t*.14,-i*.08);return}if(this.previewDraggingMode==="ui"){if(this.previewMoved&&((o=(a=this.previewDownHit)==null?void 0:a.object.userData)==null?void 0:o.vrRole)==="carousel-card"){this.previewDraggingMode="scroll",this.callbacks.onScrollCarousel(-t*.015,-i*.0085,-t*.14,-i*.08);return}this.pendingUiDragClientX=e.clientX,this.pendingUiDragClientY=e.clientY,this.hasPendingUiDragMove=!0}});x(this,"handleDomPointerUp",e=>{var a,o;if(this.renderer.xr.isPresenting||(this.activeTouches.delete(e.pointerId),this.previewPointerId!==e.pointerId))return;this.hasPendingUiDragMove=!1,this.clearPreviewLongPress();const t=this.raycastPreviewClient(e.clientX,e.clientY),i=this.previewDraggingMode,n=this.previewMoved,r=this.previewLongPressFired;if(this.previewPointerId=null,this.previewDraggingMode="none",i==="grab"&&this.previewGrab){(o=(a=this.previewGrab.target).onGrabEnd)==null||o.call(a),this.previewGrab=null,!n&&e.button===0&&t&&this.previewDownHit&&t.object===this.previewDownHit.object&&this.callbacks.onClick(t,"preview"),this.previewDownHit=null;return}if(i==="ui"&&this.callbacks.onPointerUp(t,"preview",r),!n&&!r)if(t&&this.previewDownHit&&t.object===this.previewDownHit.object&&t)if(this.isDoubleClickable(t.object)){const l=performance.now();l-this.previewLastClickAt<=dc&&this.previewLastClickObj===t.object?(this.previewLastClickAt=0,this.previewLastClickObj=null,this.callbacks.onDoubleClick(t,"preview")):(this.previewLastClickAt=l,this.previewLastClickObj=t.object,this.callbacks.onClick(t,"preview"))}else this.previewLastClickAt=0,this.previewLastClickObj=null,this.callbacks.onClick(t,"preview");else!t&&!this.previewDownHit&&this.callbacks.onClick(null,"preview");this.previewDownHit=null});x(this,"handleDomWheel",e=>{var n,r;if(this.renderer.xr.isPresenting)return;if(e.preventDefault(),(r=(n=this.previewLastHit)==null?void 0:n.object.userData)!=null&&r.vrScrollable){this.callbacks.onScrollDrawer(e.deltaY,this.previewLastHit);return}if(this.callbacks.isFullscreenActive()){if(e.ctrlKey||e.metaKey)this.callbacks.onFullscreenZoomDelta(-e.deltaY*.004);else if(Math.abs(e.deltaY)>12||Math.abs(e.deltaX)>12){const a=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;this.callbacks.onFullscreenNav(a>0?1:-1)}return}const t=Math.abs(e.deltaX)>1?e.deltaX*.006:0,i=Math.abs(e.deltaY)>1?e.deltaY*.0032:0;this.callbacks.onScrollCarousel(t,i)});x(this,"handleDomKeydown",e=>{if(this.renderer.xr.isPresenting)return;const t=e.target;if(!(t&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.tagName==="SELECT"||t.isContentEditable))){if(this.callbacks.isFullscreenActive()){e.key==="ArrowRight"||e.key==="ArrowDown"?(e.preventDefault(),this.callbacks.onFullscreenNav(1)):e.key==="ArrowLeft"||e.key==="ArrowUp"?(e.preventDefault(),this.callbacks.onFullscreenNav(-1)):e.key==="Escape"&&(e.preventDefault(),this.callbacks.onBackAction());return}e.key==="ArrowRight"?(e.preventDefault(),this.callbacks.onScrollCarousel(1,0,1.5,0)):e.key==="ArrowLeft"?(e.preventDefault(),this.callbacks.onScrollCarousel(-1,0,-1.5,0)):e.key==="ArrowDown"?(e.preventDefault(),this.callbacks.onScrollCarousel(0,.65,0,1)):e.key==="ArrowUp"?(e.preventDefault(),this.callbacks.onScrollCarousel(0,-.65,0,-1)):e.key==="Escape"&&(e.preventDefault(),this.callbacks.onBackAction())}});x(this,"handleDomContextMenu",e=>{e.preventDefault()});this.renderer=e.renderer,this.camera=e.camera,this.domEl=e.domElement,this.options={...e.options},this.callbacks=e.callbacks,this.rig.name="vr-camera-rig",this.rig.position.set(0,0,0),this.camera.position.set(0,1.55,0),this.rig.add(this.camera),this.setupXrControllers(),this.bindPreviewDomEvents()}setOptions(e){this.options={...e}}getViewerPose(e=this.tmpViewerPose.position){const t=this.renderer.xr.isPresenting?this.renderer.xr.getCamera():this.camera;t.getWorldPosition(e),t.getWorldDirection(this.tmpForward);const i=Math.atan2(-this.tmpForward.x,-this.tmpForward.z);return this.tmpViewerPose.position=e,this.tmpViewerPose.yaw=i,this.tmpViewerPose}resetRig(){this.rig.position.set(0,0,0),this.rig.rotation.set(0,0,0),this.previewYaw=0,this.previewPitch=0,this.renderer.xr.isPresenting||(this.camera.position.set(0,1.55,0),this.applyPreviewCameraRotation())}setupXrControllers(){const e=new fi().setFromPoints([new k(0,0,0),new k(0,0,-4.5)]),t=new vo(.012,12,12);this.sharedRayGeo=e,this.sharedDotGeo=t;for(const i of[0,1]){const n=this.renderer.xr.getController(i),r=this.renderer.xr.getControllerGrip(i),a=this.renderer.xr.getHand(i),o=new Kc({color:16777215,transparent:!0,opacity:.45,depthTest:!1}),c=new go(e,o);c.renderOrder=998,c.visible=!1,n.add(c);const l=new Kt({color:16119285,transparent:!0,opacity:.94,depthTest:!1}),h=new yt(t,l);h.renderOrder=999,h.visible=!1,this.rig.add(h);const d={index:i,id:`xr-${i}`,controller:n,grip:r,hand:a,rayLine:c,hitDot:h,connected:!1,inputSource:null,handedness:"none",selecting:!1,squeezing:!1,downAt:0,longPressFired:!1,longPressCanceled:!1,downHit:null,lastHit:null,lastHoverObj:null,lastHoverUvX:-1,lastHoverUvY:-1,lastActiveAt:0,lastClickAt:0,lastClickObj:null,grabbed:null,dragScrollEligible:!1,dragScrolling:!1,dragStartYaw:0,dragStartPitch:0,dragLastYaw:0,dragLastPitch:0,dragVelX:0,dragVelY:0,prevBackPressed:!1,prevStickNavX:0,drawerScrollCooldown:0,sleeping:!1,hasIdleAnchor:!1,idleAnchorPos:new k,idleAnchorDir:new k(0,0,-1),lastMotionAt:0};n.addEventListener("connected",u=>{var f;d.connected=!0,d.inputSource=u.data??null,d.handedness=((f=u.data)==null?void 0:f.handedness)||"none",d.sleeping=!1,d.hasIdleAnchor=!1,d.lastMotionAt=performance.now(),d.rayLine.visible=!0}),n.addEventListener("disconnected",()=>{d.connected=!1,d.inputSource=null,d.selecting=!1,d.squeezing=!1,d.longPressFired=!1,d.longPressCanceled=!1,d.downHit=null,d.lastHit=null,d.lastHoverObj=null,d.dragScrollEligible=!1,d.dragScrolling=!1,d.drawerScrollCooldown=0,d.sleeping=!1,d.hasIdleAnchor=!1,d.rayLine.visible=!1,d.hitDot.visible=!1,this.endXrGrab(d),this.xrPointers.some(f=>f!==d&&f.connected&&f.lastHit!==null)||this.callbacks.onHover(null,d.id)}),n.addEventListener("selectstart",()=>this.onXrSelectStart(d)),n.addEventListener("selectend",()=>this.onXrSelectEnd(d)),n.addEventListener("squeezestart",()=>this.onXrSqueezeStart(d)),n.addEventListener("squeezeend",()=>this.onXrSqueezeEnd(d)),this.rig.add(n),this.rig.add(r),this.rig.add(a),this.xrPointers.push(d)}}getControllerRayAngles(e){return this.tmpMatrix.identity().extractRotation(e.matrixWorld),this.tmpDir.set(0,0,-1).applyMatrix4(this.tmpMatrix).normalize(),this.tmpRayAngles.yaw=Math.atan2(this.tmpDir.x,-this.tmpDir.z),this.tmpRayAngles.pitch=Math.asin(Math.max(-1,Math.min(1,this.tmpDir.y))),this.tmpRayAngles}wrapAngleDelta(e){return e>Math.PI?e-Math.PI*2:e<-Math.PI?e+Math.PI*2:e}isDoubleClickable(e){var t,i;return((t=e.userData)==null?void 0:t.vrDoubleClickable)===!0||((i=e.userData)==null?void 0:i.vrRole)==="fullscreen-media"}intersectLayer(e,t){if(e.length===0)return null;const i=this.visibleTargets;i.length=0;for(let a=0;a<e.length;a++){const o=e[a];this.isEffectivelyVisible(o)&&i.push(o)}if(i.length===0)return null;this.tmpRaycastHits.length=0;const n=this.raycaster.intersectObjects(i,!1,this.tmpRaycastHits);if(n.length===0)return null;const r=n[0];return{object:r.object,point:r.point.clone(),uv:r.uv?r.uv.clone():null,distance:r.distance,pointerId:t}}raycastLayered(e){const t=this.intersectLayer(this.callbacks.getUiInteractables(),e);return t||this.intersectLayer(this.callbacks.getSceneInteractables(),e)}raycastFromObject(e,t){return this.tmpMatrix.identity().extractRotation(e.matrixWorld),this.tmpOrigin.setFromMatrixPosition(e.matrixWorld),this.tmpDir.set(0,0,-1).applyMatrix4(this.tmpMatrix).normalize(),this.raycaster.set(this.tmpOrigin,this.tmpDir),this.raycastLayered(t)}isEffectivelyVisible(e){let t=e;for(;t;){if(!t.visible)return!1;t=t.parent}return!0}wakeXrSlot(e,t){e.lastMotionAt=t,e.lastActiveAt=t,e.sleeping&&(e.sleeping=!1,e.hasIdleAnchor=!1,e.rayLine.visible=e.connected)}sleepXrSlot(e){e.sleeping=!0,e.rayLine.visible=!1,e.hitDot.visible=!1,e.lastHit=null,e.lastHoverObj=null,e.lastHoverUvX=-1,e.lastHoverUvY=-1,e.drawerScrollCooldown=0}updateSlotSleepState(e,t,i){const n=e.controller.position;if(this.tmpDir.set(0,0,-1).applyQuaternion(e.controller.quaternion).normalize(),!e.hasIdleAnchor){e.idleAnchorPos.copy(n),e.idleAnchorDir.copy(this.tmpDir),e.hasIdleAnchor=!0,e.lastMotionAt=t;return}if(e.selecting||e.squeezing||e.grabbed){e.idleAnchorPos.copy(n),e.idleAnchorDir.copy(this.tmpDir),this.wakeXrSlot(e,t);return}const r=n.distanceToSquared(e.idleAnchorPos),a=this.tmpDir.dot(e.idleAnchorDir);if(e.sleeping){(r>=pv||a<=mv)&&(e.idleAnchorPos.copy(n),e.idleAnchorDir.copy(this.tmpDir),e.sleeping=!1,e.lastMotionAt=t,e.lastActiveAt=t,e.rayLine.visible=e.connected);return}if(r>=uv||a<=fv){e.idleAnchorPos.copy(n),e.idleAnchorDir.copy(this.tmpDir),e.lastMotionAt=t;return}const o=i?hv:dv;t-e.lastMotionAt>=o&&this.sleepXrSlot(e)}onXrSelectStart(e){var n;const t=performance.now();this.wakeXrSlot(e,t),e.selecting=!0,e.downAt=t,e.lastActiveAt=t,e.longPressFired=!1,e.longPressCanceled=!1,e.dragScrollEligible=!1,e.dragScrolling=!1,e.dragVelX=0,e.dragVelY=0;const i=this.raycastFromObject(e.controller,e.id);if(e.downHit=i,e.lastHit=i,i&&this.callbacks.shouldTriggerGrab(i)){const r=this.callbacks.getGrabbableForObject(i.object);if(r){this.beginXrGrab(e,r,!0);return}}if(!this.callbacks.isFullscreenActive()&&(!i||((n=i.object.userData)==null?void 0:n.vrRole)==="carousel-card")){const r=this.getControllerRayAngles(e.controller);e.dragScrollEligible=!0,e.dragStartYaw=r.yaw,e.dragStartPitch=r.pitch,e.dragLastYaw=r.yaw,e.dragLastPitch=r.pitch}this.callbacks.onPointerDown(i,e.id)}onXrSelectEnd(e){var r;if(e.selecting=!1,e.grabbed&&e.grabbed.viaTrigger){const a=e.grabbed.moved,o=((r=e.downHit)==null?void 0:r.object)??null;if(this.endXrGrab(e),e.downHit=null,!a){const c=this.raycastFromObject(e.controller,e.id);c&&o&&c.object===o&&this.callbacks.onClick(c,e.id)}return}const t=e.dragScrolling;if(e.dragScrollEligible=!1,e.dragScrolling=!1,t){this.callbacks.onScrollCarousel(0,0,e.dragVelX,e.dragVelY),e.dragVelX=0,e.dragVelY=0,e.downHit=null;return}const i=this.raycastFromObject(e.controller,e.id),n=e.longPressFired;if(this.callbacks.onPointerUp(i,e.id,n),!n&&i&&e.downHit&&i.object===e.downHit.object)if(this.isDoubleClickable(i.object)){const a=performance.now();a-e.lastClickAt<=dc&&e.lastClickObj===i.object?(e.lastClickAt=0,e.lastClickObj=null,this.callbacks.onDoubleClick(i,e.id)):(e.lastClickAt=a,e.lastClickObj=i.object,this.callbacks.onClick(i,e.id))}else e.lastClickAt=0,e.lastClickObj=null,this.callbacks.onClick(i,e.id);else!n&&!i&&!e.downHit&&this.callbacks.onClick(null,e.id);e.downHit=null}onXrSqueezeStart(e){const t=performance.now();this.wakeXrSlot(e,t),e.squeezing=!0,e.lastActiveAt=t;const i=this.raycastFromObject(e.controller,e.id);if(!i)return;const n=this.callbacks.getGrabbableForObject(i.object);n&&this.beginXrGrab(e,n,!1)}onXrSqueezeEnd(e){e.squeezing=!1,e.grabbed&&!e.grabbed.viaTrigger&&this.endXrGrab(e)}computeGrabOffsets(e,t,i,n){e.getWorldPosition(this.tmpVec),e.getWorldQuaternion(this.tmpQuat),t.getWorldPosition(this.tmpVec2),t.getWorldQuaternion(this.tmpQuat2),this.tmpQuat.invert(),i.copy(this.tmpVec2).sub(this.tmpVec).applyQuaternion(this.tmpQuat),n.copy(this.tmpQuat).multiply(this.tmpQuat2)}beginXrGrab(e,t,i){var o;if(!t.object.parent)return;const n=this.xrPointers.find(c=>c!==e&&c.grabbed&&c.grabbed.target.id===t.id);if(n)if(t.allowScale){const c=e.controller.getWorldPosition(this.tmpVec),l=n.controller.getWorldPosition(this.tmpVec2);this.twoHandScaleState={target:t,initialDist:Math.max(.08,c.distanceTo(l)),initialScale:t.object.scale.clone()}}else n.grabbed=null;const r=new k,a=new ui;this.computeGrabOffsets(e.controller,t.object,r,a),e.grabbed={target:t,localOffset:r,localQuatOffset:a,startObjPos:t.object.position.clone(),moved:!i,viaTrigger:i},(o=t.onGrabStart)==null||o.call(t)}endXrGrab(e){var n,r;if(!e.grabbed)return;const t=e.grabbed.target;e.grabbed=null,((n=this.twoHandScaleState)==null?void 0:n.target.id)===t.id&&(this.twoHandScaleState=null);const i=this.xrPointers.find(a=>a!==e&&a.grabbed&&a.grabbed.target.id===t.id);if(i!=null&&i.grabbed){this.computeGrabOffsets(i.controller,t.object,i.grabbed.localOffset,i.grabbed.localQuatOffset);return}(r=t.onGrabEnd)==null||r.call(t)}updateTwoHandGrab(){var l,h,d,u;const e=this.twoHandScaleState;if(!e)return;const t=this.xrPointers[0],i=this.xrPointers[1];if(!(t!=null&&t.connected)||!(i!=null&&i.connected)||((l=t.grabbed)==null?void 0:l.target.id)!==e.target.id||((h=i.grabbed)==null?void 0:h.target.id)!==e.target.id){this.twoHandScaleState=null;return}const n=e.target.object,r=t.controller.getWorldPosition(this.tmpVec),a=i.controller.getWorldPosition(this.tmpVec2),o=Math.max(.08,r.distanceTo(a)),c=Math.max(.45,Math.min(2.6,o/e.initialDist));n.scale.copy(e.initialScale).multiplyScalar(c),t.grabbed.moved=!0,i.grabbed.moved=!0,(u=(d=e.target).onGrabMove)==null||u.call(d,n)}updateXrGrab(e){var r,a;const t=e.grabbed;if(!t)return;const i=t.target.object,n=i.parent;if(n){if(e.controller.getWorldPosition(this.tmpVec),e.controller.getWorldQuaternion(this.tmpQuat),this.tmpVec2.copy(t.localOffset).applyQuaternion(this.tmpQuat).add(this.tmpVec),this.tmpQuat3.copy(this.tmpQuat).multiply(t.localQuatOffset),n.worldToLocal(this.tmpVec2),!t.moved){if(this.tmpVec2.distanceToSquared(t.startObjPos)<4e-4)return;t.moved=!0}i.position.copy(this.tmpVec2),n.getWorldQuaternion(this.tmpQuat2).invert(),i.quaternion.copy(this.tmpQuat2.multiply(this.tmpQuat3)),(a=(r=t.target).onGrabMove)==null||a.call(r,i)}}findSlotForInputSource(e){for(const t of this.xrPointers)if(t.inputSource===e)return t;if(e.handedness==="left"||e.handedness==="right"){for(const t of this.xrPointers)if(t.connected&&t.handedness===e.handedness)return t}return null}pollXrGamepads(e,t){var r,a,o,c;const i=this.renderer.xr.getSession();if(!i)return;const n=this.callbacks.isFullscreenActive();for(const l of i.inputSources){const h=l.gamepad;if(!h)continue;const d=this.findSlotForInputSource(l);if(!d)continue;const u=h.axes,f=u.length>=4?u[2]:u[0]??0,g=u.length>=4?u[3]:u[1]??0,M=Math.abs(f)>uc?f:0,m=Math.abs(g)>uc?g:0;let p=!1;for(let E=0;E<h.buttons.length;E++)if(h.buttons[E].pressed){p=!0;break}if(M!==0||m!==0||p)this.wakeXrSlot(d,t);else if(d.sleeping){d.prevBackPressed=!1,d.prevStickNavX=0;continue}const y=h.buttons.length>5&&!!h.buttons[5].pressed;if(y&&!d.prevBackPressed&&this.callbacks.onBackAction(),d.prevBackPressed=y,d.grabbed){const E=d.grabbed;if(this.twoHandScaleState&&this.twoHandScaleState.target.id===E.target.id)continue;if(m!==0){const T=Math.max(.25,E.localOffset.length()),P=Math.min(4.8,Math.max(.35,T-m*e*1.85));E.localOffset.multiplyScalar(P/T),E.moved=!0}if(M!==0&&E.target.allowScale!==!1){const T=Math.max(.5,1+M*e*1.25),P=Math.min(2.6,Math.max(.45,E.target.object.scale.x*T));E.target.object.scale.setScalar(P),E.moved=!0,(a=(r=E.target).onGrabMove)==null||a.call(r,E.target.object)}continue}if((c=(o=d.lastHit)==null?void 0:o.object.userData)!=null&&c.vrScrollable){Math.abs(m)>.35?(d.drawerScrollCooldown-=e,d.drawerScrollCooldown<=0&&(this.callbacks.onScrollDrawer(m,d.lastHit),d.drawerScrollCooldown=.16)):d.drawerScrollCooldown=0,d.prevStickNavX=0;continue}if(d.drawerScrollCooldown=0,this.options.freeMove&&d.handedness==="left"){if(M!==0||m!==0){this.renderer.xr.getCamera().getWorldDirection(this.tmpForward),this.tmpForward.y=0,this.tmpForward.lengthSq()>1e-4&&this.tmpForward.normalize(),this.tmpRight.crossVectors(this.tmpForward,Mt.DEFAULT_UP).normalize();const T=1.65*e;this.rig.position.addScaledVector(this.tmpRight,M*T),this.rig.position.addScaledVector(this.tmpForward,-m*T)}continue}n?(Math.abs(M)>.65&&Math.abs(d.prevStickNavX)<=.65&&this.callbacks.onFullscreenNav(M>0?1:-1),d.prevStickNavX=M,m!==0&&this.callbacks.onFullscreenZoomDelta(-m*e*1.6)):(d.prevStickNavX=0,(M!==0||m!==0)&&this.callbacks.onScrollCarousel(M*e*4.4,m*e*1.6))}}applyPreviewCameraRotation(){this.camera.rotation.order="YXZ",this.camera.rotation.y=this.previewYaw,this.camera.rotation.x=this.previewPitch,this.camera.rotation.z=0}getCachedDomRect(e=!1){return(e||!this.cachedDomRect||this.cachedDomRect.width<=0)&&(this.cachedDomRect=this.domEl.getBoundingClientRect()),this.cachedDomRect}raycastPreviewClient(e,t,i=!1){const n=this.getCachedDomRect(i);return n.width<=0||n.height<=0?null:(this.tmpNdc.set((e-n.left)/n.width*2-1,-((t-n.top)/n.height)*2+1),this.raycaster.setFromCamera(this.tmpNdc,this.camera),this.raycastLayered("preview"))}clearPreviewLongPress(){this.previewLongPressTimer&&(clearTimeout(this.previewLongPressTimer),this.previewLongPressTimer=null)}bindPreviewDomEvents(){this.domEl.addEventListener("pointerdown",this.handleDomPointerDown),window.addEventListener("pointermove",this.handleDomPointerMove),window.addEventListener("pointerup",this.handleDomPointerUp),window.addEventListener("pointercancel",this.handleDomPointerUp),window.addEventListener("keydown",this.handleDomKeydown),window.addEventListener("resize",this.handleDomResize),this.domEl.addEventListener("wheel",this.handleDomWheel,{passive:!1}),this.domEl.addEventListener("contextmenu",this.handleDomContextMenu)}update(e,t=performance.now()){if(!this.renderer.xr.isPresenting){if(this.hasPendingUiDragMove&&this.previewDraggingMode==="ui"){this.hasPendingUiDragMove=!1;const h=this.raycastPreviewClient(this.pendingUiDragClientX,this.pendingUiDragClientY);this.previewLastHit=h,this.previewDownHit&&(h==null?void 0:h.object)!==this.previewDownHit.object&&this.clearPreviewLongPress(),this.callbacks.onPointerMove(h,"preview")}else if(this.hasPendingHover&&this.previewPointerId===null){this.hasPendingHover=!1;const h=this.raycastPreviewClient(this.pendingHoverClientX,this.pendingHoverClientY);this.previewLastHit=h,this.callbacks.onHover(h,"preview")}return}const i=t;this.pollXrGamepads(e,i),this.twoHandScaleState&&this.updateTwoHandGrab();for(const h of this.xrPointers){if(!h.connected){h.lastHit=null;continue}const d=this.xrPointers.some(f=>f!==h&&f.connected&&!f.sleeping);if(this.updateSlotSleepState(h,i,d),h.sleeping)continue;if(h.grabbed){(!this.twoHandScaleState||this.twoHandScaleState.target.id!==h.grabbed.target.id)&&this.updateXrGrab(h),h.lastHit=null,h.lastHoverObj=null,h.hitDot.visible=!1;continue}if(h.selecting&&h.dragScrollEligible){const f=this.getControllerRayAngles(h.controller);if(!h.dragScrolling){const g=this.wrapAngleDelta(f.yaw-h.dragStartYaw),M=f.pitch-h.dragStartPitch;Math.hypot(g,M)>=cv&&(h.dragScrolling=!0,h.dragLastYaw=f.yaw,h.dragLastPitch=f.pitch)}if(h.dragScrolling){const g=this.wrapAngleDelta(f.yaw-h.dragLastYaw),M=f.pitch-h.dragLastPitch;h.dragLastYaw=f.yaw,h.dragLastPitch=f.pitch;const m=-g*5.2,p=M*2.4,y=Math.max(.008,e);h.dragVelX=h.dragVelX*.55+m/y*.45,h.dragVelY=h.dragVelY*.55+p/y*.45,this.callbacks.onScrollCarousel(m,p),h.lastHit=null,h.lastHoverObj=null,h.hitDot.visible=!1;continue}}const u=this.raycastFromObject(h.controller,h.id);if(h.lastHit=u,u){h.hitDot.visible=!0,this.tmpVec.copy(u.point),this.rig.worldToLocal(this.tmpVec),h.hitDot.position.copy(this.tmpVec);const f=u.uv?u.uv.x:-1,g=u.uv?u.uv.y:-1;(u.object!==h.lastHoverObj||Math.abs(f-h.lastHoverUvX)>.004||Math.abs(g-h.lastHoverUvY)>.004)&&(h.lastActiveAt=i,h.lastHoverObj=u.object,h.lastHoverUvX=f,h.lastHoverUvY=g)}else h.hitDot.visible=!1,h.lastHoverObj=null,h.lastHoverUvX=-1,h.lastHoverUvY=-1;h.selecting&&(this.callbacks.onPointerMove(u,h.id),h.downHit&&(u==null?void 0:u.object)!==h.downHit.object&&(h.longPressCanceled=!0),!h.longPressFired&&!h.longPressCanceled&&h.downHit&&i-h.downAt>=hc&&(h.longPressFired=!0,h.dragScrollEligible=!1,this.callbacks.onLongPress(h.downHit,h.id)))}let n=null,r=this.lastXrHoverPointerId,a=-1;for(const h of this.xrPointers)!h.connected||!h.lastHit||h.lastActiveAt>=a&&(a=h.lastActiveAt,n=h.lastHit,r=h.id);this.lastXrHoverPointerId=r;const o=(n==null?void 0:n.object)??null,c=n!=null&&n.uv?n.uv.x:-1,l=n!=null&&n.uv?n.uv.y:-1;(o!==this.lastEmittedXrHoverObj||r!==this.lastEmittedXrHoverPtr||Math.abs(c-this.lastEmittedXrHoverUvX)>.004||Math.abs(l-this.lastEmittedXrHoverUvY)>.004)&&(this.lastEmittedXrHoverObj=o,this.lastEmittedXrHoverPtr=r,this.lastEmittedXrHoverUvX=c,this.lastEmittedXrHoverUvY=l,this.callbacks.onHover(n,r))}dispose(){var e,t;this.clearPreviewLongPress(),this.domEl.removeEventListener("pointerdown",this.handleDomPointerDown),window.removeEventListener("pointermove",this.handleDomPointerMove),window.removeEventListener("pointerup",this.handleDomPointerUp),window.removeEventListener("pointercancel",this.handleDomPointerUp),window.removeEventListener("keydown",this.handleDomKeydown),window.removeEventListener("resize",this.handleDomResize),this.domEl.removeEventListener("wheel",this.handleDomWheel),this.domEl.removeEventListener("contextmenu",this.handleDomContextMenu);for(const i of this.xrPointers)i.rayLine.material.dispose(),i.hitDot.material.dispose();(e=this.sharedRayGeo)==null||e.dispose(),this.sharedRayGeo=null,(t=this.sharedDotGeo)==null||t.dispose(),this.sharedDotGeo=null,this.xrPointers=[],this.visibleTargets.length=0}}const ia=240,fc=132,Xi=112,pc=112,ns=562,ss=196,xh=[{key:"fovDeg",label:"FOV Span",...Qt.fovDeg,format:s=>`${Math.round(s)}°`},{key:"density",label:"Density",...Qt.density,format:s=>`${Math.round(s)}`},{key:"radius",label:"Distance",...Qt.radius,format:s=>`${s.toFixed(1)}m`},{key:"heightOffset",label:"Height",...Qt.heightOffset,format:s=>`${s>=0?"+":""}${s.toFixed(2)}m`},{key:"spread",label:"Spread",...Qt.spread,format:s=>`${Math.round(s*100)}%`},{key:"cardScale",label:"Card Scale",...Qt.cardScale,format:s=>`${Math.round(s*100)}%`},{key:"focalBoost",label:"Front Boost",...Qt.focalBoost,format:s=>`${s.toFixed(2)}×`},{key:"floatSpeed",label:"Float Speed",...Qt.floatSpeed,format:s=>s<=.01?"Off":`${s.toFixed(1)}×`}],vv=new Map(xh.map(s=>[s.key,s]));class xv{constructor(e){x(this,"navGroup",new ti);x(this,"interactables",[]);x(this,"navPanel");x(this,"showBarPanel");x(this,"drawerPanel");x(this,"fabPanel");x(this,"shortcutsPanel");x(this,"snapshot");x(this,"options");x(this,"capabilities");x(this,"sessionMode");x(this,"callbacks");x(this,"onOptionsChange");x(this,"onResetPosition");x(this,"onResetDefaults");x(this,"onOpenTextInput");x(this,"openDrawer","none");x(this,"barHidden",!1);x(this,"shortcutsOpen",!1);x(this,"lastNonCommentsTab","all");x(this,"commentsScrollIdx",0);x(this,"filterScrollIdx",0);x(this,"soundScrollIdx",0);x(this,"hoveredNavId",null);x(this,"hoveredShowBar",!1);x(this,"hoveredDrawerId",null);x(this,"hoveredFab",!1);x(this,"hoveredShortcutId",null);x(this,"activeSliderKey",null);x(this,"activeSoundSlider",null);x(this,"soundScrubTime",null);x(this,"navDirty",!0);x(this,"showBarDirty",!0);x(this,"drawerDirty",!0);x(this,"fabDirty",!0);x(this,"shortcutsDirty",!0);x(this,"lastNavSig","");x(this,"lastDrawerSig","");x(this,"lastShortcutsSig","");x(this,"lastSoundTracksRef",null);x(this,"cachedSoundHasDedicated",!1);x(this,"cachedSoundTracksSig","");x(this,"lastFilterAlbumsRef",null);x(this,"cachedAlbumsSig","");x(this,"lastCommentsRef",null);x(this,"lastCommentsScrollForSig",-1);x(this,"cachedCommentsSig","");this.snapshot=e.snapshot,this.options={...e.options},this.capabilities=e.capabilities,this.sessionMode=e.sessionMode,this.callbacks=e.callbacks,this.onOptionsChange=e.onOptionsChange,this.onResetPosition=e.onResetPosition,this.onResetDefaults=e.onResetDefaults,this.onOpenTextInput=e.onOpenTextInput,e.snapshot.activeTab!=="comments"&&(this.lastNonCommentsTab=e.snapshot.activeTab),this.navGroup.name="vr-hud-nav-group",this.navPanel=new Vt({pixelWidth:1112,pixelHeight:120,worldWidth:1.026,worldHeight:.111,name:"vr-nav-bar",renderOrder:40,depthTest:!1}),this.navPanel.mesh.userData={vrRole:"hud-nav",vrGrabbableId:"nav"},this.navGroup.add(this.navPanel.mesh),this.showBarPanel=new Vt({pixelWidth:220,pixelHeight:96,worldWidth:.21,worldHeight:.092,name:"vr-show-bar",renderOrder:45,depthTest:!1}),this.showBarPanel.mesh.visible=!1,this.showBarPanel.mesh.userData={vrRole:"hud-showbar",vrGrabbableId:"nav"},this.navGroup.add(this.showBarPanel.mesh),this.drawerPanel=new Vt({pixelWidth:880,pixelHeight:680,worldWidth:.86,worldHeight:.665,name:"vr-nav-drawer",renderOrder:41,depthTest:!1}),this.drawerPanel.mesh.position.set(0,.41,.008),this.drawerPanel.mesh.visible=!1,this.drawerPanel.mesh.userData={vrRole:"hud-drawer",vrGrabbableId:"nav",vrScrollable:!0},this.navGroup.add(this.drawerPanel.mesh),this.fabPanel=new Vt({pixelWidth:144,pixelHeight:144,worldWidth:.115,worldHeight:.115,name:"vr-comment-fab",renderOrder:42,depthTest:!1}),this.fabPanel.mesh.position.set(.595,0,.004),this.fabPanel.mesh.userData={vrRole:"hud-fab",vrGrabbableId:"nav"},this.navGroup.add(this.fabPanel.mesh),this.shortcutsPanel=new Vt({pixelWidth:560,pixelHeight:360,worldWidth:.48,worldHeight:.31,name:"vr-shortcuts-tray",renderOrder:46,depthTest:!1}),this.shortcutsPanel.mesh.position.set(.515,.24,.012),this.shortcutsPanel.mesh.visible=!1,this.shortcutsPanel.mesh.userData={vrRole:"hud-shortcuts",vrGrabbableId:"nav"},this.navGroup.add(this.shortcutsPanel.mesh),this.interactables.push(this.shortcutsPanel.mesh,this.drawerPanel.mesh,this.navPanel.mesh,this.fabPanel.mesh,this.showBarPanel.mesh),e.snapshot.activeTab==="search"?this.setDrawer("search"):e.snapshot.activeTab==="comments"&&this.setDrawer("comments")}positionInFrontOfViewer(e,t){const{fx:n,fz:r,rx:a,rz:o}=Yn(t);this.navGroup.position.set(e.x+n*1.24-a*.04,e.y-.48,e.z+r*1.24-o*.04),this.navGroup.rotation.set(-.22,t,0),this.navGroup.scale.setScalar(1)}hasDedicatedSoundTracks(e){return e!==this.lastSoundTracksRef&&this.syncSoundTracksCache(e),this.cachedSoundHasDedicated}syncSoundTracksCache(e){this.lastSoundTracksRef=e;let t=!1,i="";for(let n=0;n<e.length;n++){const r=e[n];r.source==="dedicated"&&(t=!0),n>0&&(i+=","),i+=`${r.id}:${r.enabled?1:0}:${Math.round(r.duration??0)}`}this.cachedSoundHasDedicated=t,this.cachedSoundTracksSig=i}getSoundPageSize(){var i,n;const e=this.snapshot.soundBankPlayback,t=this.hasDedicatedSoundTracks(this.snapshot.soundBankTracks)&&!!((i=this.snapshot.soundBankAudioSourceStatus)!=null&&i.ready)&&!((n=this.snapshot.soundBankAudioSourceStatus)!=null&&n.providerOnline);return e.autoplayBlocked||t?4:5}clampScrollIndices(){const e=Math.max(0,this.snapshot.comments.length-5);this.commentsScrollIdx>e&&(this.commentsScrollIdx=e),this.commentsScrollIdx<0&&(this.commentsScrollIdx=0);const t=Math.max(0,this.snapshot.albums.length-6);this.filterScrollIdx>t&&(this.filterScrollIdx=t),this.filterScrollIdx<0&&(this.filterScrollIdx=0);const i=Math.max(0,this.snapshot.soundBankTracks.length-this.getSoundPageSize());this.soundScrollIdx>i&&(this.soundScrollIdx=i),this.soundScrollIdx<0&&(this.soundScrollIdx=0)}computeNavSignature(e){var o,c;const t=e.filterNotInAlbum||e.filterAlbumIds.length>0,i=e.activeTab==="albums"&&!!e.activeAlbumId,n=e.soundBankPlayback,r=!!n.activeTrackId&&!n.paused&&!n.autoplayBlocked,a=n.autoplayBlocked||this.hasDedicatedSoundTracks(e.soundBankTracks)&&!!((o=e.soundBankAudioSourceStatus)!=null&&o.ready)&&!((c=e.soundBankAudioSourceStatus)!=null&&c.providerOnline);return`${e.activeTab}|${i?1:0}|${t?1:0}|${e.comments.length}|${e.connStatus}|${e.peerOnline?1:0}|${e.videoCallAllowed?1:0}|${e.callStatus}|${r?1:0}|${a?1:0}|${e.soundBankTracks.length}|${this.openDrawer}|${this.sessionMode}|${this.capabilities.ar?1:0}|${this.capabilities.vr?1:0}`}computeDrawerSignature(e){var t,i,n,r;switch(this.openDrawer){case"none":case"options":return this.openDrawer;case"sort":return`sort|${e.sortBy}|${e.sortOrder}`;case"filter":return e.albums!==this.lastFilterAlbumsRef&&(this.lastFilterAlbumsRef=e.albums,this.cachedAlbumsSig=e.albums.map(a=>`${a.id}:${a.name}:${a.assetCount}`).join(",")),`filter|${e.filterNotInAlbum?1:0}|${e.filterAlbumIds.join(",")}|${this.filterScrollIdx}|${this.cachedAlbumsSig}`;case"search":return`search|${e.searchInput}|${e.loadingSearch?1:0}|${e.searchResults.length}|${e.searchHistory.slice(0,10).join("")}`;case"comments":{if(e.comments!==this.lastCommentsRef||this.commentsScrollIdx!==this.lastCommentsScrollForSig){this.lastCommentsRef=e.comments,this.lastCommentsScrollForSig=this.commentsScrollIdx;const a=Math.min(e.comments.length,this.commentsScrollIdx+5);let o="";for(let c=this.commentsScrollIdx;c<a;c++){const l=e.comments[c];c>this.commentsScrollIdx&&(o+=""),o+=`${l.id}:${l.text}:${l.createdAt}:${l.tab}:${l.assetName??""}:${l.videoTime??""}`}this.cachedCommentsSig=o}return`comments|${e.comments.length}|${this.commentsScrollIdx}|${this.cachedCommentsSig}`}case"room":return`room|${e.partyCode}|${e.presence.hosts}|${e.presence.visitors}|${(t=e.sourceStatus)!=null&&t.ready?1:0}|${((i=e.sourceStatus)==null?void 0:i.sourceName)??""}|${((n=e.sourceStatus)==null?void 0:n.itemCount)??""}|${e.videoCallAllowed?1:0}|${e.peerOnline?1:0}|${e.callStatus}`;case"sound":{const a=e.soundBankPlayback;return e.soundBankTracks!==this.lastSoundTracksRef&&this.syncSoundTracksCache(e.soundBankTracks),`sound|${this.soundScrollIdx}|${a.activeTrackId??""}|${Math.floor(a.currentTime)}|${Math.round(a.duration)}|${a.paused?1:0}|${a.buffering?1:0}|${a.bufferedPct}|${a.repeatMode}|${a.shuffle?1:0}|${Math.round(a.volume*100)}|${a.muted?1:0}|${a.autoplayBlocked?1:0}|${a.error??""}|${(r=e.soundBankAudioSourceStatus)!=null&&r.providerOnline?1:0}|${this.cachedSoundTracksSig}`}}}updateSnapshot(e){const t=this.snapshot.activeTab;e.activeTab!=="comments"&&(this.lastNonCommentsTab=e.activeTab),this.snapshot=e,this.clampScrollIndices(),e.activeTab!==t&&(e.activeTab==="search"?(this.setBarHidden(!1),this.setDrawer("search")):e.activeTab==="comments"?(this.setBarHidden(!1),this.setDrawer("comments")):(this.openDrawer==="search"||this.openDrawer==="comments")&&this.setDrawer("none"));const i=this.computeNavSignature(e);if(i!==this.lastNavSig&&(this.lastNavSig=i,this.navDirty=!0),this.openDrawer!=="none"){const n=this.computeDrawerSignature(e);n!==this.lastDrawerSig&&(this.lastDrawerSig=n,this.drawerDirty=!0)}if(this.shortcutsOpen){const n=e.shortcuts.join("");n!==this.lastShortcutsSig&&(this.lastShortcutsSig=n,this.shortcutsDirty=!0)}}updateOptions(e){this.options={...e},this.openDrawer==="options"&&(this.drawerDirty=!0)}updateSessionMode(e,t){this.sessionMode=e,this.capabilities=t,this.lastNavSig="",this.navDirty=!0,this.openDrawer==="options"&&(this.drawerDirty=!0)}setBarHidden(e){this.barHidden!==e&&(this.barHidden=e,this.navPanel.mesh.visible=!e,this.fabPanel.mesh.visible=!e,this.showBarPanel.mesh.visible=e,e?(this.drawerPanel.mesh.visible=!1,this.shortcutsPanel.mesh.visible=!1,this.shortcutsOpen=!1,this.hoveredNavId=null,this.hoveredDrawerId=null,this.hoveredShortcutId=null,this.hoveredFab=!1,this.activeSliderKey=null,this.activeSoundSlider=null,this.soundScrubTime=null,this.showBarDirty=!0):(this.hoveredShowBar=!1,this.drawerPanel.mesh.visible=this.openDrawer!=="none",this.navDirty=!0,this.fabDirty=!0,this.openDrawer!=="none"&&(this.drawerDirty=!0)))}setDrawer(e){this.openDrawer=e,this.hoveredDrawerId=null,this.activeSliderKey=null,this.activeSoundSlider=null,this.soundScrubTime=null,this.lastDrawerSig="",this.drawerPanel.mesh.visible=!this.barHidden&&e!=="none",this.drawerDirty=!0,this.lastNavSig="",this.navDirty=!0}toggleDrawer(e){this.setDrawer(this.openDrawer===e?"none":e)}closeShortcuts(){this.shortcutsOpen&&(this.shortcutsOpen=!1,this.hoveredShortcutId=null,this.shortcutsPanel.mesh.visible=!1)}closePopovers(){return this.shortcutsOpen?(this.closeShortcuts(),!0):this.openDrawer!=="none"?(this.closeCurrentDrawer(),!0):!1}isTriggerGrabHit(e){if(e.object===this.navPanel.mesh&&e.uv){const t=this.navPanel.hitTestUv(e.uv);return!t||t.region.kind==="drag"}if(e.object===this.drawerPanel.mesh&&e.uv){const t=this.drawerPanel.hitTestUv(e.uv);return!t&&(1-e.uv.y)*this.drawerPanel.pixelHeight<=82?!0:(t==null?void 0:t.region.kind)==="drag"}return!1}handleHover(e){var c,l,h,d;const t=(c=e==null?void 0:e.object.userData)==null?void 0:c.vrRole;let i=null,n=!1,r=null,a=!1,o=null;t==="hud-nav"&&(e!=null&&e.uv)?i=((l=this.navPanel.hitTestUv(e.uv))==null?void 0:l.region.id)??null:t==="hud-showbar"?n=!0:t==="hud-drawer"&&(e!=null&&e.uv)?r=((h=this.drawerPanel.hitTestUv(e.uv))==null?void 0:h.region.id)??null:t==="hud-fab"?a=!0:t==="hud-shortcuts"&&(e!=null&&e.uv)&&(o=((d=this.shortcutsPanel.hitTestUv(e.uv))==null?void 0:d.region.id)??null),i!==this.hoveredNavId&&(this.hoveredNavId=i,this.navDirty=!0),n!==this.hoveredShowBar&&(this.hoveredShowBar=n,this.showBarDirty=!0),r!==this.hoveredDrawerId&&(this.hoveredDrawerId=r,this.drawerDirty=!0),a!==this.hoveredFab&&(this.hoveredFab=a,this.fabDirty=!0),o!==this.hoveredShortcutId&&(this.hoveredShortcutId=o,this.shortcutsDirty=!0)}ratioFromDrawerUv(e,t=ia,i){const n=e.x*this.drawerPanel.pixelWidth,r=i??this.drawerPanel.pixelWidth-ia-fc;return Math.min(1,Math.max(0,(n-t)/Math.max(1,r)))}getEffectiveSoundDuration(){const e=this.snapshot.soundBankPlayback;if(e.duration>0)return e.duration;const t=e.activeTrackId?this.snapshot.soundBankTracks.find(i=>i.id===e.activeTrackId):null;return(t==null?void 0:t.duration)??0}applySoundSliderUv(e,t){if(e==="seek"){const i=this.getEffectiveSoundDuration();if(i<=0||!this.snapshot.soundBankPlayback.activeTrackId)return;const n=this.ratioFromDrawerUv(t,Xi,this.drawerPanel.pixelWidth-Xi-pc);this.soundScrubTime=n*i,this.drawerDirty=!0}else{const i=this.ratioFromDrawerUv(t,ns,ss);this.callbacks.onSoundBankSetVolume(i),this.drawerDirty=!0}}handlePointerDown(e){var i;if(!e)return!1;const t=(i=e.object.userData)==null?void 0:i.vrRole;if(t==="hud-drawer"&&e.uv){const n=this.drawerPanel.hitTestUv(e.uv);if(this.openDrawer==="options"&&(n==null?void 0:n.region.kind)==="slider"){const r=n.region.id.startsWith("slider:")?n.region.id.slice(7):n.region.id;return this.activeSliderKey=r,this.applySliderRatio(r,this.ratioFromDrawerUv(e.uv)),!0}if(this.openDrawer==="sound"&&(n==null?void 0:n.region.kind)==="slider"){if(n.region.id==="sound:seek")return this.activeSoundSlider="seek",this.applySoundSliderUv("seek",e.uv),!0;if(n.region.id==="sound:volume")return this.activeSoundSlider="volume",this.applySoundSliderUv("volume",e.uv),!0}}return t==="hud-nav"||t==="hud-showbar"||t==="hud-drawer"||t==="hud-fab"||t==="hud-shortcuts"}handlePointerMove(e){if(!((e==null?void 0:e.object)!==this.drawerPanel.mesh||!e.uv)){if(this.activeSliderKey){this.applySliderRatio(this.activeSliderKey,this.ratioFromDrawerUv(e.uv));return}this.activeSoundSlider&&this.applySoundSliderUv(this.activeSoundSlider,e.uv)}}handlePointerUp(){if(this.activeSliderKey&&(this.activeSliderKey=null,this.openDrawer==="options"&&(this.drawerDirty=!0)),this.activeSoundSlider){const e=this.activeSoundSlider,t=this.soundScrubTime;this.activeSoundSlider=null,this.soundScrubTime=null,e==="seek"&&t!==null&&this.callbacks.onSoundBankSeek(t),this.openDrawer==="sound"&&(this.drawerDirty=!0)}}handleLongPress(e){return(e==null?void 0:e.object)===this.fabPanel.mesh?(this.shortcutsOpen=!this.shortcutsOpen,this.shortcutsPanel.mesh.visible=this.shortcutsOpen,this.shortcutsOpen?(this.lastShortcutsSig="",this.shortcutsDirty=!0):this.hoveredShortcutId=null,!0):!1}handleScrollDrawer(e){const t=e>0?1:-1;if(this.openDrawer==="comments"){const i=Math.max(0,this.snapshot.comments.length-5);this.commentsScrollIdx=Math.min(i,Math.max(0,this.commentsScrollIdx+t)),this.drawerDirty=!0}else if(this.openDrawer==="filter"){const i=Math.max(0,this.snapshot.albums.length-6);this.filterScrollIdx=Math.min(i,Math.max(0,this.filterScrollIdx+t)),this.drawerDirty=!0}else if(this.openDrawer==="sound"){const i=Math.max(0,this.snapshot.soundBankTracks.length-this.getSoundPageSize());this.soundScrollIdx=Math.min(i,Math.max(0,this.soundScrollIdx+t)),this.drawerDirty=!0}}closeCurrentDrawer(){const e=this.openDrawer==="comments"||this.snapshot.activeTab==="comments";this.setDrawer("none"),e&&this.snapshot.activeTab==="comments"&&this.callbacks.onSwitchTab(this.lastNonCommentsTab)}handleClick(e){var i,n,r;if(!e)return!1;const t=(i=e.object.userData)==null?void 0:i.vrRole;if(t==="hud-showbar")return this.setBarHidden(!1),!0;if(t==="hud-fab")return this.closeShortcuts(),this.onOpenTextInput("comment"),!0;if(t==="hud-shortcuts"&&e.uv){const a=this.shortcutsPanel.hitTestUv(e.uv);if(!a)return!0;if(a.region.id==="shortcuts-close")this.closeShortcuts();else if(a.region.id.startsWith("sc:")){const o=a.region.data;this.callbacks.onTriggerShortcut(o),this.closeShortcuts()}return!0}if(t==="hud-nav"&&e.uv){const a=this.navPanel.hitTestUv(e.uv);if(!a||a.region.kind==="drag")return!0;const o=a.region.id;if(o==="tab:all"||o==="tab:albums"||o==="tab:search"||o==="tab:comments"){const c=o.slice(4);if(c==="comments"&&this.snapshot.activeTab==="comments"&&this.openDrawer==="comments")return this.closeCurrentDrawer(),!0;c==="albums"&&this.snapshot.activeTab==="albums"&&this.snapshot.activeAlbumId?this.callbacks.onCloseAlbum():this.callbacks.onSwitchTab(c),c==="search"?this.setDrawer("search"):c==="comments"?this.setDrawer("comments"):this.setDrawer("none")}else if(o==="btn:sort")this.toggleDrawer("sort");else if(o==="btn:filter")this.toggleDrawer("filter");else if(o==="btn:options")this.toggleDrawer("options");else if(o==="btn:sound")this.toggleDrawer("sound");else if(o==="btn:room")this.toggleDrawer("room");else if(o==="btn:call")this.callbacks.onStartVideoCall();else if(o==="btn:mr"){const c=this.sessionMode==="ar"?"vr":"ar";(r=(n=this.callbacks).onRequestModeSwitch)==null||r.call(n,c)}else o==="btn:hide"?this.setBarHidden(!0):o==="btn:exit"&&this.callbacks.onExitVr();return!0}if(t==="hud-drawer"&&e.uv){const a=this.drawerPanel.hitTestUv(e.uv);return!a||a.region.kind==="drag"||a.region.kind==="slider"||this.handleDrawerAction(a.region.id,a.region.data),!0}return!1}applySliderRatio(e,t){const i=vv.get(e);if(!i)return;const n=i.min+t*(i.max-i.min),r=Math.round(n/i.step)*i.step,a=Math.min(i.max,Math.max(i.min,Number(r.toFixed(3))));if(this.options[e]===a)return;const o={...this.options,[e]:a};this.options=o,this.onOptionsChange(o),this.drawerDirty=!0}handleDrawerAction(e,t){var i,n,r,a;if(e==="drawer-close"){this.closeCurrentDrawer();return}if(this.openDrawer==="options"){if(e==="toggle:overlap"){const o={...this.options,allowOverlap:!this.options.allowOverlap};this.options=o,this.onOptionsChange(o),this.drawerDirty=!0}else if(e==="toggle:freeMove"){const o={...this.options,freeMove:!this.options.freeMove};this.options=o,this.onOptionsChange(o),this.drawerDirty=!0}else if(e==="toggle:passthrough"){const o=this.sessionMode==="ar"?"vr":"ar";(n=(i=this.callbacks).onRequestModeSwitch)==null||n.call(i,o)}else e==="act:recenter"?this.onResetPosition():e==="act:defaults"&&this.onResetDefaults();return}if(this.openDrawer==="sort"&&e.startsWith("sort:")){const[o,c]=e.slice(5).split(":");this.callbacks.onChangeSort(o,c),this.setDrawer("none");return}if(this.openDrawer==="filter"){if(e==="filter:clear")this.callbacks.onAlbumFilterChange([],!1);else if(e==="filter:none"){const o=Nh(this.snapshot.filterNotInAlbum,this.snapshot.filterAlbumIds);this.callbacks.onAlbumFilterChange(o.albumIds,o.notInAlbum)}else if(e==="filter:up")this.handleScrollDrawer(-1);else if(e==="filter:down")this.handleScrollDrawer(1);else if(e.startsWith("filter:alb:")){const o=e.slice(11),c=Uh(this.snapshot.filterAlbumIds,this.snapshot.filterNotInAlbum,o);this.callbacks.onAlbumFilterChange(c.albumIds,c.notInAlbum)}return}if(this.openDrawer==="search"){if(e==="search:input")this.onOpenTextInput("search");else if(e==="search:clear")this.callbacks.onSearchQueryChange("",!0,!1);else if(e==="search:open-filter")this.setDrawer("filter");else if(e==="search:clear-history")this.callbacks.onClearSearchHistory();else if(e.startsWith("search:hist:")){const o=t;this.callbacks.onSearchQueryChange(o,!0,!0)}return}if(this.openDrawer==="comments"){if(e==="comments:up")this.handleScrollDrawer(-1);else if(e==="comments:down")this.handleScrollDrawer(1);else if(e==="comments:add")this.onOpenTextInput("comment");else if(e.startsWith("comment:")){const o=t,c=this.snapshot.comments.find(l=>l.id===o);c&&(this.callbacks.onJumpToComment(c),this.setDrawer("none"))}return}if(this.openDrawer==="room"){e==="room:recenter"?(this.onResetPosition(),this.setDrawer("none")):e==="room:folder"?(a=(r=this.callbacks).onOpenSourcePicker)==null||a.call(r):e==="room:call"?(this.callbacks.onStartVideoCall(),this.setDrawer("none")):e==="room:exit"&&this.callbacks.onExitVr();return}if(this.openDrawer==="sound")if(e==="sound:add-folder")this.callbacks.onSoundBankPickFolder();else if(e==="sound:add-files")this.callbacks.onSoundBankPickFiles();else if(e==="sound:unlock")this.callbacks.onSoundBankUnlockAutoplay();else if(e==="sound:toggle-play")this.snapshot.soundBankPlayback.autoplayBlocked?this.callbacks.onSoundBankUnlockAutoplay():this.callbacks.onSoundBankTogglePlay();else if(e==="sound:prev")this.callbacks.onSoundBankPrev();else if(e==="sound:next")this.callbacks.onSoundBankNext();else if(e==="sound:shuffle")this.callbacks.onSoundBankToggleShuffle();else if(e==="sound:repeat")this.callbacks.onSoundBankCycleRepeat();else if(e==="sound:mute")this.callbacks.onSoundBankToggleMute();else if(e==="sound:page-up")this.handleScrollDrawer(-1);else if(e==="sound:page-down")this.handleScrollDrawer(1);else if(e==="sound:all-toggle"){const o=this.snapshot.soundBankTracks.length>0&&this.snapshot.soundBankTracks.every(c=>c.enabled);this.callbacks.onSoundBankSetAllEnabled(!o)}else if(e==="sound:clear-dedicated")this.callbacks.onSoundBankClearDedicated();else if(e.startsWith("sound:play:")){const o=t;this.snapshot.soundBankPlayback.activeTrackId===o?this.callbacks.onSoundBankTogglePlay():this.callbacks.onSoundBankPlayTrack(o)}else if(e.startsWith("sound:toggle:"))this.callbacks.onSoundBankToggleTrackEnabled(t);else if(e.startsWith("sound:up:")){const o=t;o>0&&this.callbacks.onSoundBankReorderTracks(o,o-1)}else if(e.startsWith("sound:down:")){const o=t;o<this.snapshot.soundBankTracks.length-1&&this.callbacks.onSoundBankReorderTracks(o,o+1)}else e.startsWith("sound:remove:")&&this.callbacks.onSoundBankRemoveTrack(t)}redrawNavBar(){var P,R;const e=this.navPanel.beginDraw(),t=this.navPanel.pixelWidth,i=this.navPanel.pixelHeight;e.fillStyle="rgba(10, 10, 10, 0.92)",Ue(e,4,4,t-8,i-8,28),e.fill(),e.strokeStyle=S.borderStrong,e.lineWidth=2,e.stroke(),e.fillStyle="rgba(255,255,255,0.28)",Ue(e,t*.5-48,10,96,6,3),e.fill();const n=this.snapshot.filterNotInAlbum||this.snapshot.filterAlbumIds.length>0,r=this.snapshot.activeTab==="albums"&&!!this.snapshot.activeAlbumId,a=this.snapshot.videoCallAllowed&&(this.snapshot.peerOnline||this.snapshot.callStatus!=="idle"),o=this.capabilities.ar&&this.capabilities.vr,c=[{id:"drag:grip",icon:"grip",w:50,kind:"drag"},{id:"tab:all",icon:"images",w:68,active:this.snapshot.activeTab==="all"},{id:"tab:albums",icon:r?"arrow-left":"folder-heart",w:68,active:this.snapshot.activeTab==="albums"},{id:"tab:search",icon:"search",w:68,active:this.snapshot.activeTab==="search"||this.openDrawer==="search"},{id:"tab:comments",icon:"message-circle",w:68,active:this.snapshot.activeTab==="comments"||this.openDrawer==="comments",badge:this.snapshot.comments.length>0?String(Math.min(99,this.snapshot.comments.length)):void 0}],l=this.snapshot.soundBankPlayback,h=!!l.activeTrackId&&!l.paused&&!l.autoplayBlocked,d=l.autoplayBlocked||this.snapshot.soundBankTracks.some(v=>v.source==="dedicated")&&!!((P=this.snapshot.soundBankAudioSourceStatus)!=null&&P.ready)&&!((R=this.snapshot.soundBankAudioSourceStatus)!=null&&R.providerOnline),u=[{id:"btn:sort",icon:"sort",w:64,active:this.openDrawer==="sort"},{id:"btn:filter",icon:"filter",w:64,active:this.openDrawer==="filter"||n,dotColor:n?S.online:void 0},{id:"btn:sound",icon:"music",w:64,active:this.openDrawer==="sound",dotColor:d?S.warn:h?S.online:void 0},{id:"btn:options",icon:"sliders",w:64,active:this.openDrawer==="options"},{id:"btn:room",icon:"radio",w:64,active:this.openDrawer==="room",dotColor:this.snapshot.connStatus==="connected"&&this.snapshot.peerOnline?S.online:S.warn},...a?[{id:"btn:call",icon:"video",w:64,active:this.snapshot.callStatus==="active",dotColor:this.snapshot.callStatus==="active"?S.online:void 0}]:[],...o?[{id:"btn:mr",icon:this.sessionMode==="ar"?"glasses":"sparkles",w:64,active:this.sessionMode==="ar"}]:[],{id:"btn:hide",icon:"eye-off",w:64},{id:"btn:exit",icon:"log-out",w:64,tone:"danger"}],f=8,g=2,M=v=>v.reduce((w,H)=>w+H.w,0)+Math.max(0,v.length-1)*f,m=M(c)+f+g+f+M(u);let p=Math.max(16,Math.round((t-m)*.5));const y=26,E=74,T=v=>{const w=this.hoveredNavId===v.id,H=v.kind==="drag";e.fillStyle=v.tone==="danger"?w?"rgba(229,72,77,0.34)":"rgba(229,72,77,0.16)":H?w?"rgba(255,255,255,0.12)":"transparent":v.active?S.surfaceActive:w?S.surfaceHover:S.surface,Ue(e,p,y,v.w,E,18),e.fill(),H||(e.strokeStyle=v.active||w?S.borderStrong:S.border,e.lineWidth=1.5,e.stroke());const U=v.tone==="danger"?S.danger:H?w?S.text:S.textMuted:v.active||w?S.text:S.textSecondary;if(ln(e,v.icon,p+v.w*.5,y+E*.5,32,U,1.9),v.dotColor&&(e.fillStyle=v.dotColor,e.beginPath(),e.arc(p+v.w-13,y+13,5.5,0,Math.PI*2),e.fill()),v.badge){const O=v.badge.length>1?28:22,W=p+v.w-O-5,q=y+5;e.fillStyle=S.accent,Ue(e,W,q,O,20,6),e.fill(),e.fillStyle=S.accentText,e.font=`700 13px ${S.fontMono}`,e.textAlign="center",e.textBaseline="middle",e.fillText(v.badge,W+O*.5,q+10.5)}this.navPanel.addRegion({id:v.id,x:p,y,w:v.w,h:E,kind:v.kind??"button"}),p+=v.w+f};for(const v of c)T(v);e.fillStyle=S.border,e.fillRect(p,y+14,g,E-28),p+=g+f;for(const v of u)T(v);this.navPanel.endDraw(),this.navDirty=!1}redrawShowBar(){const e=this.showBarPanel.beginDraw(),t=this.showBarPanel.pixelWidth,i=this.showBarPanel.pixelHeight;e.fillStyle=this.hoveredShowBar?"rgba(34,34,34,0.95)":"rgba(10,10,10,0.88)",Ue(e,4,4,t-8,i-8,28),e.fill(),e.strokeStyle=this.hoveredShowBar?S.borderStrong:S.border,e.lineWidth=2,e.stroke(),ln(e,"eye",54,i*.5,32,S.text,1.9),e.fillStyle=S.text,e.font=`600 24px ${S.fontSans}`,e.textAlign="left",e.textBaseline="middle",e.fillText("Menu",86,i*.52),this.showBarPanel.addRegion({id:"showbar",x:0,y:0,w:t,h:i,kind:"button"}),this.showBarPanel.endDraw(),this.showBarDirty=!1}redrawFab(){const e=this.fabPanel.beginDraw(),t=this.fabPanel.pixelWidth,i=this.fabPanel.pixelHeight;e.fillStyle=this.hoveredFab?"#ffffff":S.accent,e.beginPath(),e.arc(t*.5,i*.5,t*.44,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(0,0,0,0.22)",e.lineWidth=4,e.stroke(),j0(e,t*.5,i*.5,58,S.accentText),this.fabPanel.addRegion({id:"fab",x:0,y:0,w:t,h:i,kind:"button"}),this.fabPanel.endDraw(),this.fabDirty=!1}redrawShortcuts(){const e=this.shortcutsPanel.beginDraw(),t=this.shortcutsPanel.pixelWidth,i=this.shortcutsPanel.pixelHeight;e.fillStyle="rgba(10, 10, 10, 0.94)",Ue(e,4,4,t-8,i-8,24),e.fill(),e.strokeStyle=S.borderStrong,e.lineWidth=2,e.stroke(),e.fillStyle=S.textSecondary,e.font=`600 20px ${S.fontSans}`,e.textAlign="left",e.textBaseline="middle",e.fillText("Quick Overlays",22,36),e.fillStyle=this.hoveredShortcutId==="shortcuts-close"?S.surfaceHover:S.surface,Ue(e,t-62,14,44,44,12),e.fill(),ds(e,t-40,36,20,S.text),this.shortcutsPanel.addRegion({id:"shortcuts-close",x:t-62,y:14,w:44,h:44,kind:"button"});const n=[],r=[];for(let l=0;l<this.snapshot.shortcuts.length;l++){const h=this.snapshot.shortcuts[l];ra(h)?n.push(h):r.push(h)}let a=74;if(n.length>0){const l=Math.min(6,n.length),h=(t-44-(l-1)*10)/l;for(let d=0;d<Math.min(6,n.length);d++){const u=22+d*(h+10),f=`sc:e:${d}`;e.fillStyle=this.hoveredShortcutId===f?S.surfaceActive:S.surface,Ue(e,u,a,h,68,16),e.fill(),e.font=`36px ${S.fontSans}`,e.textAlign="center",e.textBaseline="middle",e.fillText(n[d],u+h*.5,a+36),this.shortcutsPanel.addRegion({id:f,x:u,y:a,w:h,h:68,kind:"button",data:n[d]})}a+=84}const o=2,c=(t-44-12)/o;for(let l=0;l<Math.min(6,r.length);l++){const h=Math.floor(l/o),u=22+l%o*(c+12),f=a+h*62,g=`sc:t:${l}`;nt(this.shortcutsPanel,e,{id:g,x:u,y:f,w:c,h:52,radius:14,label:r[l],bg:this.hoveredShortcutId===g?S.surfaceActive:S.surface,fg:S.text,font:`500 20px ${S.fontSans}`,border:S.border,data:r[l]})}this.shortcutsPanel.endDraw(),this.shortcutsDirty=!1}redrawDrawer(){if(this.openDrawer==="none")return;const e=this.drawerPanel.beginDraw(),t=this.drawerPanel.pixelWidth,i=this.drawerPanel.pixelHeight;e.fillStyle="rgba(10, 10, 10, 0.94)",Ue(e,4,4,t-8,i-8,26),e.fill(),e.strokeStyle=S.borderStrong,e.lineWidth=2,e.stroke();const n=this.snapshot.soundBankTracks.reduce((a,o)=>a+(o.enabled?1:0),0),r={none:"",search:"Search Gallery",comments:`Comments (${this.snapshot.comments.length})`,options:"VR Viewing Options",sort:"Sort Order",filter:"Album Filter",room:`Room · ${this.snapshot.partyCode}`,sound:this.snapshot.soundBankTracks.length>0?`Sound Bank (${n}/${this.snapshot.soundBankTracks.length})`:"Sound Bank"};e.fillStyle=S.text,e.font=`600 26px ${S.fontSans}`,e.textAlign="left",e.textBaseline="middle",e.fillText(r[this.openDrawer],28,44),e.fillStyle=this.hoveredDrawerId==="drawer-close"?S.surfaceHover:S.surface,Ue(e,t-74,18,52,52,14),e.fill(),ds(e,t-48,44,24,S.text),this.drawerPanel.addRegion({id:"drawer-close",x:t-74,y:18,w:52,h:52,kind:"button"}),e.fillStyle=S.border,e.fillRect(24,80,t-48,2),this.openDrawer==="options"?this.drawOptionsDrawer(e,t,i):this.openDrawer==="sort"?this.drawSortDrawer(e,t):this.openDrawer==="filter"?this.drawFilterDrawer(e,t,i):this.openDrawer==="search"?this.drawSearchDrawer(e,t,i):this.openDrawer==="comments"?this.drawCommentsDrawer(e,t,i):this.openDrawer==="room"?this.drawRoomDrawer(e,t):this.openDrawer==="sound"&&this.drawSoundDrawer(e,t,i),this.drawerPanel.endDraw(),this.drawerDirty=!1}drawOptionsDrawer(e,t,i){let n=96;const r=58,a=ia,o=t-a-fc;for(const f of xh){const g=this.options[f.key],M=(g-f.min)/Math.max(1e-4,f.max-f.min),m=`slider:${f.key}`,p=this.hoveredDrawerId===m||this.activeSliderKey===f.key;e.fillStyle=S.textSecondary,e.font=`500 22px ${S.fontSans}`,e.textAlign="left",e.textBaseline="middle",e.fillText(f.label,28,n+r*.5);const y=n+r*.5;e.fillStyle="rgba(255,255,255,0.16)",Ue(e,a,y-5,o,10,5),e.fill(),e.fillStyle=S.text,Ue(e,a,y-5,o*M,10,5),e.fill(),e.fillStyle=p?"#ffffff":S.text,e.beginPath(),e.arc(a+o*M,y,p?14:11,0,Math.PI*2),e.fill(),e.fillStyle=S.text,e.font=`500 20px ${S.fontMono}`,e.textAlign="right",e.fillText(f.format(g),t-28,y),this.drawerPanel.addRegion({id:m,x:a-14,y:n,w:o+28,h:r,kind:"slider"}),n+=r}const c=i-92,l=66,h=[{id:"toggle:overlap",label:`Overlap: ${this.options.allowOverlap?"On":"Off"}`,active:this.options.allowOverlap},{id:"toggle:freeMove",label:`Free move: ${this.options.freeMove?"On":"Off"}`,active:this.options.freeMove},...this.capabilities.ar&&this.capabilities.vr?[{id:"toggle:passthrough",label:this.sessionMode==="ar"?"Dark VR":"Passthrough",active:this.sessionMode==="ar"}]:[],{id:"act:recenter",label:"Reset view"},{id:"act:defaults",label:"Defaults"}],d=10,u=(t-56-d*(h.length-1))/h.length;for(let f=0;f<h.length;f++){const g=h[f],M=28+f*(u+d),m=this.hoveredDrawerId===g.id;nt(this.drawerPanel,e,{id:g.id,x:M,y:c,w:u,h:l,radius:16,label:g.label,bg:g.active?S.accent:m?S.surfaceActive:S.surface,fg:g.active?S.accentText:S.text,font:`600 18px ${S.fontSans}`,border:m?S.borderStrong:S.border,truncatePadding:14})}}drawSortDrawer(e,t){let i=108;for(const n of Fh){const r=`sort:${n.sortBy}:${n.sortOrder}`,a=this.snapshot.sortBy===n.sortBy&&this.snapshot.sortOrder===n.sortOrder,o=this.hoveredDrawerId===r;nt(this.drawerPanel,e,{id:r,x:28,y:i,w:t-56,h:82,radius:18,label:n.label,bg:a?S.surfaceActive:o?S.surfaceHover:S.surface,fg:S.text,font:`${a?600:500} 24px ${S.fontSans}`,border:a?S.borderStrong:S.border,textAlign:"left",textOffsetX:24,truncatePadding:140}),a&&(e.fillStyle=S.online,e.font=`600 24px ${S.fontSans}`,e.textAlign="right",e.textBaseline="middle",e.fillText("Active",t-52,i+41)),i+=96}}drawFilterDrawer(e,t,i){this.clampScrollIndices();const n=new Set(this.snapshot.filterAlbumIds),r=(l,h,d,u,f=!1)=>{nt(this.drawerPanel,e,{id:l,x:h,y:98,w:d,h:58,radius:14,label:u,bg:f?S.accent:this.hoveredDrawerId===l?S.surfaceActive:S.surface,fg:f?S.accentText:S.text,font:`600 20px ${S.fontSans}`})};r("filter:none",28,280,"Not in any album",this.snapshot.filterNotInAlbum),r("filter:clear",t-180,152,"Clear all",!1);const a=this.snapshot.albums,o=a.slice(this.filterScrollIdx,this.filterScrollIdx+6);let c=174;for(const l of o){const h=`filter:alb:${l.id}`,d=n.has(l.id);nt(this.drawerPanel,e,{id:h,x:28,y:c,w:t-56,h:62,radius:14,label:l.name,bg:d?S.surfaceActive:this.hoveredDrawerId===h?S.surfaceHover:S.surface,fg:S.text,font:`500 22px ${S.fontSans}`,border:d?S.online:S.border,textAlign:"left",textOffsetX:20,truncatePadding:154}),e.fillStyle=d?S.online:S.textMuted,e.font=`500 20px ${S.fontMono}`,e.textAlign="right",e.textBaseline="middle",e.fillText(d?`✓ ${l.assetCount}`:`${l.assetCount}`,t-48,c+31),c+=70}if(a.length>6){const l=i-74,h=(d,u,f,g)=>{nt(this.drawerPanel,e,{id:d,x:u,y:l,w:f,h:54,radius:14,label:g,bg:this.hoveredDrawerId===d?S.surfaceActive:S.surface,fg:S.text,font:`600 20px ${S.fontSans}`})};h("filter:up",28,120,"▲ Up"),h("filter:down",162,120,"▼ Down"),e.fillStyle=S.textMuted,e.font=`500 18px ${S.fontMono}`,e.textAlign="right",e.textBaseline="middle",e.fillText(`${this.filterScrollIdx+1}–${Math.min(a.length,this.filterScrollIdx+6)} / ${a.length}`,t-28,l+27)}}drawSearchDrawer(e,t,i){const n=t-230;nt(this.drawerPanel,e,{id:"search:input",x:28,y:106,w:n,h:74,radius:16,label:this.snapshot.searchInput||"Tap to search by filename…",bg:this.hoveredDrawerId==="search:input"?S.surfaceHover:S.surface,fg:this.snapshot.searchInput?S.text:S.textMuted,font:`500 24px ${S.fontSans}`,border:S.borderStrong,textAlign:"left",textOffsetX:20,truncatePadding:36});const r=28+n+12;nt(this.drawerPanel,e,{id:"search:clear",x:r,y:106,w:76,h:74,radius:16,label:"Clr",bg:this.hoveredDrawerId==="search:clear"?S.surfaceActive:S.surface,fg:S.textSecondary,font:`500 20px ${S.fontSans}`,truncate:!1});const a=r+88,o=t-a-28;nt(this.drawerPanel,e,{id:"search:open-filter",x:a,y:106,w:o,h:74,radius:16,label:"Filter",bg:this.hoveredDrawerId==="search:open-filter"?S.surfaceActive:S.surface,fg:S.text,font:`500 20px ${S.fontSans}`}),e.fillStyle=S.textSecondary,e.font=`500 20px ${S.fontSans}`,e.textAlign="left",e.textBaseline="middle";const c=this.snapshot.loadingSearch?"Searching…":`${this.snapshot.searchResults.length} results shown in carousel`;if(e.fillText(c,32,214),this.snapshot.searchHistory.length>0){e.fillStyle=S.textMuted,e.font=`600 18px ${S.fontMono}`,e.fillText("RECENT",32,268),e.fillStyle=S.danger,e.textAlign="right",e.fillText("Clear history",t-32,268),this.drawerPanel.addRegion({id:"search:clear-history",x:t-180,y:248,w:152,h:42,kind:"button"});let l=28,h=296;for(let d=0;d<Math.min(10,this.snapshot.searchHistory.length);d++){const u=this.snapshot.searchHistory[d];e.font=`500 21px ${S.fontSans}`;const f=Math.min(260,Math.max(100,e.measureText(u).width+40));if(l+f>t-28&&(l=28,h+=64),h+52>i-16)break;const g=`search:hist:${d}`;nt(this.drawerPanel,e,{id:g,x:l,y:h,w:f,h:52,radius:14,label:u,bg:this.hoveredDrawerId===g?S.surfaceActive:S.surface,fg:S.text,font:`500 21px ${S.fontSans}`,border:S.border,truncatePadding:24,data:u}),l+=f+12}}}drawCommentsDrawer(e,t,i){this.clampScrollIndices();const n=this.snapshot.comments;if(n.length===0)e.fillStyle=S.textMuted,e.font=`500 24px ${S.fontSans}`,e.textAlign="center",e.textBaseline="middle",e.fillText("No comments yet — tap the chat button to add one",t*.5,i*.48);else{const o=n.slice(this.commentsScrollIdx,this.commentsScrollIdx+5);let c=98;for(let l=0;l<o.length;l++){const h=o[l],d=`comment:${h.id}`,u=this.hoveredDrawerId===d;nt(this.drawerPanel,e,{id:d,x:28,y:c,w:t-56,h:86,radius:16,bg:u?S.surfaceHover:S.surface,border:u?S.borderStrong:S.border,data:h.id}),e.fillStyle=S.text,e.font=`500 22px ${S.fontSans}`,e.textAlign="left",e.textBaseline="middle",e.fillText(Yt(e,h.text,t-110),48,c+32),e.fillStyle=S.textMuted,e.font=`500 18px ${S.fontMono}`,e.fillText(Yt(e,Oh(h),t-110),48,c+62),c+=96}}const r=i-76,a=(o,c,l,h,d=!1)=>{nt(this.drawerPanel,e,{id:o,x:c,y:r,w:l,h:54,radius:14,label:h,bg:d?S.accent:this.hoveredDrawerId===o?S.surfaceActive:S.surface,fg:d?S.accentText:S.text,font:`600 20px ${S.fontSans}`})};n.length>5&&(a("comments:up",28,120,"▲ Newer"),a("comments:down",160,120,"▼ Older")),a("comments:add",t-210,182,"+ Comment",!0)}drawRoomDrawer(e,t){var a;let i=108;const n=(o,c,l)=>{e.fillStyle=S.surface,Ue(e,28,i,t-56,68,16),e.fill(),e.fillStyle=S.textSecondary,e.font=`500 22px ${S.fontSans}`,e.textAlign="left",e.textBaseline="middle",e.fillText(o,52,i+34),e.fillStyle=S.text,e.font=`500 22px ${S.fontMono}`,e.textAlign="right";const h=t-240,d=Yt(e,c,h);e.fillText(d,t-52,i+34),l&&(e.fillStyle=l,e.beginPath(),e.arc(t-64-e.measureText(d).width-14,i+34,7,0,Math.PI*2),e.fill()),i+=80};n("Host",this.snapshot.presence.hosts>0?"Online":"Offline",this.snapshot.presence.hosts>0?S.online:S.warn),n("Visitor",this.snapshot.presence.visitors>0?`${this.snapshot.presence.visitors} joined`:"Waiting",this.snapshot.presence.visitors>0?S.online:S.warn),n("Source",(a=this.snapshot.sourceStatus)!=null&&a.ready?`${this.snapshot.sourceStatus.sourceName||"Gallery"}${typeof this.snapshot.sourceStatus.itemCount=="number"?` (${this.snapshot.sourceStatus.itemCount})`:""}`:"Not attached"),i+=16;const r=[{id:"room:recenter",label:"Recenter view"}];this.callbacks.onOpenSourcePicker&&r.push({id:"room:folder",label:"Switch source"}),this.snapshot.videoCallAllowed&&this.snapshot.peerOnline&&r.push({id:"room:call",label:this.snapshot.callStatus==="active"?"Show video call":"Start video call"}),r.push({id:"room:exit",label:"Exit VR",danger:!0});for(const o of r){const c=this.hoveredDrawerId===o.id;nt(this.drawerPanel,e,{id:o.id,x:28,y:i,w:t-56,h:66,radius:16,label:o.label,bg:o.danger?c?"rgba(229,72,77,0.32)":"rgba(229,72,77,0.16)":c?S.surfaceActive:S.surface,fg:o.danger?S.danger:S.text,font:`600 22px ${S.fontSans}`}),i+=78}}drawSoundDrawer(e,t,i){this.clampScrollIndices();const n=this.snapshot.soundBankTracks,r=this.snapshot.soundBankPlayback,a=this.snapshot.soundBankAudioSourceStatus;n.length>0&&(nt(this.drawerPanel,e,{id:"sound:add-folder",x:t-322,y:18,w:118,h:52,radius:14,label:"+ Folder",bg:this.hoveredDrawerId==="sound:add-folder"?S.surfaceActive:S.surface,fg:S.text,font:`600 18px ${S.fontSans}`,border:S.border}),nt(this.drawerPanel,e,{id:"sound:add-files",x:t-194,y:18,w:108,h:52,radius:14,label:"+ Files",bg:this.hoveredDrawerId==="sound:add-files"?S.surfaceActive:S.surface,fg:S.text,font:`600 18px ${S.fontSans}`,border:S.border}));const o=n.reduce((L,ie)=>L+(ie.source==="dedicated"?1:0),0),c=o>0&&!!(a!=null&&a.ready)&&!(a!=null&&a.providerOnline);let l=94;if(r.autoplayBlocked?(e.fillStyle="rgba(229, 169, 60, 0.14)",Ue(e,28,l,t-56,48,14),e.fill(),e.strokeStyle="rgba(229, 169, 60, 0.45)",e.lineWidth=1.5,e.stroke(),e.fillStyle=S.warn,e.font=`500 19px ${S.fontSans}`,e.textAlign="left",e.textBaseline="middle",e.fillText("Audio paused by browser",46,l+24),nt(this.drawerPanel,e,{id:"sound:unlock",x:t-152,y:l+6,w:116,h:36,radius:10,label:"Enable",bg:S.warn,fg:S.accentText,font:`600 18px ${S.fontSans}`}),l+=58):c&&(e.fillStyle="rgba(229, 169, 60, 0.12)",Ue(e,28,l,t-56,44,12),e.fill(),e.fillStyle=S.warn,e.font=`500 18px ${S.fontSans}`,e.textAlign="left",e.textBaseline="middle",e.fillText(`Audio source offline · waiting for ${(a==null?void 0:a.ownerRole)??"peer"}`,46,l+22),l+=54),n.length===0){e.fillStyle=S.text,e.font=`600 24px ${S.fontSans}`,e.textAlign="center",e.textBaseline="middle",e.fillText("No audio tracks",t*.5,250),e.fillStyle=S.textMuted,e.font=`500 19px ${S.fontSans}`,e.fillText("Audio files in a local gallery folder appear here, or add a folder or files",t*.5,294),nt(this.drawerPanel,e,{id:"sound:add-folder",x:t*.5-244,y:348,w:236,h:64,radius:16,label:"Choose audio folder",bg:this.hoveredDrawerId==="sound:add-folder"?"#ffffff":S.accent,fg:S.accentText,font:`600 20px ${S.fontSans}`}),nt(this.drawerPanel,e,{id:"sound:add-files",x:t*.5+8,y:348,w:236,h:64,radius:16,label:"Pick audio files",bg:this.hoveredDrawerId==="sound:add-files"?S.surfaceActive:S.surface,fg:S.text,font:`600 20px ${S.fontSans}`,border:S.borderStrong});return}const h=r.activeTrackId?n.find(L=>L.id===r.activeTrackId)??null:null,d=!!h&&!r.paused&&!r.autoplayBlocked,u=n.reduce((L,ie)=>L+(ie.enabled?1:0),0),f=this.getEffectiveSoundDuration(),g=this.soundScrubTime!==null?this.soundScrubTime:r.currentTime,M=f>0?Math.min(1,Math.max(0,g/f)):0,m=164;e.fillStyle=S.surface,Ue(e,28,l,t-56,m,18),e.fill(),e.strokeStyle=S.border,e.lineWidth=1.5,e.stroke(),d&&(e.fillStyle=S.online,e.beginPath(),e.arc(52,l+30,5.5,0,Math.PI*2),e.fill()),e.fillStyle=S.text,e.font=`600 22px ${S.fontSans}`,e.textAlign="left",e.textBaseline="middle";const p=d?68:48;e.fillText(Yt(e,h?h.title:"No track selected",t-p-240),p,l+30);const y=r.error&&r.errorTrackId===r.activeTrackId?Yt(e,r.error,210):r.buffering?"Buffering…":"";y&&(e.fillStyle=r.error&&r.errorTrackId===r.activeTrackId?S.danger:S.textMuted,e.font=`500 17px ${S.fontSans}`,e.textAlign="right",e.fillText(y,t-48,l+30));const E=l+72,T=t-Xi-pc;e.fillStyle=S.textMuted,e.font=`500 17px ${S.fontMono}`,e.textAlign="left",e.fillText(Nn(g),48,E),e.textAlign="right",e.fillText(f>0?Nn(f):"--:--",t-48,E),e.fillStyle="rgba(255,255,255,0.14)",Ue(e,Xi,E-4,T,8,4),e.fill(),r.bufferedPct>0&&(e.fillStyle="rgba(255,255,255,0.22)",Ue(e,Xi,E-4,T*(r.bufferedPct/100),8,4),e.fill()),e.fillStyle=S.text,Ue(e,Xi,E-4,T*M,8,4),e.fill();const P=this.hoveredDrawerId==="sound:seek"||this.activeSoundSlider==="seek";h&&f>0&&(e.fillStyle=P?"#ffffff":S.text,e.beginPath(),e.arc(Xi+T*M,E,P?12:9,0,Math.PI*2),e.fill(),this.drawerPanel.addRegion({id:"sound:seek",x:Xi-12,y:E-22,w:T+24,h:44,kind:"slider"}));const R=l+102,v=48,w=(L,ie,ne,K,re,ve)=>{const Te=this.hoveredDrawerId===L,le=re?Te?"#ffffff":S.accent:K?"rgba(76, 195, 138, 0.18)":Te?S.surfaceActive:"rgba(255,255,255,0.05)",De=re?S.accentText:K?S.online:Te?S.text:S.textSecondary;nt(this.drawerPanel,e,{id:L,x:ie,y:R,w:ne,h:v,radius:re?24:12,bg:le,border:K?"rgba(76, 195, 138, 0.4)":re?null:S.border}),ve(ie+ne*.5,R+v*.5,De)};w("sound:shuffle",48,52,r.shuffle,!1,(L,ie,ne)=>ln(e,"shuffle",L,ie,24,ne,2)),w("sound:prev",112,56,!1,!1,(L,ie,ne)=>ln(e,"skip-back",L,ie,24,ne,2)),w("sound:toggle-play",180,68,!1,!0,(L,ie,ne)=>d?mh(e,L,ie,26,ne):gr(e,L+2,ie,26,ne)),w("sound:next",260,56,!1,!1,(L,ie,ne)=>ln(e,"skip-forward",L,ie,24,ne,2)),w("sound:repeat",328,52,r.repeatMode!=="off",!1,(L,ie,ne)=>ln(e,r.repeatMode==="one"?"repeat-1":"repeat",L,ie,24,ne,2));const H=r.muted?0:r.volume;w("sound:mute",494,52,!1,!1,(L,ie,ne)=>gh(e,L,ie,26,r.muted||H===0,ne));const U=R+v*.5;e.fillStyle="rgba(255,255,255,0.14)",Ue(e,ns,U-4,ss,8,4),e.fill(),e.fillStyle=S.textSecondary,Ue(e,ns,U-4,ss*H,8,4),e.fill();const O=this.hoveredDrawerId==="sound:volume"||this.activeSoundSlider==="volume";e.fillStyle=O?"#ffffff":S.text,e.beginPath(),e.arc(ns+ss*H,U,O?11:8.5,0,Math.PI*2),e.fill(),this.drawerPanel.addRegion({id:"sound:volume",x:ns-10,y:R,w:ss+20,h:v,kind:"slider"}),e.fillStyle=S.textMuted,e.font=`500 16px ${S.fontMono}`,e.textAlign="right",e.textBaseline="middle",e.fillText(`${Math.round(H*100)}%`,t-48,U),l+=m+12;const W=this.getSoundPageSize(),q=n.slice(this.soundScrollIdx,this.soundScrollIdx+W),I=54,$=8;for(let L=0;L<q.length;L++){const ie=q[L],ne=this.soundScrollIdx+L,K=r.activeTrackId===ie.id,re=K&&d,ve=ie.source==="dedicated",Te=ie.enabled?1:.45,le=`sound:toggle:${ie.id}`,De=this.hoveredDrawerId===le;nt(this.drawerPanel,e,{id:le,x:28,y:l,w:52,h:I,radius:12,bg:De?S.surfaceActive:S.surface,border:ie.enabled?S.borderStrong:S.border,data:ie.id}),e.fillStyle=ie.enabled?S.accent:S.bg,Ue(e,42,l+15,24,24,6),e.fill(),e.strokeStyle=ie.enabled?S.accent:"rgba(255,255,255,0.28)",e.lineWidth=1.8,e.stroke(),ie.enabled&&ln(e,"check",54,l+27,18,S.accentText,2.4);const Be=48,be=6,Ne=ve?Be+be:0,qe=Be*2+be+Ne,ye=88,Ye=t-28-qe-8-ye,it=`sound:play:${ie.id}`,et=this.hoveredDrawerId===it;nt(this.drawerPanel,e,{id:it,x:ye,y:l,w:Ye,h:I,radius:12,bg:K?S.surfaceActive:et?S.surfaceHover:S.surface,border:K?S.borderStrong:S.border,alpha:Te,data:ie.id}),e.save(),e.globalAlpha=Te;let Ke=ye+18;const ft=l+I*.5;re&&(e.fillStyle=S.online,e.beginPath(),e.arc(Ke+4,ft,5,0,Math.PI*2),e.fill(),Ke+=18),e.fillStyle=K?S.text:S.textSecondary,e.font=`${K?600:500} 20px ${S.fontSans}`,e.textAlign="left",e.textBaseline="middle";const lt=ie.duration&&ie.duration>0?Nn(ie.duration):"";e.fillText(Yt(e,ie.title,Ye-(Ke-ye)-(lt?84:20)),Ke,ft),lt&&(e.fillStyle=S.textMuted,e.font=`500 17px ${S.fontMono}`,e.textAlign="right",e.fillText(lt,ye+Ye-16,ft)),e.restore();let dt=ye+Ye+8;const pt=`sound:up:${ne}`;nt(this.drawerPanel,e,{id:pt,x:dt,y:l,w:Be,h:I,radius:12,bg:this.hoveredDrawerId===pt&&ne>0?S.surfaceActive:S.surface,border:S.border,alpha:ne>0?1:.35,data:ne}),Qa(e,dt+Be*.5,l+I*.5,22,"up",ne>0?S.textSecondary:S.textMuted),dt+=Be+be;const gt=`sound:down:${ne}`,F=ne<n.length-1;if(nt(this.drawerPanel,e,{id:gt,x:dt,y:l,w:Be,h:I,radius:12,bg:this.hoveredDrawerId===gt&&F?S.surfaceActive:S.surface,border:S.border,alpha:F?1:.35,data:ne}),Qa(e,dt+Be*.5,l+I*.5,22,"down",F?S.textSecondary:S.textMuted),dt+=Be+be,ve){const Ct=`sound:remove:${ie.id}`,rt=this.hoveredDrawerId===Ct;nt(this.drawerPanel,e,{id:Ct,x:dt,y:l,w:Be,h:I,radius:12,bg:rt?"rgba(229,72,77,0.28)":S.surface,border:S.border,data:ie.id}),ds(e,dt+Be*.5,l+I*.5,20,rt?S.danger:S.textMuted)}l+=I+$}const J=i-70,X=50;n.length>W&&(nt(this.drawerPanel,e,{id:"sound:page-up",x:28,y:J,w:108,h:X,radius:12,label:"▲ Up",bg:this.hoveredDrawerId==="sound:page-up"?S.surfaceActive:S.surface,fg:S.text,font:`600 18px ${S.fontSans}`,border:S.border}),nt(this.drawerPanel,e,{id:"sound:page-down",x:146,y:J,w:112,h:X,radius:12,label:"▼ Down",bg:this.hoveredDrawerId==="sound:page-down"?S.surfaceActive:S.surface,fg:S.text,font:`600 18px ${S.fontSans}`,border:S.border}),e.fillStyle=S.textMuted,e.font=`500 17px ${S.fontMono}`,e.textAlign="left",e.textBaseline="middle",e.fillText(`${this.soundScrollIdx+1}–${Math.min(n.length,this.soundScrollIdx+W)} / ${n.length}`,274,J+X*.5));const se=n.length>0&&u===n.length,B=o>0?152:0,C=t-28-B-(B>0?10:0)-148;if(nt(this.drawerPanel,e,{id:"sound:all-toggle",x:C,y:J,w:148,h:X,radius:12,label:se?"Uncheck all":"Check all",bg:this.hoveredDrawerId==="sound:all-toggle"?S.surfaceActive:S.surface,fg:S.text,font:`600 18px ${S.fontSans}`,border:S.border}),o>0){const L=this.hoveredDrawerId==="sound:clear-dedicated";nt(this.drawerPanel,e,{id:"sound:clear-dedicated",x:t-28-B,y:J,w:B,h:X,radius:12,label:"Clear added",bg:L?"rgba(229,72,77,0.3)":"rgba(229,72,77,0.14)",fg:S.danger,font:`600 18px ${S.fontSans}`,border:"rgba(229,72,77,0.3)"})}}update(){this.barHidden?this.showBarDirty&&this.redrawShowBar():(this.navDirty&&this.redrawNavBar(),this.fabDirty&&this.redrawFab(),this.shortcutsOpen&&this.shortcutsDirty&&this.redrawShortcuts(),this.openDrawer!=="none"&&this.drawerDirty&&this.redrawDrawer())}dispose(){this.navPanel.dispose(),this.showBarPanel.dispose(),this.drawerPanel.dispose(),this.fabPanel.dispose(),this.shortcutsPanel.dispose()}}function mc(s){return Number.isFinite(s)?s>1?Math.min(1,Math.max(0,s/100)):Math.min(1,Math.max(0,s)):.5}class _v{constructor(e){x(this,"root",new ti);x(this,"interactables",[]);x(this,"callbacks");x(this,"resolveAnchor");x(this,"overlayMap",new Map);x(this,"typingPanel");x(this,"typingSig","");x(this,"activeSearchTypingText","");x(this,"remoteHeartPanel");x(this,"lastRemoteHeartId",-1);x(this,"remoteHeartTimer",0);x(this,"remoteHeartTarget",new k);x(this,"tmpPos",new k);x(this,"tmpRel",new k);x(this,"placedX",[]);x(this,"placedY",[]);x(this,"lastDragEmitAt",0);x(this,"lastOverlaysRef",null);this.callbacks=e.callbacks,this.resolveAnchor=e.resolveAnchor,this.root.name="vr-spatial-overlays",this.typingPanel=new Vt({pixelWidth:720,pixelHeight:160,worldWidth:.72,worldHeight:.16,name:"vr-typing-indicator",renderOrder:72,depthTest:!1}),this.typingPanel.mesh.visible=!1,this.root.add(this.typingPanel.mesh),this.remoteHeartPanel=new Vt({pixelWidth:192,pixelHeight:192,worldWidth:.28,worldHeight:.28,name:"vr-remote-heart-burst",renderOrder:73,depthTest:!1}),this.remoteHeartPanel.mesh.visible=!1;const t=this.remoteHeartPanel.beginDraw();wo(t,96,100,120,!0,S.heart),this.remoteHeartPanel.endDraw(),this.root.add(this.remoteHeartPanel.mesh)}rebuildInteractables(){this.interactables.length=0;for(const e of this.overlayMap.values())this.interactables.push(e.panel.mesh)}createOverlayPanel(e,t){const i=new Vt({pixelWidth:t?180:640,pixelHeight:t?180:108,worldWidth:t?.2:.64,worldHeight:t?.2:.108,name:`vr-overlay:${e.id}`,renderOrder:70,depthTest:!1});return i.mesh.userData={vrRole:"overlay-item",overlayId:e.id,vrGrabbableId:`overlay:${e.id}`},this.drawOverlay(i,e,t),i}drawOverlay(e,t,i){const n=e.beginDraw(),r=e.pixelWidth,a=e.pixelHeight;if(i)n.font=`108px ${S.fontSans}`,n.textAlign="center",n.textBaseline="middle",n.fillText(t.text,r*.5,a*.54),e.addRegion({id:"body",x:0,y:0,w:r,h:a,kind:"drag"});else{n.fillStyle="rgba(10, 10, 10, 0.90)",Ue(n,4,4,r-8,a-8,28),n.fill(),n.strokeStyle=S.borderStrong,n.lineWidth=2,n.stroke(),n.fillStyle=S.text,n.font=`500 28px ${S.fontSans}`,n.textAlign="left",n.textBaseline="middle",n.fillText(Yt(n,t.text,r-96),28,a*.52);const o=r-66,c=26;nt(e,n,{id:"close",x:o,y:c,w:48,h:48,radius:14,bg:S.surface}),ds(n,o+24,c+24,20,S.textSecondary),e.addRegion({id:"body",x:4,y:4,w:o-8,h:a-8,kind:"drag"})}e.endDraw()}isTriggerGrabHit(e){var r;if(((r=e.object.userData)==null?void 0:r.vrRole)!=="overlay-item"||!e.uv)return!1;const t=e.object.userData.overlayId,i=this.overlayMap.get(t);if(!i)return!1;const n=i.panel.hitTestUv(e.uv);return(n==null?void 0:n.region.id)!=="close"}getOverlayObjectById(e){var t;return((t=this.overlayMap.get(e))==null?void 0:t.panel.mesh)??null}setSearchTypingText(e){this.activeSearchTypingText=e}emitOverlayMove(e,t,i,n){this.lastDragEmitAt=n,e.lastEmittedX=t,e.lastEmittedY=i,e.pendingMove=null,this.callbacks.onMoveOverlay(e.id,t,i)}handleOverlayGrabMove(e,t,i){const n=this.overlayMap.get(e);if(!n)return;n.userDragged=!0,n.positioned=!0,this.tmpRel.copy(n.panel.mesh.position).sub(t);const r=Math.cos(-i),a=Math.sin(-i),o=this.tmpRel.x*r-this.tmpRel.z*a,c=this.tmpRel.x*a+this.tmpRel.z*r,l=Math.max(.5,-c),h=Math.min(.92,Math.max(.08,.5+o/(l*1.45))),d=Math.min(.88,Math.max(.08,.5-this.tmpRel.y/(l*1.05))),u=performance.now();if(u-this.lastDragEmitAt<45){n.pendingMove={nx:h,ny:d};return}this.emitOverlayMove(n,h,d,u)}handleOverlayGrabEnd(e){const t=this.overlayMap.get(e);t!=null&&t.pendingMove&&this.emitOverlayMove(t,t.pendingMove.nx,t.pendingMove.ny,performance.now())}handleClick(e){var r;if(!e||((r=e.object.userData)==null?void 0:r.vrRole)!=="overlay-item"||!e.uv)return!1;const t=e.object.userData.overlayId,i=this.overlayMap.get(t);if(!i)return!1;if(i.isEmoji)return this.callbacks.onRemoveOverlay(t),!0;const n=i.panel.hitTestUv(e.uv);return(n==null?void 0:n.region.id)==="close"&&this.callbacks.onRemoveOverlay(t),!0}updateSnapshot(e){if(e.overlays!==this.lastOverlaysRef&&(e.overlays.length>0||this.overlayMap.size>0)){this.lastOverlaysRef=e.overlays;const t=new Set;let i=!1;for(const n of e.overlays){t.add(n.id);const r=this.overlayMap.get(n.id);if(r)(Math.abs(n.x-r.lastRemoteX)>.001||Math.abs(n.y-r.lastRemoteY)>.001)&&(r.lastRemoteX=n.x,r.lastRemoteY=n.y,Math.abs(n.x-r.lastEmittedX)<=.005&&Math.abs(n.y-r.lastEmittedY)<=.005||(r.userDragged=!1)),r.item=n,r.lastText!==n.text&&(r.lastText=n.text,r.isEmoji=ra(n.text),this.drawOverlay(r.panel,n,r.isEmoji));else{const a=ra(n.text),o=this.createOverlayPanel(n,a);this.root.add(o.mesh),this.overlayMap.set(n.id,{id:n.id,item:n,panel:o,isEmoji:a,positioned:!1,userDragged:!1,lastText:n.text,lastRemoteX:n.x,lastRemoteY:n.y,lastEmittedX:Number.NaN,lastEmittedY:Number.NaN,pendingMove:null,slotIndex:0}),i=!0}}for(const[n,r]of this.overlayMap.entries())t.has(n)||(this.root.remove(r.panel.mesh),r.panel.dispose(),this.overlayMap.delete(n),i=!0);i&&this.rebuildInteractables()}if(!this.activeSearchTypingText&&!e.typingText&&e.remoteTypingItems.length===0)this.typingSig!==""&&(this.typingSig="",this.typingPanel.mesh.visible=!1);else{const t=[];this.activeSearchTypingText?t.push({label:"Search",text:this.activeSearchTypingText}):e.typingText&&t.push({label:"You",text:e.typingText});for(const n of e.remoteTypingItems)t.push({label:e.peerRoleLabel,text:n.text});let i="";for(let n=0;n<t.length;n++)n>0&&(i+="|"),i+=`${t[n].label}:${t[n].text}`;if(i!==this.typingSig){this.typingSig=i,this.typingPanel.mesh.visible=!0;const n=this.typingPanel.beginDraw(),r=this.typingPanel.pixelWidth;let a=10;const o=Math.min(2,t.length);for(let c=0;c<o;c++){const l=t[c];n.fillStyle="rgba(10, 10, 10, 0.92)",Ue(n,8,a,r-16,66,20),n.fill(),n.strokeStyle=S.borderStrong,n.lineWidth=2,n.stroke(),n.fillStyle=S.textMuted,n.font=`600 18px ${S.fontMono}`,n.textAlign="left",n.textBaseline="middle";const h=`${l.label}: `;n.fillText(h,28,a+34);const d=n.measureText(h).width;n.fillStyle=S.text,n.font=`500 22px ${S.fontSans}`,n.fillText(J0(n,l.text+"▏",r-56-d),28+d,a+34),a+=76}this.typingPanel.endDraw()}}e.remoteHeartBurst&&e.remoteHeartBurst.id!==this.lastRemoteHeartId&&(this.lastRemoteHeartId=e.remoteHeartBurst.id,this.remoteHeartTimer=.78,this.resolveAnchor(e.remoteHeartBurst.anchor,e.remoteHeartBurst.x/100,e.remoteHeartBurst.y/100,this.remoteHeartTarget),this.remoteHeartPanel.mesh.position.copy(this.remoteHeartTarget),this.remoteHeartPanel.mesh.visible=!0)}update(e,t,i,n=performance.now()){if(this.overlayMap.size===0&&!this.typingPanel.mesh.visible&&this.remoteHeartTimer<=0)return;const r=Math.min(.05,e),a=this.overlayMap.size>0?Date.now():0,o=n,{fx:c,fz:l,rx:h,rz:d}=Yn(i);this.placedX.length=0,this.placedY.length=0;for(const u of this.overlayMap.values()){u.pendingMove&&o-this.lastDragEmitAt>=45&&this.emitOverlayMove(u,u.pendingMove.nx,u.pendingMove.ny,o);const f=u.item.expiresAt-a;if(f<=0){u.panel.mesh.visible=!1;continue}if(u.panel.mesh.visible=!0,!u.userDragged){const M=mc(u.item.x),m=mc(u.item.y);if(u.item.anchor&&!u.isEmoji)this.resolveAnchor(u.item.anchor,M,m,this.tmpPos);else{const y=u.isEmoji?(M-.5)*1.15:(M-.5)*.7;let E=(.5-m)*(u.isEmoji?.92:.78);for(let T=0;T<6;T++){let P=!1;for(let R=0;R<this.placedY.length;R++)if(Math.abs(this.placedY[R]-E)<.125&&Math.abs(this.placedX[R]-y)<.36){P=!0;break}if(!P)break;E-=.135}this.placedX.push(y),this.placedY.push(E),this.tmpPos.set(t.x+c*1.42+h*y,t.y+E,t.z+l*1.42+d*y)}u.positioned?u.panel.mesh.position.lerp(this.tmpPos,Math.min(1,r*12)):(u.panel.mesh.position.copy(this.tmpPos),u.positioned=!0)}u.panel.mesh.lookAt(t);const g=f<450?Math.max(0,f/450):1;u.panel.material.opacity=g}if(this.typingPanel.mesh.visible&&(this.typingPanel.mesh.position.set(t.x+c*1.35,t.y+.36,t.z+l*1.35),this.typingPanel.mesh.lookAt(t)),this.remoteHeartTimer>0){this.remoteHeartTimer=Math.max(0,this.remoteHeartTimer-r);const u=1-this.remoteHeartTimer/.78,f=u<.28?.35+u/.28*.95:1.3-(u-.28)*.35;this.remoteHeartPanel.mesh.scale.setScalar(f),this.remoteHeartPanel.material.opacity=u>.6?Math.max(0,(1-u)/.4):1,this.remoteHeartPanel.mesh.position.set(this.remoteHeartTarget.x,this.remoteHeartTarget.y+u*.12,this.remoteHeartTarget.z),this.remoteHeartPanel.mesh.lookAt(t),this.remoteHeartTimer<=0&&(this.remoteHeartPanel.mesh.visible=!1)}}dispose(){for(const e of this.overlayMap.values())e.panel.dispose();this.overlayMap.clear(),this.typingPanel.dispose(),this.remoteHeartPanel.dispose()}}const Sv=""+new URL("../assets/xrkeys.BAQbQCat.glb",import.meta.url).href,bv={key1:["q","Q","1"],key2:["w","W","2"],key3:["e","E","3"],key4:["r","R","4"],key5:["t","T","5"],key6:["y","Y","6"],key7:["u","U","7"],key8:["i","I","8"],key9:["o","O","9"],key10:["p","P","0"],key11:["a","A","@"],key12:["s","S","#"],key13:["d","D","$"],key14:["f","F","&"],key15:["g","G","*"],key16:["h","H","("],key17:["j","J",")"],key18:["k","K","'"],key19:["l","L",'"'],key21:["z","Z","-"],key22:["x","X","+"],key23:["c","C","="],key24:["v","V","/"],key25:["b","B",";"],key26:["n","N",":"],key27:["m","M","_"],key28:[",",",","!"],key29:[".",".","?"],keyspace:[" "," "," "]},gc=[["1","2","3","4","5","6","7","8","9","0"],["q","w","e","r","t","y","u","i","o","p"],["a","s","d","f","g","h","j","k","l","⌫"],["⇧","z","x","c","v","b","n","m",".","↵"],["Space"]];class Mv{constructor(e){x(this,"root",new ti);x(this,"interactables",[]);x(this,"callbacks");x(this,"fallbackPanel",null);x(this,"xrKeysGroup",new ti);x(this,"xrKeyboards",[]);x(this,"xrKeysMeta",[]);x(this,"xrKeyMask",null);x(this,"xrLongKeyMask",null);x(this,"xrSpaceKeyMask",null);x(this,"xrKeysMat",null);x(this,"xrMaskMat",null);x(this,"xrKeysetIndex",0);x(this,"xrUpper",!1);x(this,"xrNumber",!1);x(this,"xrLoadStarted",!1);x(this,"xrLoaded",!1);x(this,"xrLoadFailed",!1);x(this,"xrHoveredKeyMeta",null);x(this,"xrPressed",!1);x(this,"disposed",!1);x(this,"fallbackShift",!1);x(this,"fallbackHoveredKey",null);x(this,"fallbackDirty",!0);x(this,"active",!1);x(this,"mode","comment");x(this,"text","");x(this,"hiddenInput");x(this,"handleNativeInput",()=>{if(!this.active)return;const e=this.hiddenInput.value.slice(0,140);e!==this.text&&(this.text=e,this.callbacks.onTextChange(this.mode,this.text))});x(this,"handleNativeKeydown",e=>{this.active&&(e.key==="Enter"?(e.preventDefault(),e.stopPropagation(),this.applyCharacter("enter")):e.key==="Escape"&&(e.preventDefault(),e.stopPropagation(),this.close(!0)))});x(this,"xrKeyBounds",[]);this.callbacks=e,this.root.name="vr-text-input-root",this.root.visible=!1,this.xrKeysGroup.position.set(0,0,0),this.xrKeysGroup.rotation.x=Math.PI*.34,this.xrKeysGroup.scale.setScalar(2.2),this.root.add(this.xrKeysGroup),this.hiddenInput=document.createElement("input"),this.hiddenInput.type="text",this.hiddenInput.autocomplete="off",this.hiddenInput.tabIndex=-1,this.hiddenInput.setAttribute("aria-hidden","true"),this.hiddenInput.setAttribute("aria-label","VR text input"),this.hiddenInput.style.cssText="position:fixed;left:-9999px;bottom:0;width:1px;height:1px;opacity:0;pointer-events:none;font-size:16px;",this.hiddenInput.addEventListener("input",this.handleNativeInput),this.hiddenInput.addEventListener("keydown",this.handleNativeKeydown),document.body.appendChild(this.hiddenInput)}ensureFallbackPanel(){if(!this.fallbackPanel){const e=new Vt({pixelWidth:960,pixelHeight:420,worldWidth:.78,worldHeight:.34,name:"vr-kbd-fallback",renderOrder:60,depthTest:!1});e.mesh.position.set(0,0,0),e.mesh.userData={vrRole:"kbd-fallback",vrGrabbableId:"keyboard"},this.root.add(e.mesh),this.interactables.push(e.mesh),this.fallbackPanel=e}return this.fallbackPanel}disposeObjectTree(e,t){const i=new Set,n=new Set,r=new Set;e.traverse(a=>{const o=a;if(o.isMesh){o.geometry&&i.add(o.geometry);const c=Array.isArray(o.material)?o.material:o.material?[o.material]:[];for(const l of c){n.add(l);const h=l;h.map&&h.map!==t&&r.add(h.map)}}});for(const a of i)a.dispose();for(const a of r)a.dispose();for(const a of n)a.dispose()}async loadXrKeysGlb(){if(!this.xrLoadStarted){this.xrLoadStarted=!0;try{const{GLTFLoader:e}=await Gh(async()=>{const{GLTFLoader:E}=await import("./vr-gltf.DuPr-dwt.js");return{GLTFLoader:E}},[],import.meta.url);if(this.disposed)return;const n=(await new e().loadAsync(Sv)).scene;if(this.disposed){this.disposeObjectTree(n);return}const r=n.getObjectByName("lowercase"),a=n.getObjectByName("uppercase"),o=n.getObjectByName("number"),c=n.getObjectByName("shortkeymask"),l=n.getObjectByName("longkeymask"),h=n.getObjectByName("spacemask");if(!r||!a||!o||!c||!l||!h){this.disposeObjectTree(n),this.xrLoadFailed=!0,this.ensureFallbackPanel().mesh.visible=!0,this.fallbackDirty=!0;return}const d=r.material,u=(d==null?void 0:d.map)??null,f=new Set([r,a,o,c,l,h]),g=new Set,M=new Set,m=new Set;n.traverse(E=>{const T=E;if(!T.isMesh)return;!f.has(T)&&T.geometry&&M.add(T.geometry);const P=Array.isArray(T.material)?T.material:T.material?[T.material]:[];for(const R of P){g.add(R);const v=R;v.map&&v.map!==u&&m.add(v.map)}});const p=new Kt({map:u,transparent:!0,side:St,depthTest:!1,depthWrite:!1});r.material=p,a.material=p,o.material=p,r.renderOrder=60,a.renderOrder=60,o.renderOrder=60,r.userData={vrRole:"kbd-xrkeys",vrGrabbableId:"keyboard"},a.userData={vrRole:"kbd-xrkeys",vrGrabbableId:"keyboard"},o.userData={vrRole:"kbd-xrkeys",vrGrabbableId:"keyboard"};const y=new Kt({color:6712947,transparent:!0,opacity:.72,side:St,depthTest:!1,depthWrite:!1});c.material=y,l.material=y,h.material=y,c.renderOrder=61,l.renderOrder=61,h.renderOrder=61,c.position.y=5e-4,l.position.y=5e-4,h.position.y=5e-4,c.visible=!1,l.visible=!1,h.visible=!1;for(const E of M)E.dispose();for(const E of m)E.dispose();for(const E of g)E.dispose();if(this.xrKeysMat=p,this.xrMaskMat=y,this.xrKeyboards=[r,a,o],this.xrKeyMask=c,this.xrLongKeyMask=l,this.xrSpaceKeyMask=h,this.xrKeysMeta=n.children.filter(E=>E.name.startsWith("key")),this.xrKeyBounds=this.xrKeysMeta.map(E=>{const T=E.name,P=T==="keyspace"?.06675:T==="keydelete"||T==="keyenter"||T==="keyset"?.03225:.015;return{meta:E,x:E.position.x,z:E.position.z,halfW:P,halfH:.015}}),this.xrKeysGroup.add(r,a,o,c,l,h),this.interactables.push(r,a,o),this.xrLoaded=!0,this.fallbackPanel){const E=this.fallbackPanel.mesh,T=this.interactables.indexOf(E);T>=0&&this.interactables.splice(T,1),this.root.remove(E),this.fallbackPanel.dispose(),this.fallbackPanel=null}this.syncXrKeysetVisibility()}catch{this.disposed||(this.xrLoadFailed=!0,this.ensureFallbackPanel().mesh.visible=!0,this.fallbackDirty=!0)}}}syncXrKeysetVisibility(){for(let e=0;e<this.xrKeyboards.length;e++)this.xrKeyboards[e].visible=e===this.xrKeysetIndex,this.xrKeyboards[e].position.y=e===this.xrKeysetIndex?0:-.01}updateXrKeyHighlight(){this.xrKeyMask&&(this.xrKeyMask.visible=!1),this.xrLongKeyMask&&(this.xrLongKeyMask.visible=!1),this.xrSpaceKeyMask&&(this.xrSpaceKeyMask.visible=!1);const e=this.xrHoveredKeyMeta;if(!this.active||!this.xrLoaded||!e)return;const t=e.name,i=t==="keyspace"?this.xrSpaceKeyMask:t==="keydelete"||t==="keyenter"||t==="keyset"?this.xrLongKeyMask:this.xrKeyMask;i&&(i.position.set(e.position.x,8e-4,e.position.z),i.visible=!0,this.xrMaskMat&&this.xrMaskMat.color.setHex(this.xrPressed?16777215:6712947))}focusHiddenInput(){if(this.active)try{this.hiddenInput.focus({preventScroll:!0})}catch{}}isOpen(){return this.active}getMode(){return this.mode}getText(){return this.text}open(e,t,i,n){this.active=!0,this.mode=e,this.text=t.slice(0,140),this.xrUpper=!1,this.xrNumber=!1,this.xrKeysetIndex=0,this.fallbackShift=!1,this.xrHoveredKeyMeta=null,this.xrPressed=!1,this.fallbackHoveredKey=null,this.root.visible=!0,this.xrLoadStarted||this.loadXrKeysGlb(),!this.xrLoaded||this.xrLoadFailed?this.ensureFallbackPanel().mesh.visible=!0:this.fallbackPanel&&(this.fallbackPanel.mesh.visible=!1),this.fallbackDirty=!0,this.syncXrKeysetVisibility(),this.updateXrKeyHighlight();const{fx:r,fz:a}=Yn(n);this.root.position.set(i.x+r*.92,i.y-.34,i.z+a*.92),this.root.rotation.set(-.22,n,0),this.hiddenInput.tabIndex=0,this.hiddenInput.removeAttribute("aria-hidden"),this.hiddenInput.value=this.text,this.focusHiddenInput()}syncExternalText(e){this.active&&e!==this.text&&(this.text=e.slice(0,140),this.hiddenInput.value=this.text)}close(e=!0){if(!this.active)return;const t=this.mode;this.active=!1,this.root.visible=!1,this.xrHoveredKeyMeta=null,this.xrPressed=!1,this.fallbackHoveredKey=null,this.updateXrKeyHighlight(),this.hiddenInput.blur(),this.hiddenInput.tabIndex=-1,this.hiddenInput.setAttribute("aria-hidden","true"),e&&this.callbacks.onClose(t)}applyCharacter(e){if(this.active){if(e==="delete"||e==="⌫")this.text=this.text.slice(0,-1);else if(e==="enter"||e==="↵"){const t=this.text.trim();this.callbacks.onSubmit(this.mode,t),this.mode==="comment"&&(this.text=""),this.close(!1),this.hiddenInput.value=this.text;return}else this.text=(this.text+e).slice(0,140);this.hiddenInput.value=this.text,this.callbacks.onTextChange(this.mode,this.text)}}handleHover(e){var r,a;if(!this.active)return;const t=(r=e==null?void 0:e.object.userData)==null?void 0:r.vrRole;let i=null;t==="kbd-fallback"&&(e!=null&&e.uv)&&this.fallbackPanel&&(i=((a=this.fallbackPanel.hitTestUv(e.uv))==null?void 0:a.region.id)??null),i!==this.fallbackHoveredKey&&(this.fallbackHoveredKey=i,this.fallbackDirty=!0);const n=t==="kbd-xrkeys"&&(e!=null&&e.uv)?this.findXrKeyByUv(e.uv):null;n!==this.xrHoveredKeyMeta&&(this.xrHoveredKeyMeta=n,this.updateXrKeyHighlight())}handlePointerDown(e){var i;if(!this.active||!e)return!1;const t=(i=e.object.userData)==null?void 0:i.vrRole;return t==="kbd-xrkeys"?(e.uv&&(this.xrHoveredKeyMeta=this.findXrKeyByUv(e.uv)),this.xrPressed=!0,this.updateXrKeyHighlight(),!0):t==="kbd-fallback"}handlePointerUp(){this.xrPressed&&(this.xrPressed=!1,this.updateXrKeyHighlight())}handleClick(e){var i;if(!this.active||!e)return!1;const t=(i=e.object.userData)==null?void 0:i.vrRole;if(t==="kbd-fallback"&&e.uv&&this.fallbackPanel){const n=this.fallbackPanel.hitTestUv(e.uv);if(!n)return!0;const r=n.region.id.startsWith("k:")?n.region.id.slice(2):n.region.id;return r==="⇧"?(this.fallbackShift=!this.fallbackShift,this.fallbackDirty=!0):r==="Space"?this.applyCharacter(" "):r==="⌫"||r==="↵"?this.applyCharacter(r):(this.applyCharacter(this.fallbackShift?r.toUpperCase():r),this.fallbackShift&&(this.fallbackShift=!1,this.fallbackDirty=!0)),this.focusHiddenInput(),!0}if(t==="kbd-xrkeys"&&e.uv){const n=this.findXrKeyByUv(e.uv);return n&&this.triggerXrKey(n.name),this.focusHiddenInput(),!0}return!1}findXrKeyByUv(e){const t=(e.x-.5)*.3495,i=(e.y*3-this.xrKeysetIndex-.5)*.1425,n=this.xrKeyBounds;for(let r=0;r<n.length;r++){const a=n[r];if(Math.abs(a.x-t)<a.halfW&&Math.abs(a.z-i)<a.halfH)return a.meta}return null}triggerXrKey(e){const t=bv[e];if(t){this.applyCharacter(t[this.xrKeysetIndex]),this.xrUpper&&!this.xrNumber&&e!=="keyspace"&&(this.xrUpper=!1,this.xrKeysetIndex=0,this.syncXrKeysetVisibility());return}switch(e){case"keydelete":this.applyCharacter("delete");break;case"keyenter":this.applyCharacter("enter");break;case"key20":this.xrNumber?this.applyCharacter("%"):(this.xrUpper=!this.xrUpper,this.xrKeysetIndex=this.xrUpper?1:0,this.syncXrKeysetVisibility());break;case"keyset":this.xrNumber?(this.xrNumber=!1,this.xrKeysetIndex=this.xrUpper?1:0):(this.xrNumber=!0,this.xrKeysetIndex=2),this.syncXrKeysetVisibility();break}}update(e=0){var t;this.active&&(t=this.fallbackPanel)!=null&&t.mesh.visible&&this.fallbackDirty&&this.redrawFallbackKeyboard()}redrawFallbackKeyboard(){const e=this.ensureFallbackPanel(),t=e.beginDraw(),i=e.pixelWidth,n=e.pixelHeight;t.fillStyle="rgba(10, 10, 10, 0.94)",Ue(t,4,4,i-8,n-8,24),t.fill(),t.strokeStyle=S.border,t.lineWidth=2,t.stroke();const r=18,a=10,o=(n-r*2-a*4)/5;for(let c=0;c<gc.length;c++){const l=gc[c],h=r+c*(o+a);if(l.length===1&&l[0]==="Space"){const u=i*.52,f=(i-u)*.5,g="k:Space";nt(e,t,{id:g,x:f,y:h,w:u,h:o,radius:14,label:"Space",bg:this.fallbackHoveredKey===g?S.surfaceActive:S.surface,fg:S.textSecondary,font:`500 22px ${S.fontSans}`,border:S.border,truncate:!1});continue}const d=(i-r*2-a*(l.length-1))/l.length;for(let u=0;u<l.length;u++){const f=l[u],g=this.fallbackShift&&f.length===1?f.toUpperCase():f,M=r+u*(d+a),m=`k:${f}`,p=f==="⇧"&&this.fallbackShift,y=this.fallbackHoveredKey===m;nt(e,t,{id:m,x:M,y:h,w:d,h:o,radius:12,label:g,bg:p?S.accent:y?S.surfaceActive:S.surface,fg:p?S.accentText:S.text,font:`500 26px ${S.fontSans}`,border:y?S.borderStrong:S.border,truncate:!1})}}e.endDraw(),this.fallbackDirty=!1}dispose(){var e,t,i,n,r,a,o,c;this.disposed=!0,this.close(!1),this.hiddenInput.removeEventListener("input",this.handleNativeInput),this.hiddenInput.removeEventListener("keydown",this.handleNativeKeydown),this.hiddenInput.remove(),(e=this.fallbackPanel)==null||e.dispose(),this.fallbackPanel=null;for(const l of this.xrKeyboards)l.geometry.dispose();this.xrKeyboards=[],(t=this.xrKeyMask)==null||t.geometry.dispose(),(i=this.xrLongKeyMask)==null||i.geometry.dispose(),(n=this.xrSpaceKeyMask)==null||n.geometry.dispose(),this.xrKeyMask=null,this.xrLongKeyMask=null,this.xrSpaceKeyMask=null,(a=(r=this.xrKeysMat)==null?void 0:r.map)==null||a.dispose(),(o=this.xrKeysMat)==null||o.dispose(),this.xrKeysMat=null,(c=this.xrMaskMat)==null||c.dispose(),this.xrMaskMat=null,this.xrKeysMeta=[]}}class yv{constructor(e){x(this,"root",new ti);x(this,"interactables",[]);x(this,"callbacks");x(this,"frameMesh");x(this,"frameMat");x(this,"remoteVideoMesh");x(this,"remoteVideoMat");x(this,"localPipMesh");x(this,"localPipMat");x(this,"uiPanel");x(this,"remoteVideoEl",null);x(this,"localVideoEl",null);x(this,"remoteTex",null);x(this,"localTex",null);x(this,"boundRemoteStream",null);x(this,"boundLocalStream",null);x(this,"boundLocalVideoEnabled",!1);x(this,"lastRemoteTrackTick",-1);x(this,"autoplayBlocked",!1);x(this,"snapshot");x(this,"hiddenByUser",!1);x(this,"hoveredId",null);x(this,"uiDirty",!0);x(this,"lastUiSig","");x(this,"userPositioned",!1);this.snapshot=e.snapshot,this.callbacks=e.callbacks,this.root.name="vr-video-call-panel",this.root.visible=!1,this.frameMat=new Kt({color:986895,transparent:!0,opacity:.94,side:St,depthTest:!1,depthWrite:!1}),this.frameMesh=new yt(new si(.62,.46),this.frameMat),this.frameMesh.position.z=-.006,this.frameMesh.renderOrder=30,this.frameMesh.userData={vrRole:"call-frame",vrGrabbableId:"call"},this.root.add(this.frameMesh),this.remoteVideoMat=new Kt({color:1710618,side:St,depthTest:!1,depthWrite:!1}),this.remoteVideoMesh=new yt(new si(.58,.34),this.remoteVideoMat),this.remoteVideoMesh.position.set(0,.04,.002),this.remoteVideoMesh.renderOrder=31,this.root.add(this.remoteVideoMesh),this.localPipMat=new Kt({color:2236962,side:St,depthTest:!1,depthWrite:!1}),this.localPipMesh=new yt(new si(.15,.1),this.localPipMat),this.localPipMesh.position.set(.2,.145,.008),this.localPipMesh.renderOrder=32,this.localPipMesh.visible=!1,this.root.add(this.localPipMesh),this.uiPanel=new Vt({pixelWidth:620,pixelHeight:460,worldWidth:.62,worldHeight:.46,name:"vr-call-ui",renderOrder:33,depthTest:!1}),this.uiPanel.mesh.position.z=.012,this.uiPanel.mesh.userData={vrRole:"call-ui",vrGrabbableId:"call"},this.root.add(this.uiPanel.mesh),this.interactables.push(this.uiPanel.mesh,this.frameMesh)}markRepositioned(){this.userPositioned=!0}positionNextToViewer(e,t,i=!1){if(this.userPositioned&&!i)return;this.userPositioned=!1;const n=1.38,{fx:r,fz:a,rx:o,rz:c}=Yn(t);this.root.position.set(e.x+r*n+o*.72,e.y+.16,e.z+a*n+c*.72),this.root.rotation.set(0,t-.34,0),this.root.scale.setScalar(1)}revealIfHidden(){this.hiddenByUser&&(this.hiddenByUser=!1),this.snapshot.callStatus!=="idle"&&(this.root.visible=!0,this.uiDirty=!0)}tryPlayRemote(){const e=this.remoteVideoEl;e&&e.play().then(()=>{this.autoplayBlocked&&(this.autoplayBlocked=!1,this.uiDirty=!0)}).catch(()=>{this.autoplayBlocked||(this.autoplayBlocked=!0,this.uiDirty=!0)})}bindStreams(){const e=this.snapshot.remoteCallStream,t=this.snapshot.remoteTrackTick;if(e!==this.boundRemoteStream||t!==this.lastRemoteTrackTick){const r=e!==this.boundRemoteStream;if(this.boundRemoteStream=e,this.lastRemoteTrackTick=t,e){if(!this.remoteVideoEl){const a=document.createElement("video");a.playsInline=!0,a.autoplay=!0,a.muted=!1,this.remoteVideoEl=a}(r||this.remoteVideoEl.srcObject!==e)&&(this.remoteVideoEl.srcObject=e),this.tryPlayRemote(),this.remoteTex||(this.remoteTex=new pr(this.remoteVideoEl),this.remoteTex.colorSpace=Ut,this.remoteTex.minFilter=bt,this.remoteTex.generateMipmaps=!1),this.remoteVideoMat.map!==this.remoteTex&&(this.remoteVideoMat.map=this.remoteTex,this.remoteVideoMat.color.setHex(16777215),this.remoteVideoMat.needsUpdate=!0)}else{if(this.autoplayBlocked&&(this.autoplayBlocked=!1,this.uiDirty=!0),this.remoteVideoEl){try{this.remoteVideoEl.pause()}catch{}this.remoteVideoEl.srcObject=null}this.remoteVideoMat.map=null,this.remoteVideoMat.color.setHex(1710618),this.remoteVideoMat.needsUpdate=!0}}const i=this.snapshot.localCallStream,n=this.snapshot.callMediaState.localVideoEnabled;if(i!==this.boundLocalStream||n!==this.boundLocalVideoEnabled)if(this.boundLocalStream=i,this.boundLocalVideoEnabled=n,i&&n){if(!this.localVideoEl){const r=document.createElement("video");r.playsInline=!0,r.autoplay=!0,r.muted=!0,this.localVideoEl=r}this.localVideoEl.srcObject=i,this.localVideoEl.play().catch(()=>{}),this.localTex||(this.localTex=new pr(this.localVideoEl),this.localTex.colorSpace=Ut,this.localTex.minFilter=bt,this.localTex.generateMipmaps=!1),this.localPipMat.map=this.localTex,this.localPipMat.color.setHex(16777215),this.localPipMat.needsUpdate=!0}else{if(this.localVideoEl){try{this.localVideoEl.pause()}catch{}this.localVideoEl.srcObject=null}this.localPipMat.map=null,this.localPipMat.color.setHex(2236962),this.localPipMat.needsUpdate=!0}}computeUiSignature(e){const t=e.callMediaState,i=e;return`${e.callStatus}|${e.peerRoleLabel}|${t.connectionPhase}|${t.localAudioEnabled?1:0}|${t.localVideoEnabled?1:0}|${t.remoteAudioEnabled?1:0}|${t.remoteVideoEnabled?1:0}|${t.switchingMedia?1:0}|${this.autoplayBlocked?1:0}|${i.callError??""}|${i.callNotice??""}`}updateSnapshot(e,t,i){const n=this.snapshot.callStatus;if(this.snapshot=e,e.callStatus==="idle"){this.hiddenByUser=!1,this.hoveredId=null,this.root.visible=!1,this.lastUiSig="",this.bindStreams();return}n==="idle"&&(this.hiddenByUser=!1,this.positionNextToViewer(t,i,!0)),this.root.visible=!this.hiddenByUser,this.bindStreams();const r=e.callStatus==="active";this.remoteVideoMesh.visible=r&&!!e.remoteCallStream&&e.callMediaState.remoteVideoEnabled,this.localPipMesh.visible=r&&!!e.localCallStream&&e.callMediaState.localVideoEnabled,this.localPipMesh.scale.x=e.callMediaState.facingMode==="user"?-1:1;const a=this.computeUiSignature(e);a!==this.lastUiSig&&(this.lastUiSig=a,this.uiDirty=!0)}isTriggerGrabHit(e){return e.object===this.frameMesh?!0:e.object===this.uiPanel.mesh&&e.uv?!this.uiPanel.hitTestUv(e.uv):!1}handleHover(e){var i;let t=null;(e==null?void 0:e.object)===this.uiPanel.mesh&&e.uv&&(t=((i=this.uiPanel.hitTestUv(e.uv))==null?void 0:i.region.id)??null),t!==this.hoveredId&&(this.hoveredId=t,this.uiDirty=!0)}handleClick(e){if(!e||e.object!==this.uiPanel.mesh||!e.uv)return!1;const t=this.uiPanel.hitTestUv(e.uv);if(!t)return!0;switch(t.region.id){case"accept":this.callbacks.onAcceptVideoCall();break;case"decline":this.callbacks.onDeclineVideoCall();break;case"cancel":this.callbacks.onCancelVideoCall();break;case"enable-audio":this.tryPlayRemote();break;case"mic":this.callbacks.onToggleCallAudio();break;case"cam":this.callbacks.onToggleCallVideo();break;case"hide":this.hiddenByUser=!0,this.hoveredId=null,this.root.visible=!1;break;case"end":this.callbacks.onEndVideoCall();break}return!0}getPhaseVisual(){switch(this.snapshot.callMediaState.connectionPhase){case"connected":return{label:"Live",color:S.online};case"reconnecting":return{label:"Reconnecting…",color:S.warn};case"failed":return{label:"Failed",color:S.danger};case"closed":return{label:"Closed",color:S.textMuted};case"connecting":default:return{label:"Connecting…",color:S.warn}}}redrawUi(){const e=this.uiPanel.beginDraw(),t=this.uiPanel.pixelWidth,i=this.uiPanel.pixelHeight,n=this.snapshot.callStatus,r=this.snapshot,a=r.callError||r.callNotice||null,o=!!r.callError;if(n==="incoming"||n==="outgoing"){e.fillStyle="rgba(10,10,10,0.92)",Ue(e,6,6,t-12,i-12,24),e.fill(),e.strokeStyle=S.borderStrong,e.lineWidth=2,e.stroke(),e.fillStyle=S.text,e.font=`600 32px ${S.fontSans}`,e.textAlign="center",e.textBaseline="middle";const g=n==="incoming"?`${this.snapshot.peerRoleLabel} is calling…`:`Calling ${this.snapshot.peerRoleLabel}…`;e.fillText(Yt(e,g,t-64),t*.5,i*.36),a&&(e.fillStyle=o?S.danger:S.warn,e.font=`500 19px ${S.fontSans}`,e.fillText(Yt(e,a,t-72),t*.5,i*.52)),n==="incoming"?(this.drawActionBtn(e,"accept",72,i-132,214,78,"Accept",S.online,S.accentText),this.drawActionBtn(e,"decline",t-286,i-132,214,78,"Decline",S.danger,S.text)):this.drawActionBtn(e,"cancel",t*.5-120,i-132,240,78,"Cancel",S.danger,S.text),this.uiPanel.endDraw(),this.uiDirty=!1;return}const c=this.getPhaseVisual();if(e.fillStyle="rgba(10,10,10,0.78)",Ue(e,18,16,286,44,14),e.fill(),e.fillStyle=c.color,e.beginPath(),e.arc(38,38,6,0,Math.PI*2),e.fill(),e.fillStyle=S.text,e.font=`500 20px ${S.fontSans}`,e.textAlign="left",e.textBaseline="middle",e.fillText(Yt(e,`${this.snapshot.peerRoleLabel} · ${c.label}`,236),54,38),this.autoplayBlocked)this.drawActionBtn(e,"enable-audio",t*.5-175,i*.44-28,350,56,"Tap to enable call audio",S.warn,S.accentText);else if(!this.snapshot.callMediaState.remoteVideoEnabled){e.fillStyle=S.textSecondary,e.font=`500 24px ${S.fontSans}`,e.textAlign="center",e.textBaseline="middle";const g=this.snapshot.callMediaState.remoteAudioEnabled?"Camera off · Audio active":"Camera off · Remote muted";e.fillText(g,t*.5,i*.44)}if(a||this.snapshot.callMediaState.switchingMedia){const g=a||"Switching media…";e.fillStyle="rgba(10,10,10,0.84)",Ue(e,40,i-142,t-80,42,12),e.fill(),e.fillStyle=o?S.danger:S.warn,e.font=`500 18px ${S.fontSans}`,e.textAlign="center",e.textBaseline="middle",e.fillText(Yt(e,g,t-110),t*.5,i-121)}const l=i-86,h=66,d=this.snapshot.callMediaState.localAudioEnabled,u=this.snapshot.callMediaState.localVideoEnabled,f=this.snapshot.callMediaState.switchingMedia;this.drawActionBtn(e,"mic",24,l,132,h,d?"Mic On":"Muted",d?S.surfaceActive:S.surface,S.text),this.drawActionBtn(e,"cam",168,l,136,h,f?"Switching…":u?"Cam On":"Cam Off",u?S.surfaceActive:S.surface,f?S.textMuted:S.text),this.drawActionBtn(e,"hide",316,l,118,h,"Hide",S.surface,S.textSecondary),this.drawActionBtn(e,"end",446,l,150,h,"End",S.danger,S.text),this.uiPanel.endDraw(),this.uiDirty=!1}drawActionBtn(e,t,i,n,r,a,o,c,l){const h=this.hoveredId===t;nt(this.uiPanel,e,{id:t,x:i,y:n,w:r,h:a,radius:16,label:o,bg:c,fg:l,font:`600 20px ${S.fontSans}`,border:h?S.borderStrong:S.border,alpha:h?1:.9,textOffsetY:1})}update(){this.root.visible&&this.uiDirty&&this.redrawUi()}dispose(){var e,t;this.remoteVideoEl&&(this.remoteVideoEl.srcObject=null,na(this.remoteVideoEl),this.remoteVideoEl=null),this.localVideoEl&&(this.localVideoEl.srcObject=null,na(this.localVideoEl),this.localVideoEl=null),(e=this.remoteTex)==null||e.dispose(),(t=this.localTex)==null||t.dispose(),this.frameMesh.geometry.dispose(),this.frameMat.dispose(),this.remoteVideoMesh.geometry.dispose(),this.remoteVideoMat.dispose(),this.localPipMesh.geometry.dispose(),this.localPipMat.dispose(),this.uiPanel.dispose()}}class Tv{constructor(e){x(this,"canvas");x(this,"renderer");x(this,"scene");x(this,"camera");x(this,"textures");x(this,"carousel");x(this,"fullscreen");x(this,"hud");x(this,"textInput");x(this,"overlays");x(this,"videoCall");x(this,"input");x(this,"snapshot");x(this,"callbacks");x(this,"capabilities");x(this,"sessionMode","preview");x(this,"options");x(this,"activeXrSession",null);x(this,"xrSessionEnding",!1);x(this,"xrTransitionInFlight",!1);x(this,"lastSourceRevision",null);x(this,"disposed",!1);x(this,"lastFrameTime",performance.now());x(this,"elapsedSec",0);x(this,"tmpViewerPos",new k);x(this,"tmpAnchorPos",new k);x(this,"tmpUiInteractables",[]);x(this,"tmpSceneInteractables",[]);x(this,"obsidianBgColor",new Xe(657930));x(this,"appliedEnvironment",null);x(this,"optionsSaveTimer",null);x(this,"pendingOptionsSave",null);x(this,"handleResize",()=>{if(this.disposed||this.renderer.xr.isPresenting)return;const e=Math.max(1,window.innerWidth),t=Math.max(1,window.innerHeight);this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t,!1)});x(this,"renderLoop",e=>{if(this.disposed)return;const t=Math.min(.05,Math.max(.001,(e-this.lastFrameTime)/1e3));this.lastFrameTime=e,this.elapsedSec+=t,this.input.update(t,e);const i=this.input.getViewerPose(this.tmpViewerPos);this.textures.update(t),this.carousel.update(t,i.position.y),this.fullscreen.update(t,this.elapsedSec,e),this.hud.update(),this.textInput.update(t),this.overlays.update(t,i.position,i.yaw,e),this.videoCall.update(),this.renderer.render(this.scene,this.camera)});var t;this.canvas=e.canvas,this.snapshot=e.snapshot,this.callbacks=e.callbacks,this.capabilities=e.capabilities,this.sessionMode=e.initialMode,this.lastSourceRevision=((t=e.snapshot.sourceStatus)==null?void 0:t.revision)??null,this.options=sv(),e.initialMode==="ar"&&(this.options.environment="passthrough"),this.renderer=new Z0({canvas:this.canvas,antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.renderer.outputColorSpace=Ut,this.renderer.xr.enabled=!0,this.scene=new su,this.camera=new jt(68,Math.max(1,window.innerWidth)/Math.max(1,window.innerHeight),.05,60),this.applyEnvironmentStyle(),this.textures=new iv,this.carousel=new nv({textures:this.textures,options:this.options,onEmitScroll:(i,n,r,a,o)=>{i==="albums"?this.callbacks.onAlbumsScrollChange(n,r):this.callbacks.onScrollChange(n,r,a,o)},onRequestBuckets:i=>this.callbacks.onRequestBuckets(i),onLoadMore:()=>this.callbacks.onLoadMore()}),this.scene.add(this.carousel.root),this.fullscreen=new lv({textures:this.textures,callbacks:this.callbacks}),this.scene.add(this.fullscreen.root),this.hud=new xv({snapshot:this.snapshot,options:this.options,capabilities:this.capabilities,sessionMode:this.sessionMode,callbacks:this.callbacks,onOptionsChange:i=>this.applyOptions(i),onResetPosition:()=>this.recenterAll(),onResetDefaults:()=>{const i=rv(this.sessionMode==="ar"?"passthrough":"obsidian");this.applyOptions(i,!1),this.recenterAll()},onOpenTextInput:i=>this.openTextInput(i)}),this.scene.add(this.hud.navGroup),this.textInput=new Mv({onTextChange:(i,n)=>{i==="comment"?(this.overlays.setSearchTypingText(""),this.callbacks.onTypingChange(n)):(this.overlays.setSearchTypingText(n),this.overlays.updateSnapshot(this.snapshot),this.callbacks.onSearchQueryChange(n,!1,!1))},onSubmit:(i,n)=>{this.overlays.setSearchTypingText(""),this.overlays.updateSnapshot(this.snapshot),i==="comment"?(this.callbacks.onTypingChange(n),this.callbacks.onCommitTyping()):this.callbacks.onSearchQueryChange(n,!0,!0)},onClose:i=>{this.overlays.setSearchTypingText(""),this.overlays.updateSnapshot(this.snapshot),i==="comment"&&this.callbacks.onDismissTyping()}}),this.scene.add(this.textInput.root),this.overlays=new _v({callbacks:this.callbacks,resolveAnchor:(i,n,r,a)=>this.resolveOverlayAnchor(i,n,r,a)}),this.scene.add(this.overlays.root),this.videoCall=new yv({snapshot:this.snapshot,callbacks:this.callbacks}),this.scene.add(this.videoCall.root),this.input=new gv({renderer:this.renderer,camera:this.camera,domElement:this.canvas,options:this.options,callbacks:{getUiInteractables:()=>this.collectUiInteractables(),getSceneInteractables:()=>this.collectSceneInteractables(),getGrabbableForObject:i=>this.resolveGrabbable(i),shouldTriggerGrab:i=>this.shouldTriggerGrab(i),onHover:i=>this.handleHover(i),onPointerDown:i=>this.handlePointerDown(i),onPointerMove:i=>this.handlePointerMove(i),onPointerUp:i=>this.handlePointerUp(i),onClick:i=>this.handleClick(i),onDoubleClick:i=>this.handleDoubleClick(i),onLongPress:i=>this.handleLongPress(i),onScrollCarousel:(i,n,r,a)=>this.carousel.scrollBy(i,n,r,a),onScrollDrawer:i=>this.hud.handleScrollDrawer(i),onAdjustOption:(i,n)=>{const r={...this.options,radius:Math.min(Qt.radius.max,Math.max(Qt.radius.min,this.options.radius+i)),heightOffset:Math.min(Qt.heightOffset.max,Math.max(Qt.heightOffset.min,this.options.heightOffset+n))};this.applyOptions(r)},onFullscreenZoomDelta:i=>this.fullscreen.adjustZoom(i),onFullscreenNav:i=>{i>0?this.callbacks.onNextFullscreen():this.callbacks.onPrevFullscreen()},onBackAction:()=>{if(this.textInput.isOpen())this.textInput.close(!0);else if(this.fullscreen.isActive())this.callbacks.onCloseFullscreen();else{if(this.hud.closePopovers())return;this.snapshot.activeTab==="albums"&&this.snapshot.activeAlbumId&&this.callbacks.onCloseAlbum()}},isFullscreenActive:()=>this.fullscreen.isActive()}}),this.scene.add(this.input.rig),this.recenterAll(),this.updateSnapshot(this.snapshot),window.addEventListener("resize",this.handleResize),this.renderer.setAnimationLoop(this.renderLoop)}scheduleOptionsSave(e){this.pendingOptionsSave=e,this.optionsSaveTimer!==null&&clearTimeout(this.optionsSaveTimer),this.optionsSaveTimer=setTimeout(()=>{this.optionsSaveTimer=null;const t=this.pendingOptionsSave;this.pendingOptionsSave=null,t&&ja(t)},350)}flushOptionsSave(){if(this.optionsSaveTimer!==null&&(clearTimeout(this.optionsSaveTimer),this.optionsSaveTimer=null),this.pendingOptionsSave){const e=this.pendingOptionsSave;this.pendingOptionsSave=null,ja(e)}}applyEnvironmentStyle(e=!1){const t=this.options.environment;if(!e&&this.appliedEnvironment===t)return;this.appliedEnvironment=t,t==="passthrough"?(this.scene.background=null,this.renderer.setClearColor(0,0)):(this.scene.background=this.obsidianBgColor,this.renderer.setClearColor(657930,1))}async startXrSession(e){if(this.disposed||!navigator.xr||this.xrTransitionInFlight)return!1;this.xrTransitionInFlight=!0;let t=null;try{if(this.activeXrSession){this.xrSessionEnding=!0;try{await this.activeXrSession.end()}catch{}this.activeXrSession=null,this.xrSessionEnding=!1}const i=e==="ar"?"immersive-ar":"immersive-vr",n={optionalFeatures:["local-floor","bounded-floor","hand-tracking","layers"]};if(t=await navigator.xr.requestSession(i,n),this.disposed)return await t.end().catch(()=>{}),!1;const r=t;return r.addEventListener("end",()=>{this.activeXrSession===r&&(this.activeXrSession=null,!this.xrSessionEnding&&!this.disposed&&this.callbacks.onExitVr())}),await this.renderer.xr.setSession(r),this.disposed?(this.xrSessionEnding=!0,await r.end().catch(()=>{}),this.xrSessionEnding=!1,!1):(this.activeXrSession=r,this.sessionMode=e,this.options=vr({...this.options,environment:e==="ar"?"passthrough":"obsidian"}),this.applyEnvironmentStyle(),this.hud.updateOptions(this.options),this.hud.updateSessionMode(this.sessionMode,this.capabilities),setTimeout(()=>{this.disposed||this.recenterAll()},120),!0)}catch{return t&&(this.xrSessionEnding=!0,await t.end().catch(()=>{}),this.xrSessionEnding=!1),this.disposed||(this.activeXrSession=null,this.sessionMode="preview",this.applyEnvironmentStyle(),this.hud.updateSessionMode("preview",this.capabilities)),!1}finally{this.xrTransitionInFlight=!1}}async exitXrToPreview(){if(!(this.disposed||this.xrTransitionInFlight)){this.xrTransitionInFlight=!0;try{if(this.activeXrSession){this.xrSessionEnding=!0;try{await this.activeXrSession.end()}catch{}this.activeXrSession=null,this.xrSessionEnding=!1}this.disposed||(this.sessionMode="preview",this.applyEnvironmentStyle(),this.hud.updateSessionMode("preview",this.capabilities),this.recenterAll())}finally{this.xrTransitionInFlight=!1}}}applyOptions(e,t=!0){const i=this.options.environment;this.options=vr(e),t&&this.scheduleOptionsSave(this.options),this.carousel.setOptions(this.options),this.input.setOptions(this.options),this.hud.updateOptions(this.options),this.options.environment!==i&&this.applyEnvironmentStyle()}recenterAll(){this.input.resetRig();const e=this.input.getViewerPose(this.tmpViewerPos);this.carousel.root.position.set(e.position.x,0,e.position.z),this.carousel.root.rotation.set(0,e.yaw,0),this.hud.positionInFrontOfViewer(e.position,e.yaw),this.fullscreen.isActive()&&this.fullscreen.positionInFrontOfViewer(e.position,e.yaw,!0),this.snapshot.callStatus!=="idle"&&this.videoCall.positionNextToViewer(e.position,e.yaw,!0)}openTextInput(e){const t=this.input.getViewerPose(this.tmpViewerPos),i=e==="search"?this.snapshot.searchInput:this.snapshot.typingText;this.textInput.open(e,i,t.position,t.yaw),e==="search"&&(this.overlays.setSearchTypingText(i),this.overlays.updateSnapshot(this.snapshot))}resolveOverlayAnchor(e,t,i,n){var f;if(e){if(e.key.startsWith("media:")&&this.fullscreen.isActive()){const M=e.key.slice(6);if(((f=this.fullscreen.getCurrentAsset())==null?void 0:f.id)===M&&this.fullscreen.getMediaWorldPosition(e.rx,e.ry,n))return}if(this.carousel.getCardWorldPosition(e.key,e.rx,e.ry,n))return}const r=this.input.getViewerPose(this.tmpAnchorPos),a=this.fullscreen.isActive()?1.46:1.5,{fx:o,fz:c,rx:l,rz:h}=Yn(r.yaw),d=(t-.5)*1.1,u=(.5-i)*.85;n.set(r.position.x+o*a+l*d,r.position.y+u,r.position.z+c*a+h*d)}collectUiInteractables(){const e=this.tmpUiInteractables;if(e.length=0,this.textInput.isOpen()){const n=this.textInput.interactables;for(let r=0;r<n.length;r++)e.push(n[r])}const t=this.hud.interactables;for(let n=0;n<t.length;n++)e.push(t[n]);if(this.videoCall.root.visible){const n=this.videoCall.interactables;for(let r=0;r<n.length;r++)e.push(n[r])}const i=this.overlays.interactables;for(let n=0;n<i.length;n++)e.push(i[n]);return e}collectSceneInteractables(){return this.fullscreen.isActive()?this.fullscreen.interactables:this.carousel.interactables}shouldTriggerGrab(e){return!!(this.hud.isTriggerGrabHit(e)||this.fullscreen.isTriggerGrabHit(e)||this.videoCall.isTriggerGrabHit(e)||this.overlays.isTriggerGrabHit(e))}resolveGrabbable(e){var i,n;const t=(i=e.userData)==null?void 0:i.vrGrabbableId;if(!t)return((n=e.userData)==null?void 0:n.vrRole)==="carousel-card"?{id:"carousel",object:this.carousel.root,allowScale:!1}:null;if(t==="nav")return{id:"nav",object:this.hud.navGroup,allowScale:!0};if(t==="fullscreen")return{id:"fullscreen",object:this.fullscreen.root,allowScale:!0,onGrabStart:()=>this.fullscreen.markRepositioned()};if(t==="keyboard")return{id:"keyboard",object:this.textInput.root,allowScale:!0};if(t==="call")return{id:"call",object:this.videoCall.root,allowScale:!0,onGrabStart:()=>this.videoCall.markRepositioned()};if(t.startsWith("overlay:")){const r=t.slice(8),a=this.overlays.getOverlayObjectById(r);return a?{id:t,object:a,allowScale:!0,onGrabMove:()=>{const o=this.input.getViewerPose(this.tmpViewerPos);this.overlays.handleOverlayGrabMove(r,o.position,o.yaw)},onGrabEnd:()=>{this.overlays.handleOverlayGrabEnd(r)}}:null}return null}handleHover(e){this.hud.handleHover(e),this.fullscreen.handleHover(e),this.videoCall.handleHover(e),this.textInput.handleHover(e),this.carousel.setHoveredObject((e==null?void 0:e.object)??null)}handlePointerDown(e){this.textInput.isOpen()&&this.textInput.handlePointerDown(e)||this.hud.handlePointerDown(e)||this.fullscreen.handlePointerDown(e)}handlePointerMove(e){this.hud.handlePointerMove(e),this.fullscreen.handlePointerMove(e)}handlePointerUp(e){this.textInput.handlePointerUp(),this.hud.handlePointerUp(),this.fullscreen.handlePointerUp(e)}handleLongPress(e){this.hud.handleLongPress(e)}handleClick(e){if(this.textInput.isOpen()){if(this.textInput.handleClick(e))return;if(!e){this.textInput.close(!0);return}}if(this.hud.handleClick(e)||this.videoCall.handleClick(e)||this.overlays.handleClick(e))return;if(this.fullscreen.isActive()){this.fullscreen.handleClick(e);return}const t=this.carousel.resolveHit((e==null?void 0:e.object)??null);if(t){if(t.kind==="photo-heart"&&t.asset){this.callbacks.onToggleLike(t.asset,sa(`asset:${t.asset.id}`,{x:50,y:50,rx:.5,ry:.5}));return}if(t.kind==="photo"&&t.asset&&typeof t.index=="number"){this.callbacks.onSelectAsset(t.asset,t.index);return}t.kind==="album"&&t.album&&this.callbacks.onOpenAlbum(t.album.id)}}handleDoubleClick(e){this.fullscreen.isActive()&&this.fullscreen.handleDoubleClick(e)}updateSnapshot(e){var r,a;const t=((r=this.snapshot.selectedAsset)==null?void 0:r.id)??null,i=((a=e.sourceStatus)==null?void 0:a.revision)??null;this.lastSourceRevision!==null&&i!==null&&i!==this.lastSourceRevision&&(this.carousel.resetBindings(),this.textures.clearCaches(),kh()),this.lastSourceRevision=i,this.snapshot=e;const n=this.input.getViewerPose(this.tmpViewerPos);if(this.carousel.setDimmed(!!e.selectedAsset),this.carousel.updateSnapshot(e),this.fullscreen.updateSnapshot(e,n.position,n.yaw),this.hud.updateSnapshot(e),this.overlays.updateSnapshot(e),this.videoCall.updateSnapshot(e,n.position,n.yaw),this.textInput.isOpen()){const o=this.textInput.getMode()==="search"?e.searchInput:e.typingText;this.textInput.syncExternalText(o)}t&&!e.selectedAsset&&this.carousel.scrollToAssetIfNeeded(t)}applyRemoteScroll(e,t){this.carousel.applyRemoteScroll(e,t)}revealVideoCall(){this.videoCall.revealIfHidden()}async dispose(){if(!this.disposed){if(this.disposed=!0,this.flushOptionsSave(),window.removeEventListener("resize",this.handleResize),this.renderer.setAnimationLoop(null),this.input.dispose(),this.activeXrSession){this.xrSessionEnding=!0;try{await this.activeXrSession.end()}catch{}this.activeXrSession=null,this.xrSessionEnding=!1}this.carousel.dispose(),this.fullscreen.dispose(),this.hud.dispose(),this.textInput.dispose(),this.overlays.dispose(),this.videoCall.dispose(),this.textures.dispose(),this.renderer.dispose()}}}const Kv=Object.freeze(Object.defineProperty({__proto__:null,VrGalleryEngine:Tv},Symbol.toStringTag,{value:"Module"}));export{Bv as $,ct as A,fi as B,Xe as C,Wv as D,Nv as E,Hv as F,yt as G,Uv as H,gu as I,go as J,Fv as K,bs as L,kv as M,ws as N,Mt as O,Gv as P,ui as Q,fa as R,Ut as S,Pv as T,Ov as U,$e as V,ti as W,jt as X,Iv as Y,ih as Z,Yc as _,Dv as a,fu as a0,lr as a1,Xa as a2,Et as a3,eh as a4,xo as a5,_o as a6,je as a7,hn as a8,Ss as a9,ji as aa,Fi as ab,Kv as ac,Cv as b,Xv as c,cr as d,zv as e,We as f,k as g,Ka as h,Vv as i,Yv as j,Ui as k,Lv as l,Xc as m,$i as n,Er as o,pd as p,bt as q,Ft as r,pa as s,Ci as t,xu as u,fn as v,Kc as w,Tu as x,St as y,Kt as z};
