var vh=Object.defineProperty;var xh=(s,e,t)=>e in s?vh(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var _=(s,e,t)=>xh(s,typeof e!="symbol"?e+"":e,t);import{aa as _h,ab as Cn,ac as Jr,ad as Sh,ae as Mh,af as bh,ag as yh,ah as dc,ai as Th,aj as Qr,ak as wh,al as Eh,am as jr,an as Ah,ao as Rh,a1 as ea,ap as Ch,aq as Ph,ar as Dh}from"./CZnrJcW3.js";import{a as Ih,l as Lh,p as Nh,V as Uh}from"./rzVeWwdi.js";import{_ as Fh}from"./Dp1pzeXC.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const qa="187",Oh=0,Uo=1,Bh=2,qs=1,kh=2,jn=3,ln=0,Yt=1,_t=2,Dn=0,is=1,Fo=2,Oo=3,Bo=4,Hh=5,Pn=100,Vh=101,zh=102,Gh=103,Wh=104,Xh=200,Yh=201,Kh=202,qh=203,uc=204,fc=205,$h=206,Zh=207,Jh=208,Qh=209,jh=210,ed=211,td=212,id=213,nd=214,ta=0,ia=1,na=2,as=3,sa=4,ra=5,aa=6,oa=7,pc=0,sd=1,rd=2,Ii=0,mc=1,gc=2,vc=3,xc=4,_c=5,Sc=6,Mc=7,ko="attached",ad="detached",bc=300,Nn=301,os=302,xr=303,_r=304,la=1e3,Pi=1001,ca=1002,Ut=1003,od=1004,_s=1005,gt=1006,Sr=1007,Yi=1008,jt=1009,yc=1010,Tc=1011,ls=1012,$a=1013,_i=1014,ii=1015,Si=1016,Za=1017,Ja=1018,Un=1020,wc=35902,Ec=35899,Ac=1021,Rc=1022,ci=1023,qi=1026,Ki=1027,Qa=1028,ja=1029,cn=1030,eo=1031,to=1033,$s=33776,Zs=33777,Js=33778,Qs=33779,ha=35840,da=35841,ua=35842,fa=35843,pa=36196,ma=37492,ga=37496,va=37488,xa=37489,er=37490,_a=37491,Sa=37808,Ma=37809,ba=37810,ya=37811,Ta=37812,wa=37813,Ea=37814,Aa=37815,Ra=37816,Ca=37817,Pa=37818,Da=37819,Ia=37820,La=37821,Na=36492,Ua=36494,Fa=36495,Oa=36283,Ba=36284,tr=36285,ka=36286,ir=2300,Ha=2301,Mr=2302,Ho=2303,Vo=2400,zo=2401,Go=2402,ld=2500,_v=0,Sv=1,Mv=2,cd=3200,Va=0,hd=1,Xi="",It="srgb",nr="srgb-linear",sr="linear",nt="srgb",br=7680,dd=519,ud=512,fd=513,pd=514,Cc=515,md=516,gd=517,Pc=518,Dc=519,Ic=35044,vd=35048,Wo="300 es",hi=2e3,cs=2001;function xd(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function _d(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function hs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Sd(){const s=hs("canvas");return s.style.display="block",s}const Xo={};function rr(...s){const e="THREE."+s.shift();console.log(e,...s)}function Lc(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Pe(...s){s=Lc(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Ue(...s){s=Lc(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function In(...s){const e=s.join(" ");e in Xo||(Xo[e]=!0,Pe(...s))}function Md(s,e,t){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const bd={[ta]:ta,[na]:aa,[sa]:sa,[as]:ra,[ia]:ia,[aa]:na,[oa]:oa,[ra]:as};class hn{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const n=i[e];if(n!==void 0){const r=n.indexOf(t);r!==-1&&n.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,e);e.target=null}}}const Bt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Yo=1234567;const ns=Math.PI/180,Fn=180/Math.PI;function Mi(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Bt[s&255]+Bt[s>>8&255]+Bt[s>>16&255]+Bt[s>>24&255]+"-"+Bt[e&255]+Bt[e>>8&255]+"-"+Bt[e>>16&15|64]+Bt[e>>24&255]+"-"+Bt[t&63|128]+Bt[t>>8&255]+"-"+Bt[t>>16&255]+Bt[t>>24&255]+Bt[i&255]+Bt[i>>8&255]+Bt[i>>16&255]+Bt[i>>24&255]).toLowerCase()}function Ye(s,e,t){return Math.max(e,Math.min(t,s))}function io(s,e){return(s%e+e)%e}function yd(s,e,t,i,n){return i+(s-e)*(n-i)/(t-e)}function Td(s,e,t){return s!==e?(t-s)/(e-s):0}function ss(s,e,t){return(1-t)*s+t*e}function wd(s,e,t,i){return ss(s,e,1-Math.exp(-t*i))}function Ed(s,e=1){return e-Math.abs(io(s,e*2)-e)}function Ad(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Rd(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Cd(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Pd(s,e){return s+Math.random()*(e-s)}function Dd(s){return s*(.5-Math.random())}function Id(s){s!==void 0&&(Yo=s);let e=Yo+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ld(s){return s*ns}function Nd(s){return s*Fn}function Ud(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Fd(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Nc(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Od(s,e,t,i,n){const r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+i)/2),h=a((e+i)/2),d=r((e-i)/2),u=a((e-i)/2),f=r((i-e)/2),g=a((i-e)/2);switch(n){case"XYX":s.set(o*h,c*d,c*u,o*l);break;case"YZY":s.set(c*u,o*h,c*d,o*l);break;case"ZXZ":s.set(c*d,c*u,o*h,o*l);break;case"XZX":s.set(o*h,c*g,c*f,o*l);break;case"YXY":s.set(c*f,o*h,c*g,o*l);break;case"ZYZ":s.set(c*g,c*f,o*h,o*l);break;default:Pe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function fr(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function no(s,e){if(e.constructor===Float32Array)return s;const t=fr(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function so(s,e){if(e.constructor===Float32Array)return s;const t=fr(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}const bv={DEG2RAD:ns,RAD2DEG:Fn,generateUUID:Mi,clamp:Ye,euclideanModulo:io,mapLinear:yd,inverseLerp:Td,lerp:ss,damp:wd,pingpong:Ed,smoothstep:Ad,smootherstep:Rd,randInt:Cd,randFloat:Pd,randFloatSpread:Dd,seededRandom:Id,degToRad:Ld,radToDeg:Nd,isPowerOfTwo:Ud,ceilPowerOfTwo:Fd,floorPowerOfTwo:Nc,setQuaternionFromProperEuler:Od,normalize:so,denormalize:no},So=class So{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ye(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ye(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),n=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*n+e.x,this.y=r*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};So.prototype.isVector2=!0;let We=So;class di{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,r,a,o){let c=i[n+0],l=i[n+1],h=i[n+2],d=i[n+3],u=r[a+0],f=r[a+1],g=r[a+2],b=r[a+3];if(d!==b||c!==u||l!==f||h!==g){let m=c*u+l*f+h*g+d*b;m<0&&(u=-u,f=-f,g=-g,b=-b,m=-m);let p=1-o;if(m<.9995){const M=Math.acos(m),w=Math.sin(M);p=Math.sin(p*M)/w,o=Math.sin(o*M)/w,c=c*p+u*o,l=l*p+f*o,h=h*p+g*o,d=d*p+b*o}else{c=c*p+u*o,l=l*p+f*o,h=h*p+g*o,d=d*p+b*o;const M=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=M,l*=M,h*=M,d*=M}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,n,r,a){const o=i[n],c=i[n+1],l=i[n+2],h=i[n+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*d+c*f-l*u,e[t+1]=c*g+h*u+l*d-o*f,e[t+2]=l*g+h*f+o*u-c*d,e[t+3]=h*g-o*d-c*u-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,n=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(n/2),d=o(r/2),u=c(i/2),f=c(n/2),g=c(r/2);switch(a){case"XYZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"YZX":this._x=u*h*d+l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d-u*f*g;break;case"XZY":this._x=u*h*d-l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d+u*f*g;break;default:Pe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],n=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],u=i+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-n)*f}else if(i>o&&i>d){const f=2*Math.sqrt(1+i-o-d);this._w=(h-c)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+l)/f}else if(o>d){const f=2*Math.sqrt(1+o-i-d);this._w=(r-l)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+d-i-o);this._w=(a-n)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,n=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+a*o+n*l-r*c,this._y=n*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-n*o,this._w=a*h-i*o-n*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,n=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){const l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+i*t,this._y=this._y*c+n*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+n*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Mo=class Mo{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ko.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ko.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*n,this.y=r[1]*t+r[4]*i+r[7]*n,this.z=r[2]*t+r[5]*i+r[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,n=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*n-o*i),h=2*(o*t-r*n),d=2*(r*i-a*t);return this.x=t+c*l+a*d-o*h,this.y=i+c*h+o*l-r*d,this.z=n+c*d+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*n,this.y=r[1]*t+r[5]*i+r[9]*n,this.z=r[2]*t+r[6]*i+r[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ye(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,n=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=n*c-r*o,this.y=r*a-i*c,this.z=i*o-n*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return yr.copy(this).projectOnVector(e),this.sub(yr)}reflect(e){return this.sub(yr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ye(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Mo.prototype.isVector3=!0;let B=Mo;const yr=new B,Ko=new di,bo=class bo{constructor(e,t,i,n,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,c,l)}set(e,t,i,n,r,a,o,c,l){const h=this.elements;return h[0]=e,h[1]=n,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],d=i[7],u=i[2],f=i[5],g=i[8],b=n[0],m=n[3],p=n[6],M=n[1],w=n[4],y=n[7],C=n[2],A=n[5],v=n[8];return r[0]=a*b+o*M+c*C,r[3]=a*m+o*w+c*A,r[6]=a*p+o*y+c*v,r[1]=l*b+h*M+d*C,r[4]=l*m+h*w+d*A,r[7]=l*p+h*y+d*v,r[2]=u*b+f*M+g*C,r[5]=u*m+f*w+g*A,r[8]=u*p+f*y+g*v,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-i*r*h+i*o*c+n*r*l-n*a*c}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*a-o*l,u=o*c-h*r,f=l*r-a*c,g=t*d+i*u+n*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/g;return e[0]=d*b,e[1]=(n*l-h*i)*b,e[2]=(o*i-n*a)*b,e[3]=u*b,e[4]=(h*t-n*c)*b,e[5]=(n*r-o*t)*b,e[6]=f*b,e[7]=(i*c-l*t)*b,e[8]=(a*t-i*r)*b,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-n*l,n*c,-n*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return In("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Tr.makeScale(e,t)),this}rotate(e){return In("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Tr.makeRotation(-e)),this}translate(e,t){return In("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Tr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};bo.prototype.isMatrix3=!0;let Oe=bo;const Tr=new Oe,qo=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$o=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bd(){const s={enabled:!0,workingColorSpace:nr,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===nt&&(n.r=Li(n.r),n.g=Li(n.g),n.b=Li(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===nt&&(n.r=Ln(n.r),n.g=Ln(n.g),n.b=Ln(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Xi?sr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[nr]:{primaries:e,whitePoint:i,transfer:sr,toXYZ:qo,fromXYZ:$o,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:It},outputColorSpaceConfig:{drawingBufferColorSpace:It}},[It]:{primaries:e,whitePoint:i,transfer:nt,toXYZ:qo,fromXYZ:$o,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:It}}}),s}const Ze=Bd();function Li(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ln(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let un;class kd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{un===void 0&&(un=hs("canvas")),un.width=e.width,un.height=e.height;const n=un.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=un}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=hs("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const n=i.getImageData(0,0,e.width,e.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=Li(r[a]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Li(t[i]/255)*255):t[i]=Li(t[i]);return{data:t,width:e.width,height:e.height}}else return Pe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Hd=0;class ro{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=Mi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(wr(n[a].image)):r.push(wr(n[a]))}else r=wr(n);i.url=r}return t||(e.images[this.uuid]=i),i}}function wr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?kd.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Pe("Texture: Unable to serialize Texture."),{})}let Vd=0;const Er=new B;class Tt extends hn{constructor(e=Tt.DEFAULT_IMAGE,t=Tt.DEFAULT_MAPPING,i=Pi,n=Pi,r=gt,a=Yi,o=ci,c=jt,l=Tt.DEFAULT_ANISOTROPY,h=Xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=Mi(),this.name="",this.source=new ro(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new We(0,0),this.repeat=new We(1,1),this.center=new We(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Er).x}get height(){return this.source.getSize(Er).y}get depth(){return this.source.getSize(Er).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Pe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const n=this[t];if(n===void 0){Pe(`Texture.setValues(): property '${t}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==bc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case la:e.x=e.x-Math.floor(e.x);break;case Pi:e.x=e.x<0?0:1;break;case ca:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case la:e.y=e.y-Math.floor(e.y);break;case Pi:e.y=e.y<0?0:1;break;case ca:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Tt.DEFAULT_IMAGE=null;Tt.DEFAULT_MAPPING=bc;Tt.DEFAULT_ANISOTROPY=1;const yo=class yo{constructor(e=0,t=0,i=0,n=1){this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,r;const c=e.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],g=c[9],b=c[2],m=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-b)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+b)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const w=(l+1)/2,y=(f+1)/2,C=(p+1)/2,A=(h+u)/4,v=(d+b)/4,T=(g+m)/4;return w>y&&w>C?w<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(w),n=A/i,r=v/i):y>C?y<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(y),i=A/n,r=T/n):C<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(C),i=v/r,n=T/r),this.set(i,n,r,t),this}let M=Math.sqrt((m-g)*(m-g)+(d-b)*(d-b)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(d-b)/M,this.z=(u-h)/M,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this.w=Ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this.w=Ye(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ye(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};yo.prototype.isVector4=!0;let rt=yo;class zd extends hn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t),this.textures=[];const n=i.count;for(let r=0;r<n;r++)this.textures[r]=new Tt({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:gt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const n=Object.assign({},e.textures[t].image);this.textures[t].source=new ro(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class xi extends zd{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Uc extends Tt{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Gd extends Tt{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const ur=class ur{constructor(e,t,i,n,r,a,o,c,l,h,d,u,f,g,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,c,l,h,d,u,f,g,b,m)}set(e,t,i,n,r,a,o,c,l,h,d,u,f,g,b,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=n,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=b,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ur().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,n=1/fn.setFromMatrixColumn(e,0).length(),r=1/fn.setFromMatrixColumn(e,1).length(),a=1/fn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,n=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(n),l=Math.sin(n),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const u=a*h,f=a*d,g=o*h,b=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=f+g*l,t[5]=u-b*l,t[9]=-o*c,t[2]=b-u*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){const u=c*h,f=c*d,g=l*h,b=l*d;t[0]=u+b*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=b+u*o,t[10]=a*c}else if(e.order==="ZXY"){const u=c*h,f=c*d,g=l*h,b=l*d;t[0]=u-b*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=b-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const u=a*h,f=a*d,g=o*h,b=o*d;t[0]=c*h,t[4]=g*l-f,t[8]=u*l+b,t[1]=c*d,t[5]=b*l+u,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const u=a*c,f=a*l,g=o*c,b=o*l;t[0]=c*h,t[4]=b-u*d,t[8]=g*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*d+g,t[10]=u-b*d}else if(e.order==="XZY"){const u=a*c,f=a*l,g=o*c,b=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=u*d+b,t[5]=a*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*h,t[10]=b*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wd,e,Xd)}lookAt(e,t,i){const n=this.elements;return qt.subVectors(e,t),qt.lengthSq()===0&&(qt.z=1),qt.normalize(),Bi.crossVectors(i,qt),Bi.lengthSq()===0&&(Math.abs(i.z)===1?qt.x+=1e-4:qt.z+=1e-4,qt.normalize(),Bi.crossVectors(i,qt)),Bi.normalize(),Ss.crossVectors(qt,Bi),n[0]=Bi.x,n[4]=Ss.x,n[8]=qt.x,n[1]=Bi.y,n[5]=Ss.y,n[9]=qt.y,n[2]=Bi.z,n[6]=Ss.z,n[10]=qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],d=i[5],u=i[9],f=i[13],g=i[2],b=i[6],m=i[10],p=i[14],M=i[3],w=i[7],y=i[11],C=i[15],A=n[0],v=n[4],T=n[8],H=n[12],N=n[1],F=n[5],X=n[9],Z=n[13],L=n[2],K=n[6],Q=n[10],W=n[14],ie=n[3],k=n[7],D=n[11],O=n[15];return r[0]=a*A+o*N+c*L+l*ie,r[4]=a*v+o*F+c*K+l*k,r[8]=a*T+o*X+c*Q+l*D,r[12]=a*H+o*Z+c*W+l*O,r[1]=h*A+d*N+u*L+f*ie,r[5]=h*v+d*F+u*K+f*k,r[9]=h*T+d*X+u*Q+f*D,r[13]=h*H+d*Z+u*W+f*O,r[2]=g*A+b*N+m*L+p*ie,r[6]=g*v+b*F+m*K+p*k,r[10]=g*T+b*X+m*Q+p*D,r[14]=g*H+b*Z+m*W+p*O,r[3]=M*A+w*N+y*L+C*ie,r[7]=M*v+w*F+y*K+C*k,r[11]=M*T+w*X+y*Q+C*D,r[15]=M*H+w*Z+y*W+C*O,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],n=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],b=e[7],m=e[11],p=e[15],M=c*f-l*u,w=o*f-l*d,y=o*u-c*d,C=a*f-l*h,A=a*u-c*h,v=a*d-o*h;return t*(b*M-m*w+p*y)-i*(g*M-m*C+p*A)+n*(g*w-b*C+p*v)-r*(g*y-b*A+m*v)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],n=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-i*(r*h-o*c)+n*(r*l-a*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],b=e[13],m=e[14],p=e[15],M=t*o-i*a,w=t*c-n*a,y=t*l-r*a,C=i*c-n*o,A=i*l-r*o,v=n*l-r*c,T=h*b-d*g,H=h*m-u*g,N=h*p-f*g,F=d*m-u*b,X=d*p-f*b,Z=u*p-f*m,L=M*Z-w*X+y*F+C*N-A*H+v*T;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const K=1/L;return e[0]=(o*Z-c*X+l*F)*K,e[1]=(n*X-i*Z-r*F)*K,e[2]=(b*v-m*A+p*C)*K,e[3]=(u*A-d*v-f*C)*K,e[4]=(c*N-a*Z-l*H)*K,e[5]=(t*Z-n*N+r*H)*K,e[6]=(m*y-g*v-p*w)*K,e[7]=(h*v-u*y+f*w)*K,e[8]=(a*X-o*N+l*T)*K,e[9]=(i*N-t*X-r*T)*K,e[10]=(g*A-b*y+p*M)*K,e[11]=(d*y-h*A-f*M)*K,e[12]=(o*H-a*F-c*T)*K,e[13]=(t*F-i*H+n*T)*K,e[14]=(b*w-g*C-m*M)*K,e[15]=(h*C-d*w+u*M)*K,this}scale(e){const t=this.elements,i=e.x,n=e.y,r=e.z;return t[0]*=i,t[4]*=n,t[8]*=r,t[1]*=i,t[5]*=n,t[9]*=r,t[2]*=i,t[6]*=n,t[10]*=r,t[3]*=i,t[7]*=n,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),n=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-n*c,l*c+n*o,0,l*o+n*c,h*o+i,h*c-n*a,0,l*c-n*o,h*c+n*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,r,a){return this.set(1,i,r,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){const n=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,d=o+o,u=r*l,f=r*h,g=r*d,b=a*h,m=a*d,p=o*d,M=c*l,w=c*h,y=c*d,C=i.x,A=i.y,v=i.z;return n[0]=(1-(b+p))*C,n[1]=(f+y)*C,n[2]=(g-w)*C,n[3]=0,n[4]=(f-y)*A,n[5]=(1-(u+p))*A,n[6]=(m+M)*A,n[7]=0,n[8]=(g+w)*v,n[9]=(m-M)*v,n[10]=(1-(u+b))*v,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){const n=this.elements;e.x=n[12],e.y=n[13],e.z=n[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=fn.set(n[0],n[1],n[2]).length();const o=fn.set(n[4],n[5],n[6]).length(),c=fn.set(n[8],n[9],n[10]).length();r<0&&(a=-a),ri.copy(this);const l=1/a,h=1/o,d=1/c;return ri.elements[0]*=l,ri.elements[1]*=l,ri.elements[2]*=l,ri.elements[4]*=h,ri.elements[5]*=h,ri.elements[6]*=h,ri.elements[8]*=d,ri.elements[9]*=d,ri.elements[10]*=d,t.setFromRotationMatrix(ri),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,n,r,a,o=hi,c=!1){const l=this.elements,h=2*r/(t-e),d=2*r/(i-n),u=(t+e)/(t-e),f=(i+n)/(i-n);let g,b;if(c)g=r/(a-r),b=a*r/(a-r);else if(o===hi)g=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===cs)g=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,n,r,a,o=hi,c=!1){const l=this.elements,h=2/(t-e),d=2/(i-n),u=-(t+e)/(t-e),f=-(i+n)/(i-n);let g,b;if(c)g=1/(a-r),b=a/(a-r);else if(o===hi)g=-2/(a-r),b=-(a+r)/(a-r);else if(o===cs)g=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};ur.prototype.isMatrix4=!0;let ze=ur;const fn=new B,ri=new ze,Wd=new B(0,0,0),Xd=new B(1,1,1),Bi=new B,Ss=new B,qt=new B,Zo=new ze,Jo=new di;class $i{constructor(e=0,t=0,i=0,n=$i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const n=e.elements,r=n[0],a=n[4],o=n[8],c=n[1],l=n[5],h=n[9],d=n[2],u=n[6],f=n[10];switch(t){case"XYZ":this._y=Math.asin(Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ye(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ye(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Pe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Zo.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zo,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Jo.setFromEuler(this),this.setFromQuaternion(Jo,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}$i.DEFAULT_ORDER="XYZ";class ao{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Yd=0;const Qo=new B,pn=new di,yi=new ze,Ms=new B,Wn=new B,Kd=new B,qd=new di,jo=new B(1,0,0),el=new B(0,1,0),tl=new B(0,0,1),il={type:"added"},$d={type:"removed"},mn={type:"childadded",child:null},Ar={type:"childremoved",child:null};class St extends hn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=Mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=St.DEFAULT_UP.clone();const e=new B,t=new $i,i=new di,n=new B(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ze},normalMatrix:{value:new Oe}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=St.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ao,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return pn.setFromAxisAngle(e,t),this.quaternion.multiply(pn),this}rotateOnWorldAxis(e,t){return pn.setFromAxisAngle(e,t),this.quaternion.premultiply(pn),this}rotateX(e){return this.rotateOnAxis(jo,e)}rotateY(e){return this.rotateOnAxis(el,e)}rotateZ(e){return this.rotateOnAxis(tl,e)}translateOnAxis(e,t){return Qo.copy(e).applyQuaternion(this.quaternion),this.position.add(Qo.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jo,e)}translateY(e){return this.translateOnAxis(el,e)}translateZ(e){return this.translateOnAxis(tl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ms.copy(e):Ms.set(e,t,i);const n=this.parent;this.updateWorldMatrix(!0,!1),Wn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(Wn,Ms,this.up):yi.lookAt(Ms,Wn,this.up),this.quaternion.setFromRotationMatrix(yi),n&&(yi.extractRotation(n.matrixWorld),pn.setFromRotationMatrix(yi),this.quaternion.premultiply(pn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ue("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(il),mn.child=e,this.dispatchEvent(mn),mn.child=null):Ue("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($d),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(il),mn.child=e,this.dispatchEvent(mn),mn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wn,e,Kd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wn,qd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,n=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*n,r[13]+=i-r[1]*t-r[5]*i-r[9]*n,r[14]+=n-r[2]*t-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));n.material=o}else n.material=r(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];n.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=n,i;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const n=e.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}St.DEFAULT_UP=new B(0,1,0);St.DEFAULT_MATRIX_AUTO_UPDATE=!0;St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class ei extends St{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Zd={type:"move"};class Rr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ei,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ei,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ei,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const b of e.hand.values()){const m=t.getJointPose(b,i),p=this._getHandJoint(l,b);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&u>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Zd)))}return o!==null&&(o.visible=n!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new ei;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Fc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ki={h:0,s:0,l:0},bs={h:0,s:0,l:0};function Cr(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Ge{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=It){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ze.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=Ze.workingColorSpace){if(e=io(e,1),t=Ye(t,0,1),i=Ye(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Cr(a,r,e+1/3),this.g=Cr(a,r,e),this.b=Cr(a,r,e-1/3)}return Ze.colorSpaceToWorking(this,n),this}setStyle(e,t=It){function i(r){r!==void 0&&parseFloat(r)<1&&Pe("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Pe("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Pe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=It){const i=Fc[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Pe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Li(e.r),this.g=Li(e.g),this.b=Li(e.b),this}copyLinearToSRGB(e){return this.r=Ln(e.r),this.g=Ln(e.g),this.b=Ln(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=It){return Ze.workingToColorSpace(kt.copy(this),e),Math.round(Ye(kt.r*255,0,255))*65536+Math.round(Ye(kt.g*255,0,255))*256+Math.round(Ye(kt.b*255,0,255))}getHexString(e=It){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.workingToColorSpace(kt.copy(this),t);const i=kt.r,n=kt.g,r=kt.b,a=Math.max(i,n,r),o=Math.min(i,n,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case i:c=(n-r)/d+(n<r?6:0);break;case n:c=(r-i)/d+2;break;case r:c=(i-n)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Ze.workingColorSpace){return Ze.workingToColorSpace(kt.copy(this),t),e.r=kt.r,e.g=kt.g,e.b=kt.b,e}getStyle(e=It){Ze.workingToColorSpace(kt.copy(this),e);const t=kt.r,i=kt.g,n=kt.b;return e!==It?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(ki),this.setHSL(ki.h+e,ki.s+t,ki.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ki),e.getHSL(bs);const i=ss(ki.h,bs.h,t),n=ss(ki.s,bs.s,t),r=ss(ki.l,bs.l,t);return this.setHSL(i,n,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,n=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*n,this.g=r[1]*t+r[4]*i+r[7]*n,this.b=r[2]*t+r[5]*i+r[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const kt=new Ge;Ge.NAMES=Fc;class Jd extends St{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $i,this.environmentIntensity=1,this.environmentRotation=new $i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const ai=new B,Ti=new B,Pr=new B,wi=new B,gn=new B,vn=new B,nl=new B,Dr=new B,Ir=new B,Lr=new B,Nr=new rt,Ur=new rt,Fr=new rt;class li{constructor(e=new B,t=new B,i=new B){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),ai.subVectors(e,t),n.cross(ai);const r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(e,t,i,n,r){ai.subVectors(n,t),Ti.subVectors(i,t),Pr.subVectors(e,t);const a=ai.dot(ai),o=ai.dot(Ti),c=ai.dot(Pr),l=Ti.dot(Ti),h=Ti.dot(Pr),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(l*c-o*h)*u,g=(a*h-o*c)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(e,t,i,n,r,a,o,c){return this.getBarycoord(e,t,i,n,wi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,wi.x),c.addScaledVector(a,wi.y),c.addScaledVector(o,wi.z),c)}static getInterpolatedAttribute(e,t,i,n,r,a){return Nr.setScalar(0),Ur.setScalar(0),Fr.setScalar(0),Nr.fromBufferAttribute(e,t),Ur.fromBufferAttribute(e,i),Fr.fromBufferAttribute(e,n),a.setScalar(0),a.addScaledVector(Nr,r.x),a.addScaledVector(Ur,r.y),a.addScaledVector(Fr,r.z),a}static isFrontFacing(e,t,i,n){return ai.subVectors(i,t),Ti.subVectors(e,t),ai.cross(Ti).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ai.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),ai.cross(Ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return li.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return li.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,r){return li.getInterpolation(e,this.a,this.b,this.c,t,i,n,r)}containsPoint(e){return li.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return li.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,n=this.b,r=this.c;let a,o;gn.subVectors(n,i),vn.subVectors(r,i),Dr.subVectors(e,i);const c=gn.dot(Dr),l=vn.dot(Dr);if(c<=0&&l<=0)return t.copy(i);Ir.subVectors(e,n);const h=gn.dot(Ir),d=vn.dot(Ir);if(h>=0&&d<=h)return t.copy(n);const u=c*d-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(i).addScaledVector(gn,a);Lr.subVectors(e,r);const f=gn.dot(Lr),g=vn.dot(Lr);if(g>=0&&f<=g)return t.copy(r);const b=f*l-c*g;if(b<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(i).addScaledVector(vn,o);const m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return nl.subVectors(r,n),o=(d-h)/(d-h+(f-g)),t.copy(n).addScaledVector(nl,o);const p=1/(m+b+u);return a=b*p,o=u*p,t.copy(i).addScaledVector(gn,a).addScaledVector(vn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ji{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,oi):oi.fromBufferAttribute(r,a),oi.applyMatrix4(e.matrixWorld),this.expandByPoint(oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ys.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ys.copy(i.boundingBox)),ys.applyMatrix4(e.matrixWorld),this.union(ys)}const n=e.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,oi),oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xn),Ts.subVectors(this.max,Xn),xn.subVectors(e.a,Xn),_n.subVectors(e.b,Xn),Sn.subVectors(e.c,Xn),Hi.subVectors(_n,xn),Vi.subVectors(Sn,_n),tn.subVectors(xn,Sn);let t=[0,-Hi.z,Hi.y,0,-Vi.z,Vi.y,0,-tn.z,tn.y,Hi.z,0,-Hi.x,Vi.z,0,-Vi.x,tn.z,0,-tn.x,-Hi.y,Hi.x,0,-Vi.y,Vi.x,0,-tn.y,tn.x,0];return!Or(t,xn,_n,Sn,Ts)||(t=[1,0,0,0,1,0,0,0,1],!Or(t,xn,_n,Sn,Ts))?!1:(ws.crossVectors(Hi,Vi),t=[ws.x,ws.y,ws.z],Or(t,xn,_n,Sn,Ts))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ei),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ei=[new B,new B,new B,new B,new B,new B,new B,new B],oi=new B,ys=new Ji,xn=new B,_n=new B,Sn=new B,Hi=new B,Vi=new B,tn=new B,Xn=new B,Ts=new B,ws=new B,nn=new B;function Or(s,e,t,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){nn.fromArray(s,r);const o=n.x*Math.abs(nn.x)+n.y*Math.abs(nn.y)+n.z*Math.abs(nn.z),c=e.dot(nn),l=t.dot(nn),h=i.dot(nn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const yt=new B,Es=new We;let Qd=0;class Ni extends hn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ic,this.updateRanges=[],this.gpuType=ii,this.version=0,this._normalizationScale=e!==void 0?fr(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Es.fromBufferAttribute(this,t),Es.applyMatrix3(e),this.setXY(t,Es.x,Es.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix3(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix4(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.applyNormalMatrix(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.transformDirection(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):no(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):so(e,this.array)}}class Oc extends Ni{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Bc extends Ni{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Kt extends Ni{constructor(e,t,i){super(new Float32Array(e),t,i)}}const jd=new Ji,Yn=new B,Br=new B;class Ui{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):jd.setFromPoints(e).getCenter(i);let n=0;for(let r=0,a=e.length;r<a;r++)n=Math.max(n,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Yn.subVectors(e,this.center);const t=Yn.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(Yn,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Br.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Yn.copy(e.center).add(Br)),this.expandByPoint(Yn.copy(e.center).sub(Br))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let eu=0;const ti=new ze,kr=new St,Mn=new B,$t=new Ji,Kn=new Ji,Dt=new B;class fi extends hn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:eu++}),this.uuid=Mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xd(e)?Bc:Oc)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Oe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ti.makeRotationFromQuaternion(e),this.applyMatrix4(ti),this}rotateX(e){return ti.makeRotationX(e),this.applyMatrix4(ti),this}rotateY(e){return ti.makeRotationY(e),this.applyMatrix4(ti),this}rotateZ(e){return ti.makeRotationZ(e),this.applyMatrix4(ti),this}translate(e,t,i){return ti.makeTranslation(e,t,i),this.applyMatrix4(ti),this}scale(e,t,i){return ti.makeScale(e,t,i),this.applyMatrix4(ti),this}lookAt(e){return kr.lookAt(e),kr.updateMatrix(),this.applyMatrix4(kr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mn).negate(),this.translate(Mn.x,Mn.y,Mn.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let n=0,r=e.length;n<r;n++){const a=e[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Kt(i,3))}else{const i=Math.min(e.length,t.count);for(let n=0;n<i;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&Pe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ji);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){const r=t[i];$t.setFromBufferAttribute(r),this.morphTargetsRelative?(Dt.addVectors(this.boundingBox.min,$t.min),this.boundingBox.expandByPoint(Dt),Dt.addVectors(this.boundingBox.max,$t.max),this.boundingBox.expandByPoint(Dt)):(this.boundingBox.expandByPoint($t.min),this.boundingBox.expandByPoint($t.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ui);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){const i=this.boundingSphere.center;if($t.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Kn.setFromBufferAttribute(o),this.morphTargetsRelative?(Dt.addVectors($t.min,Kn.min),$t.expandByPoint(Dt),Dt.addVectors($t.max,Kn.max),$t.expandByPoint(Dt)):($t.expandByPoint(Kn.min),$t.expandByPoint(Kn.max))}$t.getCenter(i);let n=0;for(let r=0,a=e.count;r<a;r++)Dt.fromBufferAttribute(e,r),n=Math.max(n,i.distanceToSquared(Dt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Dt.fromBufferAttribute(o,l),c&&(Mn.fromBufferAttribute(e,l),Dt.add(Mn)),n=Math.max(n,i.distanceToSquared(Dt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,n=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ni(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],c=[],l=new Uint8Array(i.count);for(let H=0;H<i.count;H++)o[H]=new B,c[H]=new B;const h=new B,d=new B,u=new B,f=new We,g=new We,b=new We,m=new B,p=new B;function M(H,N,F){l[H]=l[N]=l[F]=1,h.fromBufferAttribute(i,H),d.fromBufferAttribute(i,N),u.fromBufferAttribute(i,F),f.fromBufferAttribute(r,H),g.fromBufferAttribute(r,N),b.fromBufferAttribute(r,F),d.sub(h),u.sub(h),g.sub(f),b.sub(f);const X=1/(g.x*b.y-b.x*g.y);isFinite(X)&&(m.copy(d).multiplyScalar(b.y).addScaledVector(u,-g.y).multiplyScalar(X),p.copy(u).multiplyScalar(g.x).addScaledVector(d,-b.x).multiplyScalar(X),o[H].add(m),o[N].add(m),o[F].add(m),c[H].add(p),c[N].add(p),c[F].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let H=0,N=w.length;H<N;++H){const F=w[H],X=F.start,Z=F.count;for(let L=X,K=X+Z;L<K;L+=3)M(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const y=new B,C=new B,A=new B,v=new B;function T(H){A.fromBufferAttribute(n,H),v.copy(A);const N=o[H];y.copy(N),y.sub(A.multiplyScalar(A.dot(N))).normalize(),C.crossVectors(v,N);const X=C.dot(c[H])<0?-1:1;a.setXYZW(H,y.x,y.y,y.z,X)}for(let H=0,N=i.count;H<N;++H)l[H]&&T(H);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Ni(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);const n=new B,r=new B,a=new B,o=new B,c=new B,l=new B,h=new B,d=new B;if(e)for(let u=0,f=e.count;u<f;u+=3){const g=e.getX(u+0),b=e.getX(u+1),m=e.getX(u+2);n.fromBufferAttribute(t,g),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(n,r),h.cross(d),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,b),l.fromBufferAttribute(i,m),o.add(h),c.add(h),l.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(b,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,f=t.count;u<f;u+=3)n.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(n,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Dt.fromBufferAttribute(e,t),Dt.normalize(),e.setXYZ(t,Dt.x,Dt.y,Dt.z)}toNonIndexed(){function e(o,c){const l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h);let f=0,g=0;for(let b=0,m=c.length;b<m;b++){o.isInterleavedBufferAttribute?f=c[b]*o.data.stride+o.offset:f=c[b]*h;for(let p=0;p<h;p++)u[g++]=l[f++]}return new Ni(u,h,d)}if(this.index===null)return Pe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new fi,i=this.index.array,n=this.attributes;for(const o in n){const c=n[o],l=e(c,i);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){const u=l[h],f=e(u,i);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const n={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){const f=l[d];h.push(f.toJSON(e.data))}h.length>0&&(n[c]=h,r=!0)}r&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const n=e.attributes;for(const l in n){const h=n[l];this.setAttribute(l,h.clone(t))}const r=e.morphAttributes;for(const l in r){const h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,h=a.length;l<h;l++){const d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class yv{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ic,this.updateRanges=[],this.version=0,this.uuid=Mi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let n=0,r=this.stride;n<r;n++)this.array[e+n]=t.array[i+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=sl(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=sl(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function sl(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Mi()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}const Gt=new B;class kc{constructor(e,t,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=n,this._normalizationScale=e!==void 0?fr(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this.data.array[e+3]=r,this}clone(e){if(e===void 0){rr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[n+r])}return new Ni(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new kc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){rr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):no(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):so(e,this.data.array)}}const Hr=new B,tu=new B,iu=new Oe;class Ci{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const n=Hr.subVectors(i,t).cross(tu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const n=e.delta(Hr),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||iu.getNormalMatrix(e),n=this.coplanarPoint(Hr).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let nu=0;class dn extends hn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nu++}),this.uuid=Mi(),this.name="",this.type="Material",this.blending=is,this.side=ln,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uc,this.blendDst=fc,this.blendEquation=Pn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=as,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=br,this.stencilZFail=br,this.stencilZPass=br,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Pe(`Material: parameter '${t}' has value of undefined.`);continue}const n=this[t];if(n===void 0){Pe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=n(e.textures),a=n(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ge().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ci().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new We().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new We().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const n=t.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Ai=new B,Vr=new B,As=new B,Rs=new B;class us{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ai.copy(this.origin).addScaledVector(this.direction,t),Ai.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){Vr.copy(e).add(t).multiplyScalar(.5),As.copy(t).sub(e).normalize(),Rs.copy(this.origin).sub(Vr);const r=e.distanceTo(t)*.5,a=-this.direction.dot(As),o=Rs.dot(this.direction),c=-Rs.dot(As),l=Rs.lengthSq(),h=Math.abs(1-a*a);let d,u,f,g;if(h>0)if(d=a*c-o,u=a*o-c,g=r*h,d>=0)if(u>=-g)if(u<=g){const b=1/h;d*=b,u*=b,f=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=g?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(Vr).addScaledVector(As,u),f}intersectSphere(e,t){if(e.radius<0)return null;Ai.subVectors(e.center,this.origin);const i=Ai.dot(this.direction),n=Ai.dot(Ai)-i*i,r=e.radius*e.radius;if(n>r)return null;const a=Math.sqrt(r-n),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,n=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,n=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),d>=0?(o=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),i>c||o>n)||((o>i||i!==i)&&(i=o),(c<n||n!==n)&&(n=c),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,Ai)!==null}intersectTriangle(e,t,i,n,r){const a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,g=t.x-a.x,b=t.y-a.y,m=t.z-a.z,p=i.x-a.x,M=i.y-a.y,w=i.z-a.z,y=Math.abs(c),C=Math.abs(l),A=Math.abs(h);let v,T,H,N,F,X,Z,L,K,Q,W,ie;if(y>=C&&y>=A?(H=c,X=d,K=g,ie=p,c>=0?(v=l,T=h,N=u,F=f,Z=b,L=m,Q=M,W=w):(v=h,T=l,N=f,F=u,Z=m,L=b,Q=w,W=M)):C>=A?(H=l,X=u,K=b,ie=M,l>=0?(v=h,T=c,N=f,F=d,Z=m,L=g,Q=w,W=p):(v=c,T=h,N=d,F=f,Z=g,L=m,Q=p,W=w)):(H=h,X=f,K=m,ie=w,h>=0?(v=c,T=l,N=d,F=u,Z=g,L=b,Q=p,W=M):(v=l,T=c,N=u,F=d,Z=b,L=g,Q=M,W=p)),H===0)return null;const k=v/H,D=T/H,O=1/H,ve=N-k*X,me=F-D*X,q=Z-k*K,re=L-D*K,Se=Q-k*ie,Ee=W-D*ie,ce=Se*re-Ee*q,Ie=ve*Ee-me*Se,Je=q*me-re*ve;if(n){if(ce<0||Ie<0||Je<0)return null}else if((ce<0||Ie<0||Je<0)&&(ce>0||Ie>0||Je>0))return null;const be=ce+Ie+Je;if(be===0)return null;const Ne=O*(ce*X+Ie*K+Je*ie);return(be>0?Ne<0:Ne>0)?null:this.at(Ne/be,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Xt extends dn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const rl=new ze,sn=new us,Cs=new Ui,al=new B,Ps=new B,Ds=new B,Is=new B,zr=new B,Ls=new B,ol=new B,Ns=new B;class Mt extends St{constructor(e=new fi,t=new Xt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){const o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);const o=this.morphTargetInfluences;if(r&&o){Ls.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],d=r[c];h!==0&&(zr.fromBufferAttribute(d,e),a?Ls.addScaledVector(zr,h):Ls.addScaledVector(zr.sub(t),h))}t.add(Ls)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Cs.copy(i.boundingSphere),Cs.applyMatrix4(r),sn.copy(e.ray).recast(e.near),!(Cs.containsPoint(sn.origin)===!1&&(sn.intersectSphere(Cs,al)===null||sn.origin.distanceToSquared(al)>(e.far-e.near)**2))&&(rl.copy(r).invert(),sn.copy(e.ray).applyMatrix4(rl),!(i.boundingBox!==null&&sn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,sn)))}_computeIntersections(e,t,i){let n;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,b=u.length;g<b;g++){const m=u[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),w=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=M,C=w;y<C;y+=3){const A=o.getX(y),v=o.getX(y+1),T=o.getX(y+2);n=Us(this,p,e,i,l,h,d,A,v,T),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{const g=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let m=g,p=b;m<p;m+=3){const M=o.getX(m),w=o.getX(m+1),y=o.getX(m+2);n=Us(this,a,e,i,l,h,d,M,w,y),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,b=u.length;g<b;g++){const m=u[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),w=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let y=M,C=w;y<C;y+=3){const A=y,v=y+1,T=y+2;n=Us(this,p,e,i,l,h,d,A,v,T),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{const g=Math.max(0,f.start),b=Math.min(c.count,f.start+f.count);for(let m=g,p=b;m<p;m+=3){const M=m,w=m+1,y=m+2;n=Us(this,a,e,i,l,h,d,M,w,y),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}}}function su(s,e,t,i,n,r,a,o){let c;if(e.side===Yt?c=i.intersectTriangle(a,r,n,!0,o):c=i.intersectTriangle(n,r,a,e.side===ln,o),c===null)return null;Ns.copy(o),Ns.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(Ns);return l<t.near||l>t.far?null:{distance:l,point:Ns.clone(),object:s}}function Us(s,e,t,i,n,r,a,o,c,l){s.getVertexPosition(o,Ps),s.getVertexPosition(c,Ds),s.getVertexPosition(l,Is);const h=su(s,e,t,i,Ps,Ds,Is,ol);if(h){const d=new B;li.getBarycoord(ol,Ps,Ds,Is,d),n&&(h.uv=li.getInterpolatedAttribute(n,o,c,l,d,new We)),r&&(h.uv1=li.getInterpolatedAttribute(r,o,c,l,d,new We)),a&&(h.normal=li.getInterpolatedAttribute(a,o,c,l,d,new B),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:c,c:l,normal:new B,materialIndex:0};li.getNormal(Ps,Ds,Is,u.normal),h.face=u,h.barycoord=d}return h}const qn=new rt,ll=new rt,cl=new rt,ru=new rt,hl=new ze,Fs=new B,Gr=new Ui,dl=new ze,Wr=new us;class Tv extends Mt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ko,this.bindMatrix=new ze,this.bindMatrixInverse=new ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ji),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Fs),this.boundingBox.expandByPoint(Fs)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ui),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Fs),this.boundingSphere.expandByPoint(Fs)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gr.copy(this.boundingSphere),Gr.applyMatrix4(n),e.ray.intersectsSphere(Gr)!==!1&&(dl.copy(n).invert(),Wr.copy(e.ray).applyMatrix4(dl),!(this.boundingBox!==null&&Wr.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Wr)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new rt,t=this.geometry.attributes.skinWeight;for(let i=0,n=t.count;i<n;i++){e.fromBufferAttribute(t,i);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ko?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ad?this.bindMatrixInverse.copy(this.bindMatrix).invert():Pe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const i=this.skeleton,n=this.geometry;ll.fromBufferAttribute(n.attributes.skinIndex,e),cl.fromBufferAttribute(n.attributes.skinWeight,e),t.isVector4?(qn.copy(t),t.set(0,0,0,0)):(qn.set(t.x,t.y,t.z,1),t.set(0,0,0)),qn.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const a=cl.getComponent(r);if(a!==0){const o=ll.getComponent(r);hl.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(ru.copy(qn).applyMatrix4(hl),a)}}return t.isVector4&&(t.w=qn.w),t.applyMatrix4(this.bindMatrixInverse)}}class au extends St{constructor(){super(),this.isBone=!0,this.type="Bone"}}class oo extends Tt{constructor(e=null,t=1,i=1,n,r,a,o,c,l=Ut,h=Ut,d,u){super(null,a,o,c,l,h,n,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ul=new ze,ou=new ze;class Hc{constructor(e=[],t=[]){this.uuid=Mi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Pe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const i=new ze;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const e=this.bones,t=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:ou;ul.multiplyMatrices(o,t[r]),ul.toArray(i,r*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new Hc(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const i=new oo(t,e,e,ci,ii);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){const n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,n=e.bones.length;i<n;i++){const r=e.bones[i];let a=t[r];a===void 0&&(Pe("Skeleton: No bone found with UUID:",r),a=new au),this.bones.push(a),this.boneInverses.push(new ze().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,i=this.boneInverses;for(let n=0,r=t.length;n<r;n++){const a=t[n];e.bones.push(a.uuid);const o=i[n];e.boneInverses.push(o.toArray())}return e}}class za extends Ni{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const bn=new ze,fl=new ze,Os=[],pl=new Ji,lu=new ze,$n=new Mt,Zn=new Ui;class cu extends Mt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new za(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,lu)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ji),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,bn),pl.copy(e.boundingBox).applyMatrix4(bn),this.boundingBox.union(pl)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ui),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,bn),Zn.copy(e.boundingSphere).applyMatrix4(bn),this.boundingSphere.union(Zn)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(e,t){const i=this.matrixWorld,n=this.count;if($n.geometry=this.geometry,$n.material=this.material,$n.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zn.copy(this.boundingSphere),Zn.applyMatrix4(i),e.ray.intersectsSphere(Zn)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,bn),fl.multiplyMatrices(i,bn),$n.matrixWorld=fl,$n.raycast(e,Os);for(let a=0,o=Os.length;a<o;a++){const c=Os[a];c.instanceId=r,c.object=this,t.push(c)}Os.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new za(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new oo(new Float32Array(n*this.count),n,this.count,Qa,ii));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<i.length;l++)a+=i[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=n*e;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const rn=new Ui,hu=new We(.5,.5),Bs=new B;class ds{constructor(e=new Ci,t=new Ci,i=new Ci,n=new Ci,r=new Ci,a=new Ci){this.planes=[e,t,i,n,r,a]}set(e,t,i,n,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=hi,i=!1){const n=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],b=r[9],m=r[10],p=r[11],M=r[12],w=r[13],y=r[14],C=r[15];if(n[0].setComponents(l-a,f-h,p-g,C-M).normalize(),n[1].setComponents(l+a,f+h,p+g,C+M).normalize(),n[2].setComponents(l+o,f+d,p+b,C+w).normalize(),n[3].setComponents(l-o,f-d,p-b,C-w).normalize(),i)n[4].setComponents(c,u,m,y).normalize(),n[5].setComponents(l-c,f-u,p-m,C-y).normalize();else if(n[4].setComponents(l-c,f-u,p-m,C-y).normalize(),t===hi)n[5].setComponents(l+c,f+u,p+m,C+y).normalize();else if(t===cs)n[5].setComponents(c,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),rn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),rn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(rn)}intersectsSprite(e){rn.center.set(0,0,0);const t=hu.distanceTo(e.center);return rn.radius=.7071067811865476+t,rn.applyMatrix4(e.matrixWorld),this.intersectsSphere(rn)}intersectsSphere(e){const t=this.planes,i=e.center,n=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const n=t[i];if(Bs.x=n.normal.x>0?e.max.x:e.min.x,Bs.y=n.normal.y>0?e.max.y:e.min.y,Bs.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(Bs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const ml=new ze;class lo{constructor(){this.coordinateSystem=hi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let n=0;n<t.length;n++){const r=t[n];ml.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new ds),i[n].setFromProjectionMatrix(ml,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let n=0;n<e._count;n++)t[n]===void 0&&(t[n]=new ds),t[n].copy(i[n]);return this._count=e._count,this}clone(){return new lo().copy(this)}}class Vc extends dn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ar=new B,or=new B,gl=new ze,Jn=new us,ks=new Ui,Xr=new B,vl=new B;class co extends St{constructor(e=new fi,t=new Vc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let n=1,r=t.count;n<r;n++)ar.fromBufferAttribute(t,n-1),or.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=ar.distanceTo(or);e.setAttribute("lineDistance",new Kt(i,1))}else Pe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,n=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ks.copy(i.boundingSphere),ks.applyMatrix4(n),ks.radius+=r,e.ray.intersectsSphere(ks)===!1)return;gl.copy(n).invert(),Jn.copy(e.ray).applyMatrix4(gl);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){const f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let b=f,m=g-1;b<m;b+=l){const p=h.getX(b),M=h.getX(b+1),w=Hs(this,e,Jn,c,p,M,b);w&&t.push(w)}if(this.isLineLoop){const b=h.getX(g-1),m=h.getX(f),p=Hs(this,e,Jn,c,b,m,g-1);p&&t.push(p)}}else{const f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let b=f,m=g-1;b<m;b+=l){const p=Hs(this,e,Jn,c,b,b+1,b);p&&t.push(p)}if(this.isLineLoop){const b=Hs(this,e,Jn,c,g-1,f,g-1);b&&t.push(b)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){const o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Hs(s,e,t,i,n,r,a){const o=s.geometry.attributes.position;if(ar.fromBufferAttribute(o,n),or.fromBufferAttribute(o,r),t.distanceSqToSegment(ar,or,Xr,vl)>i)return;Xr.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(Xr);if(!(l<e.near||l>e.far))return{distance:l,point:vl.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}const xl=new B,_l=new B;class wv extends co{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let n=0,r=t.count;n<r;n+=2)xl.fromBufferAttribute(t,n),_l.fromBufferAttribute(t,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+xl.distanceTo(_l);e.setAttribute("lineDistance",new Kt(i,1))}else Pe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ev extends co{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class du extends dn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Sl=new ze,Ga=new us,Vs=new Ui,zs=new B;class Av extends St{constructor(e=new fi,t=new du){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,n=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Vs.copy(i.boundingSphere),Vs.applyMatrix4(n),Vs.radius+=r,e.ray.intersectsSphere(Vs)===!1)return;Sl.copy(n).invert(),Ga.copy(e.ray).applyMatrix4(Sl);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,d=i.attributes.position;if(l!==null){const u=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=u,b=f;g<b;g++){const m=l.getX(g);zs.fromBufferAttribute(d,m),Ml(zs,m,c,n,e,t,this)}}else{const u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=u,b=f;g<b;g++)zs.fromBufferAttribute(d,g),Ml(zs,g,c,n,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){const o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Ml(s,e,t,i,n,r,a){const o=Ga.distanceSqToPoint(s);if(o<t){const c=new B;Ga.closestPointToPoint(s,c),c.applyMatrix4(i);const l=n.ray.origin.distanceTo(c);if(l<n.near||l>n.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class lr extends Tt{constructor(e,t,i,n,r=gt,a=gt,o,c,l){super(e,t,i,n,r,a,o,c,l),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;const h=this;function d(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=e.requestVideoFrameCallback(d)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(d))}clone(){return new this.constructor(this.image).copy(this)}update(){const e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}}class zc extends Tt{constructor(e=[],t=Nn,i,n,r,a,o,c,l,h){super(e,t,i,n,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class rs extends Tt{constructor(e,t,i,n,r,a,o,c,l){super(e,t,i,n,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class On extends Tt{constructor(e,t,i=_i,n,r,a,o=Ut,c=Ut,l,h=qi,d=1){if(h!==qi&&h!==Ki)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:d};super(u,n,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ro(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Gc extends On{constructor(e,t=_i,i=Nn,n,r,a=Ut,o=Ut,c,l=qi){const h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,i,n,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Wc extends Tt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class fs extends fi{constructor(e=1,t=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};const o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],d=[];let u=0,f=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,n,a,2),g("x","z","y",1,-1,e,i,-t,n,a,3),g("x","y","z",1,-1,e,t,i,n,r,4),g("x","y","z",-1,-1,e,t,-i,n,r,5),this.setIndex(c),this.setAttribute("position",new Kt(l,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(d,2));function g(b,m,p,M,w,y,C,A,v,T,H){const N=y/v,F=C/T,X=y/2,Z=C/2,L=A/2,K=v+1,Q=T+1;let W=0,ie=0;const k=new B;for(let D=0;D<Q;D++){const O=D*F-Z;for(let ve=0;ve<K;ve++){const me=ve*N-X;k[b]=me*M,k[m]=O*w,k[p]=L,l.push(k.x,k.y,k.z),k[b]=0,k[m]=0,k[p]=A>0?1:-1,h.push(k.x,k.y,k.z),d.push(ve/v),d.push(1-D/T),W+=1}}for(let D=0;D<T;D++)for(let O=0;O<v;O++){const ve=u+O+K*D,me=u+O+K*(D+1),q=u+(O+1)+K*(D+1),re=u+(O+1)+K*D;c.push(ve,me,re),c.push(me,q,re),ie+=6}o.addGroup(f,ie,H),f+=ie,u+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ni extends fi{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};const r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(n),l=o+1,h=c+1,d=e/o,u=t/c,f=[],g=[],b=[],m=[];for(let p=0;p<h;p++){const M=p*u-a;for(let w=0;w<l;w++){const y=w*d-r;g.push(y,-M,0),b.push(0,0,1),m.push(w/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<o;M++){const w=M+l*p,y=M+l*(p+1),C=M+1+l*(p+1),A=M+1+l*p;f.push(w,y,A),f.push(y,C,A)}this.setIndex(f),this.setAttribute("position",new Kt(g,3)),this.setAttribute("normal",new Kt(b,3)),this.setAttribute("uv",new Kt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ni(e.width,e.height,e.widthSegments,e.heightSegments)}}class ho extends fi{constructor(e=1,t=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(a+o,Math.PI);let l=0;const h=[],d=new B,u=new B,f=[],g=[],b=[],m=[];for(let p=0;p<=i;p++){const M=[],w=p/i,y=a+w*o,C=e*Math.cos(y),A=Math.sqrt(e*e-C*C);let v=0;p===0&&a===0?v=.5/t:p===i&&c===Math.PI&&(v=-.5/t);for(let T=0;T<=t;T++){const H=T/t,N=n+H*r;d.x=-A*Math.cos(N),d.y=C,d.z=A*Math.sin(N),g.push(d.x,d.y,d.z),u.copy(d).normalize(),b.push(u.x,u.y,u.z),m.push(H+v,1-w),M.push(l++)}h.push(M)}for(let p=0;p<i;p++)for(let M=0;M<t;M++){const w=h[p][M+1],y=h[p][M],C=h[p+1][M],A=h[p+1][M+1];(p!==0||a>0)&&f.push(w,y,A),(p!==i-1||c<Math.PI)&&f.push(y,C,A)}this.setIndex(f),this.setAttribute("position",new Kt(g,3)),this.setAttribute("normal",new Kt(b,3)),this.setAttribute("uv",new Kt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ho(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function Bn(s){const e={};for(const t in s){e[t]={};for(const i in s[t]){const n=s[t][i];if(bl(n))n.isRenderTargetTexture?(Pe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone();else if(Array.isArray(n))if(bl(n[0])){const r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();e[t][i]=r}else e[t][i]=n.slice();else e[t][i]=n}}return e}function Wt(s){const e={};for(let t=0;t<s.length;t++){const i=Bn(s[t]);for(const n in i)e[n]=i[n]}return e}function bl(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function uu(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Xc(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}const fu={clone:Bn,merge:Wt};var pu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Zi extends dn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pu,this.fragmentShader=mu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Bn(e.uniforms),this.uniformsGroups=uu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const n in this.uniforms){const a=this.uniforms[n].value;a&&a.isTexture?t.uniforms[n]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[n]={type:"m4",value:a.toArray()}:t.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const n=e.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=t[n.value]||null;break;case"c":this.uniforms[i].value=new Ge().setHex(n.value);break;case"v2":this.uniforms[i].value=new We().fromArray(n.value);break;case"v3":this.uniforms[i].value=new B().fromArray(n.value);break;case"v4":this.uniforms[i].value=new rt().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Oe().fromArray(n.value);break;case"m4":this.uniforms[i].value=new ze().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class gu extends Zi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class vu extends dn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Va,this.normalScale=new We(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Rv extends vu{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new We(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ye(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return In('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){In('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class xu extends dn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class _u extends dn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Wi(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function es(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function Su(s){function e(n,r){return s[n]-s[r]}const t=s.length,i=new Array(t);for(let n=0;n!==t;++n)i[n]=n;return i.sort(e),i}function yl(s,e,t){const i=s.length,n=new s.constructor(i);for(let r=0,a=0;a!==i;++r){const o=t[r]*e;for(let c=0;c!==e;++c)n[a++]=s[o+c]}return n}function Mu(s,e,t,i){let n=1,r=s[0];for(;r!==void 0&&r[i]===void 0;)r=s[n++];if(r===void 0)return;let a=r[i];if(a!==void 0)if(Array.isArray(a))do a=r[i],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[n++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[i],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[n++];while(r!==void 0);else do a=r[i],a!==void 0&&(e.push(r.time),t.push(a)),r=s[n++];while(r!==void 0)}class ps{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let i=this._cachedIndex,n=t[i],r=t[i-1];i:{e:{let a;t:{n:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<r)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=t[++i],e<n)break e}a=t.length;break t}if(!(e>=r)){const o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(n=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break i}for(;i<a;){const o=i+a>>>1;e<t[o]?a=o:i=o+1}if(n=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=e*n;for(let a=0;a!==n;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class bu extends ps{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vo,endingEnd:Vo}}intervalChanged_(e,t,i){const n=this.parameterPositions;let r=e-2,a=e+1,o=n[r],c=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case zo:r=e,o=2*t-i;break;case Go:r=n.length-2,o=t+n[r]-n[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case zo:a=e,c=2*i-t;break;case Go:a=1,c=i+n[1]-n[0];break;default:a=e-1,c=t}const l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,n){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(i-t)/(n-t),b=g*g,m=b*g,p=-u*m+2*u*b-u*g,M=(1+u)*m+(-1.5-2*u)*b+(-.5+u)*g+1,w=(-1-f)*m+(1.5+f)*b+.5*g,y=f*m-f*b;for(let C=0;C!==o;++C)r[C]=p*a[h+C]+M*a[l+C]+w*a[c+C]+y*a[d+C];return r}}class yu extends ps{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-t)/(n-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*d+a[c+u]*h;return r}}class Tu extends ps{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}}class wu extends ps{interpolate_(e,t,i,n){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,d=this.outTangents;if(!h||!d){const g=(i-t)/(n-t),b=1-g;for(let m=0;m!==o;++m)r[m]=a[l+m]*b+a[c+m]*g;return r}const u=o*2,f=e-1;for(let g=0;g!==o;++g){const b=a[l+g],m=a[c+g],p=f*u+g*2,M=d[p],w=d[p+1],y=e*u+g*2,C=h[y],A=h[y+1],v=Au(i,t,M,C,n);r[g]=Yc(v,b,w,A,m)}return r}}function Yc(s,e,t,i,n){const r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*i+s*s*s*n}function Eu(s,e,t,i,n){const r=1-s;return 3*r*r*(t-e)+6*r*s*(i-t)+3*s*s*(n-i)}function Au(s,e,t,i,n){let r=(s-e)/(n-e);for(let a=0;a<8;a++){const o=Yc(r,e,t,i,n)-s;if(Math.abs(o)<1e-10)break;const c=Eu(r,e,t,i,n);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}class pi{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Wi(t,this.TimeBufferType),this.values=Wi(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Wi(e.times,Array),values:Wi(e.values,Array)};const n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n),es(e.settings)&&(i.settings={inTangents:Wi(e.settings.inTangents,Array),outTangents:Wi(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Tu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new yu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new wu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ir:t=this.InterpolantFactoryMethodDiscrete;break;case Ha:t=this.InterpolantFactoryMethodLinear;break;case Mr:t=this.InterpolantFactoryMethodSmooth;break;case Ho:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Pe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ir;case this.InterpolantFactoryMethodLinear:return Ha;case this.InterpolantFactoryMethodSmooth:return Mr;case this.InterpolantFactoryMethodBezier:return Ho}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e;es(this.settings)&&(Tl(this.settings.inTangents,e),Tl(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e;es(this.settings)&&(wl(this.settings.inTangents,e),wl(this.settings.outTangents,e))}return this}trim(e,t){const i=this.times,n=i.length;let r=0,a=n-1;for(;r!==n&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(Ue("KeyframeTrack: Invalid value size in track.",this),e=!1);const i=this.times,n=this.values,r=i.length;r===0&&(Ue("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const c=i[o];if(typeof c=="number"&&isNaN(c)){Ue("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Ue("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(n!==void 0&&_d(n))for(let o=0,c=n.length;o!==c;++o){const l=n[o];if(isNaN(l)){Ue("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Mr,r=e.length-1;let a=1;for(let o=1;o<r;++o){let c=!1;const l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(n)c=!0;else{const d=o*i,u=d-i,f=d+i;for(let g=0;g!==i;++g){const b=t[d+g];if(b!==t[u+g]||b!==t[f+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];const d=o*i,u=a*i;for(let f=0;f!==i;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),i=this.constructor,n=new i(this.name,e,t);return n.createInterpolant=this.createInterpolant,es(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}}function Tl(s,e){for(let t=0,i=s.length;t!==i;t+=2)s[t]+=e}function wl(s,e){for(let t=0,i=s.length;t!==i;t+=2)s[t]*=e}pi.prototype.ValueTypeName="";pi.prototype.TimeBufferType=Float32Array;pi.prototype.ValueBufferType=Float32Array;pi.prototype.DefaultInterpolation=Ha;class kn extends pi{constructor(e,t,i){super(e,t,i)}}kn.prototype.ValueTypeName="bool";kn.prototype.ValueBufferType=Array;kn.prototype.DefaultInterpolation=ir;kn.prototype.InterpolantFactoryMethodLinear=void 0;kn.prototype.InterpolantFactoryMethodSmooth=void 0;class Kc extends pi{constructor(e,t,i,n){super(e,t,i,n)}}Kc.prototype.ValueTypeName="color";class uo extends pi{constructor(e,t,i,n){super(e,t,i,n)}}uo.prototype.ValueTypeName="number";class Ru extends ps{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(n-t);let l=e*o;for(let h=l+o;l!==h;l+=4)di.slerpFlat(r,0,a,l-o,a,l,c);return r}}class fo extends pi{constructor(e,t,i,n){super(e,t,i,n)}InterpolantFactoryMethodLinear(e){return new Ru(this.times,this.values,this.getValueSize(),e)}}fo.prototype.ValueTypeName="quaternion";fo.prototype.InterpolantFactoryMethodSmooth=void 0;class Hn extends pi{constructor(e,t,i){super(e,t,i)}}Hn.prototype.ValueTypeName="string";Hn.prototype.ValueBufferType=Array;Hn.prototype.DefaultInterpolation=ir;Hn.prototype.InterpolantFactoryMethodLinear=void 0;Hn.prototype.InterpolantFactoryMethodSmooth=void 0;class qc extends pi{constructor(e,t,i,n){super(e,t,i,n)}}qc.prototype.ValueTypeName="vector";class Cv{constructor(e="",t=-1,i=[],n=ld){this.name=e,this.tracks=i,this.duration=t,this.blendMode=n,this.uuid=Mi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],i=e.tracks,n=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(Pu(i[a]).scale(n));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],i=e.tracks,n={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=i.length;r!==a;++r)t.push(pi.toJSON(i[r]));return n}static CreateFromMorphTargetSequence(e,t,i,n){const r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);const h=Su(c);c=yl(c,1,h),l=yl(l,1,h),!n&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new uo(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){const n=e;i=n.geometry&&n.geometry.animations||n.animations}for(let n=0;n<i.length;n++)if(i[n].name===t)return i[n];return null}static CreateClipsFromMorphTargetSequences(e,t,i){const n={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){const l=e[o],h=l.name.match(r);if(h&&h.length>1){const d=h[1];let u=n[d];u||(n[d]=u=[]),u.push(l)}}const a=[];for(const o in n)a.push(this.CreateFromMorphTargetSequence(o,n[o],t,i));return a}resetDuration(){const e=this.tracks;let t=0;for(let i=0,n=e.length;i!==n;++i){const r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function Cu(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return uo;case"vector":case"vector2":case"vector3":case"vector4":return qc;case"color":return Kc;case"quaternion":return fo;case"bool":case"boolean":return kn;case"string":return Hn}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Pu(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Cu(s.type);if(s.times===void 0){const i=[],n=[];Mu(s.keys,i,n,"value"),s.times=i,s.values=n}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),es(s.settings)&&(t.settings={inTangents:Wi(s.settings.inTangents,Float32Array),outTangents:Wi(s.settings.outTangents,Float32Array)}),t}const Di={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(El(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!El(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function El(s){try{const e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class Du{constructor(e,t,i){const n=this;let r=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){const d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){const f=l[d],g=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Iu=new Du;class ms{constructor(e){this.manager=e!==void 0?e:Iu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const i=this;return new Promise(function(n,r){i.load(e,n,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}ms.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ri={};class Lu extends Error{constructor(e,t){super(e),this.response=t}}class Pv extends ms{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Di.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Ri[e]!==void 0){Ri[e].push({onLoad:t,onProgress:i,onError:n});return}Ri[e]=[],Ri[e].push({onLoad:t,onProgress:i,onError:n});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Pe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=Ri[e],d=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=u?parseInt(u):0,g=f!==0;let b=0;const m=new ReadableStream({start(p){M();function M(){d.read().then(({done:w,value:y})=>{if(w)p.close();else{b+=y.byteLength;const C=new ProgressEvent("progress",{lengthComputable:g,loaded:b,total:f});for(let A=0,v=h.length;A<v;A++){const T=h[A];T.onProgress&&T.onProgress(C)}p.enqueue(y),M()}},w=>{p.error(w)})}}});return new Response(m)}else throw new Lu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{const d=/charset="?([^;"\s]*)"?/i.exec(o),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{Di.add(`file:${e}`,l);const h=Ri[e];delete Ri[e];for(let d=0,u=h.length;d<u;d++){const f=h[d];f.onLoad&&f.onLoad(l)}}).catch(l=>{const h=Ri[e];if(h===void 0)throw this.manager.itemError(e),l;delete Ri[e];for(let d=0,u=h.length;d<u;d++){const f=h[d];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const yn=new WeakMap;class Nu extends ms{constructor(e){super(e)}load(e,t,i,n){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Di.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=yn.get(a);d===void 0&&(d=[],yn.set(a,d)),d.push({onLoad:t,onError:n})}return a}const o=hs("img");function c(){h(),t&&t(this);const d=yn.get(this)||[];for(let u=0;u<d.length;u++){const f=d[u];f.onLoad&&f.onLoad(this)}yn.delete(this),r.manager.itemEnd(e)}function l(d){h(),n&&n(d),Di.remove(`image:${e}`);const u=yn.get(this)||[];for(let f=0;f<u.length;f++){const g=u[f];g.onError&&g.onError(d)}yn.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Di.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class Dv extends ms{constructor(e){super(e)}load(e,t,i,n){const r=new Tt,a=new Nu(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,n),r}}class po extends St{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const Yr=new ze,Al=new B,Rl=new B;class mo{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new We(512,512),this.mapType=jt,this.map=null,this.mapPass=null,this.matrix=new ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ds,this._frameExtents=new We(1,1),this._viewportCount=1,this._viewports=[new rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Al.setFromMatrixPosition(e.matrixWorld),t.position.copy(Al),Rl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rl),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,n){Yr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Yr,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=n?n.z/r.x:1,o=n?n.w/r.y:1,c=n?n.x/r.x:0,l=n?n.y/r.y:0;e.coordinateSystem===cs||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Yr)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Gs=new B,Ws=new di,mi=new B;class $c extends St{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Gs,Ws,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gs,Ws,mi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Gs,Ws,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gs,Ws,mi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const zi=new B,Cl=new We,Pl=new We;class Qt extends $c{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Fn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ns*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fn*2*Math.atan(Math.tan(ns*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zi.x,zi.y).multiplyScalar(-e/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(zi.x,zi.y).multiplyScalar(-e/zi.z)}getViewSize(e,t){return this.getViewBounds(e,Cl,Pl),t.subVectors(Pl,Cl)}setViewOffset(e,t,i,n,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ns*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,r=-.5*n;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*n/c,t-=a.offsetY*i/l,n*=a.width/c,i*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Uu extends mo{constructor(){super(new Qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=Fn*2*e.angle*this.focus,n=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||n!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=n,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class Iv extends po{constructor(e,t,i=0,n=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.distance=i,this.angle=n,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Uu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class Fu extends mo{constructor(){super(new Qt(90,1,.5,500)),this.isPointLightShadow=!0}}class Lv extends po{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Fu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Zc extends $c{constructor(e=-1,t=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=n+t,c=n-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Ou extends mo{constructor(){super(new Zc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Nv extends po{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.shadow=new Ou}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Uv{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const Kr=new WeakMap;class Fv extends ms{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Pe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Pe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Di.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{Kr.has(a)===!0?(n&&n(Kr.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}const o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Di.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){n&&n(l),Kr.set(c,l),Di.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Di.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Tn=-90,wn=1;class Wa extends St{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new Qt(Tn,wn,e,t);n.layers=this.layers,this.add(n);const r=new Qt(Tn,wn,e,t);r.layers=this.layers,this.add(r);const a=new Qt(Tn,wn,e,t);a.layers=this.layers,this.add(a);const o=new Qt(Tn,wn,e,t);o.layers=this.layers,this.add(o);const c=new Qt(Tn,wn,e,t);c.layers=this.layers,this.add(c);const l=new Qt(Tn,wn,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,n,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===hi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===cs)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const b=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=b,e.setRenderTarget(i,5,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Bu extends Qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const go="\\[\\]\\.:\\/",ku=new RegExp("["+go+"]","g"),vo="[^"+go+"]",Hu="[^"+go.replace("\\.","")+"]",Vu=/((?:WC+[\/:])*)/.source.replace("WC",vo),zu=/(WCOD+)?/.source.replace("WCOD",Hu),Gu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vo),Wu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vo),Xu=new RegExp("^"+Vu+zu+Gu+Wu+"$"),Yu=["material","materials","bones","map"];class Ku{constructor(e,t,i){const n=i||st.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,n)}getValue(e,t){this.bind();const i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(e,t)}setValue(e,t){const i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}}class st{constructor(e,t,i){this.path=t,this.parsedPath=i||st.parseTrackName(t),this.node=st.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new st.Composite(e,t,i):new st(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ku,"")}static parseTrackName(e){const t=Xu.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){const r=i.nodeName.substring(n+1);Yu.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){const i=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const c=i(o.children);if(c)return c}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,i=t.objectName,n=t.propertyName;let r=t.propertyIndex;if(e||(e=st.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Pe("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ue("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ue("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ue("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ue("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){Ue("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const a=e[n];if(a===void 0){const l=t.nodeName;Ue("PropertyBinding: Trying to update property for track: "+l+"."+n+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}st.Composite=Ku;st.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};st.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};st.prototype.GetterByBindingType=[st.prototype._getValue_direct,st.prototype._getValue_array,st.prototype._getValue_arrayElement,st.prototype._getValue_toArray];st.prototype.SetterByBindingTypeAndVersioning=[[st.prototype._setValue_direct,st.prototype._setValue_direct_setNeedsUpdate,st.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[st.prototype._setValue_array,st.prototype._setValue_array_setNeedsUpdate,st.prototype._setValue_array_setMatrixWorldNeedsUpdate],[st.prototype._setValue_arrayElement,st.prototype._setValue_arrayElement_setNeedsUpdate,st.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[st.prototype._setValue_fromArray,st.prototype._setValue_fromArray_setNeedsUpdate,st.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const Dl=new ze;class qu{constructor(e,t,i=0,n=1/0){this.ray=new us(e,t),this.near=i,this.far=n,this.camera=null,this.layers=new ao,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ue("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Dl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Dl),this}intersectObject(e,t=!0,i=[]){return Xa(e,this,i,t),i.sort(Il),i}intersectObjects(e,t=!0,i=[]){for(let n=0,r=e.length;n<r;n++)Xa(e[n],this,i,t);return i.sort(Il),i}}function Il(s,e){return s.distance-e.distance}function Xa(s,e,t,i){let n=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(n=!1),n===!0&&i===!0){const r=s.children;for(let a=0,o=r.length;a<o;a++)Xa(r[a],e,t,!0)}}function Ll(s,e,t,i){const n=$u(i);switch(t){case Ac:return s*e;case Qa:return s*e/n.components*n.byteLength;case ja:return s*e/n.components*n.byteLength;case cn:return s*e*2/n.components*n.byteLength;case eo:return s*e*2/n.components*n.byteLength;case Rc:return s*e*3/n.components*n.byteLength;case ci:return s*e*4/n.components*n.byteLength;case to:return s*e*4/n.components*n.byteLength;case $s:case Zs:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Js:case Qs:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case da:case fa:return Math.max(s,16)*Math.max(e,8)/4;case ha:case ua:return Math.max(s,8)*Math.max(e,8)/2;case pa:case ma:case va:case xa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ga:case er:case _a:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Sa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ma:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case ba:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case ya:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Ta:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case wa:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Ea:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Aa:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Ra:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Ca:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Pa:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Da:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Ia:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case La:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Na:case Ua:case Fa:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Oa:case Ba:return Math.ceil(s/4)*Math.ceil(e/4)*8;case tr:case ka:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function $u(s){switch(s){case jt:case yc:return{byteLength:1,components:1};case ls:case Tc:case Si:return{byteLength:2,components:1};case Za:case Ja:return{byteLength:2,components:4};case _i:case $a:case ii:return{byteLength:4,components:1};case wc:case Ec:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:qa}}));typeof window<"u"&&(window.__THREE__?Pe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=qa);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Jc(){let s=null,e=!1,t=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(i=s.requestAnimationFrame(n),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Zu(s){const e=new WeakMap;function t(o,c){const l=o.array,h=o.usage,d=l.byteLength,u=s.createBuffer();s.bindBuffer(c,u),s.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=s.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,l){const h=c.array,d=c.updateRanges;if(s.bindBuffer(l,o),d.length===0)s.bufferSubData(l,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){const g=d[u],b=d[f];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++u,d[u]=b)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){const b=d[f];s.bufferSubData(l,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(s.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:n,remove:r,update:a}}var Ju=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qu=`#ifdef USE_ALPHAHASH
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
#endif`,ju=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ef=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sf=`#ifdef USE_AOMAP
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
#endif`,rf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,af=`#ifdef USE_BATCHING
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
#endif`,of=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,df=`#ifdef USE_IRIDESCENCE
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
#endif`,uf=`#ifdef USE_BUMPMAP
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
#endif`,ff=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,xf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,_f=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Sf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Mf=`#define PI 3.141592653589793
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
} // validated`,bf=`vec3 transformedNormal = objectNormal;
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
#endif`,yf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ef=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Af="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cf=`#ifdef USE_ENVMAP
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
#endif`,Pf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Df=`#ifdef USE_ENVMAP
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
#endif`,If=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lf=`#ifdef USE_ENVMAP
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
#endif`,Nf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Uf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ff=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Of=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bf=`#ifdef USE_GRADIENTMAP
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
}`,kf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Gf=`#ifdef USE_ENVMAP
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
#endif`,Wf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qf=`PhysicalMaterial material;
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
#endif`,$f=`uniform sampler2D dfgLUT;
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
}`,Zf=`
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
#endif`,Jf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ep=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ip=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,np=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ap=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,op=`#if defined( USE_POINTS_UV )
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
#endif`,lp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dp=`#if defined( USE_MORPHCOLORS )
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
#endif`,up=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fp=`#ifdef USE_MORPHTARGETS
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
#endif`,pp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_p=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Sp=`#ifdef USE_NORMALMAP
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
#endif`,Mp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ep=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ap=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ip=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Np=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Up=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fp=`float getShadowMask() {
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
}`,Op=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bp=`#ifdef USE_SKINNING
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
#endif`,kp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hp=`#ifdef USE_SKINNING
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
#endif`,Vp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xp=`#ifdef USE_TRANSMISSION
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
#endif`,Yp=`#ifdef USE_TRANSMISSION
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
#endif`,Kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Jp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qp=`uniform sampler2D t2D;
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
}`,jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,em=`uniform float backgroundBlurriness;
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
}`,tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,im=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nm=`#include <common>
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
}`,sm=`#if DEPTH_PACKING == 3200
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
}`,rm=`#define DISTANCE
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
}`,am=`#define DISTANCE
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
}`,om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cm=`uniform float scale;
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
}`,hm=`uniform vec3 diffuse;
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
}`,dm=`#include <common>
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
}`,um=`uniform vec3 diffuse;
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
}`,fm=`#define LAMBERT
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
}`,pm=`#define LAMBERT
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
}`,mm=`#define MATCAP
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
}`,gm=`#define MATCAP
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
}`,vm=`#define NORMAL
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
}`,xm=`#define NORMAL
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
}`,_m=`#define PHONG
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
}`,Sm=`#define PHONG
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
}`,Mm=`#define STANDARD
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
}`,bm=`#define STANDARD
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
}`,ym=`#define TOON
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
}`,Tm=`#define TOON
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
}`,wm=`uniform float size;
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
}`,Em=`uniform vec3 diffuse;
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
}`,Am=`#include <common>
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
}`,Rm=`uniform vec3 color;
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
}`,Cm=`uniform float rotation;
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
}`,Pm=`uniform vec3 diffuse;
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
}`,Ve={alphahash_fragment:Ju,alphahash_pars_fragment:Qu,alphamap_fragment:ju,alphamap_pars_fragment:ef,alphatest_fragment:tf,alphatest_pars_fragment:nf,aomap_fragment:sf,aomap_pars_fragment:rf,batching_pars_vertex:af,batching_vertex:of,begin_vertex:lf,beginnormal_vertex:cf,bsdfs:hf,iridescence_fragment:df,bumpmap_pars_fragment:uf,clipping_planes_fragment:ff,clipping_planes_pars_fragment:pf,clipping_planes_pars_vertex:mf,clipping_planes_vertex:gf,color_fragment:vf,color_pars_fragment:xf,color_pars_vertex:_f,color_vertex:Sf,common:Mf,defaultnormal_vertex:bf,displacementmap_pars_vertex:yf,displacementmap_vertex:Tf,emissivemap_fragment:wf,emissivemap_pars_fragment:Ef,colorspace_fragment:Af,colorspace_pars_fragment:Rf,envmap_fragment:Cf,envmap_common_pars_fragment:Pf,envmap_pars_fragment:Df,envmap_pars_vertex:If,envmap_physical_pars_fragment:Gf,envmap_vertex:Lf,fog_vertex:Nf,fog_pars_vertex:Uf,fog_fragment:Ff,fog_pars_fragment:Of,gradientmap_pars_fragment:Bf,lightmap_pars_fragment:kf,lights_lambert_fragment:Hf,lights_lambert_pars_fragment:Vf,lights_pars_begin:zf,lights_toon_fragment:Wf,lights_toon_pars_fragment:Xf,lights_phong_fragment:Yf,lights_phong_pars_fragment:Kf,lights_physical_fragment:qf,lights_physical_pars_fragment:$f,lights_fragment_begin:Zf,lights_fragment_maps:Jf,lights_fragment_end:Qf,lightprobes_pars_fragment:jf,logdepthbuf_fragment:ep,logdepthbuf_pars_fragment:tp,logdepthbuf_pars_vertex:ip,logdepthbuf_vertex:np,map_fragment:sp,map_pars_fragment:rp,map_particle_fragment:ap,map_particle_pars_fragment:op,metalnessmap_fragment:lp,metalnessmap_pars_fragment:cp,morphinstance_vertex:hp,morphcolor_vertex:dp,morphnormal_vertex:up,morphtarget_pars_vertex:fp,morphtarget_vertex:pp,normal_fragment_begin:mp,normal_fragment_maps:gp,normal_pars_fragment:vp,normal_pars_vertex:xp,normal_vertex:_p,normalmap_pars_fragment:Sp,clearcoat_normal_fragment_begin:Mp,clearcoat_normal_fragment_maps:bp,clearcoat_pars_fragment:yp,iridescence_pars_fragment:Tp,opaque_fragment:wp,packing:Ep,premultiplied_alpha_fragment:Ap,project_vertex:Rp,dithering_fragment:Cp,dithering_pars_fragment:Pp,roughnessmap_fragment:Dp,roughnessmap_pars_fragment:Ip,shadowmap_pars_fragment:Lp,shadowmap_pars_vertex:Np,shadowmap_vertex:Up,shadowmask_pars_fragment:Fp,skinbase_vertex:Op,skinning_pars_vertex:Bp,skinning_vertex:kp,skinnormal_vertex:Hp,specularmap_fragment:Vp,specularmap_pars_fragment:zp,tonemapping_fragment:Gp,tonemapping_pars_fragment:Wp,transmission_fragment:Xp,transmission_pars_fragment:Yp,uv_pars_fragment:Kp,uv_pars_vertex:qp,uv_vertex:$p,worldpos_vertex:Zp,background_vert:Jp,background_frag:Qp,backgroundCube_vert:jp,backgroundCube_frag:em,cube_vert:tm,cube_frag:im,depth_vert:nm,depth_frag:sm,distance_vert:rm,distance_frag:am,equirect_vert:om,equirect_frag:lm,linedashed_vert:cm,linedashed_frag:hm,meshbasic_vert:dm,meshbasic_frag:um,meshlambert_vert:fm,meshlambert_frag:pm,meshmatcap_vert:mm,meshmatcap_frag:gm,meshnormal_vert:vm,meshnormal_frag:xm,meshphong_vert:_m,meshphong_frag:Sm,meshphysical_vert:Mm,meshphysical_frag:bm,meshtoon_vert:ym,meshtoon_frag:Tm,points_vert:wm,points_frag:Em,shadow_vert:Am,shadow_frag:Rm,sprite_vert:Cm,sprite_frag:Pm},_e={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},vi={basic:{uniforms:Wt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:Wt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Ge(0)},envMapIntensity:{value:1}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:Wt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:Wt([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:Wt([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:Wt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:Wt([_e.points,_e.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:Wt([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:Wt([_e.common,_e.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:Wt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:Wt([_e.sprite,_e.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distance:{uniforms:Wt([_e.common,_e.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distance_vert,fragmentShader:Ve.distance_frag},shadow:{uniforms:Wt([_e.lights,_e.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};vi.physical={uniforms:Wt([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};const Xs={r:0,b:0,g:0},Dm=new ze,Qc=new Oe;Qc.set(-1,0,0,0,1,0,0,0,1);function Im(s,e,t,i,n,r){const a=new Ge(0);let o=n===!0?0:1,c,l,h=null,d=0,u=null;function f(M){let w=M.isScene===!0?M.background:null;if(w&&w.isTexture){const y=M.backgroundBlurriness>0;w=e.get(w,y)}return w}function g(M){let w=!1;const y=f(M);y===null?m(a,o):y&&y.isColor&&(m(y,1),w=!0);const C=s.xr.getEnvironmentBlendMode();C==="additive"?t.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function b(M,w){const y=f(w);y&&y.isCubeTexture?(l===void 0&&(l=new Mt(new fs(1,1,1),new Zi({name:"BackgroundCubeMaterial",uniforms:Bn(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(C,A,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Dm.makeRotationFromEuler(w.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Qc),l.material.toneMapped=Ze.getTransfer(y.colorSpace)!==nt,(h!==y||d!==y.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=y,d=y.version,u=s.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Mt(new ni(2,2),new Zi({name:"BackgroundMaterial",uniforms:Bn(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=Ze.getTransfer(y.colorSpace)!==nt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,u=s.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function m(M,w){M.getRGB(Xs,Xc(s)),t.buffers.color.setClear(Xs.r,Xs.g,Xs.b,w,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,w=1){a.set(M),o=w,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,m(a,o)},render:g,addToRenderList:b,dispose:p}}function Lm(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=u(null);let r=n,a=!1;function o(F,X,Z,L,K){let Q=!1;const W=d(F,L,Z,X);r!==W&&(r=W,l(r.object)),Q=f(F,L,Z,K),Q&&g(F,L,Z,K),K!==null&&e.update(K,s.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,y(F,X,Z,L),K!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function c(){return s.createVertexArray()}function l(F){return s.bindVertexArray(F)}function h(F){return s.deleteVertexArray(F)}function d(F,X,Z,L){const K=L.wireframe===!0;let Q=i[X.id];Q===void 0&&(Q={},i[X.id]=Q);const W=F.isInstancedMesh===!0?F.id:0;let ie=Q[W];ie===void 0&&(ie={},Q[W]=ie);let k=ie[Z.id];k===void 0&&(k={},ie[Z.id]=k);let D=k[K];return D===void 0&&(D=u(c()),k[K]=D),D}function u(F){const X=[],Z=[],L=[];for(let K=0;K<t;K++)X[K]=0,Z[K]=0,L[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:Z,attributeDivisors:L,object:F,attributes:{},index:null}}function f(F,X,Z,L){const K=r.attributes,Q=X.attributes;let W=0;const ie=Z.getAttributes();for(const k in ie)if(ie[k].location>=0){const O=K[k];let ve=Q[k];if(ve===void 0&&(k==="instanceMatrix"&&F.instanceMatrix&&(ve=F.instanceMatrix),k==="instanceColor"&&F.instanceColor&&(ve=F.instanceColor)),O===void 0||O.attribute!==ve||ve&&O.data!==ve.data)return!0;W++}return r.attributesNum!==W||r.index!==L}function g(F,X,Z,L){const K={},Q=X.attributes;let W=0;const ie=Z.getAttributes();for(const k in ie)if(ie[k].location>=0){let O=Q[k];O===void 0&&(k==="instanceMatrix"&&F.instanceMatrix&&(O=F.instanceMatrix),k==="instanceColor"&&F.instanceColor&&(O=F.instanceColor));const ve={};ve.attribute=O,O&&O.data&&(ve.data=O.data),K[k]=ve,W++}r.attributes=K,r.attributesNum=W,r.index=L}function b(){const F=r.newAttributes;for(let X=0,Z=F.length;X<Z;X++)F[X]=0}function m(F){p(F,0)}function p(F,X){const Z=r.newAttributes,L=r.enabledAttributes,K=r.attributeDivisors;Z[F]=1,L[F]===0&&(s.enableVertexAttribArray(F),L[F]=1),K[F]!==X&&(s.vertexAttribDivisor(F,X),K[F]=X)}function M(){const F=r.newAttributes,X=r.enabledAttributes;for(let Z=0,L=X.length;Z<L;Z++)X[Z]!==F[Z]&&(s.disableVertexAttribArray(Z),X[Z]=0)}function w(F,X,Z,L,K,Q,W){W===!0?s.vertexAttribIPointer(F,X,Z,K,Q):s.vertexAttribPointer(F,X,Z,L,K,Q)}function y(F,X,Z,L){b();const K=L.attributes,Q=Z.getAttributes(),W=X.defaultAttributeValues;for(const ie in Q){const k=Q[ie];if(k.location>=0){let D=K[ie];if(D===void 0&&(ie==="instanceMatrix"&&F.instanceMatrix&&(D=F.instanceMatrix),ie==="instanceColor"&&F.instanceColor&&(D=F.instanceColor)),D!==void 0){const O=D.normalized,ve=D.itemSize,me=e.get(D);if(me===void 0)continue;const q=me.buffer,re=me.type,Se=me.bytesPerElement,Ee=re===s.INT||re===s.UNSIGNED_INT||D.gpuType===$a;if(D.isInterleavedBufferAttribute){const ce=D.data,Ie=ce.isInterleavedBuffer===!0?ce.stride:ce.itemSize,Je=D.offset;if(ce.isInstancedInterleavedBuffer||ce.isInstancedBufferAttribute){for(let be=0;be<k.locationSize;be++)p(k.location+be,ce.meshPerAttribute);F.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let be=0;be<k.locationSize;be++)m(k.location+be);s.bindBuffer(s.ARRAY_BUFFER,q);for(let be=0;be<k.locationSize;be++)w(k.location+be,ve/k.locationSize,re,O,Ie*Se,(Je+ve/k.locationSize*be)*Se,Ee)}else{if(D.isInstancedBufferAttribute){for(let ce=0;ce<k.locationSize;ce++)p(k.location+ce,D.meshPerAttribute);F.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let ce=0;ce<k.locationSize;ce++)m(k.location+ce);s.bindBuffer(s.ARRAY_BUFFER,q);for(let ce=0;ce<k.locationSize;ce++)w(k.location+ce,ve/k.locationSize,re,O,ve*Se,ve/k.locationSize*ce*Se,Ee)}}else if(W!==void 0){const O=W[ie];if(O!==void 0)switch(O.length){case 2:s.vertexAttrib2fv(k.location,O);break;case 3:s.vertexAttrib3fv(k.location,O);break;case 4:s.vertexAttrib4fv(k.location,O);break;default:s.vertexAttrib1fv(k.location,O)}}}}M()}function C(){H();for(const F in i){const X=i[F];for(const Z in X){const L=X[Z];for(const K in L){const Q=L[K];for(const W in Q)h(Q[W].object),delete Q[W];delete L[K]}}delete i[F]}}function A(F){if(i[F.id]===void 0)return;const X=i[F.id];for(const Z in X){const L=X[Z];for(const K in L){const Q=L[K];for(const W in Q)h(Q[W].object),delete Q[W];delete L[K]}}delete i[F.id]}function v(F){for(const X in i){const Z=i[X];for(const L in Z){const K=Z[L];if(K[F.id]===void 0)continue;const Q=K[F.id];for(const W in Q)h(Q[W].object),delete Q[W];delete K[F.id]}}}function T(F){for(const X in i){const Z=i[X],L=F.isInstancedMesh===!0?F.id:0,K=Z[L];if(K!==void 0){for(const Q in K){const W=K[Q];for(const ie in W)h(W[ie].object),delete W[ie];delete K[Q]}delete Z[L],Object.keys(Z).length===0&&delete i[X]}}}function H(){N(),a=!0,r!==n&&(r=n,l(r.object))}function N(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:H,resetDefaultState:N,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfObject:T,releaseStatesOfProgram:v,initAttributes:b,enableAttribute:m,disableUnusedAttributes:M}}function Nm(s,e,t){let i;function n(c){i=c}function r(c,l){s.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,h){h!==0&&(s.drawArraysInstanced(i,c,l,h),t.update(l,i,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let u=0;for(let f=0;f<h;f++)u+=l[f];t.update(u,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Um(s,e,t,i){let n;function r(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(v){return!(v!==ci&&i.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){const T=v===Si&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==jt&&v!==ii&&!T&&i.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(Pe("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Pe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Pe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),C=s.getParameter(s.MAX_SAMPLES),A=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:y,maxSamples:C,samples:A}}function Fm(s){const e=this;let t=null,i=0,n=!1,r=!1;const a=new Ci,o=new Oe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||i!==0||n;return n=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){const g=d.clippingPlanes,b=d.clipIntersection,m=d.clipShadows,p=s.get(d);if(!n||g===null||g.length===0||r&&!m)r?h(null):l();else{const M=r?0:i,w=M*4;let y=p.clippingState||null;c.value=y,y=h(g,u,w,f);for(let C=0;C!==w;++C)y[C]=t[C];p.clippingState=y,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,f,g){const b=d!==null?d.length:0;let m=null;if(b!==0){if(m=c.value,g!==!0||m===null){const p=f+b*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,y=f;w!==b;++w,y+=4)a.copy(d[w]).applyMatrix4(M,o),a.normal.toArray(m,y),m[y+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}class xo extends xi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new zc(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new fs(5,5,5),r=new Zi({name:"CubemapFromEquirect",uniforms:Bn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Yt,blending:Dn});r.uniforms.tEquirect.value=t;const a=new Mt(n,r),o=t.minFilter;return t.minFilter===Yi&&(t.minFilter=gt),new Wa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(r)}}const Nl=256,Om=3,Bm=20,jc=256,eh=16,km=3,Hm=new B,Vm=new Ge;class cr{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Wa(1,10,null),this._boxMesh=new Mt(new fs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,n=100,r={}){const{size:a=256,position:o=Hm}=r,c=this._renderer;this._setSize(a);const l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const d=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,g=c.autoClearStencil,b=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,b===null&&(e.background=c.getClearColor(Vm));const m=new Wa(i,n,h);return m.position.copy(o),m.update(c,e),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=g,e.background=b,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ol(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Nl,Nc(e))}_fromTexture(e,t){e.mapping===Nn||e.mapping===os?this._setSize(e.image.length===0?Nl:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Ul(e,!1,!1),i=Math.log2(e)-Om;for(let n=0;n<=i;n++)t.texture.mipmaps.push({width:e>>n,height:e>>n});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ul(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,n),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Nn||e.mapping===os?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ol()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Fl()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=zm(),this._integrationMaterial=Gm());const t=this._cubeSize,i=e.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/eh);for(let a=0;a<=i;a++){const o=cr.lodToRoughness(a,i);if(a>i-km)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const c=o>0?Math.log2(t)+.5*Math.log2(6/(jc*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Wm());const i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._renderCube(e,0,i),n.envMap.value=e.texture,this._renderCube(r,0,i)}}function Ul(s,e,t){return new xo(s,{minFilter:Yi,generateMipmaps:e,type:Si,colorSpace:nr,depthBuffer:t})}function gs(s,e,t){return new Zi({name:s,uniforms:e,vertexShader:Ve.cube_vert,fragmentShader:t,side:Yt,blending:Dn,depthTest:!1,depthWrite:!1})}function zm(){return gs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${jc}u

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
	`)}function Gm(){return gs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:eh}},`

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
	`)}function Wm(){return gs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Bm}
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
	`)}function Fl(){return gs("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ol(){return gs("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Xm(s){let e=new WeakMap,t=new WeakMap,i=null;function n(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){const f=u.mapping;if(f===xr||f===_r)if(e.has(u)){const g=e.get(u).texture;return o(g,u.mapping)}else{const g=u.image;if(g&&g.height>0){const b=new xo(g.height);return b.fromEquirectangularTexture(s,u),e.set(u,b),u.addEventListener("dispose",l),o(b.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const f=u.mapping,g=f===xr||f===_r,b=f===Nn||f===os;if(g||b){let m=t.get(u);const p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new cr(s)),m=g?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{const M=u.image;return g&&M&&M.height>0||b&&M&&c(M)?(i===null&&(i=new cr(s)),m=g?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===xr?u.mapping=Nn:f===_r&&(u.mapping=os),u}function c(u){let f=0;const g=6;for(let b=0;b<g;b++)u[b]!==void 0&&f++;return f===g}function l(u){const f=u.target;f.removeEventListener("dispose",l);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(u){const f=u.target;f.removeEventListener("dispose",h);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:d}}function Ym(s){const e={};function t(i){if(e[i]!==void 0)return e[i];const n=s.getExtension(i);return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const n=t(i);return n===null&&In("WebGLRenderer: "+i+" extension not supported."),n}}}function Km(s,e,t,i){const n={},r=new WeakMap,a=new FinalizationRegistry(g=>delete n[g]);function o(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(const m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete n[g.id],a.unregister(g);const b=r.get(g);b&&(e.remove(b),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,b){return n[b.id]!==void 0||(b.addEventListener("dispose",o),n[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function h(g){const b=g.attributes;for(const m in b)e.update(b[m],s.ARRAY_BUFFER)}function d(g){const b=g.index,m=g.attributes.position;let p=0;if(m===void 0)return;const M=b!==null?b.array.length:m.array.length/3-1,w=m.count>=65535?Bc:Oc,y=new w(Math.ceil(M/3)*6,1),C=y.array;if(b!==null){const v=b.array;p=b.version;for(let T=0,H=0;T<M;T+=3){const N=v[T+0],F=v[T+1],X=v[T+2];C[H++]=N,C[H++]=F,C[H++]=F,C[H++]=X,C[H++]=X,C[H++]=N}}else{p=m.version;for(let v=0,T=0;v<M;v+=3){const H=v+0,N=v+1,F=v+2;C[T++]=H,C[T++]=N,C[T++]=N,C[T++]=F,C[T++]=F,C[T++]=H}}y.version=p;const A=r.get(g);A&&e.remove(A),r.set(g,y)}function u(g){const b=r.get(g);if(b){const m=g.index;m!==null&&b.version<m.version&&d(g)}else d(g);return r.get(g)}function f(){for(const g in n){const b=n[g].deref();b!==void 0&&c(b)}}return{get:l,update:h,getWireframeAttribute:u,dispose:f}}function qm(s,e,t){let i;function n(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,u){s.drawElements(i,u,r,d*a),t.update(u,i,1)}function l(d,u,f){f!==0&&(s.drawElementsInstanced(i,u,r,d*a,f),t.update(u,i,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let b=0;for(let m=0;m<f;m++)b+=u[m];t.update(b,i,1)}this.setMode=n,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function $m(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:Ue("WebGLInfo: Unknown draw mode:",a);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function Zm(s,e,t){const i=new WeakMap,n=new rt;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=i.get(o);if(u===void 0||u.count!==d){let H=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",H)};u!==void 0&&u.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let w=0;f===!0&&(w=1),g===!0&&(w=2),b===!0&&(w=3);let y=o.attributes.position.count*w,C=1;y>e.maxTextureSize&&(C=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const A=new Float32Array(y*C*4*d),v=new Uc(A,y,C,d);v.type=ii,v.needsUpdate=!0;const T=w*4;for(let N=0;N<d;N++){const F=m[N],X=p[N],Z=M[N],L=y*C*4*N;for(let K=0;K<F.count;K++){const Q=K*T;f===!0&&(n.fromBufferAttribute(F,K),A[L+Q+0]=n.x,A[L+Q+1]=n.y,A[L+Q+2]=n.z,A[L+Q+3]=0),g===!0&&(n.fromBufferAttribute(X,K),A[L+Q+4]=n.x,A[L+Q+5]=n.y,A[L+Q+6]=n.z,A[L+Q+7]=0),b===!0&&(n.fromBufferAttribute(Z,K),A[L+Q+8]=n.x,A[L+Q+9]=n.y,A[L+Q+10]=n.z,A[L+Q+11]=Z.itemSize===4?n.w:1)}}u={count:d,texture:v,size:new We(y,C)},i.set(o,u),o.addEventListener("dispose",H)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let b=0;b<l.length;b++)f+=l[b];const g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function Jm(s,e,t,i,n){let r=new WeakMap;function a(l){const h=n.render.frame,d=l.geometry,u=e.get(l,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function c(l){const h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}const Qm={[mc]:"LINEAR_TONE_MAPPING",[gc]:"REINHARD_TONE_MAPPING",[vc]:"CINEON_TONE_MAPPING",[xc]:"ACES_FILMIC_TONE_MAPPING",[Sc]:"AGX_TONE_MAPPING",[Mc]:"NEUTRAL_TONE_MAPPING",[_c]:"CUSTOM_TONE_MAPPING"};function jm(s,e,t,i,n,r){const a=new xi(e,t,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,l=null;const h=new fi;h.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Kt([0,2,0,0,2,0],2));const d=new gu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Mt(h,d),f=new Zc(-1,1,1,-1,0,1);let g=null,b=null,m=!1,p,M=null,w=[],y=!1;this.setSize=function(C,A){a.setSize(C,A),o!==null&&o.setSize(C,A),c!==null&&c.setSize(C,A);for(let v=0;v<w.length;v++){const T=w[v];T.setSize&&T.setSize(C,A)}},this.setEffects=function(C){w=C,y=w.length>0&&w[0].isRenderPass===!0;const A=a.width,v=a.height;w.length>0&&o===null&&(o=new xi(A,v,{type:Si,depthBuffer:!1,stencilBuffer:!1}),c=new xi(A,v,{type:Si,depthBuffer:!1,stencilBuffer:!1}));const T=n===!0&&w.some(H=>H.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&l===null&&(l=new On(A,v),r===!0&&(l.format=Ki,l.type=Un)),a.dispose(),a.depthTexture=T?l:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let H=0;H<w.length;H++){const N=w[H];N.setSize&&N.setSize(A,v),T&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(l)}},this.begin=function(C,A){if(m||C.toneMapping===Ii&&w.length===0)return!1;if(M=A,A!==null){const v=A.width,T=A.height;(a.width!==v||a.height!==T)&&this.setSize(v,T)}return y===!1&&C.setRenderTarget(a),p=C.toneMapping,C.toneMapping=Ii,!0},this.hasRenderPass=function(){return y},this.end=function(C,A){C.toneMapping=p,m=!0;let v=a,T=o;for(let H=0;H<w.length;H++){const N=w[H];N.enabled!==!1&&(N.render(C,T,v,A),N.needsSwap!==!1&&(v=T,T=T===o?c:o))}if(g!==C.outputColorSpace||b!==C.toneMapping){g=C.outputColorSpace,b=C.toneMapping,d.defines={},Ze.getTransfer(g)===nt&&(d.defines.SRGB_TRANSFER="");const H=Qm[b];H&&(d.defines[H]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=v.texture,C.setRenderTarget(M),C.render(u,f),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}const th=new Tt,ih=new On(1,1),nh=new Gc(1),sh=new Uc,rh=new Gd,ah=new zc,Bl=[],kl=[],Hl=new Float32Array(16),Vl=new Float32Array(9),zl=new Float32Array(4);function Vn(s,e,t){const i=s[0];if(i<=0||i>0)return s;const n=e*t;let r=Bl[n];if(r===void 0&&(r=new Float32Array(n),Bl[n]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Et(s,e){if(s.length!==e.length)return!1;for(let t=0,i=s.length;t<i;t++)if(s[t]!==e[t])return!1;return!0}function At(s,e){for(let t=0,i=e.length;t<i;t++)s[t]=e[t]}function pr(s,e){let t=kl[e];t===void 0&&(t=new Int32Array(e),kl[e]=t);for(let i=0;i!==e;++i)t[i]=s.allocateTextureUnit();return t}function eg(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function tg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;s.uniform2fv(this.addr,e),At(t,e)}}function ig(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Et(t,e))return;s.uniform3fv(this.addr,e),At(t,e)}}function ng(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;s.uniform4fv(this.addr,e),At(t,e)}}function sg(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(Et(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),At(t,e)}else{if(Et(t,i))return;zl.set(i),s.uniformMatrix2fv(this.addr,!1,zl),At(t,i)}}function rg(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(Et(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),At(t,e)}else{if(Et(t,i))return;Vl.set(i),s.uniformMatrix3fv(this.addr,!1,Vl),At(t,i)}}function ag(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(Et(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),At(t,e)}else{if(Et(t,i))return;Hl.set(i),s.uniformMatrix4fv(this.addr,!1,Hl),At(t,i)}}function og(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function lg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;s.uniform2iv(this.addr,e),At(t,e)}}function cg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;s.uniform3iv(this.addr,e),At(t,e)}}function hg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;s.uniform4iv(this.addr,e),At(t,e)}}function dg(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function ug(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;s.uniform2uiv(this.addr,e),At(t,e)}}function fg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;s.uniform3uiv(this.addr,e),At(t,e)}}function pg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;s.uniform4uiv(this.addr,e),At(t,e)}}function mr(s){return s.version===0&&(s.compareFunction=Dc,s.needsUpdate=!0),s}function mg(s,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=mr(ih):r=th,t.setTexture2D(e||r,n)}function gg(s,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||rh,n)}function vg(s,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=mr(nh):r=ah,t.setTextureCube(e||r,n)}function xg(s,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||sh,n)}function _g(s){switch(s){case 5126:return eg;case 35664:return tg;case 35665:return ig;case 35666:return ng;case 35674:return sg;case 35675:return rg;case 35676:return ag;case 5124:case 35670:return og;case 35667:case 35671:return lg;case 35668:case 35672:return cg;case 35669:case 35673:return hg;case 5125:return dg;case 36294:return ug;case 36295:return fg;case 36296:return pg;case 35678:case 36198:case 36298:case 36306:case 35682:return mg;case 35679:case 36299:case 36307:return gg;case 35680:case 36300:case 36308:case 36293:return vg;case 36289:case 36303:case 36311:case 36292:return xg}}function Sg(s,e){s.uniform1fv(this.addr,e)}function Mg(s,e){const t=Vn(e,this.size,2);s.uniform2fv(this.addr,t)}function bg(s,e){const t=Vn(e,this.size,3);s.uniform3fv(this.addr,t)}function yg(s,e){const t=Vn(e,this.size,4);s.uniform4fv(this.addr,t)}function Tg(s,e){const t=Vn(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function wg(s,e){const t=Vn(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Eg(s,e){const t=Vn(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Ag(s,e){s.uniform1iv(this.addr,e)}function Rg(s,e){s.uniform2iv(this.addr,e)}function Cg(s,e){s.uniform3iv(this.addr,e)}function Pg(s,e){s.uniform4iv(this.addr,e)}function Dg(s,e){s.uniform1uiv(this.addr,e)}function Ig(s,e){s.uniform2uiv(this.addr,e)}function Lg(s,e){s.uniform3uiv(this.addr,e)}function Ng(s,e){s.uniform4uiv(this.addr,e)}function Ug(s,e,t){const i=this.cache,n=e.length,r=pr(t,n);Et(i,r)||(s.uniform1iv(this.addr,r),At(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=mr(ih):a=th;for(let o=0;o!==n;++o)t.setTexture2D(e[o]||a,r[o])}function Fg(s,e,t){const i=this.cache,n=e.length,r=pr(t,n);Et(i,r)||(s.uniform1iv(this.addr,r),At(i,r));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||rh,r[a])}function Og(s,e,t){const i=this.cache,n=e.length,r=pr(t,n);Et(i,r)||(s.uniform1iv(this.addr,r),At(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=mr(nh):a=ah;for(let o=0;o!==n;++o)t.setTextureCube(e[o]||a,r[o])}function Bg(s,e,t){const i=this.cache,n=e.length,r=pr(t,n);Et(i,r)||(s.uniform1iv(this.addr,r),At(i,r));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||sh,r[a])}function kg(s){switch(s){case 5126:return Sg;case 35664:return Mg;case 35665:return bg;case 35666:return yg;case 35674:return Tg;case 35675:return wg;case 35676:return Eg;case 5124:case 35670:return Ag;case 35667:case 35671:return Rg;case 35668:case 35672:return Cg;case 35669:case 35673:return Pg;case 5125:return Dg;case 36294:return Ig;case 36295:return Lg;case 36296:return Ng;case 35678:case 36198:case 36298:case 36306:case 35682:return Ug;case 35679:case 36299:case 36307:return Fg;case 35680:case 36300:case 36308:case 36293:return Og;case 36289:case 36303:case 36311:case 36292:return Bg}}class Hg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=_g(t.type)}}class Vg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=kg(t.type)}}class zg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const n=this.seq;for(let r=0,a=n.length;r!==a;++r){const o=n[r];o.setValue(e,t[o.id],i)}}}const qr=/(\w+)(\])?(\[|\.)?/g;function Gl(s,e){s.seq.push(e),s.map[e.id]=e}function Gg(s,e,t){const i=s.name,n=i.length;for(qr.lastIndex=0;;){const r=qr.exec(i),a=qr.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===n){Gl(t,l===void 0?new Hg(o,s,e):new Vg(o,s,e));break}else{let d=t.map[o];d===void 0&&(d=new zg(o),Gl(t,d)),t=d}}}class js{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Gg(o,c,this)}const n=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(e,t,i,n){const r=this.map[t];r!==void 0&&r.setValue(e,i,n)}setOptional(e,t,i){const n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,n)}}static seqWithValue(e,t){const i=[];for(let n=0,r=e.length;n!==r;++n){const a=e[n];a.id in t&&i.push(a)}return i}}function Wl(s,e,t){const i=s.createShader(e);return s.shaderSource(i,t),s.compileShader(i),i}const Wg=37297;let Xg=0;function Yg(s,e){const t=s.split(`
`),i=[],n=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=n;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Xl=new Oe;function Kg(s){Ze._getMatrix(Xl,Ze.workingColorSpace,s);const e=`mat3( ${Xl.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(s)){case sr:return[e,"LinearTransferOETF"];case nt:return[e,"sRGBTransferOETF"];default:return Pe("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Yl(s,e,t){const i=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Yg(s.getShaderSource(e),o)}else return r}function qg(s,e){const t=Kg(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const $g={[mc]:"Linear",[gc]:"Reinhard",[vc]:"Cineon",[xc]:"ACESFilmic",[Sc]:"AgX",[Mc]:"Neutral",[_c]:"Custom"};function Zg(s,e){const t=$g[e];return t===void 0?(Pe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ys=new B;function Jg(){Ze.getLuminanceCoefficients(Ys);const s=Ys.x.toFixed(4),e=Ys.y.toFixed(4),t=Ys.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ts).join(`
`)}function jg(s){const e=[];for(const t in s){const i=s[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function e0(s,e){const t={},i=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const r=s.getActiveAttrib(e,n),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function ts(s){return s!==""}function Kl(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ql(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const t0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ya(s){return s.replace(t0,i0)}function i0(s,e){const t=Ve[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ya(t)}const n0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $l(s){return s.replace(n0,s0)}function s0(s,e,t,i){let n="";for(let r=parseInt(e);r<parseInt(t);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Zl(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}const r0={[qs]:"SHADOWMAP_TYPE_PCF",[jn]:"SHADOWMAP_TYPE_VSM"};function a0(s){return r0[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const o0={[os]:"ENVMAP_MODE_REFRACTION"};function l0(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":o0[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const c0={[pc]:"ENVMAP_BLENDING_MULTIPLY",[sd]:"ENVMAP_BLENDING_MIX",[rd]:"ENVMAP_BLENDING_ADD"};function h0(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":c0[s.combine]||"ENVMAP_BLENDING_NONE"}function d0(s,e,t,i){const n=s.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=a0(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=l0(t),d=h0(t),u=Qg(t),f=jg(r),g=n.createProgram();let b,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ts).join(`
`),b.length>0&&(b+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ts).join(`
`),m.length>0&&(m+=`
`)):(b=[Zl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ts).join(`
`),m=[Zl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ii?"#define TONE_MAPPING":"",t.toneMapping!==Ii?Ve.tonemapping_pars_fragment:"",t.toneMapping!==Ii?Zg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,qg("linearToOutputTexel",t.outputColorSpace),Jg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ts).join(`
`)),a=Ya(a),a=Kl(a,t),a=ql(a,t),o=Ya(o),o=Kl(o,t),o=ql(o,t),a=$l(a),o=$l(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,b=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,m=["#define varying in",t.glslVersion===Wo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const M=p+b+a,w=p+m+o,y=Wl(n,n.VERTEX_SHADER,M),C=Wl(n,n.FRAGMENT_SHADER,w);n.attachShader(g,y),n.attachShader(g,C),t.index0AttributeName!==void 0?n.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&n.bindAttribLocation(g,0,"position"),n.linkProgram(g);function A(N){if(s.debug.checkShaderErrors){const F=n.getProgramInfoLog(g)||"",X=n.getShaderInfoLog(y)||"",Z=n.getShaderInfoLog(C)||"",L=F.trim(),K=X.trim(),Q=Z.trim();let W=!0,ie=!0;if(n.getProgramParameter(g,n.LINK_STATUS)===!1)if(W=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,g,y,C);else{const k=Yl(n,y,"vertex"),D=Yl(n,C,"fragment");Ue("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(g,n.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+L+`
`+k+`
`+D)}else L!==""?Pe("WebGLProgram: Program Info Log:",L):(K===""||Q==="")&&(ie=!1);ie&&(N.diagnostics={runnable:W,programLog:L,vertexShader:{log:K,prefix:b},fragmentShader:{log:Q,prefix:m}})}n.deleteShader(y),n.deleteShader(C),v=new js(n,g),T=e0(n,g)}let v;this.getUniforms=function(){return v===void 0&&A(this),v};let T;this.getAttributes=function(){return T===void 0&&A(this),T};let H=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=n.getProgramParameter(g,Wg)),H},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Xg++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=C,this}let u0=0;class f0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const n=this._getShaderCacheForMaterial(e);return n.has(t)===!1&&(n.add(t),t.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new p0(e),t.set(e,i)),i}}class p0{constructor(e){this.id=u0++,this.code=e,this.usedTimes=0}}function m0(s){return s===cn||s===er||s===tr}function g0(s,e,t,i,n,r){const a=new ao,o=new f0,c=new Set,l=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return c.add(v),v===0?"uv":`uv${v}`}function g(v,T,H,N,F,X){const Z=N.fog,L=F.geometry,K=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?N.environment:null,Q=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,W=e.get(v.envMap||K,Q),ie=u[v.type];let k=i.precision;v.precision!==null&&(k=i.getMaxPrecision(v.precision),k!==v.precision&&Pe("WebGLProgram.getParameters:",v.precision,"not supported, using",k,"instead."));const D=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,O=D!==void 0?D.length:0;let ve=0;L.morphAttributes.position!==void 0&&(ve=1),L.morphAttributes.normal!==void 0&&(ve=2),L.morphAttributes.color!==void 0&&(ve=3);let me,q,re,Se;if(ie){const xe=vi[ie];me=xe.vertexShader,q=xe.fragmentShader}else{me=v.vertexShader,q=v.fragmentShader;const xe=o.getVertexShaderStage(v),it=o.getFragmentShaderStage(v);o.update(v,xe,it),re=xe.id,Se=it.id}const Ee=s.getRenderTarget(),ce=s.state.buffers.depth.getReversed(),Ie=F.isInstancedMesh===!0,Je=F.isBatchedMesh===!0,be=!!v.map,Ne=!!v.matcap,$e=!!W,Re=$e&&W.isPMREMTexture===!0,tt=!!v.aoMap,ht=!!v.lightMap,ct=!!v.bumpMap&&v.wireframe===!1,et=!!v.normalMap,vt=!!v.displacementMap,dt=!!v.emissiveMap,Rt=!!v.metalnessMap,ft=!!v.roughnessMap,xt=v.anisotropy>0,U=v.clearcoat>0,Vt=v.diffuseRoughness>0,at=v.dispersion>0,ut=v.retroreflectivity>0,ge=v.iridescence>0,wt=v.sheen>0,Le=v.transmission>0,Fe=xt&&!!v.anisotropyMap,E=U&&!!v.clearcoatMap,x=U&&!!v.clearcoatNormalMap,z=U&&!!v.clearcoatRoughnessMap,ne=Vt&&!!v.diffuseRoughnessMap,te=ge&&!!v.iridescenceMap,oe=ge&&!!v.iridescenceThicknessMap,fe=wt&&!!v.sheenColorMap,J=wt&&!!v.sheenRoughnessMap,j=!!v.specularMap,he=!!v.specularColorMap,P=!!v.specularIntensityMap,ee=Le&&!!v.transmissionMap,$=Le&&!!v.thicknessMap,de=!!v.gradientMap,ae=!!v.alphaMap,le=v.alphaTest>0,Ce=!!v.alphaHash,He=!!v.extensions;let se=Ii;v.toneMapped&&(Ee===null||Ee.isXRRenderTarget===!0)&&(se=s.toneMapping);const De=Re?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,ke={shaderID:ie,shaderType:v.type,shaderName:v.name,vertexShader:me,fragmentShader:q,defines:v.defines,customVertexShaderID:re,customFragmentShaderID:Se,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:k,batching:Je,batchingColor:Je&&F._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&F.instanceColor!==null,instancingMorph:Ie&&F.morphTexture!==null,outputColorSpace:Ee===null?s.outputColorSpace:Ee.isXRRenderTarget===!0?Ee.texture.colorSpace:Ze.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:be,matcap:Ne,envMap:$e,envMapMode:$e&&W.mapping,envMapPMREM:Re,envMapMaxLod:Re?De.length-1:null,envMapSize:Re?De[0].width:null,aoMap:tt,lightMap:ht,bumpMap:ct,normalMap:et,displacementMap:vt,emissiveMap:dt,normalMapObjectSpace:et&&v.normalMapType===hd,normalMapTangentSpace:et&&v.normalMapType===Va,packedNormalMap:et&&v.normalMapType===Va&&m0(v.normalMap.format),metalnessMap:Rt,roughnessMap:ft,anisotropy:xt,anisotropyMap:Fe,clearcoat:U,clearcoatMap:E,clearcoatNormalMap:x,clearcoatRoughnessMap:z,diffuseRoughness:Vt,diffuseRoughnessMap:ne,dispersion:at,retroreflection:ut,iridescence:ge,iridescenceMap:te,iridescenceThicknessMap:oe,sheen:wt,sheenColorMap:fe,sheenRoughnessMap:J,specularMap:j,specularColorMap:he,specularIntensityMap:P,transmission:Le,transmissionMap:ee,thicknessMap:$,gradientMap:de,opaque:v.transparent===!1&&v.blending===is&&v.alphaToCoverage===!1,alphaMap:ae,alphaTest:le,alphaHash:Ce,combine:v.combine,mapUv:be&&f(v.map.channel),aoMapUv:tt&&f(v.aoMap.channel),lightMapUv:ht&&f(v.lightMap.channel),bumpMapUv:ct&&f(v.bumpMap.channel),normalMapUv:et&&f(v.normalMap.channel),displacementMapUv:vt&&f(v.displacementMap.channel),emissiveMapUv:dt&&f(v.emissiveMap.channel),metalnessMapUv:Rt&&f(v.metalnessMap.channel),roughnessMapUv:ft&&f(v.roughnessMap.channel),anisotropyMapUv:Fe&&f(v.anisotropyMap.channel),clearcoatMapUv:E&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:x&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:te&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(v.sheenRoughnessMap.channel),specularMapUv:j&&f(v.specularMap.channel),specularColorMapUv:he&&f(v.specularColorMap.channel),specularIntensityMapUv:P&&f(v.specularIntensityMap.channel),transmissionMapUv:ee&&f(v.transmissionMap.channel),thicknessMapUv:$&&f(v.thicknessMap.channel),alphaMapUv:ae&&f(v.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(et||xt),vertexNormals:!!L.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!L.attributes.uv&&(be||ae),fog:!!Z,useFog:v.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||L.attributes.normal===void 0&&et===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ce,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:ve,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:X.filter(xe=>xe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&H.length>0,shadowMapType:s.shadowMap.type,toneMapping:se,decodeVideoTexture:be&&v.map.isVideoTexture===!0&&Ze.getTransfer(v.map.colorSpace)===nt,decodeVideoTextureEmissive:dt&&v.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(v.emissiveMap.colorSpace)===nt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===_t,flipSided:v.side===Yt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:He&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&v.extensions.multiDraw===!0||Je)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ke.vertexUv1s=c.has(1),ke.vertexUv2s=c.has(2),ke.vertexUv3s=c.has(3),c.clear(),ke}function b(v){const T=[];if(v.shaderID?T.push(v.shaderID):(T.push(v.customVertexShaderID),T.push(v.customFragmentShaderID)),v.defines!==void 0)for(const H in v.defines)T.push(H),T.push(v.defines[H]);return v.isRawShaderMaterial===!1&&(m(T,v),p(T,v),T.push(s.outputColorSpace)),T.push(v.customProgramCacheKey),T.join()}function m(v,T){v.push(T.precision),v.push(T.outputColorSpace),v.push(T.envMapMode),v.push(T.envMapPMREM),v.push(T.envMapMaxLod),v.push(T.envMapSize),v.push(T.mapUv),v.push(T.alphaMapUv),v.push(T.lightMapUv),v.push(T.aoMapUv),v.push(T.bumpMapUv),v.push(T.normalMapUv),v.push(T.displacementMapUv),v.push(T.emissiveMapUv),v.push(T.metalnessMapUv),v.push(T.roughnessMapUv),v.push(T.anisotropyMapUv),v.push(T.clearcoatMapUv),v.push(T.clearcoatNormalMapUv),v.push(T.clearcoatRoughnessMapUv),v.push(T.diffuseRoughnessMapUv),v.push(T.iridescenceMapUv),v.push(T.iridescenceThicknessMapUv),v.push(T.sheenColorMapUv),v.push(T.sheenRoughnessMapUv),v.push(T.specularMapUv),v.push(T.specularColorMapUv),v.push(T.specularIntensityMapUv),v.push(T.transmissionMapUv),v.push(T.thicknessMapUv),v.push(T.combine),v.push(T.fogExp2),v.push(T.sizeAttenuation),v.push(T.morphTargetsCount),v.push(T.numSunLights),v.push(T.numDirLights),v.push(T.numPointLights),v.push(T.numSpotLights),v.push(T.numSpotLightMaps),v.push(T.numHemiLights),v.push(T.numRectAreaLights),v.push(T.numSunLightShadows),v.push(T.numDirLightShadows),v.push(T.numPointLightShadows),v.push(T.numSpotLightShadows),v.push(T.numSpotLightShadowsWithMaps),v.push(T.numLightProbes),v.push(T.numLightProbeGrids),v.push(T.shadowMapType),v.push(T.toneMapping),v.push(T.numClippingPlanes),v.push(T.numClipIntersection),v.push(T.depthPacking)}function p(v,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function M(v){const T=u[v.type];let H;if(T){const N=vi[T];H=fu.clone(N.uniforms)}else H=v.uniforms;return H}function w(v,T){let H=h.get(T);return H!==void 0?++H.usedTimes:(H=new d0(s,T,v,n),l.push(H),h.set(T,H)),H}function y(v){if(--v.usedTimes===0){const T=l.indexOf(v);l[T]=l[l.length-1],l.pop(),h.delete(v.cacheKey),v.destroy()}}function C(v){o.remove(v)}function A(){o.dispose()}return{getParameters:g,getProgramCacheKey:b,getUniforms:M,acquireProgram:w,releaseProgram:y,releaseShaderCache:C,programs:l,dispose:A}}function v0(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:r}}function x0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Jl(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Ql(){const s=[];let e=0;const t=[],i=[],n=[];function r(){e=0,t.length=0,i.length=0,n.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,b,m,p){let M=s[e];return M===void 0?(M={id:u.id,object:u,geometry:f,material:g,materialVariant:a(u),groupOrder:b,renderOrder:u.renderOrder,z:m,group:p},s[e]=M):(M.id=u.id,M.object=u,M.geometry=f,M.material=g,M.materialVariant=a(u),M.groupOrder=b,M.renderOrder=u.renderOrder,M.z=m,M.group=p),e++,M}function c(u,f,g,b,m,p,M){M.reversedDepth===!0&&(m=-m);const w=o(u,f,g,b,m,p);g.transmission>0?i.push(w):g.transparent===!0?n.push(w):t.push(w)}function l(u,f,g,b,m,p){const M=o(u,f,g,b,m,p);g.transmission>0?i.unshift(M):g.transparent===!0?n.unshift(M):t.unshift(M)}function h(u,f){t.length>1&&t.sort(u||x0),i.length>1&&i.sort(f||Jl),n.length>1&&n.sort(f||Jl)}function d(){for(let u=e,f=s.length;u<f;u++){const g=s[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:n,init:r,push:c,unshift:l,finish:d,sort:h}}function _0(){let s=new WeakMap;function e(i,n){const r=s.get(i);let a;return r===void 0?(a=new Ql,s.set(i,[a])):n>=r.length?(a=new Ql,r.push(a)):a=r[n],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function S0(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new Ge};break;case"SpotLight":t={position:new B,direction:new B,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new B,halfWidth:new B,halfHeight:new B};break}return s[e.id]=t,t}}}function M0(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let b0=0;function y0(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function T0(s){const e=new S0,t=M0(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new B);const n=new B,r=new ze,a=new ze;function o(l){let h=0,d=0,u=0;for(let X=0;X<9;X++)i.probe[X].set(0,0,0);let f=0,g=0,b=0,m=0,p=0,M=0,w=0,y=0,C=0,A=0,v=0,T=0,H=0,N=0;l.sort(y0);for(let X=0,Z=l.length;X<Z;X++){const L=l[X],K=L.color,Q=L.intensity,W=L.distance;let ie=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===cn?ie=L.shadow.map.texture:ie=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=K.r*Q,d+=K.g*Q,u+=K.b*Q;else if(L.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(L.sh.coefficients[k],Q);N++}else if(L.isSunLight){const k=e.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const D=L.shadow,O=t.get(L);O.shadowIntensity=D.intensity,O.shadowBias=D.bias,O.shadowNormalBias=D.normalBias,O.shadowRadius=D.radius,O.shadowMapSize.copy(D.mapSize).multiply(D.getFrameExtents()),i.sunShadow[g]=O,i.sunShadowMap[g]=ie;const ve=D.getViewportCount();for(let me=0;me<ve;me++)i.sunShadowMatrix[b+me]=D.getMatrix(me),i.sunShadowCascade[b+me]=D._cascadeData[me];b+=ve,g++}i.sun[f]=k,f++}else if(L.isDirectionalLight){const k=e.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const D=L.shadow,O=t.get(L);O.shadowIntensity=D.intensity,O.shadowBias=D.bias,O.shadowNormalBias=D.normalBias,O.shadowRadius=D.radius,O.shadowMapSize=D.mapSize,i.directionalShadow[m]=O,i.directionalShadowMap[m]=ie,i.directionalShadowMatrix[m]=L.shadow.matrix,C++}i.directional[m]=k,m++}else if(L.isSpotLight){const k=e.get(L);k.position.setFromMatrixPosition(L.matrixWorld),k.color.copy(K).multiplyScalar(Q),k.distance=W,k.coneCos=Math.cos(L.angle),k.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),k.decay=L.decay,i.spot[M]=k;const D=L.shadow;if(L.map&&(i.spotLightMap[T]=L.map,T++,D.updateMatrices(L),L.castShadow&&H++),i.spotLightMatrix[M]=D.matrix,L.castShadow){const O=t.get(L);O.shadowIntensity=D.intensity,O.shadowBias=D.bias,O.shadowNormalBias=D.normalBias,O.shadowRadius=D.radius,O.shadowMapSize=D.mapSize,i.spotShadow[M]=O,i.spotShadowMap[M]=ie,v++}M++}else if(L.isRectAreaLight){const k=e.get(L);k.color.copy(K).multiplyScalar(Q),k.halfWidth.set(L.width*.5,0,0),k.halfHeight.set(0,L.height*.5,0),i.rectArea[w]=k,w++}else if(L.isPointLight){const k=e.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity),k.distance=L.distance,k.decay=L.decay,L.castShadow){const D=L.shadow,O=t.get(L);O.shadowIntensity=D.intensity,O.shadowBias=D.bias,O.shadowNormalBias=D.normalBias,O.shadowRadius=D.radius,O.shadowMapSize=D.mapSize,O.shadowCameraNear=D.camera.near,O.shadowCameraFar=D.camera.far,i.pointShadow[p]=O,i.pointShadowMap[p]=ie,i.pointShadowMatrix[p]=L.shadow.matrix,A++}i.point[p]=k,p++}else if(L.isHemisphereLight){const k=e.get(L);k.skyColor.copy(L.color).multiplyScalar(Q),k.groundColor.copy(L.groundColor).multiplyScalar(Q),i.hemi[y]=k,y++}}w>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_e.LTC_FLOAT_1,i.rectAreaLTC2=_e.LTC_FLOAT_2):(i.rectAreaLTC1=_e.LTC_HALF_1,i.rectAreaLTC2=_e.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;const F=i.hash;(F.sunLength!==f||F.directionalLength!==m||F.pointLength!==p||F.spotLength!==M||F.rectAreaLength!==w||F.hemiLength!==y||F.numSunShadows!==g||F.numDirectionalShadows!==C||F.numPointShadows!==A||F.numSpotShadows!==v||F.numSpotMaps!==T||F.numLightProbes!==N)&&(i.sun.length=f,i.directional.length=m,i.spot.length=M,i.rectArea.length=w,i.point.length=p,i.hemi.length=y,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.directionalShadowMatrix.length=C,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+T-H,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=H,i.numLightProbes=N,F.sunLength=f,F.directionalLength=m,F.pointLength=p,F.spotLength=M,F.rectAreaLength=w,F.hemiLength=y,F.numSunShadows=g,F.numDirectionalShadows=C,F.numPointShadows=A,F.numSpotShadows=v,F.numSpotMaps=T,F.numLightProbes=N,i.version=b0++)}function c(l,h){let d=0,u=0,f=0,g=0,b=0,m=0;const p=h.matrixWorldInverse;for(let M=0,w=l.length;M<w;M++){const y=l[M];if(y.isSunLight){const C=i.sun[d];C.direction.setFromMatrixPosition(y.matrixWorld),C.direction.transformDirection(p),d++}else if(y.isDirectionalLight){const C=i.directional[u];C.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),C.direction.sub(n),C.direction.transformDirection(p),u++}else if(y.isSpotLight){const C=i.spot[g];C.position.setFromMatrixPosition(y.matrixWorld),C.position.applyMatrix4(p),C.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),C.direction.sub(n),C.direction.transformDirection(p),g++}else if(y.isRectAreaLight){const C=i.rectArea[b];C.position.setFromMatrixPosition(y.matrixWorld),C.position.applyMatrix4(p),a.identity(),r.copy(y.matrixWorld),r.premultiply(p),a.extractRotation(r),C.halfWidth.set(y.width*.5,0,0),C.halfHeight.set(0,y.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),b++}else if(y.isPointLight){const C=i.point[f];C.position.setFromMatrixPosition(y.matrixWorld),C.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){const C=i.hemi[m];C.direction.setFromMatrixPosition(y.matrixWorld),C.direction.transformDirection(p),m++}}}return{setup:o,setupView:c,state:i}}function jl(s){const e=new T0(s),t=[],i=[],n=[];function r(d){h.camera=d,t.length=0,i.length=0,n.length=0}function a(d){d.isLightProbeGrid?n.push(d):t.push(d)}function o(d){i.push(d)}function c(){e.setup(t),n.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function l(d){e.setupView(t,d)}const h={lightsArray:t,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function w0(s){let e=new WeakMap;function t(n,r=0){const a=e.get(n);let o;return a===void 0?(o=new jl(s),e.set(n,[o])):r>=a.length?(o=new jl(s),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const E0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,A0=`uniform sampler2D shadow_pass;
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
}`,R0=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],C0=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],ec=new ze,Qn=new B,$r=new B;function P0(s,e,t){let i=new ds;const n=new We,r=new We,a=new rt,o=new xu,c=new _u,l={},h=t.maxTextureSize,d={[ln]:Yt,[Yt]:ln,[_t]:_t},u=new Zi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:E0,fragmentShader:A0}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new fi;g.setAttribute("position",new Ni(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new Mt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qs;let p=this.type;this.render=function(A,v,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;this.type===kh&&(Pe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=qs);const H=s.getRenderTarget(),N=s.getActiveCubeFace(),F=s.getActiveMipmapLevel(),X=s.state;X.setBlending(Dn),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);const Z=p!==this.type;Z&&v.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(K=>K.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,K=A.length;L<K;L++){const Q=A[L],W=Q.shadow;if(W===void 0){Pe("WebGLShadowMap:",Q,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;n.copy(W.mapSize);const ie=W.getFrameExtents();n.multiply(ie),r.copy(W.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/ie.x),n.x=r.x*ie.x,W.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/ie.y),n.y=r.y*ie.y,W.mapSize.y=r.y));const k=s.state.buffers.depth.getReversed();if(W.camera._reversedDepth=k,W.map===null||Z===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===jn){if(Q.isPointLight){Pe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new xi(n.x,n.y,{format:cn,type:Si,minFilter:gt,magFilter:gt,generateMipmaps:!1}),W.map.texture.name=Q.name+".shadowMap",W.map.depthTexture=new On(n.x,n.y,ii),W.map.depthTexture.name=Q.name+".shadowMapDepth",W.map.depthTexture.format=qi,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Ut,W.map.depthTexture.magFilter=Ut}else Q.isPointLight?(W.map=new xo(n.x),W.map.depthTexture=new Gc(n.x,_i)):(W.map=new xi(n.x,n.y),W.map.depthTexture=new On(n.x,n.y,_i)),W.map.depthTexture.name=Q.name+".shadowMap",W.map.depthTexture.format=qi,this.type===qs?(W.map.depthTexture.compareFunction=k?Pc:Cc,W.map.depthTexture.minFilter=gt,W.map.depthTexture.magFilter=gt):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Ut,W.map.depthTexture.magFilter=Ut);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==n.x||W.map.height!==n.y)&&W.map.setSize(n.x,n.y);const D=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();Q.isPointLight!==!0&&W.updateMatrices(Q,T);const O=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:T.layers;for(let ve=0;ve<D;ve++){const me=W.getCamera(ve);if(Q.isPointLight){const q=W.camera,re=W.matrix,Se=Q.distance||q.far;Se!==q.far&&(q.far=Se,q.updateProjectionMatrix()),Qn.setFromMatrixPosition(Q.matrixWorld),q.position.copy(Qn),$r.copy(q.position),$r.add(R0[ve]),q.up.copy(C0[ve]),q.lookAt($r),q.updateMatrixWorld(),re.makeTranslation(-Qn.x,-Qn.y,-Qn.z),ec.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),W._frustum.setFromProjectionMatrix(ec,q.coordinateSystem,q.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)s.setRenderTarget(W.map,ve),s.clear();else{ve===0&&(s.setRenderTarget(W.map),s.clear());const q=W.getViewport(ve);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),X.viewport(a)}i=W.getFrustum(ve),y(v,T,me,Q,O,this.type)}W.isPointLightShadow!==!0&&this.type===jn&&M(W,T),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(H,N,F)};function M(A,v){const T=e.update(b);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null?A.mapPass=new xi(n.x,n.y,{format:cn,type:Si}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(v,null,T,u,b,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(v,null,T,f,b,null)}function w(A,v,T,H){let N=null;const F=T.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(F!==void 0)N=F;else if(N=T.isPointLight===!0?c:o,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const X=N.uuid,Z=v.uuid;let L=l[X];L===void 0&&(L={},l[X]=L);let K=L[Z];K===void 0&&(K=N.clone(),L[Z]=K,v.addEventListener("dispose",C)),N=K}if(N.visible=v.visible,N.wireframe=v.wireframe,H===jn?N.side=v.shadowSide!==null?v.shadowSide:v.side:N.side=v.shadowSide!==null?v.shadowSide:d[v.side],N.alphaMap=v.alphaMap,N.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,N.map=v.map,N.clipShadows=v.clipShadows,N.clippingPlanes=v.clippingPlanes,N.clipIntersection=v.clipIntersection,N.displacementMap=v.displacementMap,N.displacementScale=v.displacementScale,N.displacementBias=v.displacementBias,N.wireframeLinewidth=v.wireframeLinewidth,N.linewidth=v.linewidth,T.isPointLight===!0&&N.isMeshDistanceMaterial===!0){const X=s.properties.get(N);X.light=T}return N}function y(A,v,T,H,N,F){if(A.visible===!1)return;if(A.layers.test(N)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&F===jn)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,A.matrixWorld);const L=e.update(A),K=A.material;if(Array.isArray(K)){const Q=L.groups;for(let W=0,ie=Q.length;W<ie;W++){const k=Q[W],D=K[k.materialIndex];if(D&&D.visible){const O=w(A,D,H,F);A.onBeforeShadow(s,A,v,T,L,O,k),s.renderBufferDirect(T,null,L,O,A,k),A.onAfterShadow(s,A,v,T,L,O,k)}}}else if(K.visible){const Q=w(A,K,H,F);A.onBeforeShadow(s,A,v,T,L,Q,null),s.renderBufferDirect(T,null,L,Q,A,null),A.onAfterShadow(s,A,v,T,L,Q,null)}}const Z=A.children;for(let L=0,K=Z.length;L<K;L++)y(Z[L],v,T,H,N,F)}function C(A){A.target.removeEventListener("dispose",C);for(const T in l){const H=l[T],N=A.target.uuid;N in H&&(H[N].dispose(),delete H[N])}}}function D0(s,e){function t(){let P=!1;const ee=new rt;let $=null;const de=new rt(0,0,0,0);return{setMask:function(ae){$!==ae&&!P&&(s.colorMask(ae,ae,ae,ae),$=ae)},setLocked:function(ae){P=ae},setClear:function(ae,le,Ce,He,se){se===!0&&(ae*=He,le*=He,Ce*=He),ee.set(ae,le,Ce,He),de.equals(ee)===!1&&(s.clearColor(ae,le,Ce,He),de.copy(ee))},reset:function(){P=!1,$=null,de.set(-1,0,0,0)}}}function i(){let P=!1,ee=!1,$=null,de=null,ae=null;return{setReversed:function(le){if(ee!==le){const Ce=e.get("EXT_clip_control");le?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),ee=le;const He=ae;ae=null,this.setClear(He)}},getReversed:function(){return ee},setTest:function(le){le?ce(s.DEPTH_TEST):Ie(s.DEPTH_TEST)},setMask:function(le){$!==le&&!P&&(s.depthMask(le),$=le)},setFunc:function(le){if(ee&&(le=bd[le]),de!==le){switch(le){case ta:s.depthFunc(s.NEVER);break;case ia:s.depthFunc(s.ALWAYS);break;case na:s.depthFunc(s.LESS);break;case as:s.depthFunc(s.LEQUAL);break;case sa:s.depthFunc(s.EQUAL);break;case ra:s.depthFunc(s.GEQUAL);break;case aa:s.depthFunc(s.GREATER);break;case oa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}de=le}},setLocked:function(le){P=le},setClear:function(le){ae!==le&&(ae=le,ee&&(le=1-le),s.clearDepth(le))},reset:function(){P=!1,$=null,de=null,ae=null,ee=!1}}}function n(){let P=!1,ee=null,$=null,de=null,ae=null,le=null,Ce=null,He=null,se=null;return{setTest:function(De){P||(De?ce(s.STENCIL_TEST):Ie(s.STENCIL_TEST))},setMask:function(De){ee!==De&&!P&&(s.stencilMask(De),ee=De)},setFunc:function(De,ke,xe){($!==De||de!==ke||ae!==xe)&&(s.stencilFunc(De,ke,xe),$=De,de=ke,ae=xe)},setOp:function(De,ke,xe){(le!==De||Ce!==ke||He!==xe)&&(s.stencilOp(De,ke,xe),le=De,Ce=ke,He=xe)},setLocked:function(De){P=De},setClear:function(De){se!==De&&(s.clearStencil(De),se=De)},reset:function(){P=!1,ee=null,$=null,de=null,ae=null,le=null,Ce=null,He=null,se=null}}}const r=new t,a=new i,o=new n;let c={};const l=new WeakMap;let h={},d={},u={},f=new WeakMap,g=[],b=null,m=!1,p=null,M=null,w=null,y=null,C=null,A=null,v=null,T=new Ge(0,0,0),H=0,N=!1,F=null,X=null,Z=null,L=null,K=null;const Q=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,ie=0;const k=s.getParameter(s.VERSION);k.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(k)[1]),W=ie>=1):k.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),W=ie>=2);let D=null,O={};const ve=s.getParameter(s.SCISSOR_BOX),me=s.getParameter(s.VIEWPORT),q=new rt().fromArray(ve),re=new rt().fromArray(me);function Se(P,ee,$,de){const ae=new Uint8Array(4),le=s.createTexture();s.bindTexture(P,le),s.texParameteri(P,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(P,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ce=0;Ce<$;Ce++)P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY?s.texImage3D(ee,0,s.RGBA,1,1,de,0,s.RGBA,s.UNSIGNED_BYTE,ae):s.texImage2D(ee+Ce,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ae);return le}const Ee={};Ee[s.TEXTURE_2D]=Se(s.TEXTURE_2D,s.TEXTURE_2D,1),Ee[s.TEXTURE_CUBE_MAP]=Se(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[s.TEXTURE_2D_ARRAY]=Se(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ee[s.TEXTURE_3D]=Se(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ce(s.DEPTH_TEST),a.setFunc(as),ct(!1),et(Uo),ce(s.CULL_FACE),tt(Dn);function ce(P){h[P]!==!0&&(s.enable(P),h[P]=!0)}function Ie(P){h[P]!==!1&&(s.disable(P),h[P]=!1)}function Je(P,ee){return u[P]!==ee?(s.bindFramebuffer(P,ee),u[P]=ee,P===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ee),P===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ee),!0):!1}function be(P,ee){let $=g,de=!1;if(P){$=f.get(ee),$===void 0&&($=[],f.set(ee,$));const ae=P.textures;if($.length!==ae.length||$[0]!==s.COLOR_ATTACHMENT0){for(let le=0,Ce=ae.length;le<Ce;le++)$[le]=s.COLOR_ATTACHMENT0+le;$.length=ae.length,de=!0}}else $[0]!==s.BACK&&($[0]=s.BACK,de=!0);de&&s.drawBuffers($)}function Ne(P){return b!==P?(s.useProgram(P),b=P,!0):!1}const $e={[Pn]:s.FUNC_ADD,[Vh]:s.FUNC_SUBTRACT,[zh]:s.FUNC_REVERSE_SUBTRACT};$e[Gh]=s.MIN,$e[Wh]=s.MAX;const Re={[Xh]:s.ZERO,[Yh]:s.ONE,[Kh]:s.SRC_COLOR,[uc]:s.SRC_ALPHA,[jh]:s.SRC_ALPHA_SATURATE,[Jh]:s.DST_COLOR,[$h]:s.DST_ALPHA,[qh]:s.ONE_MINUS_SRC_COLOR,[fc]:s.ONE_MINUS_SRC_ALPHA,[Qh]:s.ONE_MINUS_DST_COLOR,[Zh]:s.ONE_MINUS_DST_ALPHA,[ed]:s.CONSTANT_COLOR,[td]:s.ONE_MINUS_CONSTANT_COLOR,[id]:s.CONSTANT_ALPHA,[nd]:s.ONE_MINUS_CONSTANT_ALPHA};function tt(P,ee,$,de,ae,le,Ce,He,se,De){if(P===Dn){m===!0&&(Ie(s.BLEND),m=!1);return}if(m===!1&&(ce(s.BLEND),m=!0),P!==Hh){if(P!==p||De!==N){if((M!==Pn||C!==Pn)&&(s.blendEquation(s.FUNC_ADD),M=Pn,C=Pn),De)switch(P){case is:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Fo:s.blendFunc(s.ONE,s.ONE);break;case Oo:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Bo:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ue("WebGLState: Invalid blending: ",P);break}else switch(P){case is:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Fo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Oo:Ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bo:Ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ue("WebGLState: Invalid blending: ",P);break}w=null,y=null,A=null,v=null,T.set(0,0,0),H=0,p=P,N=De}return}ae=ae||ee,le=le||$,Ce=Ce||de,(ee!==M||ae!==C)&&(s.blendEquationSeparate($e[ee],$e[ae]),M=ee,C=ae),($!==w||de!==y||le!==A||Ce!==v)&&(s.blendFuncSeparate(Re[$],Re[de],Re[le],Re[Ce]),w=$,y=de,A=le,v=Ce),(He.equals(T)===!1||se!==H)&&(s.blendColor(He.r,He.g,He.b,se),T.copy(He),H=se),p=P,N=!1}function ht(P,ee){P.side===_t?Ie(s.CULL_FACE):ce(s.CULL_FACE);let $=P.side===Yt;ee&&($=!$),ct($),P.blending===is&&P.transparent===!1?tt(Dn):tt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);const de=P.stencilWrite;o.setTest(de),de&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),dt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ce(s.SAMPLE_ALPHA_TO_COVERAGE):Ie(s.SAMPLE_ALPHA_TO_COVERAGE)}function ct(P){F!==P&&(P?s.frontFace(s.CW):s.frontFace(s.CCW),F=P)}function et(P){P!==Oh?(ce(s.CULL_FACE),P!==X&&(P===Uo?s.cullFace(s.BACK):P===Bh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ie(s.CULL_FACE),X=P}function vt(P){P!==Z&&(W&&s.lineWidth(P),Z=P)}function dt(P,ee,$){P?(ce(s.POLYGON_OFFSET_FILL),(L!==ee||K!==$)&&(L=ee,K=$,a.getReversed()&&(ee=-ee,$=-$),s.polygonOffset(ee,$))):Ie(s.POLYGON_OFFSET_FILL)}function Rt(P){P?ce(s.SCISSOR_TEST):Ie(s.SCISSOR_TEST)}function ft(P){P===void 0&&(P=s.TEXTURE0+Q-1),D!==P&&(s.activeTexture(P),D=P)}function xt(P,ee,$){$===void 0&&(D===null?$=s.TEXTURE0+Q-1:$=D);let de=O[$];de===void 0&&(de={type:void 0,texture:void 0},O[$]=de),(de.type!==P||de.texture!==ee)&&(D!==$&&(s.activeTexture($),D=$),s.bindTexture(P,ee||Ee[P]),de.type=P,de.texture=ee)}function U(){const P=O[D];P!==void 0&&P.type!==void 0&&(s.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Vt(){try{s.compressedTexImage2D(...arguments)}catch(P){Ue("WebGLState:",P)}}function at(){try{s.compressedTexImage3D(...arguments)}catch(P){Ue("WebGLState:",P)}}function ut(){try{s.texSubImage2D(...arguments)}catch(P){Ue("WebGLState:",P)}}function ge(){try{s.texSubImage3D(...arguments)}catch(P){Ue("WebGLState:",P)}}function wt(){try{s.compressedTexSubImage2D(...arguments)}catch(P){Ue("WebGLState:",P)}}function Le(){try{s.compressedTexSubImage3D(...arguments)}catch(P){Ue("WebGLState:",P)}}function Fe(){try{s.texStorage2D(...arguments)}catch(P){Ue("WebGLState:",P)}}function E(){try{s.texStorage3D(...arguments)}catch(P){Ue("WebGLState:",P)}}function x(){try{s.texImage2D(...arguments)}catch(P){Ue("WebGLState:",P)}}function z(){try{s.texImage3D(...arguments)}catch(P){Ue("WebGLState:",P)}}function ne(P){return d[P]!==void 0?d[P]:s.getParameter(P)}function te(P,ee){d[P]!==ee&&(s.pixelStorei(P,ee),d[P]=ee)}function oe(P){q.equals(P)===!1&&(s.scissor(P.x,P.y,P.z,P.w),q.copy(P))}function fe(P){re.equals(P)===!1&&(s.viewport(P.x,P.y,P.z,P.w),re.copy(P))}function J(P,ee){let $=l.get(ee);$===void 0&&($=new WeakMap,l.set(ee,$));let de=$.get(P);de===void 0&&(de=s.getUniformBlockIndex(ee,P.name),s.uniformBlockBinding(ee,de,de),$.set(P,de))}function j(P,ee,$){const ae=l.get(ee).get(P);c[ae]!==$&&(s.bindBufferBase(s.UNIFORM_BUFFER,ae,$),c[ae]=$)}function he(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},D=null,O={},u={},c={},f=new WeakMap,g=[],b=null,m=!1,p=null,M=null,w=null,y=null,C=null,A=null,v=null,T=new Ge(0,0,0),H=0,N=!1,F=null,X=null,Z=null,L=null,K=null,q.set(0,0,s.canvas.width,s.canvas.height),re.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ce,disable:Ie,bindFramebuffer:Je,drawBuffers:be,useProgram:Ne,setBlending:tt,setMaterial:ht,setFlipSided:ct,setCullFace:et,setLineWidth:vt,setPolygonOffset:dt,setScissorTest:Rt,activeTexture:ft,bindTexture:xt,unbindTexture:U,compressedTexImage2D:Vt,compressedTexImage3D:at,texImage2D:x,texImage3D:z,pixelStorei:te,getParameter:ne,updateUBOMapping:J,uniformBlockBinding:j,texStorage2D:Fe,texStorage3D:E,texSubImage2D:ut,texSubImage3D:ge,compressedTexSubImage2D:wt,compressedTexSubImage3D:Le,scissor:oe,viewport:fe,reset:he}}function I0(s,e,t,i,n,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new We,h=new WeakMap,d=new Set;let u;const f=new WeakMap,g=new Set,b=new FinalizationRegistry(E=>g.delete(E));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(E,x){return m?new OffscreenCanvas(E,x):hs("canvas")}function M(E,x,z){let ne=1;const te=Fe(E);if((te.width>z||te.height>z)&&(ne=z/Math.max(te.width,te.height)),ne<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const oe=Math.floor(ne*te.width),fe=Math.floor(ne*te.height);u===void 0&&(u=p(oe,fe));const J=x?p(oe,fe):u;return J.width=oe,J.height=fe,J.getContext("2d").drawImage(E,0,0,oe,fe),Pe("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+oe+"x"+fe+")."),J}else return"data"in E&&Pe("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),E;return E}function w(E){return E.generateMipmaps}function y(E){s.generateMipmap(E)}function C(E){return E.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?s.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function A(E,x,z,ne,te,oe=!1){if(E!==null){if(s[E]!==void 0)return s[E];Pe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let fe;ne&&(fe=e.get("EXT_texture_norm16"),fe||Pe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=x;if(x===s.RED&&(z===s.FLOAT&&(J=s.R32F),z===s.HALF_FLOAT&&(J=s.R16F),z===s.UNSIGNED_BYTE&&(J=s.R8),z===s.UNSIGNED_SHORT&&fe&&(J=fe.R16_EXT),z===s.SHORT&&fe&&(J=fe.R16_SNORM_EXT)),x===s.RED_INTEGER&&(z===s.UNSIGNED_BYTE&&(J=s.R8UI),z===s.UNSIGNED_SHORT&&(J=s.R16UI),z===s.UNSIGNED_INT&&(J=s.R32UI),z===s.BYTE&&(J=s.R8I),z===s.SHORT&&(J=s.R16I),z===s.INT&&(J=s.R32I)),x===s.RG&&(z===s.FLOAT&&(J=s.RG32F),z===s.HALF_FLOAT&&(J=s.RG16F),z===s.UNSIGNED_BYTE&&(J=s.RG8),z===s.UNSIGNED_SHORT&&fe&&(J=fe.RG16_EXT),z===s.SHORT&&fe&&(J=fe.RG16_SNORM_EXT)),x===s.RG_INTEGER&&(z===s.UNSIGNED_BYTE&&(J=s.RG8UI),z===s.UNSIGNED_SHORT&&(J=s.RG16UI),z===s.UNSIGNED_INT&&(J=s.RG32UI),z===s.BYTE&&(J=s.RG8I),z===s.SHORT&&(J=s.RG16I),z===s.INT&&(J=s.RG32I)),x===s.RGB_INTEGER&&(z===s.UNSIGNED_BYTE&&(J=s.RGB8UI),z===s.UNSIGNED_SHORT&&(J=s.RGB16UI),z===s.UNSIGNED_INT&&(J=s.RGB32UI),z===s.BYTE&&(J=s.RGB8I),z===s.SHORT&&(J=s.RGB16I),z===s.INT&&(J=s.RGB32I)),x===s.RGBA_INTEGER&&(z===s.UNSIGNED_BYTE&&(J=s.RGBA8UI),z===s.UNSIGNED_SHORT&&(J=s.RGBA16UI),z===s.UNSIGNED_INT&&(J=s.RGBA32UI),z===s.BYTE&&(J=s.RGBA8I),z===s.SHORT&&(J=s.RGBA16I),z===s.INT&&(J=s.RGBA32I)),x===s.RGB&&(z===s.UNSIGNED_SHORT&&fe&&(J=fe.RGB16_EXT),z===s.SHORT&&fe&&(J=fe.RGB16_SNORM_EXT),z===s.UNSIGNED_INT_5_9_9_9_REV&&(J=s.RGB9_E5),z===s.UNSIGNED_INT_10F_11F_11F_REV&&(J=s.R11F_G11F_B10F)),x===s.RGBA){const j=oe?sr:Ze.getTransfer(te);z===s.FLOAT&&(J=s.RGBA32F),z===s.HALF_FLOAT&&(J=s.RGBA16F),z===s.UNSIGNED_BYTE&&(J=j===nt?s.SRGB8_ALPHA8:s.RGBA8),z===s.UNSIGNED_SHORT&&fe&&(J=fe.RGBA16_EXT),z===s.SHORT&&fe&&(J=fe.RGBA16_SNORM_EXT),z===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),z===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function v(E,x){let z;return E?x===null||x===_i||x===Un?z=s.DEPTH24_STENCIL8:x===ii?z=s.DEPTH32F_STENCIL8:x===ls&&(z=s.DEPTH24_STENCIL8,Pe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===_i||x===Un?z=s.DEPTH_COMPONENT24:x===ii?z=s.DEPTH_COMPONENT32F:x===ls&&(z=s.DEPTH_COMPONENT16),z}function T(E,x){return w(E)===!0||E.isFramebufferTexture&&E.minFilter!==Ut&&E.minFilter!==gt?Math.log2(Math.max(x.width,x.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?x.mipmaps.length:1}function H(E){const x=new WeakRef(E);i.get(E).__ref=x,g.add(x),b.register(E,x,x)}function N(E){const x=i.get(E).__ref;x!==void 0&&(g.delete(x),b.unregister(x))}function F(E){Z(E.target)}function X(E){L(E.target)}function Z(E){E.removeEventListener("dispose",F),N(E),Q(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&d.delete(E)}function L(E){E.removeEventListener("dispose",X),N(E),ie(E)}function K(){for(const E of g){const x=E.deref();x!==void 0&&(x.isRenderTarget===!0?L(x):Z(x))}g.clear(),d.clear()}function Q(E){const x=i.get(E);if(x.__webglInit===void 0)return;const z=E.source,ne=f.get(z);if(ne){const te=ne[x.__cacheKey];te.usedTimes--,te.usedTimes===0&&W(E),Object.keys(ne).length===0&&f.delete(z)}i.remove(E)}function W(E){const x=i.get(E);s.deleteTexture(x.__webglTexture);const z=E.source,ne=f.get(z);delete ne[x.__cacheKey],a.memory.textures--}function ie(E){const x=i.get(E);x.__depthDisposeCallback&&x.__depthDisposeCallback();const z=E.depthTexture;if(z&&z.renderTarget===E&&Z(z),E.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(x.__webglFramebuffer[te]))for(let oe=0;oe<x.__webglFramebuffer[te].length;oe++)s.deleteFramebuffer(x.__webglFramebuffer[te][oe]);else s.deleteFramebuffer(x.__webglFramebuffer[te]);x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer[te])}else{if(Array.isArray(x.__webglFramebuffer))for(let te=0;te<x.__webglFramebuffer.length;te++)s.deleteFramebuffer(x.__webglFramebuffer[te]);else s.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&s.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let te=0;te<x.__webglColorRenderbuffer.length;te++)x.__webglColorRenderbuffer[te]&&s.deleteRenderbuffer(x.__webglColorRenderbuffer[te]);x.__webglDepthRenderbuffer&&s.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const ne=E.textures;for(let te=0,oe=ne.length;te<oe;te++){const fe=i.get(ne[te]);fe.__webglTexture&&(s.deleteTexture(fe.__webglTexture),a.memory.textures--),i.remove(ne[te])}i.remove(E)}let k=0;function D(){k=0}function O(){return k}function ve(E){k=E}function me(){const E=k;return E>=n.maxTextures&&Pe("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+n.maxTextures),k+=1,E}function q(E){const x=[];return x.push(E.wrapS),x.push(E.wrapT),x.push(E.wrapR||0),x.push(E.magFilter),x.push(E.minFilter),x.push(E.anisotropy),x.push(E.internalFormat),x.push(E.format),x.push(E.type),x.push(E.generateMipmaps),x.push(E.mipmapsAutoUpdate),x.push(E.premultiplyAlpha),x.push(E.flipY),x.push(E.unpackAlignment),x.push(E.colorSpace),x.join()}function re(E,x){const z=i.get(E);if(E.isVideoTexture&&wt(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&z.__version!==E.version){const ne=E.image;if(ne===null)Pe("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)Pe("WebGLRenderer: Texture marked for update but image is incomplete");else{ht(z,E,x);return}}else E.isExternalTexture&&(z.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,z.__webglTexture,s.TEXTURE0+x)}function Se(E,x){const z=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version){ht(z,E,x);return}else E.isExternalTexture&&(z.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,z.__webglTexture,s.TEXTURE0+x)}function Ee(E,x){const z=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version){ht(z,E,x);return}t.bindTexture(s.TEXTURE_3D,z.__webglTexture,s.TEXTURE0+x)}function ce(E,x){const z=i.get(E);if(E.version>0&&z.__version!==E.version){ct(z,E,x);return}t.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+x)}const Ie={[la]:s.REPEAT,[Pi]:s.CLAMP_TO_EDGE,[ca]:s.MIRRORED_REPEAT},Je={[Ut]:s.NEAREST,[od]:s.NEAREST_MIPMAP_NEAREST,[_s]:s.NEAREST_MIPMAP_LINEAR,[gt]:s.LINEAR,[Sr]:s.LINEAR_MIPMAP_NEAREST,[Yi]:s.LINEAR_MIPMAP_LINEAR},be={[ud]:s.NEVER,[Dc]:s.ALWAYS,[fd]:s.LESS,[Cc]:s.LEQUAL,[pd]:s.EQUAL,[Pc]:s.GEQUAL,[md]:s.GREATER,[gd]:s.NOTEQUAL};function Ne(E,x){if(x.type===ii&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===gt||x.magFilter===Sr||x.magFilter===_s||x.magFilter===Yi||x.minFilter===gt||x.minFilter===Sr||x.minFilter===_s||x.minFilter===Yi)&&Pe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(E,s.TEXTURE_WRAP_S,Ie[x.wrapS]),s.texParameteri(E,s.TEXTURE_WRAP_T,Ie[x.wrapT]),(E===s.TEXTURE_3D||E===s.TEXTURE_2D_ARRAY)&&s.texParameteri(E,s.TEXTURE_WRAP_R,Ie[x.wrapR]),s.texParameteri(E,s.TEXTURE_MAG_FILTER,Je[x.magFilter]),s.texParameteri(E,s.TEXTURE_MIN_FILTER,Je[x.minFilter]),x.compareFunction&&(s.texParameteri(E,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(E,s.TEXTURE_COMPARE_FUNC,be[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Ut||x.minFilter!==_s&&x.minFilter!==Yi||x.type===ii&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){const z=e.get("EXT_texture_filter_anisotropic");s.texParameterf(E,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,n.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function $e(E,x){let z=!1;E.__webglInit===void 0&&(E.__webglInit=!0,x.addEventListener("dispose",F),H(x));const ne=x.source;let te=f.get(ne);te===void 0&&(te={},f.set(ne,te));const oe=q(x);if(oe!==E.__cacheKey){te[oe]===void 0&&(te[oe]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,z=!0),te[oe].usedTimes++;const fe=te[E.__cacheKey];fe!==void 0&&(te[E.__cacheKey].usedTimes--,fe.usedTimes===0&&W(x)),E.__cacheKey=oe,E.__webglTexture=te[oe].texture}return z}function Re(E,x,z){return Math.floor(Math.floor(E/z)/x)}function tt(E,x,z,ne){const oe=E.updateRanges;if(oe.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,x.width,x.height,z,ne,x.data);else{oe.sort((P,ee)=>P.start-ee.start);let fe=0;for(let P=1;P<oe.length;P++){const ee=oe[fe],$=oe[P],de=ee.start+ee.count,ae=Re($.start,x.width,4),le=Re(ee.start,x.width,4);$.start<=de+1&&ae===le&&Re($.start+$.count-1,x.width,4)===ae?ee.count=Math.max(ee.count,$.start+$.count-ee.start):(++fe,oe[fe]=$)}oe.length=fe+1;const J=t.getParameter(s.UNPACK_ROW_LENGTH),j=t.getParameter(s.UNPACK_SKIP_PIXELS),he=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,x.width);for(let P=0,ee=oe.length;P<ee;P++){const $=oe[P],de=Math.floor($.start/4),ae=Math.ceil($.count/4),le=de%x.width,Ce=Math.floor(de/x.width),He=ae,se=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,le),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ce),t.texSubImage2D(s.TEXTURE_2D,0,le,Ce,He,se,z,ne,x.data)}E.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,J),t.pixelStorei(s.UNPACK_SKIP_PIXELS,j),t.pixelStorei(s.UNPACK_SKIP_ROWS,he)}}function ht(E,x,z){let ne=s.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(ne=s.TEXTURE_2D_ARRAY),x.isData3DTexture&&(ne=s.TEXTURE_3D);const te=$e(E,x),oe=x.source;t.bindTexture(ne,E.__webglTexture,s.TEXTURE0+z);const fe=i.get(oe);if(oe.version!==fe.__version||te===!0){if(t.activeTexture(s.TEXTURE0+z),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){const se=Ze.getPrimaries(Ze.workingColorSpace),De=x.colorSpace===Xi?null:Ze.getPrimaries(x.colorSpace),ke=x.colorSpace===Xi||se===De?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke)}t.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment);let j=M(x.image,!1,n.maxTextureSize);j=Le(x,j);const he=r.convert(x.format,x.colorSpace),P=r.convert(x.type);let ee=A(x.internalFormat,he,P,x.normalized,x.colorSpace,x.isVideoTexture);Ne(ne,x);let $;const de=x.mipmaps,ae=x.isVideoTexture!==!0,le=fe.__version===void 0||te===!0,Ce=oe.dataReady,He=T(x,j);if(x.isDepthTexture)ee=v(x.format===Ki,x.type),le&&(ae?t.texStorage2D(s.TEXTURE_2D,1,ee,j.width,j.height):t.texImage2D(s.TEXTURE_2D,0,ee,j.width,j.height,0,he,P,null));else if(x.isDataTexture)if(de.length>0){ae&&le&&t.texStorage2D(s.TEXTURE_2D,He,ee,de[0].width,de[0].height);for(let se=0,De=de.length;se<De;se++)$=de[se],ae?Ce&&t.texSubImage2D(s.TEXTURE_2D,se,0,0,$.width,$.height,he,P,$.data):t.texImage2D(s.TEXTURE_2D,se,ee,$.width,$.height,0,he,P,$.data);x.generateMipmaps=!1}else ae?(le&&t.texStorage2D(s.TEXTURE_2D,He,ee,j.width,j.height),Ce&&tt(x,j,he,P)):t.texImage2D(s.TEXTURE_2D,0,ee,j.width,j.height,0,he,P,j.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ae&&le&&t.texStorage3D(s.TEXTURE_2D_ARRAY,He,ee,de[0].width,de[0].height,j.depth);for(let se=0,De=de.length;se<De;se++)if($=de[se],x.format!==ci)if(he!==null)if(ae){if(Ce)if(x.layerUpdates.size>0){const ke=Ll($.width,$.height,x.format,x.type);for(const xe of x.layerUpdates){const it=$.data.subarray(xe*ke/$.data.BYTES_PER_ELEMENT,(xe+1)*ke/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,se,0,0,xe,$.width,$.height,1,he,it)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,se,0,0,0,$.width,$.height,j.depth,he,$.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,se,ee,$.width,$.height,j.depth,0,$.data,0,0);else Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?Ce&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,se,0,0,0,$.width,$.height,j.depth,he,P,$.data):t.texImage3D(s.TEXTURE_2D_ARRAY,se,ee,$.width,$.height,j.depth,0,he,P,$.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{ae&&le&&t.texStorage2D(s.TEXTURE_2D,He,ee,de[0].width,de[0].height);for(let se=0,De=de.length;se<De;se++)$=de[se],x.format!==ci?he!==null?ae?Ce&&t.compressedTexSubImage2D(s.TEXTURE_2D,se,0,0,$.width,$.height,he,$.data):t.compressedTexImage2D(s.TEXTURE_2D,se,ee,$.width,$.height,0,$.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?Ce&&t.texSubImage2D(s.TEXTURE_2D,se,0,0,$.width,$.height,he,P,$.data):t.texImage2D(s.TEXTURE_2D,se,ee,$.width,$.height,0,he,P,$.data)}else if(x.isDataArrayTexture)if(ae){if(le&&t.texStorage3D(s.TEXTURE_2D_ARRAY,He,ee,j.width,j.height,j.depth),Ce)if(x.layerUpdates.size>0){const se=Ll(j.width,j.height,x.format,x.type);for(const De of x.layerUpdates){const ke=j.data.subarray(De*se/j.data.BYTES_PER_ELEMENT,(De+1)*se/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,De,j.width,j.height,1,he,P,ke)}x.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,he,P,j.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,ee,j.width,j.height,j.depth,0,he,P,j.data);else if(x.isData3DTexture)ae?(le&&t.texStorage3D(s.TEXTURE_3D,He,ee,j.width,j.height,j.depth),Ce&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,he,P,j.data)):t.texImage3D(s.TEXTURE_3D,0,ee,j.width,j.height,j.depth,0,he,P,j.data);else if(x.isFramebufferTexture){if(le)if(ae)t.texStorage2D(s.TEXTURE_2D,He,ee,j.width,j.height);else{let se=j.width,De=j.height;for(let ke=0;ke<He;ke++)t.texImage2D(s.TEXTURE_2D,ke,ee,se,De,0,he,P,null),se>>=1,De>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in s){const se=s.canvas;if(se.hasAttribute("layoutsubtree")||se.setAttribute("layoutsubtree","true"),j.parentNode!==se){se.appendChild(j),d.add(x),se.onpaint=De=>{const ke=De.changedElements;for(const xe of d)ke.includes(xe.image)&&(xe.needsUpdate=!0)},se.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,j);else{const ke=s.RGBA,xe=s.RGBA,it=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,ke,xe,it,j)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(de.length>0){if(ae&&le){const se=Fe(de[0]);t.texStorage2D(s.TEXTURE_2D,He,ee,se.width,se.height)}for(let se=0,De=de.length;se<De;se++)$=de[se],ae?Ce&&t.texSubImage2D(s.TEXTURE_2D,se,0,0,he,P,$):t.texImage2D(s.TEXTURE_2D,se,ee,he,P,$);x.generateMipmaps=!1}else if(ae){if(le){const se=Fe(j);t.texStorage2D(s.TEXTURE_2D,He,ee,se.width,se.height)}Ce&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,he,P,j)}else t.texImage2D(s.TEXTURE_2D,0,ee,he,P,j);w(x)&&x.mipmapsAutoUpdate===!0&&y(ne),fe.__version=oe.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function ct(E,x,z){if(x.image.length!==6)return;const ne=$e(E,x),te=x.source;t.bindTexture(s.TEXTURE_CUBE_MAP,E.__webglTexture,s.TEXTURE0+z);const oe=i.get(te);if(te.version!==oe.__version||ne===!0){t.activeTexture(s.TEXTURE0+z);const fe=Ze.getPrimaries(Ze.workingColorSpace),J=x.colorSpace===Xi?null:Ze.getPrimaries(x.colorSpace),j=x.colorSpace===Xi||fe===J?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);const he=x.isCompressedTexture||x.image[0].isCompressedTexture,P=x.image[0]&&x.image[0].isDataTexture,ee=[];for(let xe=0;xe<6;xe++)!he&&!P?ee[xe]=M(x.image[xe],!0,n.maxCubemapSize):ee[xe]=P?x.image[xe].image:x.image[xe],ee[xe]=Le(x,ee[xe]);const $=ee[0],de=r.convert(x.format,x.colorSpace),ae=r.convert(x.type);let le=A(x.internalFormat,de,ae,x.normalized,x.colorSpace);const Ce=x.isVideoTexture!==!0,He=oe.__version===void 0||ne===!0,se=te.dataReady;let De=T(x,$);Ne(s.TEXTURE_CUBE_MAP,x);let ke;if(x.isDepthTexture){if(le=v(x.format===Ki,x.type),He)if(Ce)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,le,$.width,$.height);else for(let xe=0;xe<6;xe++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,le,$.width,$.height,0,de,ae,null)}else if(he){Ce&&He&&t.texStorage2D(s.TEXTURE_CUBE_MAP,De,le,$.width,$.height);for(let xe=0;xe<6;xe++){ke=ee[xe].mipmaps;for(let it=0;it<ke.length;it++){const Ct=ke[it];x.format!==ci?de!==null?Ce?se&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,it,0,0,Ct.width,Ct.height,de,Ct.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,it,le,Ct.width,Ct.height,0,Ct.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ce?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,it,0,0,Ct.width,Ct.height,de,ae,Ct.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,it,le,Ct.width,Ct.height,0,de,ae,Ct.data)}}}else{if(ke=x.mipmaps,Ce&&He){ke.length>0&&De++;const xe=Fe(ee[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,De,le,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(P){Ce?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,ee[xe].width,ee[xe].height,de,ae,ee[xe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,le,ee[xe].width,ee[xe].height,0,de,ae,ee[xe].data);for(let it=0;it<ke.length;it++){const Fi=ke[it].image[xe].image;Ce?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,it+1,0,0,Fi.width,Fi.height,de,ae,Fi.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,it+1,le,Fi.width,Fi.height,0,de,ae,Fi.data)}}else{Ce?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,de,ae,ee[xe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,le,de,ae,ee[xe]);for(let it=0;it<ke.length;it++){const Ct=ke[it];Ce?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,it+1,0,0,de,ae,Ct.image[xe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,it+1,le,de,ae,Ct.image[xe])}}}w(x)&&x.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),oe.__version=te.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function et(E,x,z,ne,te,oe){const fe=r.convert(z.format,z.colorSpace),J=r.convert(z.type),j=A(z.internalFormat,fe,J,z.normalized,z.colorSpace),he=i.get(x),P=i.get(z);if(P.__renderTarget=x,!he.__hasExternalTextures){const ee=Math.max(1,x.width>>oe),$=Math.max(1,x.height>>oe);te===s.TEXTURE_3D||te===s.TEXTURE_2D_ARRAY?t.texImage3D(te,oe,j,ee,$,x.depth,0,fe,J,null):t.texImage2D(te,oe,j,ee,$,0,fe,J,null)}t.bindFramebuffer(s.FRAMEBUFFER,E),ge(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ne,te,P.__webglTexture,0,ut(x)):(te===s.TEXTURE_2D||te>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ne,te,P.__webglTexture,oe),t.bindFramebuffer(s.FRAMEBUFFER,null)}function vt(E,x,z){if(s.bindRenderbuffer(s.RENDERBUFFER,E),x.depthBuffer){const ne=x.depthTexture,te=ne&&ne.isDepthTexture?ne.type:null,oe=v(x.stencilBuffer,te),fe=x.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ge(x)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ut(x),oe,x.width,x.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,ut(x),oe,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,oe,x.width,x.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,fe,s.RENDERBUFFER,E)}else{const ne=x.textures;for(let te=0;te<ne.length;te++){const oe=ne[te],fe=r.convert(oe.format,oe.colorSpace),J=r.convert(oe.type),j=A(oe.internalFormat,fe,J,oe.normalized,oe.colorSpace);ge(x)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ut(x),j,x.width,x.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,ut(x),j,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,j,x.width,x.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function dt(E,x,z){const ne=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,E),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const te=i.get(x.depthTexture);te.__renderTarget=x;const oe=ne?x.depthTexture.image[0]:x.depthTexture.image;(!te.__webglTexture||oe.width!==x.width||oe.height!==x.height)&&(oe.width=x.width,oe.height=x.height,x.depthTexture.needsUpdate=!0),ne?ce(x.depthTexture,0):re(x.depthTexture,0);const fe=te.__webglTexture,J=ut(x),j=ne?s.TEXTURE_CUBE_MAP_POSITIVE_X+z:s.TEXTURE_2D,he=x.depthTexture.format===Ki?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(x.depthTexture.format===qi)ge(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,he,j,fe,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,he,j,fe,0);else if(x.depthTexture.format===Ki)ge(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,he,j,fe,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,he,j,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Rt(E){const x=i.get(E),z=E.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==E.depthTexture){const ne=E.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),ne){const te=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,ne.removeEventListener("dispose",te)};ne.addEventListener("dispose",te),x.__depthDisposeCallback=te}x.__boundDepthTexture=ne}if(E.depthTexture&&!x.__autoAllocateDepthBuffer)if(z)for(let ne=0;ne<6;ne++)dt(x.__webglFramebuffer[ne],E,ne);else E.texture.mipmaps.length>0?dt(x.__webglFramebuffer[0],E,0):dt(x.__webglFramebuffer,E,0);else if(z){x.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer[ne]),x.__webglDepthbuffer[ne]===void 0)x.__webglDepthbuffer[ne]=s.createRenderbuffer(),vt(x.__webglDepthbuffer[ne],E,!1);else{const te=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,oe=x.__webglDepthbuffer[ne];s.bindRenderbuffer(s.RENDERBUFFER,oe),s.framebufferRenderbuffer(s.FRAMEBUFFER,te,s.RENDERBUFFER,oe)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=s.createRenderbuffer(),vt(x.__webglDepthbuffer,E,!1);else{const te=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,oe=x.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,oe),s.framebufferRenderbuffer(s.FRAMEBUFFER,te,s.RENDERBUFFER,oe)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ft(E,x,z){const ne=i.get(E);x!==void 0&&et(ne.__webglFramebuffer,E,E.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),z!==void 0&&Rt(E)}function xt(E){const x=E.texture,z=i.get(E),ne=i.get(x);E.addEventListener("dispose",X),H(E);const te=E.textures,oe=E.isWebGLCubeRenderTarget===!0,fe=te.length>1;if(fe||(ne.__webglTexture===void 0&&(ne.__webglTexture=s.createTexture()),ne.__version=x.version,a.memory.textures++),oe){z.__webglFramebuffer=[];for(let J=0;J<6;J++)if(x.mipmaps.length>0){z.__webglFramebuffer[J]=[];for(let j=0;j<x.mipmaps.length;j++)z.__webglFramebuffer[J][j]=s.createFramebuffer()}else z.__webglFramebuffer[J]=s.createFramebuffer()}else{if(x.mipmaps.length>0){z.__webglFramebuffer=[];for(let J=0;J<x.mipmaps.length;J++)z.__webglFramebuffer[J]=s.createFramebuffer()}else z.__webglFramebuffer=s.createFramebuffer();if(fe)for(let J=0,j=te.length;J<j;J++){const he=i.get(te[J]);he.__webglTexture===void 0&&(he.__webglTexture=s.createTexture(),a.memory.textures++)}if(E.samples>0&&ge(E)===!1){z.__webglMultisampledFramebuffer=s.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let J=0;J<te.length;J++){const j=te[J];z.__webglColorRenderbuffer[J]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,z.__webglColorRenderbuffer[J]);const he=r.convert(j.format,j.colorSpace),P=r.convert(j.type),ee=A(j.internalFormat,he,P,j.normalized,j.colorSpace,E.isXRRenderTarget===!0),$=ut(E);s.renderbufferStorageMultisample(s.RENDERBUFFER,$,ee,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+J,s.RENDERBUFFER,z.__webglColorRenderbuffer[J])}s.bindRenderbuffer(s.RENDERBUFFER,null),E.depthBuffer&&(z.__webglDepthRenderbuffer=s.createRenderbuffer(),vt(z.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(oe){t.bindTexture(s.TEXTURE_CUBE_MAP,ne.__webglTexture),Ne(s.TEXTURE_CUBE_MAP,x);for(let J=0;J<6;J++)if(x.mipmaps.length>0)for(let j=0;j<x.mipmaps.length;j++)et(z.__webglFramebuffer[J][j],E,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,j);else et(z.__webglFramebuffer[J],E,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);w(x)?y(s.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let J=0,j=te.length;J<j;J++){const he=te[J],P=i.get(he);let ee=s.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ee=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ee,P.__webglTexture),Ne(ee,he),et(z.__webglFramebuffer,E,he,s.COLOR_ATTACHMENT0+J,ee,0),w(he)&&y(ee)}t.unbindTexture()}else{let J=s.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(J=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(J,ne.__webglTexture),Ne(J,x),x.mipmaps.length>0)for(let j=0;j<x.mipmaps.length;j++)et(z.__webglFramebuffer[j],E,x,s.COLOR_ATTACHMENT0,J,j);else et(z.__webglFramebuffer,E,x,s.COLOR_ATTACHMENT0,J,0);w(x)?y(J):x.mipmaps.length>0&&s.texParameteri(J,s.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&Rt(E)}function U(E){const x=E.textures;for(let z=0,ne=x.length;z<ne;z++){const te=x[z];if(w(te)&&te.mipmapsAutoUpdate===!0){const oe=C(E),fe=i.get(te).__webglTexture;t.bindTexture(oe,fe),y(oe),t.unbindTexture()}}}const Vt=[];function at(E){if(E.samples>0){if(ge(E)===!1){const x=E.textures,z=E.width,ne=E.height;let te=s.COLOR_BUFFER_BIT;const oe=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,fe=i.get(E),J=x.length>1;if(J)for(let he=0;he<x.length;he++)t.bindFramebuffer(s.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+he,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,fe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+he,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let he=0;he<x.length;he++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(te|=s.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(te|=s.STENCIL_BUFFER_BIT)),J){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,fe.__webglColorRenderbuffer[he]);const P=i.get(x[he]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,P,0)}s.blitFramebuffer(0,0,z,ne,0,0,z,ne,te,s.NEAREST),c===!0&&(Vt.length=0,Vt.push(s.COLOR_ATTACHMENT0+he),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&Vt.push(oe),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Vt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),J)for(let he=0;he<x.length;he++){t.bindFramebuffer(s.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+he,s.RENDERBUFFER,fe.__webglColorRenderbuffer[he]);const P=i.get(x[he]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,fe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+he,s.TEXTURE_2D,P,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&c){const x=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[x])}}}function ut(E){return Math.min(n.maxSamples,E.samples)}function ge(E){const x=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function wt(E){const x=a.render.frame;h.get(E)!==x&&(h.set(E,x),E.update())}function Le(E,x){const z=E.colorSpace,ne=E.format,te=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||z!==nr&&z!==Xi&&(Ze.getTransfer(z)===nt?(ne!==ci||te!==jt)&&Pe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ue("WebGLTextures: Unsupported texture color space:",z)),x}function Fe(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=me,this.resetTextureUnits=D,this.getTextureUnits=O,this.setTextureUnits=ve,this.setTexture2D=re,this.setTexture2DArray=Se,this.setTexture3D=Ee,this.setTextureCube=ce,this.rebindTextures=ft,this.setupRenderTarget=xt,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=et,this.useMultisampledRTT=ge,this.dispose=K}function L0(s,e){function t(i,n=Xi){let r;const a=Ze.getTransfer(n);if(i===jt)return s.UNSIGNED_BYTE;if(i===Za)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Ja)return s.UNSIGNED_SHORT_5_5_5_1;if(i===wc)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Ec)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===yc)return s.BYTE;if(i===Tc)return s.SHORT;if(i===ls)return s.UNSIGNED_SHORT;if(i===$a)return s.INT;if(i===_i)return s.UNSIGNED_INT;if(i===ii)return s.FLOAT;if(i===Si)return s.HALF_FLOAT;if(i===Ac)return s.ALPHA;if(i===Rc)return s.RGB;if(i===ci)return s.RGBA;if(i===qi)return s.DEPTH_COMPONENT;if(i===Ki)return s.DEPTH_STENCIL;if(i===Qa)return s.RED;if(i===ja)return s.RED_INTEGER;if(i===cn)return s.RG;if(i===eo)return s.RG_INTEGER;if(i===to)return s.RGBA_INTEGER;if(i===$s||i===Zs||i===Js||i===Qs)if(a===nt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===$s)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Zs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Js)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Qs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===$s)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Zs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Js)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Qs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ha||i===da||i===ua||i===fa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ha)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===da)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ua)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===fa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===pa||i===ma||i===ga||i===va||i===xa||i===er||i===_a)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===pa||i===ma)return a===nt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ga)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===va)return r.COMPRESSED_R11_EAC;if(i===xa)return r.COMPRESSED_SIGNED_R11_EAC;if(i===er)return r.COMPRESSED_RG11_EAC;if(i===_a)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Sa||i===Ma||i===ba||i===ya||i===Ta||i===wa||i===Ea||i===Aa||i===Ra||i===Ca||i===Pa||i===Da||i===Ia||i===La)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Sa)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ma)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ba)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ya)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ta)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===wa)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ea)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Aa)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ra)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ca)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Pa)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Da)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ia)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===La)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Na||i===Ua||i===Fa)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Na)return a===nt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ua)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Fa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Oa||i===Ba||i===tr||i===ka)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Oa)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ba)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===tr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ka)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Un?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:t}}const N0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,U0=`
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

}`;class F0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Wc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Zi({vertexShader:N0,fragmentShader:U0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Mt(new ni(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class O0 extends hn{constructor(e,t){super();const i=this;let n=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,g=null;const b=typeof XRWebGLBinding<"u",m=new F0,p={},M=t.getContextAttributes();let w=null,y=null;const C=[],A=[],v=new We;let T=null,H=null;const N=new Qt;N.viewport=new rt;const F=new Qt;F.viewport=new rt;const X=[N,F],Z=new Bu;let L=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let re=C[q];return re===void 0&&(re=new Rr,C[q]=re),re.getTargetRaySpace()},this.getControllerGrip=function(q){let re=C[q];return re===void 0&&(re=new Rr,C[q]=re),re.getGripSpace()},this.getHand=function(q){let re=C[q];return re===void 0&&(re=new Rr,C[q]=re),re.getHandSpace()};function Q(q){const re=A.indexOf(q.inputSource);if(re===-1)return;const Se=C[re];Se!==void 0&&(Se.update(q.inputSource,q.frame,l||a),Se.dispatchEvent({type:q.type,data:q.inputSource}))}function W(){n.removeEventListener("select",Q),n.removeEventListener("selectstart",Q),n.removeEventListener("selectend",Q),n.removeEventListener("squeeze",Q),n.removeEventListener("squeezestart",Q),n.removeEventListener("squeezeend",Q),n.removeEventListener("end",W),n.removeEventListener("inputsourceschange",ie);for(let q=0;q<C.length;q++){const re=A[q];re!==null&&(A[q]=null,C[q].disconnect(re))}L=null,K=null,m.reset();for(const q in p)delete p[q];if(e.setRenderTarget(w),f=null,u=null,d=null,n=null,y=null,me.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(v.width,v.height,!1),H!==null){const q=H.camera;q.fov=H.fov,q.zoom=H.zoom,q.updateProjectionMatrix(),H=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&Pe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&Pe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&b&&(d=new XRWebGLBinding(n,t)),d},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(q){if(n=q,n!==null){if(w=e.getRenderTarget(),n.addEventListener("select",Q),n.addEventListener("selectstart",Q),n.addEventListener("selectend",Q),n.addEventListener("squeeze",Q),n.addEventListener("squeezestart",Q),n.addEventListener("squeezeend",Q),n.addEventListener("end",W),n.addEventListener("inputsourceschange",ie),M.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(v),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Ee=null,ce=null;M.depth&&(ce=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=M.stencil?Ki:qi,Ee=M.stencil?Un:_i);const Ie={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ie),n.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new xi(u.textureWidth,u.textureHeight,{format:ci,type:jt,depthTexture:new On(u.textureWidth,u.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const Se={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,t,Se),n.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new xi(f.framebufferWidth,f.framebufferHeight,{format:ci,type:jt,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await n.requestReferenceSpace(o),me.setContext(n),me.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ie(q){for(let re=0;re<q.removed.length;re++){const Se=q.removed[re],Ee=A.indexOf(Se);Ee>=0&&(A[Ee]=null,C[Ee].disconnect(Se))}for(let re=0;re<q.added.length;re++){const Se=q.added[re];let Ee=A.indexOf(Se);if(Ee===-1){for(let Ie=0;Ie<C.length;Ie++)if(Ie>=A.length){A.push(Se),Ee=Ie;break}else if(A[Ie]===null){A[Ie]=Se,Ee=Ie;break}if(Ee===-1)break}const ce=C[Ee];ce&&ce.connect(Se)}}function k(q,re){re===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(re.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(n===null)return;let re=q.near,Se=q.far;m.texture!==null&&(m.depthNear>0&&(re=m.depthNear),m.depthFar>0&&(Se=m.depthFar)),Z.near=F.near=N.near=re,Z.far=F.far=N.far=Se,(L!==Z.near||K!==Z.far)&&(n.updateRenderState({depthNear:Z.near,depthFar:Z.far}),L=Z.near,K=Z.far),Z.layers.mask=q.layers.mask|6,N.layers.mask=Z.layers.mask&-5,F.layers.mask=Z.layers.mask&-3;const Ee=q.parent,ce=Z.cameras;k(Z,Ee);for(let Ie=0;Ie<ce.length;Ie++)k(ce[Ie],Ee);Z.projectionMatrix.copy(N.projectionMatrix),Z.projectionMatrixInverse.copy(N.projectionMatrixInverse),H===null&&q.isPerspectiveCamera&&(H={camera:q,fov:q.fov,zoom:q.zoom}),D(q,Z,Ee)};function D(q,re,Se){Se===null?q.matrix.copy(re.matrixWorld):(q.matrix.copy(Se.matrixWorld),q.matrix.invert(),q.matrix.multiply(re.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(re.projectionMatrix),q.projectionMatrixInverse.copy(re.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Fn*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(q){c=q,u!==null&&(u.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(Z)},this.getCameraTexture=function(q){return p[q]};let O=null;function ve(q,re){if(h=re.getViewerPose(l||a),g=re,h!==null){const Se=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let Ee=!1;Se.length!==Z.cameras.length&&(Z.cameras.length=0,Ee=!0);for(let be=0;be<Se.length;be++){const Ne=Se[be];let $e=null;if(f!==null)$e=f.getViewport(Ne);else{const tt=d.getViewSubImage(u,Ne);$e=tt.viewport,be===0&&(e.setRenderTargetTextures(y,tt.colorTexture,tt.depthStencilTexture),e.setRenderTarget(y))}let Re=X[be];Re===void 0&&(Re=new Qt,Re.layers.enable(be),Re.viewport=new rt,X[be]=Re),Re.matrix.fromArray(Ne.transform.matrix),Re.matrix.decompose(Re.position,Re.quaternion,Re.scale),Re.projectionMatrix.fromArray(Ne.projectionMatrix),Re.projectionMatrixInverse.copy(Re.projectionMatrix).invert(),Re.viewport.set($e.x,$e.y,$e.width,$e.height),be===0&&(Z.matrix.copy(Re.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),Ee===!0&&Z.cameras.push(Re)}const ce=n.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&b){d=i.getBinding();const be=d.getDepthInformation(Se[0]);be&&be.isValid&&be.texture&&m.init(be,n.renderState)}if(ce&&ce.includes("camera-access")&&b){e.state.unbindTexture(),d=i.getBinding();for(let be=0;be<Se.length;be++){const Ne=Se[be].camera;if(Ne){let $e=p[Ne];$e||($e=new Wc,p[Ne]=$e);const Re=d.getCameraImage(Ne);$e.sourceTexture=Re}}}}for(let Se=0;Se<C.length;Se++){const Ee=A[Se],ce=C[Se];Ee!==null&&ce!==void 0&&ce.update(Ee,re,l||a)}O&&O(q,re),re.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:re}),g=null}const me=new Jc;me.setAnimationLoop(ve),this.setAnimationLoop=function(q){O=q},this.dispose=function(){}}}const B0=new ze,oh=new Oe;oh.set(-1,0,0,0,1,0,0,0,1);function k0(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Xc(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function n(m,p,M,w,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),b(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,M,w):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Yt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Yt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=e.get(p),w=M.envMap,y=M.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(B0.makeRotationFromEuler(y)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(oh),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,M,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=w*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Yt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function b(m,p){const M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function H0(s,e,t,i){let n={},r={};function a(M,w){const y=w.program;i.uniformBlockBinding(M,y,n[M.id])}function o(M,w){let y=n[M.id];y===void 0&&(g(M),y=c(M),n[M.id]=y,M.addEventListener("dispose",m));const C=w.program;i.updateUBOMapping(M,C);const A=e.render.frame;r[M.id]!==A&&(l(M),r[M.id]=A)}function c(M){const w=s.createBuffer(),y=M.__size,C=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,w),s.bufferData(s.UNIFORM_BUFFER,y,C),s.bindBuffer(s.UNIFORM_BUFFER,null),w}function l(M){const w=n[M.id],y=M.uniforms,C=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let A=0,v=y.length;A<v;A++){const T=y[A];if(Array.isArray(T))for(let H=0,N=T.length;H<N;H++)h(T[H],A,H,C);else h(T,A,0,C)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(M,w,y,C){if(u(M,w,y,C)===!0){const A=M.__offset,v=M.value;if(Array.isArray(v)){let T=0;for(let H=0;H<v.length;H++){const N=v[H],F=b(N,!0);d(N,M.__data,T),T+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,M.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,A,M.__data)}}function d(M,w,y){typeof M=="number"||typeof M=="boolean"?w[y]=M:M.isMatrix3?(w[y]=M.elements[0],w[y+1]=M.elements[1],w[y+2]=M.elements[2],w[y+3]=0,w[y+4]=M.elements[3],w[y+5]=M.elements[4],w[y+6]=M.elements[5],w[y+7]=0,w[y+8]=M.elements[6],w[y+9]=M.elements[7],w[y+10]=M.elements[8],w[y+11]=0):ArrayBuffer.isView(M)?w.set(M.subarray(0,w.length-y),y):M.toArray(w,y)}function u(M,w,y,C){const A=M.value,v=w+"_"+y;if(Array.isArray(A)){C[v]===void 0&&(C[v]=[]);const T=C[v];let H=!1;for(let N=0;N<A.length;N++)f(A[N],T,N)===!0&&(H=!0);return H}return f(A,C,v)}function f(M,w,y){if(w[y]===void 0)return typeof M=="number"||typeof M=="boolean"?w[y]=M:ArrayBuffer.isView(M)?w[y]=M.slice():w[y]=M.clone(),!0;{const C=w[y];if(typeof M=="number"||typeof M=="boolean"){if(C!==M)return w[y]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(C.equals(M)===!1)return C.copy(M),!0}}return!1}function g(M){const w=M.uniforms;let y=0;const C=16;for(let v=0,T=w.length;v<T;v++){const H=Array.isArray(w[v])?w[v]:[w[v]];for(let N=0,F=H.length;N<F;N++){const X=H[N],Z=Array.isArray(X.value)?X.value:[X.value],L=Array.isArray(w[v])||Array.isArray(X.value);let K=y;for(let W=0,ie=Z.length;W<ie;W++){const k=Z[W],D=b(k,L),O=y%C,ve=O%D.boundary,me=O+ve;y+=ve,me!==0&&C-me<D.storage&&(y+=C-me),W===0&&(K=y),y+=D.storage}const Q=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new Q((y-K)/Float32Array.BYTES_PER_ELEMENT),X.__offset=K}}const A=y%C;return A>0&&(y+=C-A),M.__size=y,M.__cache={},this}function b(M,w){const y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=16,y.storage=48):M.isMatrix4?(y.boundary=16,y.storage=64):M.isTexture?Pe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(y.boundary=16,y.storage=M.byteLength):Pe("WebGLRenderer: Unsupported uniform value type.",M),w===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(M){const w=M.target;w.removeEventListener("dispose",m),s.deleteBuffer(n[w.id]),delete n[w.id],delete r[w.id]}function p(){for(const M in n)s.deleteBuffer(n[M]);n={},r={}}return{bind:a,update:o,dispose:p}}const V0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let gi=null;function z0(){return gi===null&&(gi=new oo(V0,16,16,cn,Si),gi.name="DFG_LUT",gi.minFilter=gt,gi.magFilter=gt,gi.wrapS=Pi,gi.wrapT=Pi,gi.generateMipmaps=!1,gi.needsUpdate=!0),gi}class G0{constructor(e={}){const{canvas:t=Sd(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=jt}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;const b=f,m=new Set([to,eo,ja]),p=new Set([jt,_i,ls,Un,Za,Ja]),M=new Uint32Array(4),w=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let C=null,A=null;const v=[],T=[];let H=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const N=this;let F=!1,X=null,Z=null,L=null,K=null;this._outputColorSpace=It;let Q=0,W=0,ie=null,k=-1,D=null;const O=new rt,ve=new rt;let me=null;const q=new Ge(0);let re=0,Se=t.width,Ee=t.height,ce=1,Ie=null,Je=null;const be=new rt(0,0,Se,Ee),Ne=new rt(0,0,Se,Ee);let $e=!1;const Re=new ds,tt=new lo;let ht=!1,ct=!1;const et=new ze,vt=new B,dt=new rt,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ft=!1;function xt(){return ie===null?ce:1}let U=i;function Vt(S,I){return t.getContext(S,I)}let at,ut,ge,wt,Le,Fe,E,x,z,ne,te,oe,fe,J,j,he,P,ee,$,de,ae,le,Ce;try{const S={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${qa}`),t.addEventListener("webglcontextlost",De,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",xe,!1),U===null){const I="webgl2";if(U=Vt(I,S),U===null)throw Vt(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}He()}catch(S){throw t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),Ue("WebGLRenderer: "+S.message),S}function He(){at=new Ym(U),at.init(),ae=new L0(U,at),ut=new Um(U,at,e,ae),ge=new D0(U,at),ut.reversedDepthBuffer&&u&&ge.buffers.depth.setReversed(!0),Z=U.createFramebuffer(),L=U.createFramebuffer(),K=U.createFramebuffer(),wt=new $m(U),Le=new v0,Fe=new I0(U,at,ge,Le,ut,ae,wt),E=new Xm(N),x=new Zu(U),le=new Lm(U,x),z=new Km(U,x,wt,le),ne=new Jm(U,z,x,le,wt),ee=new Zm(U,ut,Fe),j=new Fm(Le),te=new g0(N,E,at,ut,le,j),oe=new k0(N,Le),fe=new _0,J=new w0(at),P=new Im(N,E,ge,ne,g,c),he=new P0(N,ne,ut),Ce=new H0(U,wt,ut,ge),$=new Nm(U,at,wt),de=new qm(U,at,wt),wt.programs=te.programs,N.capabilities=ut,N.extensions=at,N.properties=Le,N.renderLists=fe,N.shadowMap=he,N.state=ge,N.info=wt}b!==jt&&(H=new jm(b,t.width,t.height,o,n,r));const se=new O0(N,U);this.xr=se,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const S=at.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=at.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(S){S!==void 0&&(ce=S,this.setSize(Se,Ee,!1))},this.getSize=function(S){return S.set(Se,Ee)},this.setSize=function(S,I,Y=!0){if(se.isPresenting){Pe("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=S,Ee=I,t.width=Math.floor(S*ce),t.height=Math.floor(I*ce),Y===!0&&(t.style.width=S+"px",t.style.height=I+"px"),H!==null&&H.setSize(t.width,t.height),this.setViewport(0,0,S,I)},this.getDrawingBufferSize=function(S){return S.set(Se*ce,Ee*ce).floor()},this.setDrawingBufferSize=function(S,I,Y){Se=S,Ee=I,ce=Y,t.width=Math.floor(S*Y),t.height=Math.floor(I*Y),this.setViewport(0,0,S,I)},this.setEffects=function(S){if(b===jt){Ue("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let I=0;I<S.length;I++)if(S[I].isOutputPass===!0){Pe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}H.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(O)},this.getViewport=function(S){return S.copy(be)},this.setViewport=function(S,I,Y,V){S.isVector4?be.set(S.x,S.y,S.z,S.w):be.set(S,I,Y,V),ge.viewport(O.copy(be).multiplyScalar(xt()).round())},this.getScissor=function(S){return S.copy(Ne)},this.setScissor=function(S,I,Y,V){S.isVector4?Ne.set(S.x,S.y,S.z,S.w):Ne.set(S,I,Y,V),ge.scissor(ve.copy(Ne).multiplyScalar(xt()).round())},this.getScissorTest=function(){return $e},this.setScissorTest=function(S){ge.setScissorTest($e=S)},this.setOpaqueSort=function(S){Ie=S},this.setTransparentSort=function(S){Je=S},this.getClearColor=function(S){return S.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(S=!0,I=!0,Y=!0){let V=0;if(S){let G=!1;if(ie!==null){const pe=ie.texture.format;G=m.has(pe)}if(G){const pe=ie.texture.type,ye=p.has(pe),ue=P.getClearColor(),Me=P.getClearAlpha(),Ae=ue.r,Be=ue.g,Ke=ue.b;ye?(M[0]=Ae,M[1]=Be,M[2]=Ke,M[3]=Me,U.clearBufferuiv(U.COLOR,0,M)):(w[0]=Ae,w[1]=Be,w[2]=Ke,w[3]=Me,U.clearBufferiv(U.COLOR,0,w))}else V|=U.COLOR_BUFFER_BIT}I&&(V|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(V|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&U.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),X=S},this.dispose=function(){t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),P.dispose(),fe.dispose(),J.dispose(),Fe.dispose(),Le.dispose(),E.dispose(),ne.dispose(),z.dispose(),le.dispose(),Ce.dispose(),te.dispose(),se.dispose(),se.removeEventListener("sessionstart",wo),se.removeEventListener("sessionend",Eo),Qi.stop()};function De(S){S.preventDefault(),rr("WebGLRenderer: Context Lost."),F=!0}function ke(){rr("WebGLRenderer: Context Restored."),F=!1;const S=wt.autoReset,I=he.enabled,Y=he.autoUpdate,V=he.needsUpdate,G=he.type;He(),wt.autoReset=S,he.enabled=I,he.autoUpdate=Y,he.needsUpdate=V,he.type=G}function xe(S){Ue("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function it(S){const I=S.target;I.removeEventListener("dispose",it),Ct(I)}function Ct(S){Fi(S),Le.remove(S)}function Fi(S){const I=Le.get(S).programs;I!==void 0&&(I.forEach(function(Y){te.releaseProgram(Y)}),S.isShaderMaterial&&te.releaseShaderCache(S))}this.renderBufferDirect=function(S,I,Y,V,G,pe){I===null&&(I=Rt);const ye=G.isMesh&&G.matrixWorld.determinantAffine()<0,ue=ph(S,I,Y,V,G);ge.setMaterial(V,ye);let Me=Y.index,Ae=1;if(V.wireframe===!0){if(Me=z.getWireframeAttribute(Y),Me===void 0)return;Ae=2}const Be=Y.drawRange,Ke=Y.attributes.position;let Te=Be.start*Ae,qe=(Be.start+Be.count)*Ae;pe!==null&&(Te=Math.max(Te,pe.start*Ae),qe=Math.min(qe,(pe.start+pe.count)*Ae)),Me!==null?(Te=Math.max(Te,0),qe=Math.min(qe,Me.count)):Ke!=null&&(Te=Math.max(Te,0),qe=Math.min(qe,Ke.count));const bt=qe-Te;if(bt<0||bt===1/0)return;le.setup(G,V,ue,Y,Me);let lt,ot=$;if(Me!==null&&(lt=x.get(Me),ot=de,ot.setIndex(lt)),G.isMesh)V.wireframe===!0?(ge.setLineWidth(V.wireframeLinewidth*xt()),ot.setMode(U.LINES)):ot.setMode(U.TRIANGLES);else if(G.isLine){let Ft=V.linewidth;Ft===void 0&&(Ft=1),ge.setLineWidth(Ft*xt()),G.isLineSegments?ot.setMode(U.LINES):G.isLineLoop?ot.setMode(U.LINE_LOOP):ot.setMode(U.LINE_STRIP)}else G.isPoints?ot.setMode(U.POINTS):G.isSprite&&ot.setMode(U.TRIANGLES);if(G.isBatchedMesh)if(at.get("WEBGL_multi_draw"))ot.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Ft=G._multiDrawStarts,we=G._multiDrawCounts,zt=G._multiDrawCount,je=Me?x.get(Me).bytesPerElement:1,ji=Le.get(V).currentProgram.getUniforms();for(let Ot=0;Ot<zt;Ot++)ji.setValue(U,"_gl_DrawID",Ot),ot.render(Ft[Ot]/je,we[Ot])}else if(G.isInstancedMesh)ot.renderInstances(Te,bt,G.count);else if(Y.isInstancedBufferGeometry){const Ft=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,we=Math.min(Y.instanceCount,Ft);ot.renderInstances(Te,bt,we)}else ot.render(Te,bt)};function To(S,I,Y,V){X!==null&&S.isNodeMaterial&&X.setObject(V,S),ht===!0&&j.setState(S,Y,!1),S.transparent===!0&&S.side===_t&&S.forceSinglePass===!1?(S.side=Yt,S.needsUpdate=!0,Gn(S,I,V),S.side=ln,S.needsUpdate=!0,Gn(S,I,V),S.side=_t):Gn(S,I,V)}this.compile=function(S,I,Y=null){Y===null&&(Y=S),X!==null&&X.renderStart(S,I,Y),A=J.get(Y),A.init(I),T.push(A),Y.traverseVisible(function(G){G.isLight&&G.layers.test(I.layers)&&(A.pushLight(G),G.castShadow&&A.pushShadow(G))}),S!==Y&&S.traverseVisible(function(G){G.isLight&&G.layers.test(I.layers)&&(A.pushLight(G),G.castShadow&&A.pushShadow(G))}),A.setupLights(),X!==null&&X.updateLights(A.state.lightsArray),ct=this.localClippingEnabled,ht=j.init(this.clippingPlanes,ct),ht===!0&&j.setGlobalState(this.clippingPlanes,I),X!==null&&he.render(A.state.shadowsArray,Y,I);const V=new Set;return S.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const pe=G.material;if(pe)if(Array.isArray(pe))for(let ye=0;ye<pe.length;ye++){const ue=pe[ye];To(ue,Y,I,G),V.add(ue)}else To(pe,Y,I,G),V.add(pe)}),A=T.pop(),X!==null&&X.renderEnd(),V},this.compileAsync=function(S,I,Y=null){const V=this.compile(S,I,Y);return new Promise(G=>{function pe(){if(V.forEach(function(ye){const Me=Le.get(ye).currentProgram;(Me===void 0||Me.isReady())&&V.delete(ye)}),V.size===0){G(S);return}setTimeout(pe,10)}at.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let gr=null;function uh(S){gr&&gr(S)}function wo(){Qi.stop()}function Eo(){Qi.start()}const Qi=new Jc;Qi.setAnimationLoop(uh),typeof self<"u"&&Qi.setContext(self),this.setAnimationLoop=function(S){gr=S,se.setAnimationLoop(S),S===null?Qi.stop():Qi.start()},se.addEventListener("sessionstart",wo),se.addEventListener("sessionend",Eo),this.render=function(S,I){if(I!==void 0&&I.isCamera!==!0){Ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;X!==null&&X.renderStart(S,I);const Y=se.enabled===!0&&se.isPresenting===!0,V=H!==null&&(ie===null||Y)&&H.begin(N,ie);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(H===null||H.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(I),I=se.getCamera()),S.isScene===!0&&S.onBeforeRender(N,S,I,ie),A=J.get(S,T.length),A.init(I),A.state.textureUnits=Fe.getTextureUnits(),T.push(A),et.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?tt.setFromArrayCamera(I):Re.setFromProjectionMatrix(et,hi,I.reversedDepth),ct=this.localClippingEnabled,ht=j.init(this.clippingPlanes,ct),C=fe.get(S,v.length),C.init(),v.push(C),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){const ye=N.xr.getDepthSensingMesh();ye!==null&&vr(ye,I,-1/0,N.sortObjects)}vr(S,I,0,N.sortObjects),C.finish(),X!==null&&X.updateLights(A.state.lightsArray),N.sortObjects===!0&&C.sort(Ie,Je),ft=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,ft&&P.addToRenderList(C,S),this.info.autoReset===!0&&this.info.reset(),ht===!0&&j.beginShadows();const G=A.state.shadowsArray;if(he.render(G,S,I),ht===!0&&j.endShadows(),(V&&H.hasRenderPass())===!1){const ye=C.opaque,ue=C.transmissive;if(A.setupLights(),I.isArrayCamera){const Me=I.cameras;if(ue.length>0)for(let Ae=0,Be=Me.length;Ae<Be;Ae++){const Ke=Me[Ae];Ro(ye,ue,S,Ke)}ft&&P.render(S);for(let Ae=0,Be=Me.length;Ae<Be;Ae++){const Ke=Me[Ae];Ao(C,S,Ke,Ke.viewport)}}else ue.length>0&&Ro(ye,ue,S,I),ft&&P.render(S),Ao(C,S,I)}ie!==null&&W===0&&(Fe.updateMultisampleRenderTarget(ie),Fe.updateRenderTargetMipmap(ie)),V&&H.end(N),S.isScene===!0&&S.onAfterRender(N,S,I),le.resetDefaultState(),k=-1,D=null,T.pop(),T.length>0?(A=T[T.length-1],Fe.setTextureUnits(A.state.textureUnits),ht===!0&&j.setGlobalState(N.clippingPlanes,A.state.camera)):A=null,v.pop(),v.length>0?C=v[v.length-1]:C=null,X!==null&&X.renderEnd()};function vr(S,I,Y,V){if(S.visible===!1)return;if(S.layers.test(I.layers)){if(S.isGroup)Y=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(I);else if(S.isLight)A.pushLight(S),S.castShadow&&A.pushShadow(S);else if(S.isSprite){const ye=I.isArrayCamera?tt:Re;if(!S.frustumCulled||S.intersectsFrustum(ye)){V&&dt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(et);const ue=ne.update(S),Me=S.material;Me.visible&&C.push(S,ue,Me,Y,dt.z,null,I)}}else if(S.isMesh||S.isLine||S.isPoints){const ye=I.isArrayCamera?tt:Re;if(!S.frustumCulled||S.intersectsFrustum(ye)){const ue=ne.update(S),Me=S.material;if(V&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),dt.copy(S.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),dt.copy(ue.boundingSphere.center)),dt.applyMatrix4(S.matrixWorld).applyMatrix4(et)),Array.isArray(Me)){const Ae=ue.groups;for(let Be=0,Ke=Ae.length;Be<Ke;Be++){const Te=Ae[Be],qe=Me[Te.materialIndex];qe&&qe.visible&&C.push(S,ue,qe,Y,dt.z,Te,I)}}else Me.visible&&C.push(S,ue,Me,Y,dt.z,null,I)}}}const pe=S.children;for(let ye=0,ue=pe.length;ye<ue;ye++)vr(pe[ye],I,Y,V)}function Ao(S,I,Y,V){const{opaque:G,transmissive:pe,transparent:ye}=S;A.setupLightsView(Y),ht===!0&&j.setGlobalState(N.clippingPlanes,Y),V&&ge.viewport(O.copy(V)),G.length>0&&vs(G,I,Y),pe.length>0&&vs(pe,I,Y),ye.length>0&&vs(ye,I,Y),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function Ro(S,I,Y,V){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[V.id]===void 0){const Te=at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[V.id]=new xi(1,1,{generateMipmaps:!0,type:Te?Si:jt,minFilter:Yi,samples:Math.max(4,ut.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ze.workingColorSpace})}const pe=A.state.transmissionRenderTarget[V.id],ye=V.viewport||O;pe.setSize(ye.z*N.transmissionResolutionScale,ye.w*N.transmissionResolutionScale);const ue=N.getRenderTarget(),Me=N.getActiveCubeFace(),Ae=N.getActiveMipmapLevel();N.setRenderTarget(pe),N.getClearColor(q),re=N.getClearAlpha(),re<1&&N.setClearColor(16777215,.5),N.clear(),ft&&P.render(Y);const Be=N.toneMapping;N.toneMapping=Ii;const Ke=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),A.setupLightsView(V),ht===!0&&j.setGlobalState(N.clippingPlanes,V),vs(S,Y,V),Fe.updateMultisampleRenderTarget(pe),Fe.updateRenderTargetMipmap(pe),at.has("WEBGL_multisampled_render_to_texture")===!1){let Te=!1;for(let qe=0,bt=I.length;qe<bt;qe++){const lt=I[qe],{object:ot,geometry:Ft,material:we,group:zt}=lt;if(we.side===_t&&ot.layers.test(V.layers)){const je=we.side;we.side=Yt,we.needsUpdate=!0,Co(ot,Y,V,Ft,we,zt),we.side=je,we.needsUpdate=!0,Te=!0}}Te===!0&&(Fe.updateMultisampleRenderTarget(pe),Fe.updateRenderTargetMipmap(pe))}N.setRenderTarget(ue,Me,Ae),N.setClearColor(q,re),Ke!==void 0&&(V.viewport=Ke),N.toneMapping=Be}function vs(S,I,Y){const V=I.isScene===!0?I.overrideMaterial:null;for(let G=0,pe=S.length;G<pe;G++){const ye=S[G],{object:ue,geometry:Me,group:Ae}=ye;let Be=ye.material;Be.allowOverride===!0&&V!==null&&(Be=V),ue.layers.test(Y.layers)&&Co(ue,I,Y,Me,Be,Ae)}}function Co(S,I,Y,V,G,pe){X!==null&&G.isNodeMaterial&&X.setObject(S,G),S.onBeforeRender(N,I,Y,V,G,pe),S.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),G.onBeforeRender(N,I,Y,V,S,pe),G.transparent===!0&&G.side===_t&&G.forceSinglePass===!1?(G.side=Yt,G.needsUpdate=!0,N.renderBufferDirect(Y,I,V,G,S,pe),G.side=ln,G.needsUpdate=!0,N.renderBufferDirect(Y,I,V,G,S,pe),G.side=_t):N.renderBufferDirect(Y,I,V,G,S,pe),S.onAfterRender(N,I,Y,V,G,pe)}function Po(S){let I=0;for(const Y of S)Y.texture!==null&&I++;return I}function Gn(S,I,Y){I.isScene!==!0&&(I=Rt);const V=Le.get(S),G=A.state.lights,pe=A.state.shadowsArray,ye=G.state.version,ue=te.getParameters(S,G.state,pe,I,Y,A.state.lightProbeGridArray),Me=te.getProgramCacheKey(ue);let Ae=V.programs;V.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?I.environment:null,V.fog=I.fog;const Be=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;V.envMap=E.get(S.envMap||V.environment,Be),V.envMapRotation=V.environment!==null&&S.envMap===null?I.environmentRotation:S.envMapRotation,Ae===void 0&&(S.addEventListener("dispose",it),Ae=new Map,V.programs=Ae,V.programVariants=new Map);let Ke=Ae.get(Me);if(Ke!==void 0){if(V.currentProgram===Ke&&V.lightsStateVersion===ye)return Io(S,ue),Ke}else ue.uniforms=te.getUniforms(S),X!==null&&S.isNodeMaterial&&X.build(S,Y,ue),S.onBeforeCompile(ue,N),Ke=te.acquireProgram(ue,Me),Ae.set(Me,Ke),V.uniforms=ue.uniforms;const Te=V.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Te.clippingPlanes=j.uniform),Io(S,ue),V.needsLights=gh(S),V.lightsStateVersion=ye,V.needsLights&&(Te.ambientLightColor.value=G.state.ambient,Te.lightProbe.value=G.state.probe,Te.sunLights.value=G.state.sun,Te.sunLightShadows.value=G.state.sunShadow,Te.directionalLights.value=G.state.directional,Te.directionalLightShadows.value=G.state.directionalShadow,Te.spotLights.value=G.state.spot,Te.spotLightShadows.value=G.state.spotShadow,Te.rectAreaLights.value=G.state.rectArea,Te.ltc_1.value=G.state.rectAreaLTC1,Te.ltc_2.value=G.state.rectAreaLTC2,Te.pointLights.value=G.state.point,Te.pointLightShadows.value=G.state.pointShadow,Te.hemisphereLights.value=G.state.hemi,Te.sunShadowMatrix.value=G.state.sunShadowMatrix,Te.sunShadowCascade.value=G.state.sunShadowCascade,Te.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Te.spotLightMatrix.value=G.state.spotLightMatrix,Te.spotLightMap.value=G.state.spotLightMap,Te.pointShadowMatrix.value=G.state.pointShadowMatrix),V.numLightProbeGrids=Po(A.state.lightProbeGridArray),V.currentProgram=Ke,V.uniformsList=null,Ke}function fh(S,I,Y,V,G){const pe=Le.get(S),ye=pe.currentProgram.id+","+V+","+G;let ue=pe.programVariants.get(ye);return ue===void 0?(ue=Gn(S,I,Y),pe.programVariants.set(ye,ue)):(pe.currentProgram=ue,pe.uniformsList=null,pe.outputColorSpace=V,pe.toneMapping=G),ue}function Do(S){if(S.uniformsList===null){const I=S.currentProgram.getUniforms();S.uniformsList=js.seqWithValue(I.seq,S.uniforms)}return S.uniformsList}function Io(S,I){const Y=Le.get(S);Y.outputColorSpace=I.outputColorSpace,Y.batching=I.batching,Y.batchingColor=I.batchingColor,Y.instancing=I.instancing,Y.instancingColor=I.instancingColor,Y.instancingMorph=I.instancingMorph,Y.skinning=I.skinning,Y.morphTargets=I.morphTargets,Y.morphNormals=I.morphNormals,Y.morphColors=I.morphColors,Y.morphTargetsCount=I.morphTargetsCount,Y.numClippingPlanes=I.numClippingPlanes,Y.numIntersection=I.numClipIntersection,Y.vertexAlphas=I.vertexAlphas,Y.vertexTangents=I.vertexTangents,Y.toneMapping=I.toneMapping}function ph(S,I,Y,V,G){I.isScene!==!0&&(I=Rt),Fe.resetTextureUnits();const pe=I.fog,ye=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?I.environment:null,ue=ie===null?N.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Ze.workingColorSpace,Me=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ae=E.get(V.envMap||ye,Me),Be=V.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Ke=!!Y.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Te=!!Y.morphAttributes.position,qe=!!Y.morphAttributes.normal,bt=!!Y.morphAttributes.color;let lt=Ii;V.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(lt=N.toneMapping);const ot=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Ft=ot!==void 0?ot.length:0,we=Le.get(V),zt=A.state.lights;if(ht===!0&&(ct===!0||S!==D)){const pt=S===D&&V.id===k;j.setState(V,S,pt)}let je=!1,ji=!1;V.version===we.__version?we.needsLights&&we.lightsStateVersion!==zt.state.version||G.isBatchedMesh&&we.batching===!1||!G.isBatchedMesh&&we.batching===!0||G.isBatchedMesh&&we.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&we.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&we.instancing===!1||!G.isInstancedMesh&&we.instancing===!0||G.isSkinnedMesh&&we.skinning===!1||!G.isSkinnedMesh&&we.skinning===!0||G.isInstancedMesh&&we.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&we.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&we.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&we.instancingMorph===!1&&G.morphTexture!==null||we.envMap!==Ae||V.fog===!0&&we.fog!==pe||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==j.numPlanes||we.numIntersection!==j.numIntersection)||we.vertexAlphas!==Be||we.vertexTangents!==Ke||we.morphTargets!==Te||we.morphNormals!==qe||we.morphColors!==bt||we.morphTargetsCount!==Ft||we.numLightProbeGrids!==Po(A.state.lightProbeGridArray)?je=!0:(we.outputColorSpace!==ue||we.toneMapping!==lt)&&(ji=!0):(je=!0,we.__version=V.version);let Ot=we.currentProgram;(je===!0||ji===!0)&&(Ot=ji===!0?fh(V,I,G,ue,lt):Gn(V,I,G),X&&V.isNodeMaterial&&X.onUpdateProgram(V,Ot,we));let xs=!1,Oi=!1,en=!1;const Qe=Ot.getUniforms(),Lt=we.uniforms;if(ge.useProgram(Ot.program)&&(xs=!0,Oi=!0,en=!0),V.id!==k&&(k=V.id,Oi=!0),xs||D!==S){ge.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Qe.setValue(U,"projectionMatrix",S.projectionMatrix),Qe.setValue(U,"viewMatrix",S.matrixWorldInverse);const Pt=Qe.map.cameraPosition;Pt!==void 0&&Pt.setValue(U,vt.setFromMatrixPosition(S.matrixWorld)),ut.logarithmicDepthBuffer&&Qe.setValue(U,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Qe.setValue(U,"isOrthographic",S.isOrthographicCamera===!0),D!==S&&(D=S,Oi=!0,en=!0)}if(we.needsLights&&(zt.state.sunShadowMap.length>0&&Qe.setValue(U,"sunShadowMap",zt.state.sunShadowMap,Fe),zt.state.directionalShadowMap.length>0&&Qe.setValue(U,"directionalShadowMap",zt.state.directionalShadowMap,Fe),zt.state.spotShadowMap.length>0&&Qe.setValue(U,"spotShadowMap",zt.state.spotShadowMap,Fe),zt.state.pointShadowMap.length>0&&Qe.setValue(U,"pointShadowMap",zt.state.pointShadowMap,Fe)),G.isSkinnedMesh){Qe.setOptional(U,G,"bindMatrix"),Qe.setOptional(U,G,"bindMatrixInverse");const pt=G.skeleton;pt&&(pt.boneTexture===null&&pt.computeBoneTexture(),Qe.setValue(U,"boneTexture",pt.boneTexture,Fe))}G.isBatchedMesh&&(Qe.setOptional(U,G,"batchingTexture"),Qe.setValue(U,"batchingTexture",G._matricesTexture,Fe),Qe.setOptional(U,G,"batchingIdTexture"),Qe.setValue(U,"batchingIdTexture",G._indirectTexture,Fe),Qe.setOptional(U,G,"batchingColorTexture"),G._colorsTexture!==null&&Qe.setValue(U,"batchingColorTexture",G._colorsTexture,Fe));const si=Y.morphAttributes;if((si.position!==void 0||si.normal!==void 0||si.color!==void 0)&&ee.update(G,Y,Ot),(Oi||we.receiveShadow!==G.receiveShadow)&&(we.receiveShadow=G.receiveShadow,Qe.setValue(U,"receiveShadow",G.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&I.environment!==null&&(Lt.envMapIntensity.value=I.environmentIntensity),Lt.dfgLUT!==void 0&&(Lt.dfgLUT.value=z0()),Oi){if(Qe.setValue(U,"toneMappingExposure",N.toneMappingExposure),we.needsLights&&mh(Lt,en),pe&&V.fog===!0&&oe.refreshFogUniforms(Lt,pe),oe.refreshMaterialUniforms(Lt,V,ce,Ee,A.state.transmissionRenderTarget[S.id]),we.needsLights&&we.numLightProbeGrids>0){const pt=y;let Pt=0;for(const bi of A.state.lightProbeGridArray)bi.texture!==null&&(pt.textures[Pt]=bi.texture,pt.min[Pt]=bi.boundingBox.min,pt.max[Pt]=bi.boundingBox.max,pt.resolution[Pt]=bi.resolution,Pt++);for(const bi in pt)pt[bi].length=Pt;Lt.probesSH.value=pt.textures,Lt.probesMin.value=pt.min,Lt.probesMax.value=pt.max,Lt.probesResolution.value=pt.resolution}js.upload(U,Do(we),Lt,Fe)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(js.upload(U,Do(we),Lt,Fe),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Qe.setValue(U,"center",G.center),Qe.setValue(U,"modelViewMatrix",G.modelViewMatrix),Qe.setValue(U,"normalMatrix",G.normalMatrix),Qe.setValue(U,"modelMatrix",G.matrixWorld),V.uniformsGroups!==void 0){const pt=V.uniformsGroups;for(let Pt=0,bi=pt.length;Pt<bi;Pt++){const No=pt[Pt];Ce.update(No,Ot),Ce.bind(No,Ot)}}return Ot}function mh(S,I){S.ambientLightColor.needsUpdate=I,S.lightProbe.needsUpdate=I,S.sunLights.needsUpdate=I,S.sunLightShadows.needsUpdate=I,S.directionalLights.needsUpdate=I,S.directionalLightShadows.needsUpdate=I,S.pointLights.needsUpdate=I,S.pointLightShadows.needsUpdate=I,S.spotLights.needsUpdate=I,S.spotLightShadows.needsUpdate=I,S.rectAreaLights.needsUpdate=I,S.hemisphereLights.needsUpdate=I}function gh(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(S,I,Y){const V=Le.get(S);V.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Le.get(S.texture).__webglTexture=I,Le.get(S.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Y,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,I){const Y=Le.get(S);Y.__webglFramebuffer=I,Y.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(S,I=0,Y=0){ie=S,Q=I,W=Y;let V=null,G=!1,pe=!1;if(S){const ue=Le.get(S);if(ue.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(U.FRAMEBUFFER,ue.__webglFramebuffer),O.copy(S.viewport),ve.copy(S.scissor),me=S.scissorTest,ge.viewport(O),ge.scissor(ve),ge.setScissorTest(me),k=-1;return}else if(ue.__webglFramebuffer===void 0)Fe.setupRenderTarget(S);else if(ue.__hasExternalTextures)Fe.rebindTextures(S,Le.get(S.texture).__webglTexture,Le.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Be=S.depthTexture;if(ue.__boundDepthTexture!==Be){if(Be!==null&&Le.has(Be)&&(S.width!==Be.image.width||S.height!==Be.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Fe.setupDepthRenderbuffer(S)}}const Me=S.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(pe=!0);const Ae=Le.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ae[I])?V=Ae[I][Y]:V=Ae[I],G=!0):S.samples>0&&Fe.useMultisampledRTT(S)===!1?V=Le.get(S).__webglMultisampledFramebuffer:Array.isArray(Ae)?V=Ae[Y]:V=Ae,O.copy(S.viewport),ve.copy(S.scissor),me=S.scissorTest}else O.copy(be).multiplyScalar(ce).floor(),ve.copy(Ne).multiplyScalar(ce).floor(),me=$e;if(Y!==0&&(V=Z),ge.bindFramebuffer(U.FRAMEBUFFER,V)&&ge.drawBuffers(S,V),ge.viewport(O),ge.scissor(ve),ge.setScissorTest(me),G){const ue=Le.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+I,ue.__webglTexture,Y)}else if(pe){const ue=I;for(let Me=0;Me<S.textures.length;Me++){const Ae=Le.get(S.textures[Me]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Me,Ae.__webglTexture,Y,ue)}}else if(S!==null&&Y!==0){const ue=Le.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ue.__webglTexture,Y)}k=-1};function Lo(S){const I=Le.get(S);return(I.__readFormat!==S.format||I.__readType!==S.type)&&(I.__readFormat=S.format,I.__readType=S.type,I.__formatReadable=ut.textureFormatReadable(S.format),I.__typeReadable=ut.textureTypeReadable(S.type)),I}this.readRenderTargetPixels=function(S,I,Y,V,G,pe,ye,ue=0){if(!(S&&S.isWebGLRenderTarget)){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Le.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ye!==void 0&&(Me=Me[ye],Array.isArray(Me)&&(Me=Me[0])),Me){ge.bindFramebuffer(U.FRAMEBUFFER,Me);try{const Ae=S.textures[ue],Be=Ae.format,Ke=Ae.type;S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ue);const Te=Lo(Ae);if(Te.__formatReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Te.__typeReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=S.width-V&&Y>=0&&Y<=S.height-G&&U.readPixels(I,Y,V,G,ae.convert(Be),ae.convert(Ke),pe)}finally{const Ae=ie!==null?Le.get(ie).__webglFramebuffer:null;ge.bindFramebuffer(U.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(S,I,Y,V,G,pe,ye,ue=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Le.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ye!==void 0&&(Me=Me[ye],Array.isArray(Me)&&(Me=Me[0])),Me)if(I>=0&&I<=S.width-V&&Y>=0&&Y<=S.height-G){ge.bindFramebuffer(U.FRAMEBUFFER,Me);const Ae=S.textures[ue],Be=Ae.format,Ke=Ae.type;S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ue);const Te=Lo(Ae);if(Te.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Te.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const qe=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,qe),U.bufferData(U.PIXEL_PACK_BUFFER,pe.byteLength,U.STREAM_READ),U.readPixels(I,Y,V,G,ae.convert(Be),ae.convert(Ke),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);const bt=ie!==null?Le.get(ie).__webglFramebuffer:null;ge.bindFramebuffer(U.FRAMEBUFFER,bt);const lt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Md(U,lt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,qe),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,pe),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(qe),U.deleteSync(lt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,I=null,Y=0){const V=Math.pow(2,-Y),G=Math.floor(S.image.width*V),pe=Math.floor(S.image.height*V),ye=I!==null?I.x:0,ue=I!==null?I.y:0;Fe.setTexture2D(S,0),U.copyTexSubImage2D(U.TEXTURE_2D,Y,0,0,ye,ue,G,pe),ge.unbindTexture()},this.copyTextureToTexture=function(S,I,Y=null,V=null,G=0,pe=0){let ye,ue,Me,Ae,Be,Ke,Te,qe,bt;const lt=S.isCompressedTexture?S.mipmaps[pe]:S.image;if(Y!==null)ye=Y.max.x-Y.min.x,ue=Y.max.y-Y.min.y,Me=Y.isBox3?Y.max.z-Y.min.z:1,Ae=Y.min.x,Be=Y.min.y,Ke=Y.isBox3?Y.min.z:0;else{const Qe=Math.pow(2,-G);ye=Math.floor(lt.width*Qe),ue=Math.floor(lt.height*Qe),S.isDataArrayTexture?Me=lt.depth:S.isData3DTexture?Me=Math.floor(lt.depth*Qe):Me=1,Ae=0,Be=0,Ke=0}V!==null?(Te=V.x,qe=V.y,bt=V.z):(Te=0,qe=0,bt=0);const ot=ae.convert(I.format),Ft=ae.convert(I.type);let we;I.isData3DTexture?(Fe.setTexture3D(I,0),we=U.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Fe.setTexture2DArray(I,0),we=U.TEXTURE_2D_ARRAY):(Fe.setTexture2D(I,0),we=U.TEXTURE_2D),ge.activeTexture(U.TEXTURE0),ge.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,I.flipY),ge.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),ge.pixelStorei(U.UNPACK_ALIGNMENT,I.unpackAlignment);const zt=ge.getParameter(U.UNPACK_ROW_LENGTH),je=ge.getParameter(U.UNPACK_IMAGE_HEIGHT),ji=ge.getParameter(U.UNPACK_SKIP_PIXELS),Ot=ge.getParameter(U.UNPACK_SKIP_ROWS),xs=ge.getParameter(U.UNPACK_SKIP_IMAGES);ge.pixelStorei(U.UNPACK_ROW_LENGTH,lt.width),ge.pixelStorei(U.UNPACK_IMAGE_HEIGHT,lt.height),ge.pixelStorei(U.UNPACK_SKIP_PIXELS,Ae),ge.pixelStorei(U.UNPACK_SKIP_ROWS,Be),ge.pixelStorei(U.UNPACK_SKIP_IMAGES,Ke);const Oi=S.isDataArrayTexture||S.isData3DTexture,en=I.isDataArrayTexture||I.isData3DTexture;if(S.isDepthTexture){const Qe=Le.get(S),Lt=Le.get(I),si=Le.get(Qe.__renderTarget),pt=Le.get(Lt.__renderTarget);ge.bindFramebuffer(U.READ_FRAMEBUFFER,si.__webglFramebuffer),ge.bindFramebuffer(U.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let Pt=0;Pt<Me;Pt++)Oi&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Le.get(S).__webglTexture,G,Ke+Pt),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Le.get(I).__webglTexture,pe,bt+Pt)),U.blitFramebuffer(Ae,Be,Ae+ye,Be+ue,Te,qe,Te+ye,qe+ue,U.DEPTH_BUFFER_BIT,U.NEAREST);ge.bindFramebuffer(U.READ_FRAMEBUFFER,null),ge.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(G!==0||S.isRenderTargetTexture||Le.has(S)){const Qe=Le.get(S),Lt=Le.get(I);ge.bindFramebuffer(U.READ_FRAMEBUFFER,L),ge.bindFramebuffer(U.DRAW_FRAMEBUFFER,K);for(let si=0;si<Me;si++)Oi?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Qe.__webglTexture,G,Ke+si):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Qe.__webglTexture,G),en?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Lt.__webglTexture,pe,bt+si):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Lt.__webglTexture,pe),G!==0?U.blitFramebuffer(Ae,Be,Ae+ye,Be+ue,Te,qe,Te+ye,qe+ue,U.COLOR_BUFFER_BIT,U.NEAREST):en?U.copyTexSubImage3D(we,pe,Te,qe,bt+si,Ae,Be,ye,ue):U.copyTexSubImage2D(we,pe,Te,qe,Ae,Be,ye,ue);ge.bindFramebuffer(U.READ_FRAMEBUFFER,null),ge.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else en?S.isDataTexture||S.isData3DTexture?U.texSubImage3D(we,pe,Te,qe,bt,ye,ue,Me,ot,Ft,lt.data):I.isCompressedArrayTexture?U.compressedTexSubImage3D(we,pe,Te,qe,bt,ye,ue,Me,ot,lt.data):U.texSubImage3D(we,pe,Te,qe,bt,ye,ue,Me,ot,Ft,lt):S.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,pe,Te,qe,ye,ue,ot,Ft,lt.data):S.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,pe,Te,qe,lt.width,lt.height,ot,lt.data):U.texSubImage2D(U.TEXTURE_2D,pe,Te,qe,ye,ue,ot,Ft,lt);ge.pixelStorei(U.UNPACK_ROW_LENGTH,zt),ge.pixelStorei(U.UNPACK_IMAGE_HEIGHT,je),ge.pixelStorei(U.UNPACK_SKIP_PIXELS,ji),ge.pixelStorei(U.UNPACK_SKIP_ROWS,Ot),ge.pixelStorei(U.UNPACK_SKIP_IMAGES,xs),pe===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&U.generateMipmap(we),ge.unbindTexture()},this.initRenderTarget=function(S){Le.get(S).__webglFramebuffer===void 0&&Fe.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Fe.setTextureCube(S,0):S.isData3DTexture?Fe.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Fe.setTexture2DArray(S,0):Fe.setTexture2D(S,0),ge.unbindTexture()},this.resetState=function(){Q=0,W=0,ie=null,ge.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}}const R={surface:"#171717",surfaceHover:"#222222",surfaceActive:"#2a2a2a",border:"rgba(255, 255, 255, 0.10)",borderStrong:"rgba(255, 255, 255, 0.22)",text:"#f5f5f5",textSecondary:"#a8a8a8",textMuted:"#8a8a8a",accent:"#f5f5f5",accentText:"#0a0a0a",star:"#e5a93c",heart:"#e5484d",online:"#4cc38a",warn:"#e5a93c",danger:"#e5484d",fontSans:'Geist, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',fontMono:'"Geist Mono", ui-monospace, SFMono-Regular, Menlo, monospace'};function Xe(s,e,t,i,n,r){const a=Math.max(0,Math.min(r,i*.5,n*.5));s.beginPath(),s.moveTo(e+a,t),s.arcTo(e+i,t,e+i,t+n,a),s.arcTo(e+i,t+n,e,t+n,a),s.arcTo(e,t+n,e,t,a),s.arcTo(e,t,e+i,t,a),s.closePath()}function ui(s,e,t){if(t<=8||!e)return"";if(s.measureText(e).width<=t)return e;const i="…";if(s.measureText(i).width>t)return"";const n=Array.from(e);let r=0,a=n.length;for(;r<a;){const o=r+a+1>>>1;s.measureText(n.slice(0,o).join("")+i).width<=t?r=o:a=o-1}return n.slice(0,r).join("")+i}function W0(s,e,t){if(t<=8||!e)return"";if(s.measureText(e).width<=t)return e;const i="…";if(s.measureText(i).width>t)return"";const n=Array.from(e);let r=0,a=n.length;for(;r<a;){const o=r+a+1>>>1;s.measureText(i+n.slice(n.length-o).join("")).width<=t?r=o:a=o-1}return i+n.slice(n.length-r).join("")}function Nt(s,e,t){const i=t.radius??14,n=e.globalAlpha;if(t.alpha!==void 0&&(e.globalAlpha=t.alpha),e.fillStyle=t.bg,Xe(e,t.x,t.y,t.w,t.h,i),e.fill(),t.alpha!==void 0&&(e.globalAlpha=n),t.border!==null&&t.border!==void 0&&(e.strokeStyle=t.border,e.lineWidth=t.lineWidth??1.5,e.stroke()),t.label!==void 0){e.fillStyle=t.fg??R.text,e.font=t.font??`600 20px ${R.fontSans}`;const r=t.textAlign??"center";e.textAlign=r,e.textBaseline="middle";const a=t.truncatePadding??20,o=t.truncate===!1?t.label:ui(e,t.label,Math.max(0,t.w-a)),c=r==="left"?t.x+(t.textOffsetX??20):r==="right"?t.x+t.w-(t.textOffsetX??20):t.x+t.w*.5+(t.textOffsetX??0),l=t.y+t.h*.5+(t.textOffsetY??0);e.fillText(o,c,l)}s.addRegion({id:t.id,x:t.x,y:t.y,w:t.w,h:t.h,kind:t.kind??"button",data:t.data})}function _o(s,e,t,i,n,r){s.save(),s.translate(e,t);const a=i*.5;s.beginPath(),s.moveTo(0,a*.72),s.bezierCurveTo(-a*1.1,a*.05,-a*1.05,-a*.9,-a*.42,-a*.85),s.bezierCurveTo(-a*.1,-a*.82,0,-a*.48,0,-a*.48),s.bezierCurveTo(0,-a*.48,a*.1,-a*.82,a*.42,-a*.85),s.bezierCurveTo(a*1.05,-a*.9,a*1.1,a*.05,0,a*.72),s.closePath(),n&&(s.fillStyle=r,s.fill()),s.strokeStyle=r,s.lineWidth=Math.max(1.5,i*.11),s.lineJoin="round",s.stroke(),s.restore()}function lh(s,e,t,i,n,r){s.save(),s.translate(e,t);const a=i*.5,o=a*.44;s.beginPath();for(let c=0;c<10;c++){const l=-Math.PI/2+c*Math.PI/5,h=c%2===0?a:o,d=Math.cos(l)*h,u=Math.sin(l)*h;c===0?s.moveTo(d,u):s.lineTo(d,u)}s.closePath(),n&&(s.fillStyle=r,s.fill()),s.strokeStyle=r,s.lineWidth=Math.max(1.4,i*.09),s.lineJoin="round",s.stroke(),s.restore()}function ch(s,e,t,i,n){s.save(),s.translate(e,t);const r=i*.46;s.beginPath(),s.moveTo(-r*.65,-r*.85),s.lineTo(r*.9,0),s.lineTo(-r*.65,r*.85),s.closePath(),s.fillStyle=n,s.fill(),s.restore()}function X0(s,e,t,i,n){s.save(),s.translate(e,t);const r=i*.24,a=i*.72,o=i*.16;s.fillStyle=n,Xe(s,-o*.5-r,-a*.5,r,a,r*.35),s.fill(),Xe(s,o*.5,-a*.5,r,a,r*.35),s.fill(),s.restore()}function Y0(s,e,t,i,n,r){s.save(),s.translate(e,t);const a=i*.45;s.strokeStyle=r,s.fillStyle=r,s.lineWidth=Math.max(1.8,i*.09),s.lineCap="round",s.lineJoin="round",s.beginPath(),s.moveTo(-a*.85,-a*.3),s.lineTo(-a*.4,-a*.3),s.lineTo(a*.1,-a*.72),s.lineTo(a*.1,a*.72),s.lineTo(-a*.4,a*.3),s.lineTo(-a*.85,a*.3),s.closePath(),s.stroke(),n?(s.beginPath(),s.moveTo(a*.38,-a*.32),s.lineTo(a*.92,a*.32),s.moveTo(a*.92,-a*.32),s.lineTo(a*.38,a*.32),s.stroke()):(s.beginPath(),s.arc(a*.22,0,a*.42,-.7,.7),s.stroke(),s.beginPath(),s.arc(a*.22,0,a*.72,-.75,.75),s.stroke()),s.restore()}function hr(s,e,t,i,n){s.save(),s.translate(e,t);const r=i*.34;s.strokeStyle=n,s.lineWidth=Math.max(1.8,i*.11),s.lineCap="round",s.beginPath(),s.moveTo(-r,-r),s.lineTo(r,r),s.moveTo(r,-r),s.lineTo(-r,r),s.stroke(),s.restore()}function K0(s,e,t,i,n,r){s.save(),s.translate(e,t);const a=n==="right"?0:n==="down"?Math.PI/2:n==="left"?Math.PI:-Math.PI/2;s.rotate(a);const o=i*.3;s.strokeStyle=r,s.lineWidth=Math.max(2,i*.11),s.lineCap="round",s.lineJoin="round",s.beginPath(),s.moveTo(-o*.45,-o),s.lineTo(o*.55,0),s.lineTo(-o*.45,o),s.stroke(),s.restore()}const q0={images:["M18 22H4a2 2 0 0 1-2-2V6","m22 13-1.296-1.296a2.41 2.41 0 0 0-3.408 0L11 18","M8 2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z","M12 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"],"folder-heart":["M11 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v1.5","M13.9 17.45c-1.2-1.2-1.14-2.8-.2-3.73a2.43 2.43 0 0 1 3.44 0l.36.34.34-.34a2.43 2.43 0 0 1 3.45-.01c.95.95 1 2.53-.2 3.74L17.5 21Z"],search:["M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z","m21 21-4.3-4.3"],"message-circle":["M7.9 20A9 9 0 1 0 4 16.1L2 22Z"],"arrow-left":["m12 19-7-7 7-7","M19 12H5"],sort:["m3 8 4-4 4 4","M7 4v16","m21 16-4 4-4-4","M17 20V4"],filter:["M3 6h18","M7 12h10","M10 18h4"],sliders:["M21 4h-7","M10 4H3","M21 12h-9","M8 12H3","M21 20h-5","M12 20H3","M14 2v4","M8 10v4","M16 18v4"],radio:["M4.9 19.1C1 15.2 1 8.8 4.9 4.9","M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5","M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z","M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5","M19.1 4.9C23 8.8 23 15.1 19.1 19"],video:["m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5","M4 6h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z"],eye:["M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0","M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"],"eye-off":["M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49","M14.084 14.158a3 3 0 0 1-4.242-4.242","M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143","m2 2 20 20"],glasses:["M6 19a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z","M18 19a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z","M14 15a2 2 0 0 0-2-2 2 2 0 0 0-2 2","M2.5 13 5 7c.7-1.3 1.4-2 3-2","M21.5 13 19 7c-.7-1.3-1.5-2-3-2"],sparkles:["M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z","M20 3v4","M22 5h-4"],"log-out":["M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4","m16 17 5-5-5-5","M21 12H9"],grip:["M5 9h14","M5 15h14"]},tc=new Map;function ic(s,e,t,i,n,r,a=1.9){let o=tc.get(e);o||(o=q0[e].map(l=>new Path2D(l)),tc.set(e,o)),s.save(),s.translate(t-n*.5,i-n*.5);const c=n/24;s.scale(c,c),s.strokeStyle=r,s.lineWidth=a,s.lineCap="round",s.lineJoin="round";for(const l of o)s.stroke(l);s.restore()}function $0(s,e,t,i,n){s.save(),s.translate(e,t);const r=i*.42;s.strokeStyle=n,s.lineWidth=Math.max(2,i*.1),s.lineJoin="round",s.lineCap="round",s.beginPath(),s.arc(0,-r*.06,r,.72*Math.PI,2.52*Math.PI),s.lineTo(-r*.85,r*.88),s.closePath(),s.stroke();const a=r*.36;s.beginPath(),s.moveTo(-a,-r*.06),s.lineTo(a,-r*.06),s.moveTo(0,-r*.06-a),s.lineTo(0,-r*.06+a),s.stroke(),s.restore()}class Ht{constructor(e){_(this,"canvas");_(this,"ctx");_(this,"texture");_(this,"geometry");_(this,"material");_(this,"mesh");_(this,"pixelWidth");_(this,"pixelHeight");_(this,"worldWidth");_(this,"worldHeight");_(this,"regions",[]);this.pixelWidth=e.pixelWidth,this.pixelHeight=e.pixelHeight,this.worldWidth=e.worldWidth,this.worldHeight=e.worldHeight,this.canvas=document.createElement("canvas"),this.canvas.width=e.pixelWidth,this.canvas.height=e.pixelHeight;const t=this.canvas.getContext("2d");if(!t)throw new Error("Failed to create 2D context for VR UI panel");this.ctx=t,this.texture=new rs(this.canvas),this.texture.colorSpace=It,this.texture.minFilter=gt,this.texture.magFilter=gt,this.texture.generateMipmaps=!1,this.geometry=new ni(e.worldWidth,e.worldHeight),this.material=new Xt({map:this.texture,transparent:!0,side:_t,depthWrite:!1,depthTest:e.depthTest??!0}),this.mesh=new Mt(this.geometry,this.material),this.mesh.name=e.name,typeof e.renderOrder=="number"&&(this.mesh.renderOrder=e.renderOrder)}beginDraw(){return this.regions.length=0,this.ctx.clearRect(0,0,this.pixelWidth,this.pixelHeight),this.ctx}addRegion(e){this.regions.push(e)}endDraw(){this.texture.needsUpdate=!0}hitTestUv(e){const t=e.x*this.pixelWidth,i=(1-e.y)*this.pixelHeight;for(let n=this.regions.length-1;n>=0;n--){const r=this.regions[n];if(t>=r.x&&t<=r.x+r.w&&i>=r.y&&i<=r.y+r.h)return{region:r,rx:r.w>0?Math.min(1,Math.max(0,(t-r.x)/r.w)):0,ry:r.h>0?Math.min(1,Math.max(0,(i-r.y)/r.h)):0,px:t,py:i}}return null}dispose(){this.regions.length=0,this.geometry.dispose(),this.material.dispose(),this.texture.dispose(),this.canvas.width=0,this.canvas.height=0}}const nc=84,Z0=6,J0=512;function on(s){s.colorSpace=It,s.minFilter=gt,s.magFilter=gt,s.generateMipmaps=!1}class Q0{constructor(){_(this,"thumbCache",new Map);_(this,"inFlightThumbs",new Map);_(this,"thumbQueue",[]);_(this,"activeThumbLoads",0);_(this,"activeGifPlayers",new Set);_(this,"hoverVideoEl",null);_(this,"hoverVideoTexture",null);_(this,"hoverVideoAssetId",null);_(this,"hoverVideoSeq",0);_(this,"hoverVideoReadyCallback",null);_(this,"disposed",!1)}getCachedAspect(e,t=0,i=0){return _h(e,t,i)}clearCaches(){var e;this.detachHoverVideo();for(const t of this.inFlightThumbs.values())t.abortCtrl.abort(),t.callbacks.clear();this.inFlightThumbs.clear(),this.thumbQueue=[];for(const t of this.thumbCache.values())t.texture.dispose(),(e=t.bitmap)==null||e.close();this.thumbCache.clear()}peekThumbnail(e){const t=this.thumbCache.get(e);return t?(this.thumbCache.delete(e),this.thumbCache.set(e,t),{texture:t.texture,aspect:t.aspect}):null}setActiveThumbKeys(e){for(const[t,i]of this.thumbCache.entries())i.pinned=e.has(t);for(const[t,i]of this.inFlightThumbs.entries())e.has(t)||(i.abortCtrl.abort(),i.callbacks.clear(),this.inFlightThumbs.delete(t));this.thumbQueue.length>0&&(this.thumbQueue=this.thumbQueue.filter(t=>e.has(t.key))),this.evictThumbsIfNeeded()}requestThumbnail(e,t,i,n){if(this.disposed||!i)return;const r=this.peekThumbnail(e);if(r){n(r.texture,r.aspect);return}const a=this.inFlightThumbs.get(e);if(a){a.callbacks.add(n);return}const o={key:e,assetId:t,fallbackUrl:i,abortCtrl:new AbortController,callbacks:new Set([n])};this.inFlightThumbs.set(e,o),this.thumbQueue.push(o),this.pumpThumbQueue()}pumpThumbQueue(){for(;!this.disposed&&this.activeThumbLoads<Z0&&this.thumbQueue.length>0;){const e=this.thumbQueue.pop();e.abortCtrl.signal.aborted||!this.inFlightThumbs.has(e.key)||(this.activeThumbLoads++,this.runThumbJob(e).finally(()=>{this.activeThumbLoads=Math.max(0,this.activeThumbLoads-1),this.pumpThumbQueue()}))}}async runThumbJob(e){var t;try{const i=await this.decodeImageToTexture(e.fallbackUrl,e.abortCtrl.signal,J0);if(this.disposed||e.abortCtrl.signal.aborted||!i){i&&(i.texture.dispose(),(t=i.bitmap)==null||t.close());return}const n=Cn(e.key,i.width,i.height);this.evictThumbsIfNeeded(1),this.thumbCache.set(e.key,{texture:i.texture,aspect:n,bitmap:i.bitmap,pinned:!0});for(const r of e.callbacks)r(i.texture,n)}catch{}finally{this.inFlightThumbs.get(e.key)===e&&this.inFlightThumbs.delete(e.key),e.callbacks.clear()}}evictThumbsIfNeeded(e=0){var t;if(!(this.thumbCache.size+e<=nc))for(const[i,n]of this.thumbCache.entries()){if(this.thumbCache.size+e<=nc)break;n.pinned||(this.thumbCache.delete(i),n.texture.dispose(),(t=n.bitmap)==null||t.close())}}async decodeImageToTexture(e,t,i){var n;if(t.aborted)return null;if(typeof createImageBitmap=="function")try{const r=await fetch(e,{signal:t});if(!r.ok||t.aborted)return(n=r.body)==null||n.cancel().catch(()=>{}),null;const a=await r.blob();if(t.aborted)return null;let o=await createImageBitmap(a,{imageOrientation:"flipY",premultiplyAlpha:"none"});if(t.aborted)return o.close(),null;const c=o.width,l=o.height;if(i&&(c>i||l>i)){const d=i/Math.max(c,l),u=Math.max(1,Math.round(c*d)),f=Math.max(1,Math.round(l*d));try{const g=await createImageBitmap(o,{resizeWidth:u,resizeHeight:f,resizeQuality:"medium"});if(o.close(),t.aborted)return g.close(),null;o=g}catch{}}const h=new Tt(o);return on(h),h.flipY=!1,h.needsUpdate=!0,{texture:h,width:c,height:l,bitmap:o}}catch{if(t.aborted)return null}return await new Promise(r=>{const a=new Image;a.crossOrigin="anonymous",a.decoding="async";const o=()=>{a.src="",r(null)};t.addEventListener("abort",o,{once:!0}),a.onload=()=>{if(t.removeEventListener("abort",o),t.aborted||a.naturalWidth<=0){r(null);return}const c=new Tt(a);on(c),c.needsUpdate=!0,r({texture:c,width:a.naturalWidth,height:a.naturalHeight})},a.onerror=()=>{t.removeEventListener("abort",o),r(null)},a.src=e})}async loadFullscreenImage(e,t,i){var a;if(this.disposed||t.aborted)return null;let n,r=null;try{if(e.mediaUrl===e.thumbUrl)n=e.mediaUrl,i(100);else{const l=Ih(e.mediaUrl,{skipImageDecode:!0});if(l)n=l.blobUrl,r=l.release,i(100);else{const h=new AbortController,d=()=>h.abort();t.addEventListener("abort",d,{once:!0}),r=()=>{t.removeEventListener("abort",d),h.abort()};try{n=(await Lh(e.mediaUrl,h.signal,i,{skipImageDecode:!0})).blobUrl}catch{if(t.aborted)return null;n=e.mediaUrl}}}if(this.disposed||t.aborted)return null;if(e.type==="gif"&&typeof globalThis.ImageDecoder=="function"){const l=await this.tryCreateAnimatedGif(n,e.id,t);if(l)return l}const o=await this.decodeImageToTexture(n,t);if(!o||this.disposed||t.aborted)return o==null||o.texture.dispose(),(a=o==null?void 0:o.bitmap)==null||a.close(),null;const c=Cn(e.id,o.width,o.height);return{texture:o.texture,aspect:c,isAnimatedGif:!1,dispose:()=>{var l;o.texture.dispose(),(l=o.bitmap)==null||l.close()}}}finally{r==null||r()}}async tryCreateAnimatedGif(e,t,i){var r,a;let n=null;try{const o=await fetch(e,{signal:i});if(!o.ok||!o.body||this.disposed||i.aborted)return(r=o.body)==null||r.cancel().catch(()=>{}),null;const c=globalThis.ImageDecoder;if(n=new c({data:o.body,type:"image/gif"}),await n.completed,this.disposed||i.aborted)return n.close(),n=null,null;const l=((a=n.tracks.selectedTrack)==null?void 0:a.frameCount)??1;if(l<=1)return n.close(),n=null,null;const h=await n.decode({frameIndex:0});if(this.disposed||i.aborted)return h.image.close(),n.close(),n=null,null;const d=h.image.displayWidth||h.image.codedWidth||512,u=h.image.displayHeight||h.image.codedHeight||512,f=document.createElement("canvas");f.width=d,f.height=u;const g=f.getContext("2d");if(!g)return h.image.close(),n.close(),n=null,null;g.drawImage(h.image,0,0,d,u);const b=Math.max(20,(h.image.duration??1e5)/1e3);h.image.close();const m=new rs(f);on(m),m.needsUpdate=!0;const p=n;n=null;const M={canvas:f,ctx:g,texture:m,decoder:p,frameIndex:0,frameCount:l,elapsedMs:0,currentDurationMs:b,consecutiveFailures:0,decoding:!1,disposed:!1};this.activeGifPlayers.add(M);const w=Cn(t,d,u);return{texture:m,aspect:w,isAnimatedGif:!0,dispose:()=>{M.disposed=!0,this.activeGifPlayers.delete(M);try{p.close()}catch{}m.dispose(),f.width=0,f.height=0}}}catch{if(n)try{n.close()}catch{}return null}}preloadAdjacentAsset(e,t){!e||e.type==="video"||e.mediaUrl!==e.thumbUrl&&Nh(e.mediaUrl,t,{skipImageDecode:!0}).catch(()=>{})}attachHoverVideo(e,t){if(this.disposed||e.type!=="video")return;if(this.hoverVideoAssetId===e.id&&this.hoverVideoTexture&&this.hoverVideoEl){if(this.hoverVideoEl.readyState>=2){const a=Cn(e.id,this.hoverVideoEl.videoWidth||e.width,this.hoverVideoEl.videoHeight||e.height);t(this.hoverVideoTexture,a)}else this.hoverVideoReadyCallback=t;return}this.detachHoverVideo(),this.hoverVideoAssetId=e.id,this.hoverVideoReadyCallback=t;const i=++this.hoverVideoSeq;if(!this.hoverVideoEl){const a=document.createElement("video");a.muted=!0,a.loop=!0,a.playsInline=!0,a.crossOrigin="anonymous",a.preload="auto",this.hoverVideoEl=a}if(!this.hoverVideoTexture){const a=new lr(this.hoverVideoEl);on(a),this.hoverVideoTexture=a}const n=this.hoverVideoEl,r=this.hoverVideoTexture;n.onloadeddata=()=>{var o;if(i!==this.hoverVideoSeq||this.disposed)return;const a=Cn(e.id,n.videoWidth||e.width,n.videoHeight||e.height);n.play().catch(()=>{}),(o=this.hoverVideoReadyCallback)==null||o.call(this,r,a)},n.src=e.mediaUrl,n.load(),n.play().catch(()=>{})}detachHoverVideo(e){e&&this.hoverVideoAssetId!==e||(this.hoverVideoSeq++,this.hoverVideoAssetId=null,this.hoverVideoReadyCallback=null,this.hoverVideoEl&&(this.hoverVideoEl.onloadeddata=null,Jr(this.hoverVideoEl)))}update(e){if(this.activeGifPlayers.size===0)return;const t=Math.min(100,e*1e3);for(const i of this.activeGifPlayers){if(i.disposed||i.decoding||(i.elapsedMs+=t,i.elapsedMs<i.currentDurationMs))continue;i.elapsedMs=0,i.decoding=!0;const n=(i.frameIndex+1)%i.frameCount;i.decoder.decode({frameIndex:n}).then(({image:r})=>{if(i.disposed){r.close();return}i.ctx.clearRect(0,0,i.canvas.width,i.canvas.height),i.ctx.drawImage(r,0,0,i.canvas.width,i.canvas.height),i.currentDurationMs=Math.max(20,(r.duration??1e5)/1e3),r.close(),i.frameIndex=n,i.consecutiveFailures=0,i.texture.needsUpdate=!0}).catch(()=>{i.disposed||(i.frameIndex=n,i.consecutiveFailures++,i.consecutiveFailures>=i.frameCount&&(i.disposed=!0,this.activeGifPlayers.delete(i)))}).finally(()=>{i.decoding=!1})}}dispose(){this.disposed=!0,this.clearCaches(),this.hoverVideoTexture&&(this.hoverVideoTexture.dispose(),this.hoverVideoTexture=null),this.hoverVideoEl=null;for(const e of this.activeGifPlayers){e.disposed=!0;try{e.decoder.close()}catch{}e.texture.dispose(),e.canvas.width=0,e.canvas.height=0}this.activeGifPlayers.clear()}}function Zt(s,e,t){const i=s.map!==null,n=e!==null;s.map=e,s.color.setHex(t),i!==n&&(s.needsUpdate=!0)}const an=72,En=1.32;function Ks(s,e,t){const i=Math.max(0,Math.min(1,(t-s)/(e-s)));return i*i*(3-2*i)}function An(s,e){let t=Math.imul(s+1,374761393)^Math.imul(e+17,668265263);return t=Math.imul(t^t>>>13,1274126177),t=(t^t>>>16)>>>0,t/4294967295*2-1}class j0{constructor(e){_(this,"root",new ei);_(this,"interactables",[]);_(this,"planeGeo",new ni(1,1));_(this,"frameInstancedGeo");_(this,"frameInstancedMat");_(this,"frameInstancedMesh");_(this,"frameInstanceColors",new Float32Array(an*4));_(this,"frameInstanceColorAttr");_(this,"promotedFrameMat");_(this,"promotedFrameMesh");_(this,"heartTexCache",new Map);_(this,"sharedGifFooterTex",null);_(this,"sharedGifFooterCanvas",null);_(this,"lastAlbumsInputRef",null);_(this,"lastLikedCountForAlbums",-1);_(this,"lastLikedCoverForAlbums",null);_(this,"lastReqMinBucketIdx",-1);_(this,"lastReqMaxBucketIdx",-1);_(this,"lastReqSpansRef",null);_(this,"lastRenderedEyeHeight",Number.NaN);_(this,"carouselIdleClean",!1);_(this,"tmpFrameMat4",new ze);_(this,"tmpFramePos",new B);_(this,"tmpFrameOffset",new B);_(this,"tmpFrameScale",new B);_(this,"textures");_(this,"options");_(this,"slots",[]);_(this,"slotByKey",new Map);_(this,"candidatePool",[]);_(this,"visibleKeys",new Set);_(this,"freeSlots",[]);_(this,"activeThumbKeys",new Set);_(this,"prevActiveThumbKeys",new Set);_(this,"orderedBuckets",[]);_(this,"mode","photos");_(this,"lastTab","all");_(this,"lastAlbumId",null);_(this,"flatAssets",[]);_(this,"timelineBuckets",[]);_(this,"loadedBuckets",{});_(this,"bucketSpans",[]);_(this,"totalVirtualPhotos",0);_(this,"albumEntries",[]);_(this,"likedSet",new Set);_(this,"ratings",{});_(this,"hasMore",!1);_(this,"loading",!1);_(this,"scrollX",0);_(this,"scrollY",0);_(this,"targetScrollX",0);_(this,"targetScrollY",0);_(this,"velX",0);_(this,"velY",0);_(this,"dimmed",!1);_(this,"dimFactor",0);_(this,"elapsedTime",0);_(this,"layoutSolverForceDirty",!0);_(this,"lastSolverScrollX",NaN);_(this,"lastSolverScrollY",NaN);_(this,"lastSolverDimFactor",NaN);_(this,"lastSolverCount",-1);_(this,"remoteDriving",!1);_(this,"suppressEmitUntil",0);_(this,"lastEmittedIdx",-999);_(this,"lastEmitAt",0);_(this,"lastRequestedBucketsSig","");_(this,"lastLoadMoreCount",-1);_(this,"pendingRemoteAnchorId",null);_(this,"pendingRemoteScrollRatio",null);_(this,"hoveredSlot",null);_(this,"hoveredHeartSlot",null);_(this,"onEmitScroll");_(this,"onRequestBuckets");_(this,"onLoadMore");_(this,"tmpLookTarget",new B);this.textures=e.textures,this.options={...e.options},this.onEmitScroll=e.onEmitScroll,this.onRequestBuckets=e.onRequestBuckets,this.onLoadMore=e.onLoadMore,this.root.name="vr-carousel-root",this.frameInstancedGeo=new ni(1,1),this.frameInstanceColorAttr=new za(this.frameInstanceColors,4),this.frameInstanceColorAttr.setUsage(vd),this.frameInstancedGeo.setAttribute("aInstanceColor",this.frameInstanceColorAttr),this.frameInstancedMat=new Zi({vertexShader:`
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
			`,transparent:!0,depthWrite:!1,side:_t}),this.frameInstancedMesh=new cu(this.frameInstancedGeo,this.frameInstancedMat,an),this.frameInstancedMesh.count=0,this.frameInstancedMesh.renderOrder=0,this.frameInstancedMesh.frustumCulled=!1,this.root.add(this.frameInstancedMesh),this.promotedFrameMat=new Xt({color:16119285,transparent:!0,opacity:.94,side:_t}),this.promotedFrameMesh=new Mt(this.planeGeo,this.promotedFrameMat),this.promotedFrameMesh.renderOrder=6,this.promotedFrameMesh.visible=!1,this.root.add(this.promotedFrameMesh);for(let t=0;t<an;t++){const i=this.createSlot(t);this.slots.push(i),this.root.add(i.group),this.candidatePool.push({slot:null,key:"",kind:"placeholder",virtualIdx:-1,asset:null,loadedFlatIndex:-1,albumEntry:null,theta:0,phi:0,solvedTheta:0,solvedPhi:0,prevVirtualIdx:-1,prevAspect:-1,prevHoverAmount:-1,halfAngW:0,halfAngH:0,cardW:0,cardH:0,rDist:0,lensWeight:0,driftX:0,driftY:0,driftZ:0})}}createSlot(e){const t=new ei;t.visible=!1;const i=new Xt({color:2236962,transparent:!0,opacity:1,side:_t}),n=new Mt(this.planeGeo,i);n.userData={vrRole:"carousel-card",slotIndex:e},t.add(n);const r=new Xt({map:null,transparent:!0,depthWrite:!1,side:_t}),a=new Mt(this.planeGeo,r);a.position.z=.006,a.visible=!1,a.userData={vrRole:"carousel-heart",slotIndex:e},t.add(a);const o=new Xt({map:null,transparent:!0,depthWrite:!1,side:_t}),c=new Mt(this.planeGeo,o);return c.position.z=.005,c.visible=!1,t.add(c),{group:t,mediaMesh:n,mediaMat:i,heartMesh:a,heartMat:r,footerMesh:c,footerMat:o,footerCanvas:null,footerCtx:null,footerTex:null,slotIndex:e,boundKey:null,boundKind:null,boundAsset:null,boundAssetIndex:-1,boundAlbum:null,boundCoverKey:"",aspect:1.33,hovered:!1,hoverAmount:0,heartHovered:!1,showingHoverVideo:!1,lastHeartSig:"",lastFooterSig:"",inActiveFov:!1}}getHeartBadgeTexture(e,t,i){const n=`${e?1:0}:${t}:${i?1:0}`,r=this.heartTexCache.get(n);if(r)return r;const a=document.createElement("canvas");a.width=96,a.height=96;const o=a.getContext("2d"),c=a.width,l=a.height;o.fillStyle=i?"rgba(34,34,34,0.92)":"rgba(10,10,10,0.72)",Xe(o,8,8,c-16,l-16,22),o.fill(),o.strokeStyle=i?"rgba(255,255,255,0.3)":"rgba(255,255,255,0.14)",o.lineWidth=2,o.stroke(),e&&t>0&&t<5?(lh(o,c*.5,l*.42,34,!0,R.star),o.fillStyle=R.star,o.font=`600 20px ${R.fontMono}`,o.textAlign="center",o.textBaseline="middle",o.fillText(`${t}`,c*.5,l*.76)):_o(o,c*.5,l*.52,40,e,e?R.heart:R.text);const h=new rs(a);return on(h),h.needsUpdate=!0,this.heartTexCache.set(n,h),h}ensureSlotFooterTexture(e){if(!e.footerCanvas||!e.footerCtx||!e.footerTex){const t=document.createElement("canvas");t.width=384,t.height=96;const i=t.getContext("2d"),n=new rs(t);on(n),e.footerCanvas=t,e.footerCtx=i,e.footerTex=n,e.footerMat.map=n,e.footerMat.needsUpdate=!0}return{canvas:e.footerCanvas,ctx:e.footerCtx,tex:e.footerTex}}getHoneycombConfig(){const e=this.options.density,t=Math.max(.45,Math.min(2.6,this.options.fovDeg/130)),i=this.mode==="albums"?2+e:2+e*1.15;let n=Math.round(i*t);n%2===0&&(n+=1);const r=Math.max(3,Math.min(15,n)),a=Math.max(3,Math.floor(an/r)),o=this.mode==="albums"||e<=1?3:e<=3?4:5,c=Math.min(a,o);return{stride:r,visibleRows:c}}getTotalItemCount(){return this.mode==="albums"?this.albumEntries.length:this.bucketSpans.length>0?this.totalVirtualPhotos:this.flatAssets.length}normalizeScrollCoords(e){const t=Math.floor(this.scrollX/e);t!==0&&(this.scrollX-=t*e,this.scrollY+=t,this.targetScrollX-=t*e,this.targetScrollY+=t)}getCurrentFocalIndex(){const{stride:e}=this.getHoneycombConfig(),t=Math.max(0,this.getTotalItemCount()-1);return Math.min(t,Math.max(0,this.scrollY*e+this.scrollX))}setScrollToLinearIndex(e,t){const{stride:i}=this.getHoneycombConfig();this.normalizeScrollCoords(i);const n=Math.max(0,this.getTotalItemCount()-1),r=Math.min(n,Math.max(0,e)),a=Math.floor(r/i),o=r-a*i;if(t){this.scrollX=o,this.scrollY=a,this.targetScrollX=o,this.targetScrollY=a,this.layoutSolverForceDirty=!0;return}let c=o,l=a,h=Math.hypot(o-this.scrollX,a-this.scrollY);for(const d of[-1,1]){const u=o+d*i,f=a-d,g=Math.hypot(u-this.scrollX,f-this.scrollY);g<h&&(h=g,c=u,l=f)}this.targetScrollX=c,this.targetScrollY=l}clampScrollBounds(){const{stride:e}=this.getHoneycombConfig();this.normalizeScrollCoords(e);const t=Math.max(0,this.getTotalItemCount()-1),i=this.scrollY*e+this.scrollX;i<0?this.setScrollToLinearIndex(0,!0):i>t&&this.setScrollToLinearIndex(t,!0);const n=this.targetScrollY*e+this.targetScrollX;n<0?this.setScrollToLinearIndex(0,!1):n>t&&this.setScrollToLinearIndex(t,!1)}findVirtualIndexByAssetId(e){return Sh(e,this.bucketSpans,this.loadedBuckets,this.flatAssets)}unbindSlot(e){e.boundKey!==null&&this.slotByKey.get(e.boundKey)===e&&this.slotByKey.delete(e.boundKey),e.showingHoverVideo&&e.boundAsset&&(e.showingHoverVideo=!1,this.textures.detachHoverVideo(e.boundAsset.id)),this.hoveredSlot===e&&(this.hoveredSlot=null),this.hoveredHeartSlot===e&&(this.hoveredHeartSlot=null),e.hovered=!1,e.heartHovered=!1,e.hoverAmount=0,e.group.visible=!1,e.inActiveFov=!1,e.boundKey=null,e.boundKind=null,e.boundAsset=null,e.boundAssetIndex=-1,e.boundAlbum=null,e.boundCoverKey="",e.lastHeartSig="",e.lastFooterSig="",Zt(e.mediaMat,null,2236962),e.heartMesh.visible=!1,e.footerMesh.visible=!1}resetBindings(){this.clearHover();for(const e of this.slots)this.unbindSlot(e);this.slotByKey.clear(),this.prevActiveThumbKeys.clear(),this.interactables.length=0,this.lastRequestedBucketsSig="",this.lastLoadMoreCount=-1,this.layoutSolverForceDirty=!0}setOptions(e){const t=this.getCurrentFocalIndex(),i=e.density!==this.options.density||e.fovDeg!==this.options.fovDeg;this.options={...e},this.layoutSolverForceDirty=!0,i?this.setScrollToLinearIndex(t,!0):this.clampScrollBounds()}setDimmed(e){this.dimmed!==e&&(this.carouselIdleClean=!1),this.dimmed=e,e&&this.clearHover()}updateSnapshot(e){var o,c;const t=e.activeTab==="albums"&&!e.activeAlbumId?"albums":"photos",i=t!==this.mode,n=i||e.activeTab!==this.lastTab||e.activeAlbumId!==this.lastAlbumId,r=this.likedSet!==e.likedSet||this.ratings!==e.ratings;if((n||r)&&(this.carouselIdleClean=!1),this.mode=t,this.lastTab=e.activeTab,this.lastAlbumId=e.activeAlbumId,this.likedSet=e.likedSet,this.ratings=e.ratings,t==="albums"){if(e.albums!==this.lastAlbumsInputRef||e.likedCount!==this.lastLikedCountForAlbums||e.likedCoverAsset!==this.lastLikedCoverForAlbums){this.lastAlbumsInputRef=e.albums,this.lastLikedCountForAlbums=e.likedCount,this.lastLikedCoverForAlbums=e.likedCoverAsset;const l=[];if(e.likedCount>0){const h=((o=e.likedCoverAsset)==null?void 0:o.thumbUrl)??null,d=((c=e.likedCoverAsset)==null?void 0:c.id)??void 0,u=Mh(e.likedCount,h,d??null);l.push({album:u,coverAssetId:d,coverUrl:h,thumbKey:h?d||`alb-cover:${u.id}:${h}`:null})}for(const h of e.albums){const d=h.coverAssetId??void 0;l.push({album:h,coverAssetId:d,coverUrl:h.coverUrl,thumbKey:h.coverUrl?d||`alb-cover:${h.id}:${h.coverUrl}`:null})}this.albumEntries=l,this.carouselIdleClean=!1}this.hasMore=!1,this.loading=e.loadingAlbums}else{const l=e.activeTab==="search",h=e.activeAlbumId===bh;if(!l&&!h&&e.timelineBuckets.length>0){if(e.timelineBuckets!==this.timelineBuckets||e.loadedBuckets!==this.loadedBuckets||i){this.timelineBuckets=e.timelineBuckets,this.loadedBuckets=e.loadedBuckets;const u=yh(e.timelineBuckets,e.loadedBuckets);this.bucketSpans=u.spans,this.totalVirtualPhotos=u.totalVirtual}this.flatAssets=[],this.hasMore=!1,this.loading=e.loadingAssets}else this.timelineBuckets=[],this.loadedBuckets={},this.bucketSpans=[],this.totalVirtualPhotos=0,this.flatAssets=l?e.searchResults:e.assets,this.hasMore=l?e.searchHasMore:e.hasMore,this.loading=l?e.loadingSearch:e.loadingAssets}n&&(this.clearHover(),this.velX=0,this.velY=0,this.lastRequestedBucketsSig="",this.lastLoadMoreCount=-1,this.pendingRemoteAnchorId=null,this.pendingRemoteScrollRatio=null,this.layoutSolverForceDirty=!0),this.clampScrollBounds();const a=Math.max(0,this.getTotalItemCount()-1);if(this.pendingRemoteAnchorId){const l=this.findVirtualIndexByAssetId(this.pendingRemoteAnchorId);l>=0&&(this.setScrollToLinearIndex(l,!0),this.pendingRemoteAnchorId=null,this.pendingRemoteScrollRatio=null)}else this.pendingRemoteScrollRatio!==null&&a>0&&(this.setScrollToLinearIndex(this.pendingRemoteScrollRatio*a,!0),this.pendingRemoteScrollRatio=null);if(t==="albums")for(const l of this.albumEntries){const h=this.slotByKey.get(`album:${l.album.id}`);!h||!h.group.visible||(h.boundAlbum=l.album,this.updateSlotFooterBadge(h))}else if(r||n)for(const l of this.slots)l.group.visible&&l.boundKind==="photo"&&l.boundAsset&&(this.updateSlotHeartBadge(l),this.updateSlotFooterBadge(l))}applyRemoteScroll(e,t){this.suppressEmitUntil=performance.now()+260,this.velX=0,this.velY=0;const i=Math.max(0,this.getTotalItemCount()-1);if(this.mode==="albums"){const r=Math.min(i,Math.max(0,(e.scrollRatio||0)*i));this.setScrollToLinearIndex(r,t),this.remoteDriving=!t;return}if(e.anchorAssetId){const r=this.findVirtualIndexByAssetId(e.anchorAssetId);if(r>=0){this.setScrollToLinearIndex(r,t),this.remoteDriving=!t,this.pendingRemoteAnchorId=null,this.pendingRemoteScrollRatio=null;return}this.pendingRemoteAnchorId=e.anchorAssetId}else this.pendingRemoteAnchorId=null;const n=Math.min(1,Math.max(0,e.scrollRatio||0));if(i<=0){this.pendingRemoteScrollRatio=n;return}this.setScrollToLinearIndex(n*i,t),this.remoteDriving=!t}scrollBy(e,t=0,i=0,n=0){if(this.dimmed)return;const r=Math.max(0,this.getTotalItemCount()-1);if(r<=0)return;this.carouselIdleClean=!1;const{stride:a}=this.getHoneycombConfig();this.remoteDriving=!1,this.pendingRemoteAnchorId=null,this.pendingRemoteScrollRatio=null;const o=this.scrollY*a+this.scrollX;let c=this.scrollX+e,l=this.scrollY+t;const h=l*a+c;if(h<0){if(o<=0&&h<=o){this.velX=0,this.velY=0;return}const d=o>0?o/Math.max(1e-5,o-h):0;c=this.scrollX+e*d,l=this.scrollY+t*d,this.velX=0,this.velY=0}else if(h>r){if(o>=r&&h>=o){this.velX=0,this.velY=0;return}const d=o<r?(r-o)/Math.max(1e-5,h-o):0;c=this.scrollX+e*d,l=this.scrollY+t*d,this.velX=0,this.velY=0}else i!==0&&(this.velX=i),n!==0&&(this.velY=n);this.scrollX=c,this.scrollY=l,this.targetScrollX=c,this.targetScrollY=l,this.normalizeScrollCoords(a),this.maybeEmitScroll()}scrollToAssetIfNeeded(e){const t=this.slotByKey.get(`asset:${e}`);if(t&&t.group.visible&&t.inActiveFov)return;const i=this.findVirtualIndexByAssetId(e);if(i<0)return;const{stride:n,visibleRows:r}=this.getHoneycombConfig(),a=this.getCurrentFocalIndex(),o=Math.max(1,Math.floor(n*Math.max(1,r-1)*.35)),c=i>a?Math.max(a,i-o):Math.min(a,i+o);Math.abs(c-a)<.5||(this.setScrollToLinearIndex(c,!1),this.remoteDriving=!0,this.suppressEmitUntil=performance.now()+120)}resolveHit(e){var r,a;if(!e||this.dimmed)return null;const t=(r=e.userData)==null?void 0:r.vrRole,i=(a=e.userData)==null?void 0:a.slotIndex;if(typeof i!="number")return null;const n=this.slots[i];if(!n||!n.group.visible)return null;if(t==="carousel-heart"&&n.boundKind==="photo"&&n.boundAsset)return{kind:"photo-heart",asset:n.boundAsset,index:n.boundAssetIndex,slotMesh:n.heartMesh};if(t==="carousel-card"){if(n.boundKind==="photo"&&n.boundAsset)return{kind:"photo",asset:n.boundAsset,index:n.boundAssetIndex,slotMesh:n.mediaMesh};if(n.boundKind==="album"&&n.boundAlbum)return{kind:"album",album:n.boundAlbum,slotMesh:n.mediaMesh}}return null}setHoveredObject(e){var r,a;const t=this.resolveHit(e),i=t&&typeof((r=e==null?void 0:e.userData)==null?void 0:r.slotIndex)=="number"?this.slots[e.userData.slotIndex]:null,n=(t==null?void 0:t.kind)==="photo-heart"?i:null;if(this.hoveredHeartSlot!==n){const o=this.hoveredHeartSlot;this.hoveredHeartSlot=n,o&&(o.heartHovered=!1,this.updateSlotHeartBadge(o)),n&&(n.heartHovered=!0,this.updateSlotHeartBadge(n))}if(this.hoveredSlot!==i){this.carouselIdleClean=!1;const o=this.hoveredSlot;if(this.hoveredSlot=i,o){if(o.hovered=!1,o.showingHoverVideo&&o.boundAsset){o.showingHoverVideo=!1,this.textures.detachHoverVideo(o.boundAsset.id);const c=this.textures.peekThumbnail(o.boundAsset.id);Zt(o.mediaMat,(c==null?void 0:c.texture)??null,c?16777215:2236962)}this.updateSlotHeartBadge(o)}if(i&&(i.hovered=!0,this.updateSlotHeartBadge(i),!this.dimmed&&i.boundKind==="photo"&&((a=i.boundAsset)==null?void 0:a.type)==="video")){const c=i.boundAsset;this.textures.attachHoverVideo(c,(l,h)=>{var d;this.hoveredSlot!==i||((d=i.boundAsset)==null?void 0:d.id)!==c.id||this.dimmed||(i.showingHoverVideo=!0,i.aspect=h,this.carouselIdleClean=!1,Zt(i.mediaMat,l,16777215))})}}}clearHover(){this.setHoveredObject(null)}getCardWorldPosition(e,t=.5,i=.5,n=new B){const r=this.slotByKey.get(e);if(!r||!r.group.visible)return null;const a=(t-.5)*r.mediaMesh.scale.x,o=(.5-i)*r.mediaMesh.scale.y;return n.set(a,o,.04),r.group.localToWorld(n),n}updateSlotHeartBadge(e){if(e.boundKind!=="photo"||!e.boundAsset){e.heartMesh.visible=!1;return}const t=e.boundAsset.id,i=dc(t,this.ratings,this.likedSet),n=i>0||this.likedSet.has(t),r=n||e.hovered||e.heartHovered;if(e.heartMesh.visible=r,!r)return;const a=`${n?1:0}:${i}:${e.heartHovered?1:0}`;a!==e.lastHeartSig&&(e.lastHeartSig=a,Zt(e.heartMat,this.getHeartBadgeTexture(n,i,e.heartHovered),16777215))}updateSlotFooterBadge(e){var t,i;if(e.boundKind==="album"&&e.boundAlbum){const n=e.boundAlbum,r=`alb:${n.id}:${n.name}:${n.assetCount}`;if(e.footerMesh.visible=!0,r===e.lastFooterSig)return;e.lastFooterSig=r;const{canvas:a,ctx:o,tex:c}=this.ensureSlotFooterTexture(e),l=a.width,h=a.height;o.clearRect(0,0,l,h);const d=o.createLinearGradient(0,0,0,h);d.addColorStop(0,"rgba(10,10,10,0)"),d.addColorStop(.35,"rgba(10,10,10,0.72)"),d.addColorStop(1,"rgba(10,10,10,0.94)"),o.fillStyle=d,o.fillRect(0,0,l,h),o.fillStyle=R.text,o.font=`600 26px ${R.fontSans}`,o.textAlign="left",o.textBaseline="middle",o.fillText(ui(o,n.name,l-36),18,h*.46),o.fillStyle=R.textSecondary,o.font=`500 20px ${R.fontMono}`,o.fillText(Th(n.assetCount),18,h*.78),c.needsUpdate=!0;return}if(e.boundKind==="photo"&&((t=e.boundAsset)==null?void 0:t.type)==="video"){const n=Qr(e.boundAsset.duration||0,"round"),r=`vid:${n}`;if(e.footerMesh.visible=!0,r===e.lastFooterSig)return;e.lastFooterSig=r;const{canvas:a,ctx:o,tex:c}=this.ensureSlotFooterTexture(e),l=a.width,h=a.height;o.clearRect(0,0,l,h);const d=148,u=44,f=l-d-14,g=h-u-14;o.fillStyle="rgba(10,10,10,0.78)",Xe(o,f,g,d,u,12),o.fill(),o.strokeStyle="rgba(255,255,255,0.16)",o.lineWidth=2,o.stroke(),ch(o,f+26,g+u*.5,20,R.text),o.fillStyle=R.text,o.font=`500 21px ${R.fontMono}`,o.textAlign="left",o.textBaseline="middle",o.fillText(n,f+46,g+u*.52),c.needsUpdate=!0;return}if(e.boundKind==="photo"&&((i=e.boundAsset)==null?void 0:i.type)==="gif"){if(e.footerMesh.visible=!0,e.lastFooterSig==="gif"&&e.footerMat.map===this.sharedGifFooterTex)return;if(e.lastFooterSig="gif",!this.sharedGifFooterTex){const r=document.createElement("canvas");r.width=384,r.height=96;const a=r.getContext("2d"),o=78,c=40,l=r.width-o-14,h=r.height-c-14;a.fillStyle="rgba(10,10,10,0.78)",Xe(a,l,h,o,c,11),a.fill(),a.strokeStyle="rgba(255,255,255,0.16)",a.lineWidth=2,a.stroke(),a.fillStyle=R.text,a.font=`600 20px ${R.fontMono}`,a.textAlign="center",a.textBaseline="middle",a.fillText("GIF",l+o*.5,h+c*.52);const d=new rs(r);d.colorSpace=It,d.generateMipmaps=!1,d.minFilter=gt,d.needsUpdate=!0,this.sharedGifFooterCanvas=r,this.sharedGifFooterTex=d}Zt(e.footerMat,this.sharedGifFooterTex,16777215);return}e.footerMesh.visible=!1}bindAlbumToSlot(e,t,i){const n=t.thumbKey??"",r=e.boundKey!==i,a=e.boundCoverKey!==n;if(e.boundKey=i,e.boundKind="album",e.boundAsset=null,e.boundAssetIndex=-1,e.boundAlbum=t.album,e.boundCoverKey=n,r&&(e.showingHoverVideo=!1,e.aspect=1.2,e.lastHeartSig="",e.lastFooterSig=""),r||a)if(t.coverUrl&&t.thumbKey){const o=this.textures.peekThumbnail(t.thumbKey);if(o)e.aspect=Math.max(.75,Math.min(1.6,o.aspect)),Zt(e.mediaMat,o.texture,16777215);else{Zt(e.mediaMat,null,2039583);const c=i,l=n;this.textures.requestThumbnail(t.thumbKey,t.coverAssetId,t.coverUrl,(h,d)=>{e.boundKey!==c||e.boundCoverKey!==l||(e.aspect=Math.max(.75,Math.min(1.6,d)),this.carouselIdleClean=!1,Zt(e.mediaMat,h,16777215))})}}else Zt(e.mediaMat,null,2039583);this.updateSlotHeartBadge(e),this.updateSlotFooterBadge(e)}bindPhotoToSlot(e,t,i,n){const r=e.boundKey!==n,a=e.boundAsset!==t;if(e.boundKey=n,e.boundKind="photo",e.boundAsset=t,e.boundAssetIndex=i,e.boundAlbum=null,e.boundCoverKey="",r){e.showingHoverVideo=!1,e.aspect=this.textures.getCachedAspect(t.id,t.width,t.height),e.lastHeartSig="",e.lastFooterSig="";const o=this.textures.peekThumbnail(t.id);if(o)e.aspect=o.aspect,Zt(e.mediaMat,o.texture,16777215);else{Zt(e.mediaMat,null,1973790);const c=n;this.textures.requestThumbnail(t.id,t.id,t.thumbUrl,(l,h)=>{e.boundKey!==c||e.showingHoverVideo||(e.aspect=h,this.carouselIdleClean=!1,Zt(e.mediaMat,l,16777215))})}this.updateSlotHeartBadge(e),this.updateSlotFooterBadge(e)}else a&&(this.updateSlotHeartBadge(e),this.updateSlotFooterBadge(e))}bindPlaceholderToSlot(e,t){e.boundKey!==t&&(e.boundKey=t,e.boundKind="placeholder",e.boundAsset=null,e.boundAssetIndex=-1,e.boundAlbum=null,e.boundCoverKey="",e.showingHoverVideo=!1,e.aspect=1.33,e.lastHeartSig="",e.lastFooterSig="",Zt(e.mediaMat,null,1842204),e.heartMesh.visible=!1,e.footerMesh.visible=!1)}maybeEmitScroll(){var c;const e=performance.now();if(e<this.suppressEmitUntil)return;const t=this.getCurrentFocalIndex();if(Math.abs(t-this.lastEmittedIdx)<.08&&e-this.lastEmitAt<120||e-this.lastEmitAt<40)return;this.lastEmitAt=e,this.lastEmittedIdx=t;const i=Math.max(0,this.getTotalItemCount()-1),n=i>0?Math.min(1,Math.max(0,t/i)):0,r=Math.round(n*1e4);if(this.mode==="albums"){this.onEmitScroll("albums",r,n,null,.35);return}const a=Math.round(t),o=wh(a,this.bucketSpans,this.loadedBuckets,this.flatAssets);this.onEmitScroll("photos",r,n,((c=o.asset)==null?void 0:c.id)??null,.35)}activeThumbKeysChanged(){if(this.activeThumbKeys.size!==this.prevActiveThumbKeys.size)return!0;for(const e of this.activeThumbKeys)if(!this.prevActiveThumbKeys.has(e))return!0;return!1}update(e,t=1.55){const i=Math.min(.05,Math.max(.001,e));this.elapsedTime+=i;const n=this.dimmed?1:0,r=this.dimFactor;this.dimFactor+=(n-this.dimFactor)*Math.min(1,i*9),Math.abs(n-this.dimFactor)<1e-4&&(this.dimFactor=n);const{stride:a,visibleRows:o}=this.getHoneycombConfig(),c=this.scrollX,l=this.scrollY;if(this.remoteDriving){const k=this.targetScrollX-this.scrollX,D=this.targetScrollY-this.scrollY;if(Math.sqrt(k*k+D*D)<.005)this.scrollX=this.targetScrollX,this.scrollY=this.targetScrollY,this.remoteDriving=!1,this.normalizeScrollCoords(a);else{const O=Math.min(1,i*9.5);this.scrollX+=k*O,this.scrollY+=D*O,this.normalizeScrollCoords(a)}}else if(Math.abs(this.velX)>.008||Math.abs(this.velY)>.008){this.scrollBy(this.velX*i,this.velY*i);const k=Math.pow(.05,i);this.velX*=k,this.velY*=k}const h=Math.abs(t-this.lastRenderedEyeHeight)>1e-4;if(this.carouselIdleClean&&!this.layoutSolverForceDirty&&this.options.floatSpeed===0&&!h&&this.scrollX===c&&this.scrollY===l&&this.dimFactor===r&&!this.remoteDriving&&Math.abs(this.velX)<=.008&&Math.abs(this.velY)<=.008)return;this.lastRenderedEyeHeight=t;const d=this.getTotalItemCount(),u=Math.round(this.scrollX),f=Math.round(this.scrollY),g=Math.floor(a/2),b=-Math.floor((o-1)/2),m=b+o-1;this.visibleKeys.clear(),this.activeThumbKeys.clear();const p=this.options.fovDeg*Math.PI/180,M=p*.5,w=Math.min(1.12,Math.max(.55,M*.72)),y=(this.mode==="albums"?.5:.4)*this.options.cardScale,C=this.options.radius+this.dimFactor*.65,A=t+this.options.heightOffset,v=1-this.dimFactor*.78,T=this.elapsedTime*this.options.floatSpeed;let H=p/Math.max(3,a)*this.options.spread,N=w*2/Math.max(2.5,o)*this.options.spread;if(!this.options.allowOverlap){const k=Math.max(1.25,C-.35),D=y*1.42*(1+(this.options.focalBoost-1)*.65),O=y*(1+(this.options.focalBoost-1)*.65);H=Math.max(H,D/k*1.12),N=Math.max(N,O/k*1.15)}let F=0,X=0,Z=1/0,L=-1;for(let k=b;k<=m;k++){const D=f+k;for(let O=-g;O<=g&&!(F>=an);O++){const ve=u+O,me=D*a+ve;if(me<0||me>=d)continue;me>X&&(X=me);const q=(ve+D&1)!==0?.48:0,re=(me>>1&1)!==0?.14:-.14,Se=ve-this.scrollX+re,Ee=D-this.scrollY+q,ce=this.options.allowOverlap?.25:.11,Ie=An(me,1)*H*ce,Je=An(me,2)*N*ce;let be=Se*H+Ie,Ne=-Ee*N+Je;if(Math.abs(be)>M*1.08||Math.abs(Ne)>w*1.12)continue;const $e=Ne*1.15,Re=Math.sqrt(be*be+$e*$e),tt=Math.min(1.32,Math.max(.65,M*.85)),ht=Ks(tt,0,Re);if(Re>.08&&Re<tt){const xt=Math.sin(Re/tt*Math.PI)*.09*(this.options.focalBoost-1);be+=be/Re*xt,Ne+=Ne/Re*xt*.85}Ne=Math.max(-En,Math.min(En,Ne));let ct,et,vt=null,dt=-1,Rt=null;if(this.mode==="albums")Rt=this.albumEntries[me],ct=`album:${Rt.album.id}`,et="album",Rt.thumbKey&&this.activeThumbKeys.add(Rt.thumbKey);else{if(this.bucketSpans.length>0){const xt=Eh(this.bucketSpans,me),U=xt<this.bucketSpans.length?this.bucketSpans[xt]:void 0;if(U&&me>=U.start&&me<U.end){xt<Z&&(Z=xt),xt>L&&(L=xt);const Vt=this.loadedBuckets[U.bucket];if(Vt){const at=me-U.start;vt=Vt[at]??null,dt=vt?U.loadedFlatStart+at:-1}}}else vt=this.flatAssets[me]??null,dt=vt?me:-1;vt?(ct=`asset:${vt.id}`,et="photo",this.activeThumbKeys.add(vt.id)):(ct=`ph:${me}`,et="placeholder")}if(this.visibleKeys.has(ct))continue;this.visibleKeys.add(ct);const ft=this.candidatePool[F++];ft.slot=this.slotByKey.get(ct)??null,ft.key=ct,ft.kind=et,ft.virtualIdx=me,ft.asset=vt,ft.loadedFlatIndex=dt,ft.albumEntry=Rt,ft.theta=be,ft.phi=Ne,ft.lensWeight=ht}}this.freeSlots.length=0;for(let k=0;k<an;k++){const D=this.slots[k];D.boundKey!==null&&!this.visibleKeys.has(D.boundKey)&&this.unbindSlot(D),D.boundKey===null&&this.freeSlots.push(D)}let K=this.layoutSolverForceDirty||this.scrollX!==this.lastSolverScrollX||this.scrollY!==this.lastSolverScrollY||Math.abs(this.dimFactor-this.lastSolverDimFactor)>1e-4||F!==this.lastSolverCount,Q=!1;for(let k=0;k<F;k++){const D=this.candidatePool[k];let O=D.slot;if(!O){if(O=this.freeSlots.pop()??null,!O)continue;D.slot=O,this.slotByKey.set(D.key,O),K=!0}D.kind==="album"&&D.albumEntry?this.bindAlbumToSlot(O,D.albumEntry,D.key):D.kind==="photo"&&D.asset?this.bindPhotoToSlot(O,D.asset,D.loadedFlatIndex,D.key):this.bindPlaceholderToSlot(O,D.key);const ve=O.hovered&&!this.dimmed?1:0;O.hoverAmount+=(ve-O.hoverAmount)*Math.min(1,i*13),O.hoverAmount<.002&&ve===0&&(O.hoverAmount=0),O.hoverAmount>.998&&ve===1&&(O.hoverAmount=1),O.hoverAmount!==ve&&(Q=!0),(D.virtualIdx!==D.prevVirtualIdx||Math.abs(O.aspect-D.prevAspect)>1e-4||Math.abs(O.hoverAmount-D.prevHoverAmount)>1e-4)&&(K=!0);const me=An(D.virtualIdx,3)*(this.options.allowOverlap?.42:.16),q=1+An(D.virtualIdx,4)*(this.options.allowOverlap?.1:.05),re=D.phi*1.15,Se=Math.sqrt(D.theta*D.theta+re*re),ce=(.68+.32*Ks(M*1.1,.3,Se))*(1+(this.options.focalBoost-1)*D.lensWeight),Ie=1+.14*O.hoverAmount,Je=Math.max(.45,Math.min(2.4,O.aspect)),be=y*ce*Ie*(1+(q-1)*(1-D.lensWeight*.7))*(Je>1.7?1.7/Je:1),Ne=be*Je,$e=this.options.allowOverlap?1:.45,Re=this.options.floatSpeed>0?(1-D.lensWeight*.55)*$e:0,tt=An(D.virtualIdx,5)*Math.PI*2,ht=An(D.virtualIdx,6)*Math.PI*2;D.driftX=Math.sin(T*.72+tt)*.042*Re,D.driftY=Math.cos(T*1.05+ht)*.05*Re,D.driftZ=Math.sin(T*.58+tt*1.3+ht)*.042*Re;const ct=me*(1-D.lensWeight*.75),et=D.lensWeight*.38+O.hoverAmount*.42;D.rDist=Math.max(1.1,C+ct-et);const vt=Math.max(1.2,C+ct-D.lensWeight*.38),dt=Math.max(.25,Math.cos(D.phi));D.halfAngW=Ne*.53/(vt*dt),D.halfAngH=be*.54/vt,D.cardW=Ne,D.cardH=be}if(!this.options.allowOverlap&&F>1)if(K){for(let D=0;D<4;D++){let O=!1;for(let ve=0;ve<F;ve++){const me=this.candidatePool[ve];for(let q=ve+1;q<F;q++){const re=this.candidatePool[q],Se=re.theta-me.theta,Ee=re.phi-me.phi,ce=me.halfAngW+re.halfAngW+.014,Ie=me.halfAngH+re.halfAngH+.014,Je=ce-Math.abs(Se),be=Ie-Math.abs(Ee);if(Je>0&&be>0)if(O=!0,Je<be){const Ne=Je*.52*(Se>=0?1:-1);me.theta-=Ne,re.theta+=Ne}else{const Ne=be*.52*(Ee>=0?1:-1);me.phi=Math.max(-En,Math.min(En,me.phi-Ne)),re.phi=Math.max(-En,Math.min(En,re.phi+Ne))}}}if(!O)break}for(let D=0;D<F;D++){const O=this.candidatePool[D];O.solvedTheta=O.theta,O.solvedPhi=O.phi,O.prevVirtualIdx=O.virtualIdx,O.prevAspect=O.slot?O.slot.aspect:-1,O.prevHoverAmount=O.slot?O.slot.hoverAmount:-1}}else for(let k=0;k<F;k++){const D=this.candidatePool[k];D.theta=D.solvedTheta,D.phi=D.solvedPhi}else if(K)for(let k=0;k<F;k++){const D=this.candidatePool[k];D.solvedTheta=D.theta,D.solvedPhi=D.phi,D.prevVirtualIdx=D.virtualIdx,D.prevAspect=D.slot?D.slot.aspect:-1,D.prevHoverAmount=D.slot?D.slot.hoverAmount:-1}this.layoutSolverForceDirty=!1,this.lastSolverScrollX=this.scrollX,this.lastSolverScrollY=this.scrollY,this.lastSolverDimFactor=this.dimFactor,this.lastSolverCount=F,this.interactables.length=0;let W=0,ie=!1;for(let k=0;k<F;k++){const D=this.candidatePool[k],O=D.slot;if(!O)continue;const ve=Ks(M*1.08,M*.84,Math.abs(D.theta))*Ks(w*1.12,w*.84,Math.abs(D.phi)),me=v*Math.max(O.hoverAmount,ve);if(me<=.01){O.group.visible=!1,O.inActiveFov=!1;continue}O.group.visible=!0;const q=Math.cos(D.phi),re=Math.sin(D.theta)*q*D.rDist+D.driftX,Se=A+Math.sin(D.phi)*D.rDist+D.driftY,Ee=-Math.cos(D.theta)*q*D.rDist+D.driftZ;O.group.position.set(re,Se,Ee),O.group.rotation.set(D.phi,-D.theta,0,"YXZ"),O.mediaMesh.scale.set(D.cardW,D.cardH,1);const ce=.012+.018*O.hoverAmount,Ie=D.cardW+ce,Je=D.cardH+ce,be=O.hoverAmount>.08;O.mediaMesh.renderOrder=be?7:1,O.heartMesh.renderOrder=be?8:2,O.footerMesh.renderOrder=be?8:2,O.inActiveFov=Math.abs(D.theta)<=M*.9&&Math.abs(D.phi)<=w*.9;const Ne=me>.985,$e=me>.92;if(O.mediaMat.opacity=me,O.mediaMat.transparent=!Ne,O.mediaMat.depthWrite=$e,this.tmpFrameOffset.set(0,0,-.004).applyQuaternion(O.group.quaternion),this.tmpFramePos.set(re+this.tmpFrameOffset.x,Se+this.tmpFrameOffset.y,Ee+this.tmpFrameOffset.z),be&&!ie)ie=!0,this.promotedFrameMesh.visible=!0,this.promotedFrameMesh.position.copy(this.tmpFramePos),this.promotedFrameMesh.quaternion.copy(O.group.quaternion),this.promotedFrameMesh.scale.set(Ie,Je,1),this.promotedFrameMat.opacity=me*.92,this.promotedFrameMat.depthWrite=$e,this.promotedFrameMat.color.setHex(O.hoverAmount>.25?16119285:D.lensWeight>.65?3355443:1579032);else if(W<an){this.tmpFrameScale.set(Ie,Je,1),this.tmpFrameMat4.compose(this.tmpFramePos,O.group.quaternion,this.tmpFrameScale),this.frameInstancedMesh.setMatrixAt(W,this.tmpFrameMat4);const Re=O.hoverAmount>.25?.913:D.lensWeight>.65?.033:.009,tt=W*4;this.frameInstanceColors[tt]=Re,this.frameInstanceColors[tt+1]=Re,this.frameInstanceColors[tt+2]=Re,this.frameInstanceColors[tt+3]=me*.92,W++}if(this.interactables.push(O.mediaMesh),O.heartMesh.visible){const Re=Math.max(.085,Math.min(.145,D.cardH*.23));O.heartMesh.scale.set(Re,Re,1),O.heartMesh.position.set(D.cardW*.5-Re*.62,D.cardH*.5-Re*.62,.008),O.heartMat.opacity=me,this.interactables.push(O.heartMesh)}if(O.footerMesh.visible){const Re=Math.max(.08,D.cardH*.25);O.footerMesh.scale.set(D.cardW,Re,1),O.footerMesh.position.set(0,-D.cardH*.5+Re*.5,.006),O.footerMat.opacity=me}}if(this.frameInstancedMesh.count=W,this.frameInstancedMesh.visible=W>0,W>0&&(this.frameInstancedMesh.instanceMatrix.needsUpdate=!0,this.frameInstanceColorAttr.needsUpdate=!0),ie||(this.promotedFrameMesh.visible=!1),this.carouselIdleClean=!Q&&this.dimFactor===n&&!this.remoteDriving&&Math.abs(this.velX)<=.008&&Math.abs(this.velY)<=.008,this.activeThumbKeysChanged()){this.textures.setActiveThumbKeys(this.activeThumbKeys);const k=this.prevActiveThumbKeys;this.prevActiveThumbKeys=this.activeThumbKeys,this.activeThumbKeys=k}if(this.mode==="photos"&&this.bucketSpans.length>0&&L>=Z){const k=Math.max(0,Z-1),D=Math.min(this.bucketSpans.length-1,L+1);if(k!==this.lastReqMinBucketIdx||D!==this.lastReqMaxBucketIdx||this.bucketSpans!==this.lastReqSpansRef){this.lastReqMinBucketIdx=k,this.lastReqMaxBucketIdx=D,this.lastReqSpansRef=this.bucketSpans,this.orderedBuckets.length=0;for(let O=k;O<=D;O++)this.orderedBuckets.push(this.bucketSpans[O].bucket);this.orderedBuckets.length>0&&this.onRequestBuckets([...this.orderedBuckets])}}this.mode==="photos"&&this.bucketSpans.length===0&&this.hasMore&&!this.loading&&d>0&&X>=d-a*2&&this.lastLoadMoreCount!==d&&(this.lastLoadMoreCount=d,this.onLoadMore())}dispose(){var e;this.clearHover(),this.slotByKey.clear(),this.interactables.length=0;for(const t of this.slots)t.mediaMat.dispose(),t.heartMat.dispose(),t.footerMat.dispose(),(e=t.footerTex)==null||e.dispose(),t.footerCanvas&&(t.footerCanvas.width=0,t.footerCanvas.height=0,t.footerCanvas=null,t.footerCtx=null,t.footerTex=null);for(const t of this.heartTexCache.values()){const i=t.image;t.dispose(),i&&typeof i.width=="number"&&(i.width=0,i.height=0)}this.heartTexCache.clear(),this.sharedGifFooterTex&&(this.sharedGifFooterTex.dispose(),this.sharedGifFooterTex=null),this.sharedGifFooterCanvas&&(this.sharedGifFooterCanvas.width=0,this.sharedGifFooterCanvas.height=0,this.sharedGifFooterCanvas=null),this.frameInstancedMesh.dispose(),this.frameInstancedGeo.dispose(),this.frameInstancedMat.dispose(),this.promotedFrameMat.dispose(),this.planeGeo.dispose(),this.slots=[]}}const hh="gallery-party:vr-options:v2",Jt={fovDeg:{min:70,max:360,step:10},density:{min:1,max:5,step:1},radius:{min:1.8,max:5,step:.1},heightOffset:{min:-1.2,max:1.2,step:.05},spread:{min:.6,max:1.8,step:.05},cardScale:{min:.6,max:1.8,step:.05},focalBoost:{min:1,max:2,step:.05},floatSpeed:{min:0,max:2,step:.1}},mt={density:3,fovDeg:130,radius:2.9,heightOffset:0,spread:1,cardScale:1,focalBoost:1.4,floatSpeed:.55,allowOverlap:!1,freeMove:!1,environment:"obsidian"};function zn(s){const e=Math.sin(s),t=Math.cos(s);return{fx:-e,fz:-t,rx:t,rz:-e}}function Gi(s,e,t,i){return Number.isFinite(s)?Math.min(t,Math.max(e,s)):i}function dr(s){const e=s??{},t=Jt,i=Gi(e.fovDeg??mt.fovDeg,t.fovDeg.min,t.fovDeg.max,mt.fovDeg);return{density:Math.round(Gi(e.density??mt.density,t.density.min,t.density.max,mt.density)),fovDeg:Math.round(i/t.fovDeg.step)*t.fovDeg.step,radius:Gi(e.radius??mt.radius,t.radius.min,t.radius.max,mt.radius),heightOffset:Gi(e.heightOffset??mt.heightOffset,t.heightOffset.min,t.heightOffset.max,mt.heightOffset),spread:Gi(e.spread??mt.spread,t.spread.min,t.spread.max,mt.spread),cardScale:Gi(e.cardScale??mt.cardScale,t.cardScale.min,t.cardScale.max,mt.cardScale),focalBoost:Gi(e.focalBoost??mt.focalBoost,t.focalBoost.min,t.focalBoost.max,mt.focalBoost),floatSpeed:Gi(e.floatSpeed??mt.floatSpeed,t.floatSpeed.min,t.floatSpeed.max,mt.floatSpeed),allowOverlap:typeof e.allowOverlap=="boolean"?e.allowOverlap:mt.allowOverlap,freeMove:typeof e.freeMove=="boolean"?e.freeMove:mt.freeMove,environment:e.environment==="passthrough"||e.environment==="obsidian"?e.environment:mt.environment}}function ev(){if(typeof window>"u")return{...mt};try{const s=window.localStorage.getItem(hh);return s?dr(JSON.parse(s)):{...mt}}catch{return{...mt}}}function Ka(s){if(!(typeof window>"u"))try{window.localStorage.setItem(hh,JSON.stringify(dr(s)))}catch{}}function tv(s="obsidian"){const e={...mt,environment:s};return Ka(e),e}const iv=2.05,sc=1.38,Rn=400,nv=320;class sv{constructor(e){_(this,"root",new ei);_(this,"interactables",[]);_(this,"textures");_(this,"callbacks");_(this,"videoSync");_(this,"frameMesh");_(this,"frameMat");_(this,"mediaMesh");_(this,"mediaMat");_(this,"topBarPanel");_(this,"controlsPanel");_(this,"prevPanel");_(this,"nextPanel");_(this,"spinnerPanel");_(this,"heartPopPanel");_(this,"currentAsset",null);_(this,"currentIndex",0);_(this,"totalCount",1);_(this,"rating",0);_(this,"muted",!0);_(this,"aspect",1.33);_(this,"openProgress",0);_(this,"userRepositioned",!1);_(this,"fullResAbort",null);_(this,"fullResHandle",null);_(this,"fullResLoading",!1);_(this,"fullResLoadStartedAt",0);_(this,"fullResProgress",null);_(this,"lastSpinnerPct",null);_(this,"adjAbort",null);_(this,"lastPreloadedPrevId",null);_(this,"lastPreloadedNextId",null);_(this,"videoEl",null);_(this,"videoTex",null);_(this,"videoAbort",null);_(this,"videoPaused",!1);_(this,"videoCurrentTime",0);_(this,"videoDuration",0);_(this,"videoBufferedPct",0);_(this,"videoBuffering",!1);_(this,"pendingVideoTapTimer",null);_(this,"zoom",{scale:1,offsetX:0,offsetY:0});_(this,"panningMedia",!1);_(this,"panStartQuad",new We);_(this,"panStartOffset",{x:0,y:0});_(this,"lastZoomEmitAt",0);_(this,"tmpLocalHit",new B);_(this,"hoveredControlId",null);_(this,"hoveredTopId",null);_(this,"hoveredPrev",!1);_(this,"hoveredNext",!1);_(this,"controlsDirty",!0);_(this,"topBarDirty",!0);_(this,"navDirty",!0);_(this,"lastControlsDrawAt",0);_(this,"heartPopTimer",0);_(this,"heartPopUv",new We(.5,.5));_(this,"mediaW",1.6);_(this,"mediaH",1.1);_(this,"indeterminateSpinnerDrawn",!1);this.textures=e.textures,this.callbacks=e.callbacks,this.root.name="vr-fullscreen-stage",this.root.visible=!1,this.videoSync=new Uh({onSync:t=>this.callbacks.onVideoSync(t),onStateChange:t=>{this.videoCurrentTime=t.currentTime,this.videoDuration=t.duration,this.videoPaused=t.paused,this.videoBuffering=t.buffering,this.videoBufferedPct=t.bufferedPct,this.controlsDirty=!0},onMetadata:(t,i)=>{var n;((n=this.currentAsset)==null?void 0:n.id)===i&&t.videoWidth>0&&t.videoHeight>0&&(this.aspect=Cn(i,t.videoWidth,t.videoHeight),this.updateStageLayout())}}),this.frameMat=new Xt({color:1118481,transparent:!0,opacity:.94,side:_t}),this.frameMesh=new Mt(new ni(1,1),this.frameMat),this.frameMesh.position.z=-.008,this.root.add(this.frameMesh),this.mediaMat=new Xt({color:1710618,transparent:!0,opacity:1,side:_t}),this.mediaMesh=new Mt(new ni(1,1),this.mediaMat),this.mediaMesh.name="vr-fullscreen-media",this.mediaMesh.userData={vrRole:"fs-media",vrGrabbableId:"fullscreen",vrDoubleClickable:!0},this.root.add(this.mediaMesh),this.topBarPanel=new Ht({pixelWidth:960,pixelHeight:96,worldWidth:1.5,worldHeight:.15,name:"vr-fullscreen-topbar",renderOrder:20,depthTest:!1}),this.topBarPanel.mesh.userData={vrRole:"fs-topbar",vrGrabbableId:"fullscreen"},this.root.add(this.topBarPanel.mesh),this.controlsPanel=new Ht({pixelWidth:1024,pixelHeight:200,worldWidth:1.6,worldHeight:.3125,name:"vr-fullscreen-controls",renderOrder:20,depthTest:!1}),this.controlsPanel.mesh.userData={vrRole:"fs-controls",vrGrabbableId:"fullscreen"},this.root.add(this.controlsPanel.mesh),this.prevPanel=new Ht({pixelWidth:112,pixelHeight:112,worldWidth:.17,worldHeight:.17,name:"vr-fullscreen-prev",renderOrder:20,depthTest:!1}),this.prevPanel.mesh.userData={vrRole:"fs-prev"},this.root.add(this.prevPanel.mesh),this.nextPanel=new Ht({pixelWidth:112,pixelHeight:112,worldWidth:.17,worldHeight:.17,name:"vr-fullscreen-next",renderOrder:20,depthTest:!1}),this.nextPanel.mesh.userData={vrRole:"fs-next"},this.root.add(this.nextPanel.mesh),this.spinnerPanel=new Ht({pixelWidth:160,pixelHeight:160,worldWidth:.24,worldHeight:.24,name:"vr-fullscreen-spinner",renderOrder:22,depthTest:!1}),this.spinnerPanel.mesh.position.z=.025,this.spinnerPanel.mesh.visible=!1,this.root.add(this.spinnerPanel.mesh),this.heartPopPanel=new Ht({pixelWidth:192,pixelHeight:192,worldWidth:.28,worldHeight:.28,name:"vr-fullscreen-heartpop",renderOrder:24,depthTest:!1}),this.heartPopPanel.mesh.visible=!1,this.drawHeartPop(),this.root.add(this.heartPopPanel.mesh),this.interactables.push(this.mediaMesh,this.topBarPanel.mesh,this.controlsPanel.mesh,this.prevPanel.mesh,this.nextPanel.mesh)}drawHeartPop(){const e=this.heartPopPanel.beginDraw();_o(e,96,100,118,!0,R.heart),this.heartPopPanel.endDraw()}clearPendingVideoTap(){this.pendingVideoTapTimer!==null&&(clearTimeout(this.pendingVideoTapTimer),this.pendingVideoTapTimer=null)}isActive(){return!!this.currentAsset}getCurrentAsset(){return this.currentAsset}markRepositioned(){this.userRepositioned=!0}positionInFrontOfViewer(e,t,i=!1){if(this.userRepositioned&&!i)return;this.userRepositioned=!1;const n=1.65,{fx:r,fz:a}=zn(t);this.root.position.set(e.x+r*n,e.y-.04,e.z+a*n),this.root.rotation.set(0,t,0),this.root.scale.setScalar(1)}getMediaWorldPosition(e,t,i=new B){if(!this.currentAsset||!this.root.visible)return null;const n=(e-.5)*this.mediaW,r=(.5-t)*this.mediaH;return i.set(n,r,.045),this.root.localToWorld(i),i}getMediaQuadCoords(e){return this.mediaMesh.worldToLocal(this.tmpLocalHit.copy(e.point)),{qx:Math.max(0,Math.min(1,this.tmpLocalHit.x+.5)),qy:Math.max(0,Math.min(1,this.tmpLocalHit.y+.5))}}updateSnapshot(e,t,i){var l,h,d;const n=e.selectedAsset,r=((l=this.currentAsset)==null?void 0:l.id)??null,a=(n==null?void 0:n.id)??null,o=this.currentIndex!==e.selectedIndex||this.totalCount!==e.totalDisplayed;this.currentIndex=Math.max(0,e.selectedIndex),this.totalCount=Math.max(1,e.totalDisplayed);const c=n?dc(n.id,e.ratings,e.likedSet):0;if(c!==this.rating&&(this.rating=c,this.controlsDirty=!0),e.videoMuted!==this.muted&&(this.muted=e.videoMuted,this.videoEl&&(this.videoEl.muted=this.muted),this.controlsDirty=!0),!this.panningMedia&&(Math.abs(e.syncedZoom.scale-this.zoom.scale)>.005||Math.abs(e.syncedZoom.offsetX-this.zoom.offsetX)>.002||Math.abs(e.syncedZoom.offsetY-this.zoom.offsetY)>.002)&&(this.zoom={...e.syncedZoom},this.applyZoomToMediaUvs(),this.controlsDirty=!0),r!==a){if(this.currentAsset=n,!n){this.teardownActiveMedia(!0),this.root.visible=!1,this.openProgress=0,this.userRepositioned=!1;return}r||(this.openProgress=0,this.userRepositioned=!1,this.positionInFrontOfViewer(t,i,!0)),this.root.visible=!0,this.loadMediaForAsset(n),this.topBarDirty=!0,this.controlsDirty=!0,this.navDirty=!0}else o&&(this.topBarDirty=!0,this.navDirty=!0);if(n){const u=((h=e.prevAsset)==null?void 0:h.id)??null,f=((d=e.nextAsset)==null?void 0:d.id)??null;(u!==this.lastPreloadedPrevId||f!==this.lastPreloadedNextId)&&(this.lastPreloadedPrevId=u,this.lastPreloadedNextId=f,this.preloadAdjacent(e.prevAsset,e.nextAsset))}e.remoteSyncedVideo&&n&&n.type==="video"&&e.remoteSyncedVideo.assetId===n.id&&this.videoSync.applyRemoteState(e.remoteSyncedVideo)}teardownActiveMedia(e=!0){var t,i,n;this.clearPendingVideoTap(),(t=this.fullResAbort)==null||t.abort(),this.fullResAbort=null,(i=this.fullResHandle)==null||i.dispose(),this.fullResHandle=null,this.fullResLoading=!1,this.fullResProgress=null,this.lastSpinnerPct=null,e&&((n=this.adjAbort)==null||n.abort(),this.adjAbort=null,this.lastPreloadedPrevId=null,this.lastPreloadedNextId=null),this.teardownVideo(),this.mediaMat.map=null,this.mediaMat.needsUpdate=!0,this.spinnerPanel.mesh.visible=!1}teardownVideo(){var e;(e=this.videoAbort)==null||e.abort(),this.videoAbort=null,this.videoSync.detach(!0),this.videoBuffering=!1,this.videoCurrentTime=0,this.videoDuration=0,this.videoBufferedPct=0,this.videoPaused=!1,this.videoTex&&(this.videoTex.dispose(),this.videoTex=null)}loadMediaForAsset(e){const t=this.adjAbort;this.adjAbort=null,this.lastPreloadedPrevId=null,this.lastPreloadedNextId=null,this.teardownActiveMedia(!1),this.zoom={scale:1,offsetX:0,offsetY:0},this.applyZoomToMediaUvs(),this.aspect=this.textures.getCachedAspect(e.id,e.width,e.height),this.updateStageLayout();const i=this.textures.peekThumbnail(e.id);if(i?(this.aspect=i.aspect,this.mediaMat.map=i.texture,this.mediaMat.color.setHex(16777215),this.mediaMat.needsUpdate=!0,this.updateStageLayout()):(this.mediaMat.map=null,this.mediaMat.color.setHex(1776411),this.mediaMat.needsUpdate=!0),e.type==="video"){t==null||t.abort(),this.startVideoPlayback(e);return}const n=new AbortController;this.fullResAbort=n,this.fullResLoading=!0,this.fullResLoadStartedAt=performance.now(),this.fullResProgress=null,this.lastSpinnerPct=null,this.spinnerPanel.mesh.visible=!1;const r=this.textures.loadFullscreenImage(e,n.signal,a=>{n.signal.aborted||this.fullResAbort!==n||!this.fullResLoading||(this.fullResProgress=a!==null?Math.min(99,a):null)});t==null||t.abort(),r.then(a=>{if(n.signal.aborted||this.fullResAbort!==n){a==null||a.dispose();return}a&&(this.fullResHandle=a,this.aspect=a.aspect,this.mediaMat.map=a.texture,this.mediaMat.color.setHex(16777215),this.mediaMat.needsUpdate=!0,this.applyZoomToMediaUvs(),this.updateStageLayout())}).catch(()=>{}).finally(()=>{this.fullResAbort===n&&(this.fullResAbort=null,this.fullResLoading=!1,this.fullResProgress=null,this.lastSpinnerPct=null,this.spinnerPanel.mesh.visible=!1)})}startVideoPlayback(e){const t=new AbortController;if(this.videoAbort=t,this.lastSpinnerPct=null,!this.videoEl){const a=document.createElement("video");a.playsInline=!0,a.loop=!0,a.crossOrigin="anonymous",a.preload="auto",this.videoEl=a}const i=this.videoEl;i.muted=this.muted;const n=new lr(i);on(n),this.videoTex=n;const r=()=>{var a;t.signal.aborted||((a=this.currentAsset)==null?void 0:a.id)!==e.id||this.videoTex!==n||i.readyState<2||(i.removeEventListener("loadeddata",r),i.removeEventListener("canplay",r),this.mediaMat.map=n,this.mediaMat.color.setHex(16777215),this.mediaMat.needsUpdate=!0,this.applyZoomToMediaUvs())};i.addEventListener("loadeddata",r,{signal:t.signal}),i.addEventListener("canplay",r,{signal:t.signal}),this.videoSync.attach(i,e.id,e.duration||0),i.src=e.mediaUrl,i.load(),this.videoSync.requestAutoplay()}preloadAdjacent(e,t){var n;(n=this.adjAbort)==null||n.abort();const i=new AbortController;this.adjAbort=i,this.textures.preloadAdjacentAsset(e,i.signal),this.textures.preloadAdjacentAsset(t,i.signal)}updateStageLayout(){const e=Math.max(.4,Math.min(2.6,this.aspect));let t=iv,i=t/e;i>sc&&(i=sc,t=i*e),this.mediaW=t,this.mediaH=i,this.mediaMesh.scale.set(t,i,1),this.frameMesh.scale.set(t+.04,i+.04,1),this.topBarPanel.mesh.position.set(0,i*.5+.115,.01),this.controlsPanel.mesh.position.set(0,-i*.5-.19,.012),this.prevPanel.mesh.position.set(-t*.5-.15,0,.012),this.nextPanel.mesh.position.set(t*.5+.15,0,.012)}applyZoomToMediaUvs(){const e=this.mediaMesh.geometry.getAttribute("uv");if(!e)return;const t=Math.max(1,Math.min(5,this.zoom.scale)),i=1/t,n=(1-i)*.5,r=Math.max(-n,Math.min(n,this.zoom.offsetX/(t*Rn))),a=Math.max(-n,Math.min(n,this.zoom.offsetY/(t*Rn))),o=Math.max(0,Math.min(1-i,(1-i)*.5-r)),c=Math.max(0,Math.min(1-i,(1-i)*.5+a)),l=o+i,h=c+i;e.setXY(0,o,h),e.setXY(1,l,h),e.setXY(2,o,c),e.setXY(3,l,c),e.needsUpdate=!0}adjustZoom(e){this.currentAsset&&this.setZoom(this.zoom.scale+e)}setZoom(e){const t=Math.max(1,Math.min(5,Math.round(e*20)/20));if(t<=1.01)this.zoom={scale:1,offsetX:0,offsetY:0};else{const i=(t-1)*Rn*.5;this.zoom={scale:t,offsetX:Math.max(-i,Math.min(i,this.zoom.offsetX)),offsetY:Math.max(-i,Math.min(i,this.zoom.offsetY))}}this.applyZoomToMediaUvs(),this.controlsDirty=!0,this.callbacks.onZoomChange({...this.zoom})}isTriggerGrabHit(e){if(e.object===this.topBarPanel.mesh){if(!e.uv)return!0;const t=this.topBarPanel.hitTestUv(e.uv);return(t==null?void 0:t.region.id)!=="close"}return!1}handleHover(e){var o,c,l;const t=(o=e==null?void 0:e.object.userData)==null?void 0:o.vrRole;let i=null,n=null,r=!1,a=!1;t==="fs-controls"&&(e!=null&&e.uv)?i=((c=this.controlsPanel.hitTestUv(e.uv))==null?void 0:c.region.id)??null:t==="fs-topbar"&&(e!=null&&e.uv)?n=((l=this.topBarPanel.hitTestUv(e.uv))==null?void 0:l.region.id)??null:t==="fs-prev"?r=!0:t==="fs-next"&&(a=!0),i!==this.hoveredControlId&&(this.hoveredControlId=i,this.controlsDirty=!0),n!==this.hoveredTopId&&(this.hoveredTopId=n,this.topBarDirty=!0),(r!==this.hoveredPrev||a!==this.hoveredNext)&&(this.hoveredPrev=r,this.hoveredNext=a,this.navDirty=!0)}handlePointerDown(e){var i;if(!e||!this.currentAsset)return!1;const t=(i=e.object.userData)==null?void 0:i.vrRole;if(t==="fs-controls"&&e.uv){const n=this.controlsPanel.hitTestUv(e.uv);if((n==null?void 0:n.region.id)==="seekbar"&&this.currentAsset.type==="video"){const r=this.getEffectiveVideoDuration();return r>0&&this.videoSync.previewSeek(n.rx*r),!0}return!!n}if(t==="fs-media"&&this.zoom.scale>1.02){const n=this.getMediaQuadCoords(e);return this.panningMedia=!0,this.panStartQuad.set(n.qx,n.qy),this.panStartOffset={x:this.zoom.offsetX,y:this.zoom.offsetY},!0}return t==="fs-topbar"||t==="fs-prev"||t==="fs-next"}handlePointerMove(e){if(this.videoSync.isCurrentlySeeking()&&(e==null?void 0:e.object)===this.controlsPanel.mesh&&e.uv){const t=this.controlsPanel.hitTestUv(e.uv);if((t==null?void 0:t.region.id)==="seekbar"){const i=this.getEffectiveVideoDuration();i>0&&this.videoSync.previewSeek(t.rx*i)}return}if(this.panningMedia&&(e==null?void 0:e.object)===this.mediaMesh){const t=this.getMediaQuadCoords(e),i=t.qx-this.panStartQuad.x,n=t.qy-this.panStartQuad.y,r=(this.zoom.scale-1)*Rn*.5;this.zoom={scale:this.zoom.scale,offsetX:Math.max(-r,Math.min(r,this.panStartOffset.x+i*Rn)),offsetY:Math.max(-r,Math.min(r,this.panStartOffset.y-n*Rn))},this.applyZoomToMediaUvs();const a=performance.now();a-this.lastZoomEmitAt>45&&(this.lastZoomEmitAt=a,this.callbacks.onZoomChange({...this.zoom}))}}handlePointerUp(e){if(this.videoSync.isCurrentlySeeking()){let t=this.videoCurrentTime;if((e==null?void 0:e.object)===this.controlsPanel.mesh&&e.uv){const i=this.controlsPanel.hitTestUv(e.uv);if((i==null?void 0:i.region.id)==="seekbar"){const n=this.getEffectiveVideoDuration();n>0&&(t=i.rx*n)}}this.videoSync.setSeeking(!1),this.videoSync.seekTo(t,!0)}this.panningMedia&&(this.panningMedia=!1,this.callbacks.onZoomChange({...this.zoom}))}handleClick(e){var i;if(!this.currentAsset)return!1;if(!e)return this.callbacks.onCloseFullscreen(),!0;const t=(i=e.object.userData)==null?void 0:i.vrRole;if(t==="fs-prev")return this.currentIndex>0&&this.callbacks.onPrevFullscreen(),!0;if(t==="fs-next")return this.currentIndex<this.totalCount-1&&this.callbacks.onNextFullscreen(),!0;if(t==="fs-topbar"&&e.uv){const n=this.topBarPanel.hitTestUv(e.uv);return(n==null?void 0:n.region.id)==="close"&&this.callbacks.onCloseFullscreen(),!0}if(t==="fs-controls"&&e.uv){const n=this.controlsPanel.hitTestUv(e.uv);if(!n)return!0;const r=n.region.id;if(r.startsWith("star:")){const a=Number.parseInt(r.slice(5),10),o=a===this.rating?0:a,c=o>0?jr(`media:${this.currentAsset.id}`,{x:50,y:50,rx:.5,ry:.5}):void 0;return this.callbacks.onSetRating(this.currentAsset,o,c),o>0&&this.triggerHeartPop(.5,.5),!0}return r==="playpause"?(this.clearPendingVideoTap(),this.videoSync.togglePlay(),!0):r==="mute"?(this.callbacks.onToggleMute(),!0):r==="seekbar"?!0:r==="zoom-out"?(this.setZoom(this.zoom.scale-.5),!0):r==="zoom-reset"?(this.setZoom(1),!0):(r==="zoom-in"&&this.setZoom(this.zoom.scale+.5),!0)}if(t==="fs-media"){if(this.currentAsset.type==="video"){this.clearPendingVideoTap();const n=this.currentAsset.id;this.pendingVideoTapTimer=setTimeout(()=>{var r;this.pendingVideoTapTimer=null,((r=this.currentAsset)==null?void 0:r.id)===n&&this.currentAsset.type==="video"&&this.videoSync.togglePlay()},nv)}return!0}return!1}handleDoubleClick(e){if(!this.currentAsset||(e==null?void 0:e.object)!==this.mediaMesh)return!1;this.clearPendingVideoTap();const t=this.getMediaQuadCoords(e),i=t.qx,n=1-t.qy,r=jr(`media:${this.currentAsset.id}`,{x:i*100,y:n*100,rx:i,ry:n});return this.callbacks.onSetRating(this.currentAsset,5,r),this.triggerHeartPop(i,n),!0}getEffectiveVideoDuration(){if(this.videoDuration>0)return this.videoDuration;const e=this.videoEl;return e&&Number.isFinite(e.duration)&&e.duration>0?e.duration:0}triggerHeartPop(e,t){this.heartPopUv.set(e,t),this.heartPopTimer=.72,this.heartPopPanel.mesh.visible=!0}redrawTopBar(){if(!this.currentAsset)return;const e=this.topBarPanel.beginDraw(),t=this.topBarPanel.pixelWidth,i=this.topBarPanel.pixelHeight;e.fillStyle="rgba(10, 10, 10, 0.88)",Xe(e,4,4,t-8,i-8,22),e.fill(),e.strokeStyle=R.border,e.lineWidth=2,e.stroke(),e.fillStyle="rgba(255,255,255,0.22)",Xe(e,t*.5-38,12,76,6,3),e.fill(),e.fillStyle=R.textMuted,e.font=`500 22px ${R.fontMono}`,e.textAlign="left",e.textBaseline="middle";const n=`${this.currentIndex+1} / ${this.totalCount}`;e.fillText(n,28,i*.56);const r=e.measureText(n).width;e.fillStyle=R.text,e.font=`500 24px ${R.fontSans}`,e.fillText(ui(e,this.currentAsset.fileName,t-r-150),44+r,i*.56);const a=t-78,o=18,c=60;e.fillStyle=this.hoveredTopId==="close"?R.surfaceHover:R.surface,Xe(e,a,o,c,c,16),e.fill(),e.strokeStyle=R.border,e.lineWidth=2,e.stroke(),hr(e,a+c*.5,o+c*.5,28,R.text),this.topBarPanel.addRegion({id:"close",x:a,y:o,w:c,h:c,kind:"button"}),this.topBarPanel.endDraw(),this.topBarDirty=!1}redrawControls(){if(!this.currentAsset)return;const e=this.currentAsset.type==="video",t=this.controlsPanel.beginDraw(),i=this.controlsPanel.pixelWidth,n=this.controlsPanel.pixelHeight,r=e?6:92,a=n-r-6;if(t.fillStyle="rgba(10, 10, 10, 0.88)",Xe(t,4,r,i-8,a,24),t.fill(),t.strokeStyle=R.border,t.lineWidth=2,t.stroke(),e){t.fillStyle=this.hoveredControlId==="playpause"?R.surfaceHover:R.surface,Xe(t,24,22,62,62,14),t.fill(),this.videoPaused?ch(t,24+62*.52,22+62*.5,28,R.text):X0(t,24+62*.5,22+62*.5,28,R.text),this.controlsPanel.addRegion({id:"playpause",x:24,y:22,w:62,h:62,kind:"button"}),t.fillStyle=R.text,t.font=`500 22px ${R.fontMono}`,t.textAlign="left",t.textBaseline="middle";const m=Qr(this.videoCurrentTime,"floor");t.fillText(m,102,22+62*.5);const p=i-86;t.fillStyle=this.hoveredControlId==="mute"?R.surfaceHover:R.surface,Xe(t,p,22,62,62,14),t.fill(),Y0(t,p+62*.5,22+62*.5,30,this.muted,R.text),this.controlsPanel.addRegion({id:"mute",x:p,y:22,w:62,h:62,kind:"button"}),t.fillStyle=R.textSecondary,t.textAlign="right";const M=Qr(this.videoDuration,"floor");t.fillText(M,p-18,22+62*.5);const w=190,y=p-108-w,C=22+62*.5,A=10;t.fillStyle="rgba(255,255,255,0.18)",Xe(t,w,C-A*.5,y,A,5),t.fill();const v=y*(this.videoBufferedPct/100);v>2&&(t.fillStyle="rgba(255,255,255,0.38)",Xe(t,w,C-A*.5,v,A,5),t.fill());const T=this.videoDuration>0?Math.min(1,Math.max(0,this.videoCurrentTime/this.videoDuration)):0,H=y*T;H>2&&(t.fillStyle=R.text,Xe(t,w,C-A*.5,H,A,5),t.fill()),t.fillStyle=R.text,t.beginPath(),t.arc(w+H,C,this.videoSync.isCurrentlySeeking()||this.hoveredControlId==="seekbar"?14:11,0,Math.PI*2),t.fill(),this.controlsPanel.addRegion({id:"seekbar",x:w-8,y:22,w:y+16,h:62,kind:"slider"})}const o=112,c=66;for(let f=1;f<=5;f++){const g=24+(f-1)*62,b=`star:${f}`,m=f<=this.rating,p=this.hoveredControlId===b;t.fillStyle=p?R.surfaceHover:"transparent",Xe(t,g,o,56,c,14),t.fill(),lh(t,g+28,o+c*.5,34,m,m?R.star:p?R.text:"rgba(255,255,255,0.4)"),this.controlsPanel.addRegion({id:b,x:g,y:o,w:56,h:c,kind:"button"})}this.rating>0&&(t.fillStyle=R.star,t.font=`600 22px ${R.fontMono}`,t.textAlign="left",t.textBaseline="middle",t.fillText(`${this.rating}/5`,346,o+c*.5));const l=i-86,h=l-116,d=h-70,u=(f,g,b,m,p=!1)=>{t.fillStyle=!p&&this.hoveredControlId===f?R.surfaceHover:R.surface,Xe(t,g,o+4,b,c-8,14),t.fill(),t.strokeStyle=R.border,t.lineWidth=1.5,t.stroke(),t.fillStyle=p?"rgba(255,255,255,0.28)":R.text,t.font=`500 24px ${R.fontMono}`,t.textAlign="center",t.textBaseline="middle",t.fillText(m,g+b*.5,o+c*.5),this.controlsPanel.addRegion({id:f,x:g,y:o,w:b,h:c,kind:"button"})};u("zoom-out",d,62,"−",this.zoom.scale<=1.01),u("zoom-reset",h,108,`${Math.round(this.zoom.scale*100)}%`),u("zoom-in",l,62,"+",this.zoom.scale>=4.99),this.controlsPanel.endDraw(),this.controlsDirty=!1,this.lastControlsDrawAt=performance.now()}redrawNavButtons(){const e=(t,i,n,r)=>{const a=t.beginDraw();a.fillStyle=n?"rgba(15,15,15,0.35)":r?"rgba(42,42,42,0.95)":"rgba(18,18,18,0.86)",Xe(a,8,8,96,96,26),a.fill(),a.strokeStyle=r&&!n?R.borderStrong:R.border,a.lineWidth=2,a.stroke(),K0(a,56,56,40,i,n?"rgba(255,255,255,0.2)":R.text),t.endDraw()};e(this.prevPanel,"left",this.currentIndex<=0,this.hoveredPrev),e(this.nextPanel,"right",this.currentIndex>=this.totalCount-1,this.hoveredNext),this.navDirty=!1}redrawSpinner(e){const t=this.fullResProgress!==null&&!this.videoBuffering;if(t){const o=Math.max(0,Math.min(100,Math.round(this.fullResProgress)));if(this.spinnerPanel.mesh.rotation.z=0,o===this.lastSpinnerPct)return;this.lastSpinnerPct=o,this.indeterminateSpinnerDrawn=!1}else{if(this.lastSpinnerPct=null,this.spinnerPanel.mesh.rotation.z=-e*5,this.indeterminateSpinnerDrawn)return;this.indeterminateSpinnerDrawn=!0}const i=this.spinnerPanel.beginDraw(),n=80,r=80,a=46;if(i.fillStyle="rgba(10,10,10,0.65)",i.beginPath(),i.arc(n,r,62,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(255,255,255,0.22)",i.lineWidth=6,i.beginPath(),i.arc(n,r,a,0,Math.PI*2),i.stroke(),i.strokeStyle="#ffffff",i.lineWidth=6,i.lineCap="round",i.beginPath(),t&&this.lastSpinnerPct!==null){const o=this.lastSpinnerPct;i.arc(n,r,a,-Math.PI/2,-Math.PI/2+o/100*Math.PI*2),i.stroke(),i.fillStyle="#ffffff",i.font=`600 24px ${R.fontMono}`,i.textAlign="center",i.textBaseline="middle",i.fillText(`${o}%`,n,r)}else i.arc(n,r,a,0,Math.PI*1.25),i.stroke();this.spinnerPanel.endDraw()}update(e,t,i=performance.now()){if(!this.currentAsset||!this.root.visible)return;const n=Math.min(.05,e);if(this.openProgress<1){this.openProgress=Math.min(1,this.openProgress+n*6.5);const a=1-Math.pow(1-this.openProgress,3);this.userRepositioned||this.root.scale.setScalar(.84+.16*a)}this.topBarDirty&&this.redrawTopBar(),this.controlsDirty&&this.redrawControls(),this.navDirty&&this.redrawNavButtons();const r=this.currentAsset.type==="video"&&this.videoBuffering||this.currentAsset.type!=="video"&&this.fullResLoading&&i-this.fullResLoadStartedAt>180;if(this.spinnerPanel.mesh.visible=r,r?this.redrawSpinner(t):this.lastSpinnerPct=null,this.heartPopTimer>0){this.heartPopTimer=Math.max(0,this.heartPopTimer-n);const a=1-this.heartPopTimer/.72,o=a<.3?.4+a/.3*.85:1.25-(a-.3)*.35;this.heartPopPanel.mesh.scale.setScalar(o),this.heartPopPanel.material.opacity=a>.6?Math.max(0,(1-a)/.4):1,this.heartPopPanel.mesh.position.set((this.heartPopUv.x-.5)*this.mediaW,(.5-this.heartPopUv.y)*this.mediaH+a*.08,.06),this.heartPopTimer<=0&&(this.heartPopPanel.mesh.visible=!1)}}dispose(){this.teardownActiveMedia(!0),this.videoSync.dispose(),this.videoEl=null,this.frameMesh.geometry.dispose(),this.frameMat.dispose(),this.mediaMesh.geometry.dispose(),this.mediaMat.dispose(),this.topBarPanel.dispose(),this.controlsPanel.dispose(),this.prevPanel.dispose(),this.nextPanel.dispose(),this.spinnerPanel.dispose(),this.heartPopPanel.dispose()}}const rc=420,ac=320,oc=.22,rv=.032;class av{constructor(e){_(this,"rig",new ei);_(this,"camera");_(this,"renderer");_(this,"domEl");_(this,"callbacks");_(this,"options");_(this,"raycaster",new qu);_(this,"xrPointers",[]);_(this,"sharedRayGeo",null);_(this,"sharedDotGeo",null);_(this,"visibleTargets",[]);_(this,"lastXrHoverPointerId","xr-0");_(this,"previewYaw",0);_(this,"previewPitch",0);_(this,"previewDraggingMode","none");_(this,"previewPointerId",null);_(this,"previewDownX",0);_(this,"previewDownY",0);_(this,"previewLastX",0);_(this,"previewLastY",0);_(this,"previewMoved",!1);_(this,"previewLongPressTimer",null);_(this,"previewLongPressFired",!1);_(this,"previewLastClickAt",0);_(this,"previewLastClickObj",null);_(this,"previewDownHit",null);_(this,"previewGrab",null);_(this,"previewLastHit",null);_(this,"pendingHoverClientX",0);_(this,"pendingHoverClientY",0);_(this,"hasPendingHover",!1);_(this,"cachedDomRect",null);_(this,"activeTouches",new Map);_(this,"lastPinchDist",0);_(this,"twoHandScaleState",null);_(this,"tmpMatrix",new ze);_(this,"tmpOrigin",new B);_(this,"tmpDir",new B);_(this,"tmpForward",new B);_(this,"tmpRight",new B);_(this,"tmpQuat",new di);_(this,"tmpQuat2",new di);_(this,"tmpQuat3",new di);_(this,"tmpVec",new B);_(this,"tmpVec2",new B);_(this,"tmpNdc",new We);_(this,"tmpRaycastHits",[]);_(this,"tmpRayAngles",{yaw:0,pitch:0});_(this,"tmpViewerPose",{position:new B,yaw:0});_(this,"lastEmittedXrHoverObj",null);_(this,"lastEmittedXrHoverPtr","");_(this,"lastEmittedXrHoverUvX",-1);_(this,"lastEmittedXrHoverUvY",-1);_(this,"hasPendingUiDragMove",!1);_(this,"pendingUiDragClientX",0);_(this,"pendingUiDragClientY",0);_(this,"handleDomResize",()=>{this.cachedDomRect=null});_(this,"handleDomPointerDown",e=>{var i,n,r,a,o;if(this.renderer.xr.isPresenting||e.pointerType==="mouse"&&e.button!==0&&e.button!==2)return;try{(n=(i=this.domEl).setPointerCapture)==null||n.call(i,e.pointerId)}catch{}if(e.pointerType==="touch"&&(this.activeTouches.set(e.pointerId,{x:e.clientX,y:e.clientY}),this.activeTouches.size>=2)){if(this.activeTouches.size===2){const c=this.activeTouches.values(),l=c.next().value,h=c.next().value;this.lastPinchDist=Math.hypot(h.x-l.x,h.y-l.y)}this.previewGrab&&((a=(r=this.previewGrab.target).onGrabEnd)==null||a.call(r),this.previewGrab=null),this.previewPointerId=null,this.previewDraggingMode="none",this.previewMoved=!0,this.previewDownHit=null,this.clearPreviewLongPress();return}this.previewPointerId=e.pointerId,this.previewDownX=e.clientX,this.previewDownY=e.clientY,this.previewLastX=e.clientX,this.previewLastY=e.clientY,this.previewMoved=!1,this.previewLongPressFired=!1;const t=this.raycastPreviewClient(e.clientX,e.clientY,!0);if(this.previewDownHit=t,this.previewLastHit=t,this.hasPendingHover=!1,t&&(e.button===2||this.callbacks.shouldTriggerGrab(t))){const c=this.callbacks.getGrabbableForObject(t.object);if(c){const l=this.camera.getWorldDirection(this.tmpForward),h=new Ci().setFromNormalAndCoplanarPoint(l,t.point),d=c.object.getWorldPosition(new B);this.previewGrab={target:c,plane:h,offset:d.sub(t.point)},this.previewDraggingMode="grab",(o=c.onGrabStart)==null||o.call(c);return}}t?(this.previewDraggingMode="ui",this.callbacks.onPointerDown(t,"preview"),this.clearPreviewLongPress(),this.previewLongPressTimer=setTimeout(()=>{this.previewLongPressTimer=null,!this.previewMoved&&this.previewPointerId===e.pointerId&&(this.previewLongPressFired=!0,this.callbacks.onLongPress(this.previewDownHit,"preview"))},rc)):this.previewDraggingMode=e.shiftKey?"scroll":"orbit"});_(this,"handleDomPointerMove",e=>{var n,r,a,o;if(this.renderer.xr.isPresenting)return;if(e.pointerType==="touch"&&this.activeTouches.has(e.pointerId)&&(this.activeTouches.set(e.pointerId,{x:e.clientX,y:e.clientY}),this.activeTouches.size>=2)){if(this.activeTouches.size===2){const c=this.activeTouches.values(),l=c.next().value,h=c.next().value,d=Math.hypot(h.x-l.x,h.y-l.y),u=d-this.lastPinchDist;this.lastPinchDist=d,this.callbacks.isFullscreenActive()?this.callbacks.onFullscreenZoomDelta(u*.008):this.callbacks.onAdjustOption(-u*.005,0)}return}if(this.previewPointerId!==e.pointerId){this.pendingHoverClientX=e.clientX,this.pendingHoverClientY=e.clientY,this.hasPendingHover=!0;return}const t=e.clientX-this.previewLastX,i=e.clientY-this.previewLastY;if(this.previewLastX=e.clientX,this.previewLastY=e.clientY,Math.hypot(e.clientX-this.previewDownX,e.clientY-this.previewDownY)>7&&(this.previewMoved=!0,this.clearPreviewLongPress()),this.previewDraggingMode==="grab"&&this.previewGrab){if(!this.previewMoved)return;const c=this.getCachedDomRect();if(c.width<=0||c.height<=0)return;if(this.tmpNdc.set((e.clientX-c.left)/c.width*2-1,-((e.clientY-c.top)/c.height)*2+1),this.raycaster.setFromCamera(this.tmpNdc,this.camera),this.raycaster.ray.intersectPlane(this.previewGrab.plane,this.tmpVec)){this.tmpVec.add(this.previewGrab.offset);const l=this.previewGrab.target.object.parent;l&&(l.worldToLocal(this.tmpVec),this.previewGrab.target.object.position.copy(this.tmpVec),(r=(n=this.previewGrab.target).onGrabMove)==null||r.call(n,this.previewGrab.target.object))}return}if(this.previewDraggingMode==="orbit"){this.previewYaw+=t*.0045,this.previewPitch=Math.max(-1.15,Math.min(1.15,this.previewPitch+i*.004)),this.applyPreviewCameraRotation();return}if(this.previewDraggingMode==="scroll"){this.callbacks.onScrollCarousel(-t*.015,-i*.0085,-t*.14,-i*.08);return}if(this.previewDraggingMode==="ui"){if(this.previewMoved&&((o=(a=this.previewDownHit)==null?void 0:a.object.userData)==null?void 0:o.vrRole)==="carousel-card"){this.previewDraggingMode="scroll",this.callbacks.onScrollCarousel(-t*.015,-i*.0085,-t*.14,-i*.08);return}this.pendingUiDragClientX=e.clientX,this.pendingUiDragClientY=e.clientY,this.hasPendingUiDragMove=!0}});_(this,"handleDomPointerUp",e=>{var a,o;if(this.renderer.xr.isPresenting||(this.activeTouches.delete(e.pointerId),this.previewPointerId!==e.pointerId))return;this.hasPendingUiDragMove=!1,this.clearPreviewLongPress();const t=this.raycastPreviewClient(e.clientX,e.clientY),i=this.previewDraggingMode,n=this.previewMoved,r=this.previewLongPressFired;if(this.previewPointerId=null,this.previewDraggingMode="none",i==="grab"&&this.previewGrab){(o=(a=this.previewGrab.target).onGrabEnd)==null||o.call(a),this.previewGrab=null,!n&&e.button===0&&t&&this.previewDownHit&&t.object===this.previewDownHit.object&&this.callbacks.onClick(t,"preview"),this.previewDownHit=null;return}if(i==="ui"&&this.callbacks.onPointerUp(t,"preview",r),!n&&!r)if(t&&this.previewDownHit&&t.object===this.previewDownHit.object&&t)if(this.isDoubleClickable(t.object)){const l=performance.now();l-this.previewLastClickAt<=ac&&this.previewLastClickObj===t.object?(this.previewLastClickAt=0,this.previewLastClickObj=null,this.callbacks.onDoubleClick(t,"preview")):(this.previewLastClickAt=l,this.previewLastClickObj=t.object,this.callbacks.onClick(t,"preview"))}else this.previewLastClickAt=0,this.previewLastClickObj=null,this.callbacks.onClick(t,"preview");else!t&&!this.previewDownHit&&this.callbacks.onClick(null,"preview");this.previewDownHit=null});_(this,"handleDomWheel",e=>{var n,r;if(this.renderer.xr.isPresenting)return;if(e.preventDefault(),(r=(n=this.previewLastHit)==null?void 0:n.object.userData)!=null&&r.vrScrollable){this.callbacks.onScrollDrawer(e.deltaY,this.previewLastHit);return}if(this.callbacks.isFullscreenActive()){if(e.ctrlKey||e.metaKey)this.callbacks.onFullscreenZoomDelta(-e.deltaY*.004);else if(Math.abs(e.deltaY)>12||Math.abs(e.deltaX)>12){const a=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;this.callbacks.onFullscreenNav(a>0?1:-1)}return}const t=Math.abs(e.deltaX)>1?e.deltaX*.006:0,i=Math.abs(e.deltaY)>1?e.deltaY*.0032:0;this.callbacks.onScrollCarousel(t,i)});_(this,"handleDomKeydown",e=>{if(this.renderer.xr.isPresenting)return;const t=e.target;if(!(t&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.tagName==="SELECT"||t.isContentEditable))){if(this.callbacks.isFullscreenActive()){e.key==="ArrowRight"||e.key==="ArrowDown"?(e.preventDefault(),this.callbacks.onFullscreenNav(1)):e.key==="ArrowLeft"||e.key==="ArrowUp"?(e.preventDefault(),this.callbacks.onFullscreenNav(-1)):e.key==="Escape"&&(e.preventDefault(),this.callbacks.onBackAction());return}e.key==="ArrowRight"?(e.preventDefault(),this.callbacks.onScrollCarousel(1,0,1.5,0)):e.key==="ArrowLeft"?(e.preventDefault(),this.callbacks.onScrollCarousel(-1,0,-1.5,0)):e.key==="ArrowDown"?(e.preventDefault(),this.callbacks.onScrollCarousel(0,.65,0,1)):e.key==="ArrowUp"?(e.preventDefault(),this.callbacks.onScrollCarousel(0,-.65,0,-1)):e.key==="Escape"&&(e.preventDefault(),this.callbacks.onBackAction())}});_(this,"handleDomContextMenu",e=>{e.preventDefault()});this.renderer=e.renderer,this.camera=e.camera,this.domEl=e.domElement,this.options={...e.options},this.callbacks=e.callbacks,this.rig.name="vr-camera-rig",this.rig.position.set(0,0,0),this.camera.position.set(0,1.55,0),this.rig.add(this.camera),this.setupXrControllers(),this.bindPreviewDomEvents()}setOptions(e){this.options={...e}}getViewerPose(e=this.tmpViewerPose.position){const t=this.renderer.xr.isPresenting?this.renderer.xr.getCamera():this.camera;t.getWorldPosition(e),t.getWorldDirection(this.tmpForward);const i=Math.atan2(-this.tmpForward.x,-this.tmpForward.z);return this.tmpViewerPose.position=e,this.tmpViewerPose.yaw=i,this.tmpViewerPose}resetRig(){this.rig.position.set(0,0,0),this.rig.rotation.set(0,0,0),this.previewYaw=0,this.previewPitch=0,this.renderer.xr.isPresenting||(this.camera.position.set(0,1.55,0),this.applyPreviewCameraRotation())}setupXrControllers(){const e=new fi().setFromPoints([new B(0,0,0),new B(0,0,-4.5)]),t=new ho(.012,12,12);this.sharedRayGeo=e,this.sharedDotGeo=t;for(const i of[0,1]){const n=this.renderer.xr.getController(i),r=this.renderer.xr.getControllerGrip(i),a=this.renderer.xr.getHand(i),o=new Vc({color:16777215,transparent:!0,opacity:.45,depthTest:!1}),c=new co(e,o);c.renderOrder=998,c.visible=!1,n.add(c);const l=new Xt({color:16119285,transparent:!0,opacity:.94,depthTest:!1}),h=new Mt(t,l);h.renderOrder=999,h.visible=!1,this.rig.add(h);const d={index:i,id:`xr-${i}`,controller:n,grip:r,hand:a,rayLine:c,hitDot:h,connected:!1,inputSource:null,handedness:"none",selecting:!1,squeezing:!1,downAt:0,longPressFired:!1,longPressCanceled:!1,downHit:null,lastHit:null,lastHoverObj:null,lastHoverUvX:-1,lastHoverUvY:-1,lastActiveAt:0,lastClickAt:0,lastClickObj:null,grabbed:null,dragScrollEligible:!1,dragScrolling:!1,dragStartYaw:0,dragStartPitch:0,dragLastYaw:0,dragLastPitch:0,dragVelX:0,dragVelY:0,prevBackPressed:!1,prevStickNavX:0,drawerScrollCooldown:0};n.addEventListener("connected",u=>{var f;d.connected=!0,d.inputSource=u.data??null,d.handedness=((f=u.data)==null?void 0:f.handedness)||"none",d.rayLine.visible=!0}),n.addEventListener("disconnected",()=>{d.connected=!1,d.inputSource=null,d.selecting=!1,d.squeezing=!1,d.longPressFired=!1,d.longPressCanceled=!1,d.downHit=null,d.lastHit=null,d.lastHoverObj=null,d.dragScrollEligible=!1,d.dragScrolling=!1,d.drawerScrollCooldown=0,d.rayLine.visible=!1,d.hitDot.visible=!1,this.endXrGrab(d),this.xrPointers.some(f=>f!==d&&f.connected&&f.lastHit!==null)||this.callbacks.onHover(null,d.id)}),n.addEventListener("selectstart",()=>this.onXrSelectStart(d)),n.addEventListener("selectend",()=>this.onXrSelectEnd(d)),n.addEventListener("squeezestart",()=>this.onXrSqueezeStart(d)),n.addEventListener("squeezeend",()=>this.onXrSqueezeEnd(d)),this.rig.add(n),this.rig.add(r),this.rig.add(a),this.xrPointers.push(d)}}getControllerRayAngles(e){return this.tmpMatrix.identity().extractRotation(e.matrixWorld),this.tmpDir.set(0,0,-1).applyMatrix4(this.tmpMatrix).normalize(),this.tmpRayAngles.yaw=Math.atan2(this.tmpDir.x,-this.tmpDir.z),this.tmpRayAngles.pitch=Math.asin(Math.max(-1,Math.min(1,this.tmpDir.y))),this.tmpRayAngles}wrapAngleDelta(e){return e>Math.PI?e-Math.PI*2:e<-Math.PI?e+Math.PI*2:e}isDoubleClickable(e){var t,i;return((t=e.userData)==null?void 0:t.vrDoubleClickable)===!0||((i=e.userData)==null?void 0:i.vrRole)==="fullscreen-media"}intersectLayer(e,t){if(e.length===0)return null;const i=this.visibleTargets;i.length=0;for(let a=0;a<e.length;a++){const o=e[a];this.isEffectivelyVisible(o)&&i.push(o)}if(i.length===0)return null;this.tmpRaycastHits.length=0;const n=this.raycaster.intersectObjects(i,!1,this.tmpRaycastHits);if(n.length===0)return null;const r=n[0];return{object:r.object,point:r.point.clone(),uv:r.uv?r.uv.clone():null,distance:r.distance,pointerId:t}}raycastLayered(e){const t=this.intersectLayer(this.callbacks.getUiInteractables(),e);return t||this.intersectLayer(this.callbacks.getSceneInteractables(),e)}raycastFromObject(e,t){return this.tmpMatrix.identity().extractRotation(e.matrixWorld),this.tmpOrigin.setFromMatrixPosition(e.matrixWorld),this.tmpDir.set(0,0,-1).applyMatrix4(this.tmpMatrix).normalize(),this.raycaster.set(this.tmpOrigin,this.tmpDir),this.raycastLayered(t)}isEffectivelyVisible(e){let t=e;for(;t;){if(!t.visible)return!1;t=t.parent}return!0}onXrSelectStart(e){var n;const t=performance.now();e.selecting=!0,e.downAt=t,e.lastActiveAt=t,e.longPressFired=!1,e.longPressCanceled=!1,e.dragScrollEligible=!1,e.dragScrolling=!1,e.dragVelX=0,e.dragVelY=0;const i=this.raycastFromObject(e.controller,e.id);if(e.downHit=i,e.lastHit=i,i&&this.callbacks.shouldTriggerGrab(i)){const r=this.callbacks.getGrabbableForObject(i.object);if(r){this.beginXrGrab(e,r,!0);return}}if(!this.callbacks.isFullscreenActive()&&(!i||((n=i.object.userData)==null?void 0:n.vrRole)==="carousel-card")){const r=this.getControllerRayAngles(e.controller);e.dragScrollEligible=!0,e.dragStartYaw=r.yaw,e.dragStartPitch=r.pitch,e.dragLastYaw=r.yaw,e.dragLastPitch=r.pitch}this.callbacks.onPointerDown(i,e.id)}onXrSelectEnd(e){var r;if(e.selecting=!1,e.grabbed&&e.grabbed.viaTrigger){const a=e.grabbed.moved,o=((r=e.downHit)==null?void 0:r.object)??null;if(this.endXrGrab(e),e.downHit=null,!a){const c=this.raycastFromObject(e.controller,e.id);c&&o&&c.object===o&&this.callbacks.onClick(c,e.id)}return}const t=e.dragScrolling;if(e.dragScrollEligible=!1,e.dragScrolling=!1,t){this.callbacks.onScrollCarousel(0,0,e.dragVelX,e.dragVelY),e.dragVelX=0,e.dragVelY=0,e.downHit=null;return}const i=this.raycastFromObject(e.controller,e.id),n=e.longPressFired;if(this.callbacks.onPointerUp(i,e.id,n),!n&&i&&e.downHit&&i.object===e.downHit.object)if(this.isDoubleClickable(i.object)){const a=performance.now();a-e.lastClickAt<=ac&&e.lastClickObj===i.object?(e.lastClickAt=0,e.lastClickObj=null,this.callbacks.onDoubleClick(i,e.id)):(e.lastClickAt=a,e.lastClickObj=i.object,this.callbacks.onClick(i,e.id))}else e.lastClickAt=0,e.lastClickObj=null,this.callbacks.onClick(i,e.id);else!n&&!i&&!e.downHit&&this.callbacks.onClick(null,e.id);e.downHit=null}onXrSqueezeStart(e){e.squeezing=!0,e.lastActiveAt=performance.now();const t=this.raycastFromObject(e.controller,e.id);if(!t)return;const i=this.callbacks.getGrabbableForObject(t.object);i&&this.beginXrGrab(e,i,!1)}onXrSqueezeEnd(e){e.squeezing=!1,e.grabbed&&!e.grabbed.viaTrigger&&this.endXrGrab(e)}computeGrabOffsets(e,t,i,n){e.getWorldPosition(this.tmpVec),e.getWorldQuaternion(this.tmpQuat),t.getWorldPosition(this.tmpVec2),t.getWorldQuaternion(this.tmpQuat2),this.tmpQuat.invert(),i.copy(this.tmpVec2).sub(this.tmpVec).applyQuaternion(this.tmpQuat),n.copy(this.tmpQuat).multiply(this.tmpQuat2)}beginXrGrab(e,t,i){var o;if(!t.object.parent)return;const n=this.xrPointers.find(c=>c!==e&&c.grabbed&&c.grabbed.target.id===t.id);if(n)if(t.allowScale){const c=e.controller.getWorldPosition(this.tmpVec),l=n.controller.getWorldPosition(this.tmpVec2);this.twoHandScaleState={target:t,initialDist:Math.max(.08,c.distanceTo(l)),initialScale:t.object.scale.clone()}}else n.grabbed=null;const r=new B,a=new di;this.computeGrabOffsets(e.controller,t.object,r,a),e.grabbed={target:t,localOffset:r,localQuatOffset:a,startObjPos:t.object.position.clone(),moved:!i,viaTrigger:i},(o=t.onGrabStart)==null||o.call(t)}endXrGrab(e){var n,r;if(!e.grabbed)return;const t=e.grabbed.target;e.grabbed=null,((n=this.twoHandScaleState)==null?void 0:n.target.id)===t.id&&(this.twoHandScaleState=null);const i=this.xrPointers.find(a=>a!==e&&a.grabbed&&a.grabbed.target.id===t.id);if(i!=null&&i.grabbed){this.computeGrabOffsets(i.controller,t.object,i.grabbed.localOffset,i.grabbed.localQuatOffset);return}(r=t.onGrabEnd)==null||r.call(t)}updateTwoHandGrab(){var l,h,d,u;const e=this.twoHandScaleState;if(!e)return;const t=this.xrPointers[0],i=this.xrPointers[1];if(!(t!=null&&t.connected)||!(i!=null&&i.connected)||((l=t.grabbed)==null?void 0:l.target.id)!==e.target.id||((h=i.grabbed)==null?void 0:h.target.id)!==e.target.id){this.twoHandScaleState=null;return}const n=e.target.object,r=t.controller.getWorldPosition(this.tmpVec),a=i.controller.getWorldPosition(this.tmpVec2),o=Math.max(.08,r.distanceTo(a)),c=Math.max(.45,Math.min(2.6,o/e.initialDist));n.scale.copy(e.initialScale).multiplyScalar(c),t.grabbed.moved=!0,i.grabbed.moved=!0,(u=(d=e.target).onGrabMove)==null||u.call(d,n)}updateXrGrab(e){var r,a;const t=e.grabbed;if(!t)return;const i=t.target.object,n=i.parent;if(n){if(e.controller.getWorldPosition(this.tmpVec),e.controller.getWorldQuaternion(this.tmpQuat),this.tmpVec2.copy(t.localOffset).applyQuaternion(this.tmpQuat).add(this.tmpVec),this.tmpQuat3.copy(this.tmpQuat).multiply(t.localQuatOffset),n.worldToLocal(this.tmpVec2),!t.moved){if(this.tmpVec2.distanceToSquared(t.startObjPos)<4e-4)return;t.moved=!0}i.position.copy(this.tmpVec2),n.getWorldQuaternion(this.tmpQuat2).invert(),i.quaternion.copy(this.tmpQuat2.multiply(this.tmpQuat3)),(a=(r=t.target).onGrabMove)==null||a.call(r,i)}}findSlotForInputSource(e){for(const t of this.xrPointers)if(t.inputSource===e)return t;if(e.handedness==="left"||e.handedness==="right"){for(const t of this.xrPointers)if(t.connected&&t.handedness===e.handedness)return t}return null}pollXrGamepads(e){var n,r,a,o;const t=this.renderer.xr.getSession();if(!t)return;const i=this.callbacks.isFullscreenActive();for(const c of t.inputSources){const l=c.gamepad;if(!l)continue;const h=this.findSlotForInputSource(c);if(!h)continue;const d=l.axes,u=d.length>=4?d[2]:d[0]??0,f=d.length>=4?d[3]:d[1]??0,g=Math.abs(u)>oc?u:0,b=Math.abs(f)>oc?f:0,m=l.buttons.length>5&&!!l.buttons[5].pressed;if(m&&!h.prevBackPressed&&this.callbacks.onBackAction(),h.prevBackPressed=m,h.grabbed){const p=h.grabbed;if(this.twoHandScaleState&&this.twoHandScaleState.target.id===p.target.id)continue;if(b!==0){const M=Math.max(.25,p.localOffset.length()),w=Math.min(4.8,Math.max(.35,M-b*e*1.85));p.localOffset.multiplyScalar(w/M),p.moved=!0}if(g!==0&&p.target.allowScale!==!1){const M=Math.max(.5,1+g*e*1.25),w=Math.min(2.6,Math.max(.45,p.target.object.scale.x*M));p.target.object.scale.setScalar(w),p.moved=!0,(r=(n=p.target).onGrabMove)==null||r.call(n,p.target.object)}continue}if((o=(a=h.lastHit)==null?void 0:a.object.userData)!=null&&o.vrScrollable){Math.abs(b)>.35?(h.drawerScrollCooldown-=e,h.drawerScrollCooldown<=0&&(this.callbacks.onScrollDrawer(b,h.lastHit),h.drawerScrollCooldown=.16)):h.drawerScrollCooldown=0,h.prevStickNavX=0;continue}if(h.drawerScrollCooldown=0,this.options.freeMove&&h.handedness==="left"){if(g!==0||b!==0){this.renderer.xr.getCamera().getWorldDirection(this.tmpForward),this.tmpForward.y=0,this.tmpForward.lengthSq()>1e-4&&this.tmpForward.normalize(),this.tmpRight.crossVectors(this.tmpForward,St.DEFAULT_UP).normalize();const M=1.65*e;this.rig.position.addScaledVector(this.tmpRight,g*M),this.rig.position.addScaledVector(this.tmpForward,-b*M)}continue}i?(Math.abs(g)>.65&&Math.abs(h.prevStickNavX)<=.65&&this.callbacks.onFullscreenNav(g>0?1:-1),h.prevStickNavX=g,b!==0&&this.callbacks.onFullscreenZoomDelta(-b*e*1.6)):(h.prevStickNavX=0,(g!==0||b!==0)&&this.callbacks.onScrollCarousel(g*e*4.4,b*e*1.6))}}applyPreviewCameraRotation(){this.camera.rotation.order="YXZ",this.camera.rotation.y=this.previewYaw,this.camera.rotation.x=this.previewPitch,this.camera.rotation.z=0}getCachedDomRect(e=!1){return(e||!this.cachedDomRect||this.cachedDomRect.width<=0)&&(this.cachedDomRect=this.domEl.getBoundingClientRect()),this.cachedDomRect}raycastPreviewClient(e,t,i=!1){const n=this.getCachedDomRect(i);return n.width<=0||n.height<=0?null:(this.tmpNdc.set((e-n.left)/n.width*2-1,-((t-n.top)/n.height)*2+1),this.raycaster.setFromCamera(this.tmpNdc,this.camera),this.raycastLayered("preview"))}clearPreviewLongPress(){this.previewLongPressTimer&&(clearTimeout(this.previewLongPressTimer),this.previewLongPressTimer=null)}bindPreviewDomEvents(){this.domEl.addEventListener("pointerdown",this.handleDomPointerDown),window.addEventListener("pointermove",this.handleDomPointerMove),window.addEventListener("pointerup",this.handleDomPointerUp),window.addEventListener("pointercancel",this.handleDomPointerUp),window.addEventListener("keydown",this.handleDomKeydown),window.addEventListener("resize",this.handleDomResize),this.domEl.addEventListener("wheel",this.handleDomWheel,{passive:!1}),this.domEl.addEventListener("contextmenu",this.handleDomContextMenu)}update(e,t=performance.now()){if(!this.renderer.xr.isPresenting){if(this.hasPendingUiDragMove&&this.previewDraggingMode==="ui"){this.hasPendingUiDragMove=!1;const h=this.raycastPreviewClient(this.pendingUiDragClientX,this.pendingUiDragClientY);this.previewLastHit=h,this.previewDownHit&&(h==null?void 0:h.object)!==this.previewDownHit.object&&this.clearPreviewLongPress(),this.callbacks.onPointerMove(h,"preview")}else if(this.hasPendingHover&&this.previewPointerId===null){this.hasPendingHover=!1;const h=this.raycastPreviewClient(this.pendingHoverClientX,this.pendingHoverClientY);this.previewLastHit=h,this.callbacks.onHover(h,"preview")}return}this.pollXrGamepads(e),this.twoHandScaleState&&this.updateTwoHandGrab();const i=t;for(const h of this.xrPointers){if(!h.connected){h.lastHit=null;continue}if(h.grabbed){(!this.twoHandScaleState||this.twoHandScaleState.target.id!==h.grabbed.target.id)&&this.updateXrGrab(h),h.lastHit=null,h.lastHoverObj=null,h.hitDot.visible=!1;continue}if(h.selecting&&h.dragScrollEligible){const u=this.getControllerRayAngles(h.controller);if(!h.dragScrolling){const f=this.wrapAngleDelta(u.yaw-h.dragStartYaw),g=u.pitch-h.dragStartPitch;Math.hypot(f,g)>=rv&&(h.dragScrolling=!0,h.dragLastYaw=u.yaw,h.dragLastPitch=u.pitch)}if(h.dragScrolling){const f=this.wrapAngleDelta(u.yaw-h.dragLastYaw),g=u.pitch-h.dragLastPitch;h.dragLastYaw=u.yaw,h.dragLastPitch=u.pitch;const b=-f*5.2,m=g*2.4,p=Math.max(.008,e);h.dragVelX=h.dragVelX*.55+b/p*.45,h.dragVelY=h.dragVelY*.55+m/p*.45,this.callbacks.onScrollCarousel(b,m),h.lastHit=null,h.lastHoverObj=null,h.hitDot.visible=!1;continue}}const d=this.raycastFromObject(h.controller,h.id);if(h.lastHit=d,d){h.hitDot.visible=!0,this.tmpVec.copy(d.point),this.rig.worldToLocal(this.tmpVec),h.hitDot.position.copy(this.tmpVec);const u=d.uv?d.uv.x:-1,f=d.uv?d.uv.y:-1;(d.object!==h.lastHoverObj||Math.abs(u-h.lastHoverUvX)>.004||Math.abs(f-h.lastHoverUvY)>.004)&&(h.lastActiveAt=i,h.lastHoverObj=d.object,h.lastHoverUvX=u,h.lastHoverUvY=f)}else h.hitDot.visible=!1,h.lastHoverObj=null,h.lastHoverUvX=-1,h.lastHoverUvY=-1;h.selecting&&(this.callbacks.onPointerMove(d,h.id),h.downHit&&(d==null?void 0:d.object)!==h.downHit.object&&(h.longPressCanceled=!0),!h.longPressFired&&!h.longPressCanceled&&h.downHit&&i-h.downAt>=rc&&(h.longPressFired=!0,h.dragScrollEligible=!1,this.callbacks.onLongPress(h.downHit,h.id)))}let n=null,r=this.lastXrHoverPointerId,a=-1;for(const h of this.xrPointers)!h.connected||!h.lastHit||h.lastActiveAt>=a&&(a=h.lastActiveAt,n=h.lastHit,r=h.id);this.lastXrHoverPointerId=r;const o=(n==null?void 0:n.object)??null,c=n!=null&&n.uv?n.uv.x:-1,l=n!=null&&n.uv?n.uv.y:-1;(o!==this.lastEmittedXrHoverObj||r!==this.lastEmittedXrHoverPtr||Math.abs(c-this.lastEmittedXrHoverUvX)>.004||Math.abs(l-this.lastEmittedXrHoverUvY)>.004)&&(this.lastEmittedXrHoverObj=o,this.lastEmittedXrHoverPtr=r,this.lastEmittedXrHoverUvX=c,this.lastEmittedXrHoverUvY=l,this.callbacks.onHover(n,r))}dispose(){var e,t;this.clearPreviewLongPress(),this.domEl.removeEventListener("pointerdown",this.handleDomPointerDown),window.removeEventListener("pointermove",this.handleDomPointerMove),window.removeEventListener("pointerup",this.handleDomPointerUp),window.removeEventListener("pointercancel",this.handleDomPointerUp),window.removeEventListener("keydown",this.handleDomKeydown),window.removeEventListener("resize",this.handleDomResize),this.domEl.removeEventListener("wheel",this.handleDomWheel),this.domEl.removeEventListener("contextmenu",this.handleDomContextMenu);for(const i of this.xrPointers)i.rayLine.material.dispose(),i.hitDot.material.dispose();(e=this.sharedRayGeo)==null||e.dispose(),this.sharedRayGeo=null,(t=this.sharedDotGeo)==null||t.dispose(),this.sharedDotGeo=null,this.xrPointers=[],this.visibleTargets.length=0}}const Zr=240,lc=132,dh=[{key:"fovDeg",label:"FOV Span",...Jt.fovDeg,format:s=>`${Math.round(s)}°`},{key:"density",label:"Density",...Jt.density,format:s=>`${Math.round(s)}`},{key:"radius",label:"Distance",...Jt.radius,format:s=>`${s.toFixed(1)}m`},{key:"heightOffset",label:"Height",...Jt.heightOffset,format:s=>`${s>=0?"+":""}${s.toFixed(2)}m`},{key:"spread",label:"Spread",...Jt.spread,format:s=>`${Math.round(s*100)}%`},{key:"cardScale",label:"Card Scale",...Jt.cardScale,format:s=>`${Math.round(s*100)}%`},{key:"focalBoost",label:"Front Boost",...Jt.focalBoost,format:s=>`${s.toFixed(2)}×`},{key:"floatSpeed",label:"Float Speed",...Jt.floatSpeed,format:s=>s<=.01?"Off":`${s.toFixed(1)}×`}],ov=new Map(dh.map(s=>[s.key,s]));class lv{constructor(e){_(this,"navGroup",new ei);_(this,"interactables",[]);_(this,"navPanel");_(this,"showBarPanel");_(this,"drawerPanel");_(this,"fabPanel");_(this,"shortcutsPanel");_(this,"snapshot");_(this,"options");_(this,"capabilities");_(this,"sessionMode");_(this,"callbacks");_(this,"onOptionsChange");_(this,"onResetPosition");_(this,"onResetDefaults");_(this,"onOpenTextInput");_(this,"openDrawer","none");_(this,"barHidden",!1);_(this,"shortcutsOpen",!1);_(this,"lastNonCommentsTab","all");_(this,"commentsScrollIdx",0);_(this,"filterScrollIdx",0);_(this,"hoveredNavId",null);_(this,"hoveredShowBar",!1);_(this,"hoveredDrawerId",null);_(this,"hoveredFab",!1);_(this,"hoveredShortcutId",null);_(this,"activeSliderKey",null);_(this,"navDirty",!0);_(this,"showBarDirty",!0);_(this,"drawerDirty",!0);_(this,"fabDirty",!0);_(this,"shortcutsDirty",!0);_(this,"lastNavSig","");_(this,"lastDrawerSig","");_(this,"lastShortcutsSig","");_(this,"lastFilterAlbumsRef",null);_(this,"cachedAlbumsSig","");_(this,"lastCommentsRef",null);_(this,"lastCommentsScrollForSig",-1);_(this,"cachedCommentsSig","");this.snapshot=e.snapshot,this.options={...e.options},this.capabilities=e.capabilities,this.sessionMode=e.sessionMode,this.callbacks=e.callbacks,this.onOptionsChange=e.onOptionsChange,this.onResetPosition=e.onResetPosition,this.onResetDefaults=e.onResetDefaults,this.onOpenTextInput=e.onOpenTextInput,e.snapshot.activeTab!=="comments"&&(this.lastNonCommentsTab=e.snapshot.activeTab),this.navGroup.name="vr-hud-nav-group",this.navPanel=new Ht({pixelWidth:1040,pixelHeight:120,worldWidth:.96,worldHeight:.111,name:"vr-nav-bar",renderOrder:40,depthTest:!1}),this.navPanel.mesh.userData={vrRole:"hud-nav",vrGrabbableId:"nav"},this.navGroup.add(this.navPanel.mesh),this.showBarPanel=new Ht({pixelWidth:220,pixelHeight:96,worldWidth:.21,worldHeight:.092,name:"vr-show-bar",renderOrder:45,depthTest:!1}),this.showBarPanel.mesh.visible=!1,this.showBarPanel.mesh.userData={vrRole:"hud-showbar",vrGrabbableId:"nav"},this.navGroup.add(this.showBarPanel.mesh),this.drawerPanel=new Ht({pixelWidth:880,pixelHeight:680,worldWidth:.86,worldHeight:.665,name:"vr-nav-drawer",renderOrder:41,depthTest:!1}),this.drawerPanel.mesh.position.set(0,.41,.008),this.drawerPanel.mesh.visible=!1,this.drawerPanel.mesh.userData={vrRole:"hud-drawer",vrGrabbableId:"nav",vrScrollable:!0},this.navGroup.add(this.drawerPanel.mesh),this.fabPanel=new Ht({pixelWidth:144,pixelHeight:144,worldWidth:.115,worldHeight:.115,name:"vr-comment-fab",renderOrder:42,depthTest:!1}),this.fabPanel.mesh.position.set(.56,0,.004),this.fabPanel.mesh.userData={vrRole:"hud-fab",vrGrabbableId:"nav"},this.navGroup.add(this.fabPanel.mesh),this.shortcutsPanel=new Ht({pixelWidth:560,pixelHeight:360,worldWidth:.48,worldHeight:.31,name:"vr-shortcuts-tray",renderOrder:46,depthTest:!1}),this.shortcutsPanel.mesh.position.set(.48,.24,.012),this.shortcutsPanel.mesh.visible=!1,this.shortcutsPanel.mesh.userData={vrRole:"hud-shortcuts",vrGrabbableId:"nav"},this.navGroup.add(this.shortcutsPanel.mesh),this.interactables.push(this.shortcutsPanel.mesh,this.drawerPanel.mesh,this.navPanel.mesh,this.fabPanel.mesh,this.showBarPanel.mesh),e.snapshot.activeTab==="search"?this.setDrawer("search"):e.snapshot.activeTab==="comments"&&this.setDrawer("comments")}positionInFrontOfViewer(e,t){const{fx:n,fz:r,rx:a,rz:o}=zn(t);this.navGroup.position.set(e.x+n*1.24-a*.04,e.y-.48,e.z+r*1.24-o*.04),this.navGroup.rotation.set(-.22,t,0),this.navGroup.scale.setScalar(1)}clampScrollIndices(){const e=Math.max(0,this.snapshot.comments.length-5);this.commentsScrollIdx>e&&(this.commentsScrollIdx=e),this.commentsScrollIdx<0&&(this.commentsScrollIdx=0);const t=Math.max(0,this.snapshot.albums.length-6);this.filterScrollIdx>t&&(this.filterScrollIdx=t),this.filterScrollIdx<0&&(this.filterScrollIdx=0)}computeNavSignature(e){const t=e.filterNotInAlbum||e.filterAlbumIds.length>0,i=e.activeTab==="albums"&&!!e.activeAlbumId;return`${e.activeTab}|${i?1:0}|${t?1:0}|${e.comments.length}|${e.connStatus}|${e.peerOnline?1:0}|${e.videoCallAllowed?1:0}|${e.callStatus}|${this.openDrawer}|${this.sessionMode}|${this.capabilities.ar?1:0}|${this.capabilities.vr?1:0}`}computeDrawerSignature(e){var t,i,n;switch(this.openDrawer){case"none":case"options":return this.openDrawer;case"sort":return`sort|${e.sortBy}|${e.sortOrder}`;case"filter":return e.albums!==this.lastFilterAlbumsRef&&(this.lastFilterAlbumsRef=e.albums,this.cachedAlbumsSig=e.albums.map(r=>`${r.id}:${r.name}:${r.assetCount}`).join(",")),`filter|${e.filterNotInAlbum?1:0}|${e.filterAlbumIds.join(",")}|${this.filterScrollIdx}|${this.cachedAlbumsSig}`;case"search":return`search|${e.searchInput}|${e.loadingSearch?1:0}|${e.searchResults.length}|${e.searchHistory.slice(0,10).join("")}`;case"comments":{if(e.comments!==this.lastCommentsRef||this.commentsScrollIdx!==this.lastCommentsScrollForSig){this.lastCommentsRef=e.comments,this.lastCommentsScrollForSig=this.commentsScrollIdx;const r=Math.min(e.comments.length,this.commentsScrollIdx+5);let a="";for(let o=this.commentsScrollIdx;o<r;o++){const c=e.comments[o];o>this.commentsScrollIdx&&(a+=""),a+=`${c.id}:${c.text}:${c.createdAt}:${c.tab}:${c.assetName??""}:${c.videoTime??""}`}this.cachedCommentsSig=a}return`comments|${e.comments.length}|${this.commentsScrollIdx}|${this.cachedCommentsSig}`}case"room":return`room|${e.partyCode}|${e.presence.hosts}|${e.presence.visitors}|${(t=e.sourceStatus)!=null&&t.ready?1:0}|${((i=e.sourceStatus)==null?void 0:i.sourceName)??""}|${((n=e.sourceStatus)==null?void 0:n.itemCount)??""}|${e.videoCallAllowed?1:0}|${e.peerOnline?1:0}|${e.callStatus}`}}updateSnapshot(e){const t=this.snapshot.activeTab;e.activeTab!=="comments"&&(this.lastNonCommentsTab=e.activeTab),this.snapshot=e,this.clampScrollIndices(),e.activeTab!==t&&(e.activeTab==="search"?(this.setBarHidden(!1),this.setDrawer("search")):e.activeTab==="comments"?(this.setBarHidden(!1),this.setDrawer("comments")):(this.openDrawer==="search"||this.openDrawer==="comments")&&this.setDrawer("none"));const i=this.computeNavSignature(e);if(i!==this.lastNavSig&&(this.lastNavSig=i,this.navDirty=!0),this.openDrawer!=="none"){const n=this.computeDrawerSignature(e);n!==this.lastDrawerSig&&(this.lastDrawerSig=n,this.drawerDirty=!0)}if(this.shortcutsOpen){const n=e.shortcuts.join("");n!==this.lastShortcutsSig&&(this.lastShortcutsSig=n,this.shortcutsDirty=!0)}}updateOptions(e){this.options={...e},this.openDrawer==="options"&&(this.drawerDirty=!0)}updateSessionMode(e,t){this.sessionMode=e,this.capabilities=t,this.lastNavSig="",this.navDirty=!0,this.openDrawer==="options"&&(this.drawerDirty=!0)}setBarHidden(e){this.barHidden!==e&&(this.barHidden=e,this.navPanel.mesh.visible=!e,this.fabPanel.mesh.visible=!e,this.showBarPanel.mesh.visible=e,e?(this.drawerPanel.mesh.visible=!1,this.shortcutsPanel.mesh.visible=!1,this.shortcutsOpen=!1,this.hoveredNavId=null,this.hoveredDrawerId=null,this.hoveredShortcutId=null,this.hoveredFab=!1,this.activeSliderKey=null,this.showBarDirty=!0):(this.hoveredShowBar=!1,this.drawerPanel.mesh.visible=this.openDrawer!=="none",this.navDirty=!0,this.fabDirty=!0,this.openDrawer!=="none"&&(this.drawerDirty=!0)))}setDrawer(e){this.openDrawer=e,this.hoveredDrawerId=null,this.activeSliderKey=null,this.lastDrawerSig="",this.drawerPanel.mesh.visible=!this.barHidden&&e!=="none",this.drawerDirty=!0,this.lastNavSig="",this.navDirty=!0}toggleDrawer(e){this.setDrawer(this.openDrawer===e?"none":e)}closeShortcuts(){this.shortcutsOpen&&(this.shortcutsOpen=!1,this.hoveredShortcutId=null,this.shortcutsPanel.mesh.visible=!1)}closePopovers(){return this.shortcutsOpen?(this.closeShortcuts(),!0):this.openDrawer!=="none"?(this.closeCurrentDrawer(),!0):!1}isTriggerGrabHit(e){if(e.object===this.navPanel.mesh&&e.uv){const t=this.navPanel.hitTestUv(e.uv);return!t||t.region.kind==="drag"}if(e.object===this.drawerPanel.mesh&&e.uv){const t=this.drawerPanel.hitTestUv(e.uv);return!t&&(1-e.uv.y)*this.drawerPanel.pixelHeight<=82?!0:(t==null?void 0:t.region.kind)==="drag"}return!1}handleHover(e){var c,l,h,d;const t=(c=e==null?void 0:e.object.userData)==null?void 0:c.vrRole;let i=null,n=!1,r=null,a=!1,o=null;t==="hud-nav"&&(e!=null&&e.uv)?i=((l=this.navPanel.hitTestUv(e.uv))==null?void 0:l.region.id)??null:t==="hud-showbar"?n=!0:t==="hud-drawer"&&(e!=null&&e.uv)?r=((h=this.drawerPanel.hitTestUv(e.uv))==null?void 0:h.region.id)??null:t==="hud-fab"?a=!0:t==="hud-shortcuts"&&(e!=null&&e.uv)&&(o=((d=this.shortcutsPanel.hitTestUv(e.uv))==null?void 0:d.region.id)??null),i!==this.hoveredNavId&&(this.hoveredNavId=i,this.navDirty=!0),n!==this.hoveredShowBar&&(this.hoveredShowBar=n,this.showBarDirty=!0),r!==this.hoveredDrawerId&&(this.hoveredDrawerId=r,this.drawerDirty=!0),a!==this.hoveredFab&&(this.hoveredFab=a,this.fabDirty=!0),o!==this.hoveredShortcutId&&(this.hoveredShortcutId=o,this.shortcutsDirty=!0)}ratioFromDrawerUv(e){const t=e.x*this.drawerPanel.pixelWidth,i=this.drawerPanel.pixelWidth-Zr-lc;return Math.min(1,Math.max(0,(t-Zr)/Math.max(1,i)))}handlePointerDown(e){var i;if(!e)return!1;const t=(i=e.object.userData)==null?void 0:i.vrRole;if(t==="hud-drawer"&&this.openDrawer==="options"&&e.uv){const n=this.drawerPanel.hitTestUv(e.uv);if((n==null?void 0:n.region.kind)==="slider"){const r=n.region.id.startsWith("slider:")?n.region.id.slice(7):n.region.id;return this.activeSliderKey=r,this.applySliderRatio(r,this.ratioFromDrawerUv(e.uv)),!0}}return t==="hud-nav"||t==="hud-showbar"||t==="hud-drawer"||t==="hud-fab"||t==="hud-shortcuts"}handlePointerMove(e){!this.activeSliderKey||(e==null?void 0:e.object)!==this.drawerPanel.mesh||!e.uv||this.applySliderRatio(this.activeSliderKey,this.ratioFromDrawerUv(e.uv))}handlePointerUp(){this.activeSliderKey&&(this.activeSliderKey=null,this.openDrawer==="options"&&(this.drawerDirty=!0))}handleLongPress(e){return(e==null?void 0:e.object)===this.fabPanel.mesh?(this.shortcutsOpen=!this.shortcutsOpen,this.shortcutsPanel.mesh.visible=this.shortcutsOpen,this.shortcutsOpen?(this.lastShortcutsSig="",this.shortcutsDirty=!0):this.hoveredShortcutId=null,!0):!1}handleScrollDrawer(e){const t=e>0?1:-1;if(this.openDrawer==="comments"){const i=Math.max(0,this.snapshot.comments.length-5);this.commentsScrollIdx=Math.min(i,Math.max(0,this.commentsScrollIdx+t)),this.drawerDirty=!0}else if(this.openDrawer==="filter"){const i=Math.max(0,this.snapshot.albums.length-6);this.filterScrollIdx=Math.min(i,Math.max(0,this.filterScrollIdx+t)),this.drawerDirty=!0}}closeCurrentDrawer(){const e=this.openDrawer==="comments"||this.snapshot.activeTab==="comments";this.setDrawer("none"),e&&this.snapshot.activeTab==="comments"&&this.callbacks.onSwitchTab(this.lastNonCommentsTab)}handleClick(e){var i,n,r;if(!e)return!1;const t=(i=e.object.userData)==null?void 0:i.vrRole;if(t==="hud-showbar")return this.setBarHidden(!1),!0;if(t==="hud-fab")return this.closeShortcuts(),this.onOpenTextInput("comment"),!0;if(t==="hud-shortcuts"&&e.uv){const a=this.shortcutsPanel.hitTestUv(e.uv);if(!a)return!0;if(a.region.id==="shortcuts-close")this.closeShortcuts();else if(a.region.id.startsWith("sc:")){const o=a.region.data;this.callbacks.onTriggerShortcut(o),this.closeShortcuts()}return!0}if(t==="hud-nav"&&e.uv){const a=this.navPanel.hitTestUv(e.uv);if(!a||a.region.kind==="drag")return!0;const o=a.region.id;if(o==="tab:all"||o==="tab:albums"||o==="tab:search"||o==="tab:comments"){const c=o.slice(4);if(c==="comments"&&this.snapshot.activeTab==="comments"&&this.openDrawer==="comments")return this.closeCurrentDrawer(),!0;c==="albums"&&this.snapshot.activeTab==="albums"&&this.snapshot.activeAlbumId?this.callbacks.onCloseAlbum():this.callbacks.onSwitchTab(c),c==="search"?this.setDrawer("search"):c==="comments"?this.setDrawer("comments"):this.setDrawer("none")}else if(o==="btn:sort")this.toggleDrawer("sort");else if(o==="btn:filter")this.toggleDrawer("filter");else if(o==="btn:options")this.toggleDrawer("options");else if(o==="btn:room")this.toggleDrawer("room");else if(o==="btn:call")this.callbacks.onStartVideoCall();else if(o==="btn:mr"){const c=this.sessionMode==="ar"?"vr":"ar";(r=(n=this.callbacks).onRequestModeSwitch)==null||r.call(n,c)}else o==="btn:hide"?this.setBarHidden(!0):o==="btn:exit"&&this.callbacks.onExitVr();return!0}if(t==="hud-drawer"&&e.uv){const a=this.drawerPanel.hitTestUv(e.uv);return!a||a.region.kind==="drag"||a.region.kind==="slider"||this.handleDrawerAction(a.region.id,a.region.data),!0}return!1}applySliderRatio(e,t){const i=ov.get(e);if(!i)return;const n=i.min+t*(i.max-i.min),r=Math.round(n/i.step)*i.step,a=Math.min(i.max,Math.max(i.min,Number(r.toFixed(3))));if(this.options[e]===a)return;const o={...this.options,[e]:a};this.options=o,this.onOptionsChange(o),this.drawerDirty=!0}handleDrawerAction(e,t){var i,n,r,a;if(e==="drawer-close"){this.closeCurrentDrawer();return}if(this.openDrawer==="options"){if(e==="toggle:overlap"){const o={...this.options,allowOverlap:!this.options.allowOverlap};this.options=o,this.onOptionsChange(o),this.drawerDirty=!0}else if(e==="toggle:freeMove"){const o={...this.options,freeMove:!this.options.freeMove};this.options=o,this.onOptionsChange(o),this.drawerDirty=!0}else if(e==="toggle:passthrough"){const o=this.sessionMode==="ar"?"vr":"ar";(n=(i=this.callbacks).onRequestModeSwitch)==null||n.call(i,o)}else e==="act:recenter"?this.onResetPosition():e==="act:defaults"&&this.onResetDefaults();return}if(this.openDrawer==="sort"&&e.startsWith("sort:")){const[o,c]=e.slice(5).split(":");this.callbacks.onChangeSort(o,c),this.setDrawer("none");return}if(this.openDrawer==="filter"){if(e==="filter:clear")this.callbacks.onAlbumFilterChange([],!1);else if(e==="filter:none"){const o=Ah(this.snapshot.filterNotInAlbum,this.snapshot.filterAlbumIds);this.callbacks.onAlbumFilterChange(o.albumIds,o.notInAlbum)}else if(e==="filter:up")this.handleScrollDrawer(-1);else if(e==="filter:down")this.handleScrollDrawer(1);else if(e.startsWith("filter:alb:")){const o=e.slice(11),c=Rh(this.snapshot.filterAlbumIds,this.snapshot.filterNotInAlbum,o);this.callbacks.onAlbumFilterChange(c.albumIds,c.notInAlbum)}return}if(this.openDrawer==="search"){if(e==="search:input")this.onOpenTextInput("search");else if(e==="search:clear")this.callbacks.onSearchQueryChange("",!0,!1);else if(e==="search:open-filter")this.setDrawer("filter");else if(e==="search:clear-history")this.callbacks.onClearSearchHistory();else if(e.startsWith("search:hist:")){const o=t;this.callbacks.onSearchQueryChange(o,!0,!0)}return}if(this.openDrawer==="comments"){if(e==="comments:up")this.handleScrollDrawer(-1);else if(e==="comments:down")this.handleScrollDrawer(1);else if(e==="comments:add")this.onOpenTextInput("comment");else if(e.startsWith("comment:")){const o=t,c=this.snapshot.comments.find(l=>l.id===o);c&&(this.callbacks.onJumpToComment(c),this.setDrawer("none"))}return}this.openDrawer==="room"&&(e==="room:recenter"?(this.onResetPosition(),this.setDrawer("none")):e==="room:folder"?(a=(r=this.callbacks).onOpenSourcePicker)==null||a.call(r):e==="room:call"?(this.callbacks.onStartVideoCall(),this.setDrawer("none")):e==="room:exit"&&this.callbacks.onExitVr())}redrawNavBar(){const e=this.navPanel.beginDraw(),t=this.navPanel.pixelWidth,i=this.navPanel.pixelHeight;e.fillStyle="rgba(10, 10, 10, 0.92)",Xe(e,4,4,t-8,i-8,28),e.fill(),e.strokeStyle=R.borderStrong,e.lineWidth=2,e.stroke(),e.fillStyle="rgba(255,255,255,0.28)",Xe(e,t*.5-48,10,96,6,3),e.fill();const n=this.snapshot.filterNotInAlbum||this.snapshot.filterAlbumIds.length>0,r=this.snapshot.activeTab==="albums"&&!!this.snapshot.activeAlbumId,a=this.snapshot.videoCallAllowed&&(this.snapshot.peerOnline||this.snapshot.callStatus!=="idle"),o=this.capabilities.ar&&this.capabilities.vr,c=[{id:"drag:grip",icon:"grip",w:50,kind:"drag"},{id:"tab:all",icon:"images",w:68,active:this.snapshot.activeTab==="all"},{id:"tab:albums",icon:r?"arrow-left":"folder-heart",w:68,active:this.snapshot.activeTab==="albums"},{id:"tab:search",icon:"search",w:68,active:this.snapshot.activeTab==="search"||this.openDrawer==="search"},{id:"tab:comments",icon:"message-circle",w:68,active:this.snapshot.activeTab==="comments"||this.openDrawer==="comments",badge:this.snapshot.comments.length>0?String(Math.min(99,this.snapshot.comments.length)):void 0}],l=[{id:"btn:sort",icon:"sort",w:64,active:this.openDrawer==="sort"},{id:"btn:filter",icon:"filter",w:64,active:this.openDrawer==="filter"||n,dotColor:n?R.online:void 0},{id:"btn:options",icon:"sliders",w:64,active:this.openDrawer==="options"},{id:"btn:room",icon:"radio",w:64,active:this.openDrawer==="room",dotColor:this.snapshot.connStatus==="connected"&&this.snapshot.peerOnline?R.online:R.warn},...a?[{id:"btn:call",icon:"video",w:64,active:this.snapshot.callStatus==="active",dotColor:this.snapshot.callStatus==="active"?R.online:void 0}]:[],...o?[{id:"btn:mr",icon:this.sessionMode==="ar"?"glasses":"sparkles",w:64,active:this.sessionMode==="ar"}]:[],{id:"btn:hide",icon:"eye-off",w:64},{id:"btn:exit",icon:"log-out",w:64,tone:"danger"}],h=8,d=2,u=M=>M.reduce((w,y)=>w+y.w,0)+Math.max(0,M.length-1)*h,f=u(c)+h+d+h+u(l);let g=Math.max(16,Math.round((t-f)*.5));const b=26,m=74,p=M=>{const w=this.hoveredNavId===M.id,y=M.kind==="drag";e.fillStyle=M.tone==="danger"?w?"rgba(229,72,77,0.34)":"rgba(229,72,77,0.16)":y?w?"rgba(255,255,255,0.12)":"transparent":M.active?R.surfaceActive:w?R.surfaceHover:R.surface,Xe(e,g,b,M.w,m,18),e.fill(),y||(e.strokeStyle=M.active||w?R.borderStrong:R.border,e.lineWidth=1.5,e.stroke());const C=M.tone==="danger"?R.danger:y?w?R.text:R.textMuted:M.active||w?R.text:R.textSecondary;if(ic(e,M.icon,g+M.w*.5,b+m*.5,32,C,1.9),M.dotColor&&(e.fillStyle=M.dotColor,e.beginPath(),e.arc(g+M.w-13,b+13,5.5,0,Math.PI*2),e.fill()),M.badge){const A=M.badge.length>1?28:22,v=g+M.w-A-5,T=b+5;e.fillStyle=R.accent,Xe(e,v,T,A,20,6),e.fill(),e.fillStyle=R.accentText,e.font=`700 13px ${R.fontMono}`,e.textAlign="center",e.textBaseline="middle",e.fillText(M.badge,v+A*.5,T+10.5)}this.navPanel.addRegion({id:M.id,x:g,y:b,w:M.w,h:m,kind:M.kind??"button"}),g+=M.w+h};for(const M of c)p(M);e.fillStyle=R.border,e.fillRect(g,b+14,d,m-28),g+=d+h;for(const M of l)p(M);this.navPanel.endDraw(),this.navDirty=!1}redrawShowBar(){const e=this.showBarPanel.beginDraw(),t=this.showBarPanel.pixelWidth,i=this.showBarPanel.pixelHeight;e.fillStyle=this.hoveredShowBar?"rgba(34,34,34,0.95)":"rgba(10,10,10,0.88)",Xe(e,4,4,t-8,i-8,28),e.fill(),e.strokeStyle=this.hoveredShowBar?R.borderStrong:R.border,e.lineWidth=2,e.stroke(),ic(e,"eye",54,i*.5,32,R.text,1.9),e.fillStyle=R.text,e.font=`600 24px ${R.fontSans}`,e.textAlign="left",e.textBaseline="middle",e.fillText("Menu",86,i*.52),this.showBarPanel.addRegion({id:"showbar",x:0,y:0,w:t,h:i,kind:"button"}),this.showBarPanel.endDraw(),this.showBarDirty=!1}redrawFab(){const e=this.fabPanel.beginDraw(),t=this.fabPanel.pixelWidth,i=this.fabPanel.pixelHeight;e.fillStyle=this.hoveredFab?"#ffffff":R.accent,e.beginPath(),e.arc(t*.5,i*.5,t*.44,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(0,0,0,0.22)",e.lineWidth=4,e.stroke(),$0(e,t*.5,i*.5,58,R.accentText),this.fabPanel.addRegion({id:"fab",x:0,y:0,w:t,h:i,kind:"button"}),this.fabPanel.endDraw(),this.fabDirty=!1}redrawShortcuts(){const e=this.shortcutsPanel.beginDraw(),t=this.shortcutsPanel.pixelWidth,i=this.shortcutsPanel.pixelHeight;e.fillStyle="rgba(10, 10, 10, 0.94)",Xe(e,4,4,t-8,i-8,24),e.fill(),e.strokeStyle=R.borderStrong,e.lineWidth=2,e.stroke(),e.fillStyle=R.textSecondary,e.font=`600 20px ${R.fontSans}`,e.textAlign="left",e.textBaseline="middle",e.fillText("Quick Overlays",22,36),e.fillStyle=this.hoveredShortcutId==="shortcuts-close"?R.surfaceHover:R.surface,Xe(e,t-62,14,44,44,12),e.fill(),hr(e,t-40,36,20,R.text),this.shortcutsPanel.addRegion({id:"shortcuts-close",x:t-62,y:14,w:44,h:44,kind:"button"});const n=[],r=[];for(let l=0;l<this.snapshot.shortcuts.length;l++){const h=this.snapshot.shortcuts[l];ea(h)?n.push(h):r.push(h)}let a=74;if(n.length>0){const l=Math.min(6,n.length),h=(t-44-(l-1)*10)/l;for(let d=0;d<Math.min(6,n.length);d++){const u=22+d*(h+10),f=`sc:e:${d}`;e.fillStyle=this.hoveredShortcutId===f?R.surfaceActive:R.surface,Xe(e,u,a,h,68,16),e.fill(),e.font=`36px ${R.fontSans}`,e.textAlign="center",e.textBaseline="middle",e.fillText(n[d],u+h*.5,a+36),this.shortcutsPanel.addRegion({id:f,x:u,y:a,w:h,h:68,kind:"button",data:n[d]})}a+=84}const o=2,c=(t-44-12)/o;for(let l=0;l<Math.min(6,r.length);l++){const h=Math.floor(l/o),u=22+l%o*(c+12),f=a+h*62,g=`sc:t:${l}`;Nt(this.shortcutsPanel,e,{id:g,x:u,y:f,w:c,h:52,radius:14,label:r[l],bg:this.hoveredShortcutId===g?R.surfaceActive:R.surface,fg:R.text,font:`500 20px ${R.fontSans}`,border:R.border,data:r[l]})}this.shortcutsPanel.endDraw(),this.shortcutsDirty=!1}redrawDrawer(){if(this.openDrawer==="none")return;const e=this.drawerPanel.beginDraw(),t=this.drawerPanel.pixelWidth,i=this.drawerPanel.pixelHeight;e.fillStyle="rgba(10, 10, 10, 0.94)",Xe(e,4,4,t-8,i-8,26),e.fill(),e.strokeStyle=R.borderStrong,e.lineWidth=2,e.stroke();const n={none:"",search:"Search Gallery",comments:`Comments (${this.snapshot.comments.length})`,options:"VR Viewing Options",sort:"Sort Order",filter:"Album Filter",room:`Room · ${this.snapshot.partyCode}`};e.fillStyle=R.text,e.font=`600 26px ${R.fontSans}`,e.textAlign="left",e.textBaseline="middle",e.fillText(n[this.openDrawer],28,44),e.fillStyle=this.hoveredDrawerId==="drawer-close"?R.surfaceHover:R.surface,Xe(e,t-74,18,52,52,14),e.fill(),hr(e,t-48,44,24,R.text),this.drawerPanel.addRegion({id:"drawer-close",x:t-74,y:18,w:52,h:52,kind:"button"}),e.fillStyle=R.border,e.fillRect(24,80,t-48,2),this.openDrawer==="options"?this.drawOptionsDrawer(e,t,i):this.openDrawer==="sort"?this.drawSortDrawer(e,t):this.openDrawer==="filter"?this.drawFilterDrawer(e,t,i):this.openDrawer==="search"?this.drawSearchDrawer(e,t,i):this.openDrawer==="comments"?this.drawCommentsDrawer(e,t,i):this.openDrawer==="room"&&this.drawRoomDrawer(e,t),this.drawerPanel.endDraw(),this.drawerDirty=!1}drawOptionsDrawer(e,t,i){let n=96;const r=58,a=Zr,o=t-a-lc;for(const f of dh){const g=this.options[f.key],b=(g-f.min)/Math.max(1e-4,f.max-f.min),m=`slider:${f.key}`,p=this.hoveredDrawerId===m||this.activeSliderKey===f.key;e.fillStyle=R.textSecondary,e.font=`500 22px ${R.fontSans}`,e.textAlign="left",e.textBaseline="middle",e.fillText(f.label,28,n+r*.5);const M=n+r*.5;e.fillStyle="rgba(255,255,255,0.16)",Xe(e,a,M-5,o,10,5),e.fill(),e.fillStyle=R.text,Xe(e,a,M-5,o*b,10,5),e.fill(),e.fillStyle=p?"#ffffff":R.text,e.beginPath(),e.arc(a+o*b,M,p?14:11,0,Math.PI*2),e.fill(),e.fillStyle=R.text,e.font=`500 20px ${R.fontMono}`,e.textAlign="right",e.fillText(f.format(g),t-28,M),this.drawerPanel.addRegion({id:m,x:a-14,y:n,w:o+28,h:r,kind:"slider"}),n+=r}const c=i-92,l=66,h=[{id:"toggle:overlap",label:`Overlap: ${this.options.allowOverlap?"On":"Off"}`,active:this.options.allowOverlap},{id:"toggle:freeMove",label:`Free move: ${this.options.freeMove?"On":"Off"}`,active:this.options.freeMove},...this.capabilities.ar&&this.capabilities.vr?[{id:"toggle:passthrough",label:this.sessionMode==="ar"?"Dark VR":"Passthrough",active:this.sessionMode==="ar"}]:[],{id:"act:recenter",label:"Reset view"},{id:"act:defaults",label:"Defaults"}],d=10,u=(t-56-d*(h.length-1))/h.length;for(let f=0;f<h.length;f++){const g=h[f],b=28+f*(u+d),m=this.hoveredDrawerId===g.id;Nt(this.drawerPanel,e,{id:g.id,x:b,y:c,w:u,h:l,radius:16,label:g.label,bg:g.active?R.accent:m?R.surfaceActive:R.surface,fg:g.active?R.accentText:R.text,font:`600 18px ${R.fontSans}`,border:m?R.borderStrong:R.border,truncatePadding:14})}}drawSortDrawer(e,t){let i=108;for(const n of Ch){const r=`sort:${n.sortBy}:${n.sortOrder}`,a=this.snapshot.sortBy===n.sortBy&&this.snapshot.sortOrder===n.sortOrder,o=this.hoveredDrawerId===r;Nt(this.drawerPanel,e,{id:r,x:28,y:i,w:t-56,h:82,radius:18,label:n.label,bg:a?R.surfaceActive:o?R.surfaceHover:R.surface,fg:R.text,font:`${a?600:500} 24px ${R.fontSans}`,border:a?R.borderStrong:R.border,textAlign:"left",textOffsetX:24,truncatePadding:140}),a&&(e.fillStyle=R.online,e.font=`600 24px ${R.fontSans}`,e.textAlign="right",e.textBaseline="middle",e.fillText("Active",t-52,i+41)),i+=96}}drawFilterDrawer(e,t,i){this.clampScrollIndices();const n=new Set(this.snapshot.filterAlbumIds),r=(l,h,d,u,f=!1)=>{Nt(this.drawerPanel,e,{id:l,x:h,y:98,w:d,h:58,radius:14,label:u,bg:f?R.accent:this.hoveredDrawerId===l?R.surfaceActive:R.surface,fg:f?R.accentText:R.text,font:`600 20px ${R.fontSans}`})};r("filter:none",28,280,"Not in any album",this.snapshot.filterNotInAlbum),r("filter:clear",t-180,152,"Clear all",!1);const a=this.snapshot.albums,o=a.slice(this.filterScrollIdx,this.filterScrollIdx+6);let c=174;for(const l of o){const h=`filter:alb:${l.id}`,d=n.has(l.id);Nt(this.drawerPanel,e,{id:h,x:28,y:c,w:t-56,h:62,radius:14,label:l.name,bg:d?R.surfaceActive:this.hoveredDrawerId===h?R.surfaceHover:R.surface,fg:R.text,font:`500 22px ${R.fontSans}`,border:d?R.online:R.border,textAlign:"left",textOffsetX:20,truncatePadding:154}),e.fillStyle=d?R.online:R.textMuted,e.font=`500 20px ${R.fontMono}`,e.textAlign="right",e.textBaseline="middle",e.fillText(d?`✓ ${l.assetCount}`:`${l.assetCount}`,t-48,c+31),c+=70}if(a.length>6){const l=i-74,h=(d,u,f,g)=>{Nt(this.drawerPanel,e,{id:d,x:u,y:l,w:f,h:54,radius:14,label:g,bg:this.hoveredDrawerId===d?R.surfaceActive:R.surface,fg:R.text,font:`600 20px ${R.fontSans}`})};h("filter:up",28,120,"▲ Up"),h("filter:down",162,120,"▼ Down"),e.fillStyle=R.textMuted,e.font=`500 18px ${R.fontMono}`,e.textAlign="right",e.textBaseline="middle",e.fillText(`${this.filterScrollIdx+1}–${Math.min(a.length,this.filterScrollIdx+6)} / ${a.length}`,t-28,l+27)}}drawSearchDrawer(e,t,i){const n=t-230;Nt(this.drawerPanel,e,{id:"search:input",x:28,y:106,w:n,h:74,radius:16,label:this.snapshot.searchInput||"Tap to search by filename…",bg:this.hoveredDrawerId==="search:input"?R.surfaceHover:R.surface,fg:this.snapshot.searchInput?R.text:R.textMuted,font:`500 24px ${R.fontSans}`,border:R.borderStrong,textAlign:"left",textOffsetX:20,truncatePadding:36});const r=28+n+12;Nt(this.drawerPanel,e,{id:"search:clear",x:r,y:106,w:76,h:74,radius:16,label:"Clr",bg:this.hoveredDrawerId==="search:clear"?R.surfaceActive:R.surface,fg:R.textSecondary,font:`500 20px ${R.fontSans}`,truncate:!1});const a=r+88,o=t-a-28;Nt(this.drawerPanel,e,{id:"search:open-filter",x:a,y:106,w:o,h:74,radius:16,label:"Filter",bg:this.hoveredDrawerId==="search:open-filter"?R.surfaceActive:R.surface,fg:R.text,font:`500 20px ${R.fontSans}`}),e.fillStyle=R.textSecondary,e.font=`500 20px ${R.fontSans}`,e.textAlign="left",e.textBaseline="middle";const c=this.snapshot.loadingSearch?"Searching…":`${this.snapshot.searchResults.length} results shown in carousel`;if(e.fillText(c,32,214),this.snapshot.searchHistory.length>0){e.fillStyle=R.textMuted,e.font=`600 18px ${R.fontMono}`,e.fillText("RECENT",32,268),e.fillStyle=R.danger,e.textAlign="right",e.fillText("Clear history",t-32,268),this.drawerPanel.addRegion({id:"search:clear-history",x:t-180,y:248,w:152,h:42,kind:"button"});let l=28,h=296;for(let d=0;d<Math.min(10,this.snapshot.searchHistory.length);d++){const u=this.snapshot.searchHistory[d];e.font=`500 21px ${R.fontSans}`;const f=Math.min(260,Math.max(100,e.measureText(u).width+40));if(l+f>t-28&&(l=28,h+=64),h+52>i-16)break;const g=`search:hist:${d}`;Nt(this.drawerPanel,e,{id:g,x:l,y:h,w:f,h:52,radius:14,label:u,bg:this.hoveredDrawerId===g?R.surfaceActive:R.surface,fg:R.text,font:`500 21px ${R.fontSans}`,border:R.border,truncatePadding:24,data:u}),l+=f+12}}}drawCommentsDrawer(e,t,i){this.clampScrollIndices();const n=this.snapshot.comments;if(n.length===0)e.fillStyle=R.textMuted,e.font=`500 24px ${R.fontSans}`,e.textAlign="center",e.textBaseline="middle",e.fillText("No comments yet — tap the chat button to add one",t*.5,i*.48);else{const o=n.slice(this.commentsScrollIdx,this.commentsScrollIdx+5);let c=98;for(let l=0;l<o.length;l++){const h=o[l],d=`comment:${h.id}`,u=this.hoveredDrawerId===d;Nt(this.drawerPanel,e,{id:d,x:28,y:c,w:t-56,h:86,radius:16,bg:u?R.surfaceHover:R.surface,border:u?R.borderStrong:R.border,data:h.id}),e.fillStyle=R.text,e.font=`500 22px ${R.fontSans}`,e.textAlign="left",e.textBaseline="middle",e.fillText(ui(e,h.text,t-110),48,c+32),e.fillStyle=R.textMuted,e.font=`500 18px ${R.fontMono}`,e.fillText(ui(e,Ph(h),t-110),48,c+62),c+=96}}const r=i-76,a=(o,c,l,h,d=!1)=>{Nt(this.drawerPanel,e,{id:o,x:c,y:r,w:l,h:54,radius:14,label:h,bg:d?R.accent:this.hoveredDrawerId===o?R.surfaceActive:R.surface,fg:d?R.accentText:R.text,font:`600 20px ${R.fontSans}`})};n.length>5&&(a("comments:up",28,120,"▲ Newer"),a("comments:down",160,120,"▼ Older")),a("comments:add",t-210,182,"+ Comment",!0)}drawRoomDrawer(e,t){var a;let i=108;const n=(o,c,l)=>{e.fillStyle=R.surface,Xe(e,28,i,t-56,68,16),e.fill(),e.fillStyle=R.textSecondary,e.font=`500 22px ${R.fontSans}`,e.textAlign="left",e.textBaseline="middle",e.fillText(o,52,i+34),e.fillStyle=R.text,e.font=`500 22px ${R.fontMono}`,e.textAlign="right";const h=t-240,d=ui(e,c,h);e.fillText(d,t-52,i+34),l&&(e.fillStyle=l,e.beginPath(),e.arc(t-64-e.measureText(d).width-14,i+34,7,0,Math.PI*2),e.fill()),i+=80};n("Host",this.snapshot.presence.hosts>0?"Online":"Offline",this.snapshot.presence.hosts>0?R.online:R.warn),n("Visitor",this.snapshot.presence.visitors>0?`${this.snapshot.presence.visitors} joined`:"Waiting",this.snapshot.presence.visitors>0?R.online:R.warn),n("Source",(a=this.snapshot.sourceStatus)!=null&&a.ready?`${this.snapshot.sourceStatus.sourceName||"Gallery"}${typeof this.snapshot.sourceStatus.itemCount=="number"?` (${this.snapshot.sourceStatus.itemCount})`:""}`:"Not attached"),i+=16;const r=[{id:"room:recenter",label:"Recenter view"}];this.callbacks.onOpenSourcePicker&&r.push({id:"room:folder",label:"Switch source"}),this.snapshot.videoCallAllowed&&this.snapshot.peerOnline&&r.push({id:"room:call",label:this.snapshot.callStatus==="active"?"Show video call":"Start video call"}),r.push({id:"room:exit",label:"Exit VR",danger:!0});for(const o of r){const c=this.hoveredDrawerId===o.id;Nt(this.drawerPanel,e,{id:o.id,x:28,y:i,w:t-56,h:66,radius:16,label:o.label,bg:o.danger?c?"rgba(229,72,77,0.32)":"rgba(229,72,77,0.16)":c?R.surfaceActive:R.surface,fg:o.danger?R.danger:R.text,font:`600 22px ${R.fontSans}`}),i+=78}}update(){this.barHidden?this.showBarDirty&&this.redrawShowBar():(this.navDirty&&this.redrawNavBar(),this.fabDirty&&this.redrawFab(),this.shortcutsOpen&&this.shortcutsDirty&&this.redrawShortcuts(),this.openDrawer!=="none"&&this.drawerDirty&&this.redrawDrawer())}dispose(){this.navPanel.dispose(),this.showBarPanel.dispose(),this.drawerPanel.dispose(),this.fabPanel.dispose(),this.shortcutsPanel.dispose()}}function cc(s){return Number.isFinite(s)?s>1?Math.min(1,Math.max(0,s/100)):Math.min(1,Math.max(0,s)):.5}class cv{constructor(e){_(this,"root",new ei);_(this,"interactables",[]);_(this,"callbacks");_(this,"resolveAnchor");_(this,"overlayMap",new Map);_(this,"typingPanel");_(this,"typingSig","");_(this,"activeSearchTypingText","");_(this,"remoteHeartPanel");_(this,"lastRemoteHeartId",-1);_(this,"remoteHeartTimer",0);_(this,"remoteHeartTarget",new B);_(this,"tmpPos",new B);_(this,"tmpRel",new B);_(this,"placedX",[]);_(this,"placedY",[]);_(this,"lastDragEmitAt",0);_(this,"lastOverlaysRef",null);this.callbacks=e.callbacks,this.resolveAnchor=e.resolveAnchor,this.root.name="vr-spatial-overlays",this.typingPanel=new Ht({pixelWidth:720,pixelHeight:160,worldWidth:.72,worldHeight:.16,name:"vr-typing-indicator",renderOrder:72,depthTest:!1}),this.typingPanel.mesh.visible=!1,this.root.add(this.typingPanel.mesh),this.remoteHeartPanel=new Ht({pixelWidth:192,pixelHeight:192,worldWidth:.28,worldHeight:.28,name:"vr-remote-heart-burst",renderOrder:73,depthTest:!1}),this.remoteHeartPanel.mesh.visible=!1;const t=this.remoteHeartPanel.beginDraw();_o(t,96,100,120,!0,R.heart),this.remoteHeartPanel.endDraw(),this.root.add(this.remoteHeartPanel.mesh)}rebuildInteractables(){this.interactables.length=0;for(const e of this.overlayMap.values())this.interactables.push(e.panel.mesh)}createOverlayPanel(e,t){const i=new Ht({pixelWidth:t?180:640,pixelHeight:t?180:108,worldWidth:t?.2:.64,worldHeight:t?.2:.108,name:`vr-overlay:${e.id}`,renderOrder:70,depthTest:!1});return i.mesh.userData={vrRole:"overlay-item",overlayId:e.id,vrGrabbableId:`overlay:${e.id}`},this.drawOverlay(i,e,t),i}drawOverlay(e,t,i){const n=e.beginDraw(),r=e.pixelWidth,a=e.pixelHeight;if(i)n.font=`108px ${R.fontSans}`,n.textAlign="center",n.textBaseline="middle",n.fillText(t.text,r*.5,a*.54),e.addRegion({id:"body",x:0,y:0,w:r,h:a,kind:"drag"});else{n.fillStyle="rgba(10, 10, 10, 0.90)",Xe(n,4,4,r-8,a-8,28),n.fill(),n.strokeStyle=R.borderStrong,n.lineWidth=2,n.stroke(),n.fillStyle=R.text,n.font=`500 28px ${R.fontSans}`,n.textAlign="left",n.textBaseline="middle",n.fillText(ui(n,t.text,r-96),28,a*.52);const o=r-66,c=26;Nt(e,n,{id:"close",x:o,y:c,w:48,h:48,radius:14,bg:R.surface}),hr(n,o+24,c+24,20,R.textSecondary),e.addRegion({id:"body",x:4,y:4,w:o-8,h:a-8,kind:"drag"})}e.endDraw()}isTriggerGrabHit(e){var r;if(((r=e.object.userData)==null?void 0:r.vrRole)!=="overlay-item"||!e.uv)return!1;const t=e.object.userData.overlayId,i=this.overlayMap.get(t);if(!i)return!1;const n=i.panel.hitTestUv(e.uv);return(n==null?void 0:n.region.id)!=="close"}getOverlayObjectById(e){var t;return((t=this.overlayMap.get(e))==null?void 0:t.panel.mesh)??null}setSearchTypingText(e){this.activeSearchTypingText=e}emitOverlayMove(e,t,i,n){this.lastDragEmitAt=n,e.lastEmittedX=t,e.lastEmittedY=i,e.pendingMove=null,this.callbacks.onMoveOverlay(e.id,t,i)}handleOverlayGrabMove(e,t,i){const n=this.overlayMap.get(e);if(!n)return;n.userDragged=!0,n.positioned=!0,this.tmpRel.copy(n.panel.mesh.position).sub(t);const r=Math.cos(-i),a=Math.sin(-i),o=this.tmpRel.x*r-this.tmpRel.z*a,c=this.tmpRel.x*a+this.tmpRel.z*r,l=Math.max(.5,-c),h=Math.min(.92,Math.max(.08,.5+o/(l*1.45))),d=Math.min(.88,Math.max(.08,.5-this.tmpRel.y/(l*1.05))),u=performance.now();if(u-this.lastDragEmitAt<45){n.pendingMove={nx:h,ny:d};return}this.emitOverlayMove(n,h,d,u)}handleOverlayGrabEnd(e){const t=this.overlayMap.get(e);t!=null&&t.pendingMove&&this.emitOverlayMove(t,t.pendingMove.nx,t.pendingMove.ny,performance.now())}handleClick(e){var r;if(!e||((r=e.object.userData)==null?void 0:r.vrRole)!=="overlay-item"||!e.uv)return!1;const t=e.object.userData.overlayId,i=this.overlayMap.get(t);if(!i)return!1;if(i.isEmoji)return this.callbacks.onRemoveOverlay(t),!0;const n=i.panel.hitTestUv(e.uv);return(n==null?void 0:n.region.id)==="close"&&this.callbacks.onRemoveOverlay(t),!0}updateSnapshot(e){if(e.overlays!==this.lastOverlaysRef&&(e.overlays.length>0||this.overlayMap.size>0)){this.lastOverlaysRef=e.overlays;const t=new Set;let i=!1;for(const n of e.overlays){t.add(n.id);const r=this.overlayMap.get(n.id);if(r)(Math.abs(n.x-r.lastRemoteX)>.001||Math.abs(n.y-r.lastRemoteY)>.001)&&(r.lastRemoteX=n.x,r.lastRemoteY=n.y,Math.abs(n.x-r.lastEmittedX)<=.005&&Math.abs(n.y-r.lastEmittedY)<=.005||(r.userDragged=!1)),r.item=n,r.lastText!==n.text&&(r.lastText=n.text,r.isEmoji=ea(n.text),this.drawOverlay(r.panel,n,r.isEmoji));else{const a=ea(n.text),o=this.createOverlayPanel(n,a);this.root.add(o.mesh),this.overlayMap.set(n.id,{id:n.id,item:n,panel:o,isEmoji:a,positioned:!1,userDragged:!1,lastText:n.text,lastRemoteX:n.x,lastRemoteY:n.y,lastEmittedX:Number.NaN,lastEmittedY:Number.NaN,pendingMove:null,slotIndex:0}),i=!0}}for(const[n,r]of this.overlayMap.entries())t.has(n)||(this.root.remove(r.panel.mesh),r.panel.dispose(),this.overlayMap.delete(n),i=!0);i&&this.rebuildInteractables()}if(!this.activeSearchTypingText&&!e.typingText&&e.remoteTypingItems.length===0)this.typingSig!==""&&(this.typingSig="",this.typingPanel.mesh.visible=!1);else{const t=[];this.activeSearchTypingText?t.push({label:"Search",text:this.activeSearchTypingText}):e.typingText&&t.push({label:"You",text:e.typingText});for(const n of e.remoteTypingItems)t.push({label:e.peerRoleLabel,text:n.text});let i="";for(let n=0;n<t.length;n++)n>0&&(i+="|"),i+=`${t[n].label}:${t[n].text}`;if(i!==this.typingSig){this.typingSig=i,this.typingPanel.mesh.visible=!0;const n=this.typingPanel.beginDraw(),r=this.typingPanel.pixelWidth;let a=10;const o=Math.min(2,t.length);for(let c=0;c<o;c++){const l=t[c];n.fillStyle="rgba(10, 10, 10, 0.92)",Xe(n,8,a,r-16,66,20),n.fill(),n.strokeStyle=R.borderStrong,n.lineWidth=2,n.stroke(),n.fillStyle=R.textMuted,n.font=`600 18px ${R.fontMono}`,n.textAlign="left",n.textBaseline="middle";const h=`${l.label}: `;n.fillText(h,28,a+34);const d=n.measureText(h).width;n.fillStyle=R.text,n.font=`500 22px ${R.fontSans}`,n.fillText(W0(n,l.text+"▏",r-56-d),28+d,a+34),a+=76}this.typingPanel.endDraw()}}e.remoteHeartBurst&&e.remoteHeartBurst.id!==this.lastRemoteHeartId&&(this.lastRemoteHeartId=e.remoteHeartBurst.id,this.remoteHeartTimer=.78,this.resolveAnchor(e.remoteHeartBurst.anchor,e.remoteHeartBurst.x/100,e.remoteHeartBurst.y/100,this.remoteHeartTarget),this.remoteHeartPanel.mesh.position.copy(this.remoteHeartTarget),this.remoteHeartPanel.mesh.visible=!0)}update(e,t,i,n=performance.now()){if(this.overlayMap.size===0&&!this.typingPanel.mesh.visible&&this.remoteHeartTimer<=0)return;const r=Math.min(.05,e),a=this.overlayMap.size>0?Date.now():0,o=n,{fx:c,fz:l,rx:h,rz:d}=zn(i);this.placedX.length=0,this.placedY.length=0;for(const u of this.overlayMap.values()){u.pendingMove&&o-this.lastDragEmitAt>=45&&this.emitOverlayMove(u,u.pendingMove.nx,u.pendingMove.ny,o);const f=u.item.expiresAt-a;if(f<=0){u.panel.mesh.visible=!1;continue}if(u.panel.mesh.visible=!0,!u.userDragged){const b=cc(u.item.x),m=cc(u.item.y);if(u.item.anchor&&!u.isEmoji)this.resolveAnchor(u.item.anchor,b,m,this.tmpPos);else{const M=u.isEmoji?(b-.5)*1.15:(b-.5)*.7;let w=(.5-m)*(u.isEmoji?.92:.78);for(let y=0;y<6;y++){let C=!1;for(let A=0;A<this.placedY.length;A++)if(Math.abs(this.placedY[A]-w)<.125&&Math.abs(this.placedX[A]-M)<.36){C=!0;break}if(!C)break;w-=.135}this.placedX.push(M),this.placedY.push(w),this.tmpPos.set(t.x+c*1.42+h*M,t.y+w,t.z+l*1.42+d*M)}u.positioned?u.panel.mesh.position.lerp(this.tmpPos,Math.min(1,r*12)):(u.panel.mesh.position.copy(this.tmpPos),u.positioned=!0)}u.panel.mesh.lookAt(t);const g=f<450?Math.max(0,f/450):1;u.panel.material.opacity=g}if(this.typingPanel.mesh.visible&&(this.typingPanel.mesh.position.set(t.x+c*1.35,t.y+.36,t.z+l*1.35),this.typingPanel.mesh.lookAt(t)),this.remoteHeartTimer>0){this.remoteHeartTimer=Math.max(0,this.remoteHeartTimer-r);const u=1-this.remoteHeartTimer/.78,f=u<.28?.35+u/.28*.95:1.3-(u-.28)*.35;this.remoteHeartPanel.mesh.scale.setScalar(f),this.remoteHeartPanel.material.opacity=u>.6?Math.max(0,(1-u)/.4):1,this.remoteHeartPanel.mesh.position.set(this.remoteHeartTarget.x,this.remoteHeartTarget.y+u*.12,this.remoteHeartTarget.z),this.remoteHeartPanel.mesh.lookAt(t),this.remoteHeartTimer<=0&&(this.remoteHeartPanel.mesh.visible=!1)}}dispose(){for(const e of this.overlayMap.values())e.panel.dispose();this.overlayMap.clear(),this.typingPanel.dispose(),this.remoteHeartPanel.dispose()}}const hv=""+new URL("../assets/xrkeys.BAQbQCat.glb",import.meta.url).href,dv={key1:["q","Q","1"],key2:["w","W","2"],key3:["e","E","3"],key4:["r","R","4"],key5:["t","T","5"],key6:["y","Y","6"],key7:["u","U","7"],key8:["i","I","8"],key9:["o","O","9"],key10:["p","P","0"],key11:["a","A","@"],key12:["s","S","#"],key13:["d","D","$"],key14:["f","F","&"],key15:["g","G","*"],key16:["h","H","("],key17:["j","J",")"],key18:["k","K","'"],key19:["l","L",'"'],key21:["z","Z","-"],key22:["x","X","+"],key23:["c","C","="],key24:["v","V","/"],key25:["b","B",";"],key26:["n","N",":"],key27:["m","M","_"],key28:[",",",","!"],key29:[".",".","?"],keyspace:[" "," "," "]},hc=[["1","2","3","4","5","6","7","8","9","0"],["q","w","e","r","t","y","u","i","o","p"],["a","s","d","f","g","h","j","k","l","⌫"],["⇧","z","x","c","v","b","n","m",".","↵"],["Space"]];class uv{constructor(e){_(this,"root",new ei);_(this,"interactables",[]);_(this,"callbacks");_(this,"fallbackPanel",null);_(this,"xrKeysGroup",new ei);_(this,"xrKeyboards",[]);_(this,"xrKeysMeta",[]);_(this,"xrKeyMask",null);_(this,"xrLongKeyMask",null);_(this,"xrSpaceKeyMask",null);_(this,"xrKeysMat",null);_(this,"xrMaskMat",null);_(this,"xrKeysetIndex",0);_(this,"xrUpper",!1);_(this,"xrNumber",!1);_(this,"xrLoadStarted",!1);_(this,"xrLoaded",!1);_(this,"xrLoadFailed",!1);_(this,"xrHoveredKeyMeta",null);_(this,"xrPressed",!1);_(this,"disposed",!1);_(this,"fallbackShift",!1);_(this,"fallbackHoveredKey",null);_(this,"fallbackDirty",!0);_(this,"active",!1);_(this,"mode","comment");_(this,"text","");_(this,"hiddenInput");_(this,"handleNativeInput",()=>{if(!this.active)return;const e=this.hiddenInput.value.slice(0,140);e!==this.text&&(this.text=e,this.callbacks.onTextChange(this.mode,this.text))});_(this,"handleNativeKeydown",e=>{this.active&&(e.key==="Enter"?(e.preventDefault(),e.stopPropagation(),this.applyCharacter("enter")):e.key==="Escape"&&(e.preventDefault(),e.stopPropagation(),this.close(!0)))});_(this,"xrKeyBounds",[]);this.callbacks=e,this.root.name="vr-text-input-root",this.root.visible=!1,this.xrKeysGroup.position.set(0,0,0),this.xrKeysGroup.rotation.x=Math.PI*.34,this.xrKeysGroup.scale.setScalar(2.2),this.root.add(this.xrKeysGroup),this.hiddenInput=document.createElement("input"),this.hiddenInput.type="text",this.hiddenInput.autocomplete="off",this.hiddenInput.tabIndex=-1,this.hiddenInput.setAttribute("aria-hidden","true"),this.hiddenInput.setAttribute("aria-label","VR text input"),this.hiddenInput.style.cssText="position:fixed;left:-9999px;bottom:0;width:1px;height:1px;opacity:0;pointer-events:none;font-size:16px;",this.hiddenInput.addEventListener("input",this.handleNativeInput),this.hiddenInput.addEventListener("keydown",this.handleNativeKeydown),document.body.appendChild(this.hiddenInput)}ensureFallbackPanel(){if(!this.fallbackPanel){const e=new Ht({pixelWidth:960,pixelHeight:420,worldWidth:.78,worldHeight:.34,name:"vr-kbd-fallback",renderOrder:60,depthTest:!1});e.mesh.position.set(0,0,0),e.mesh.userData={vrRole:"kbd-fallback",vrGrabbableId:"keyboard"},this.root.add(e.mesh),this.interactables.push(e.mesh),this.fallbackPanel=e}return this.fallbackPanel}disposeObjectTree(e,t){const i=new Set,n=new Set,r=new Set;e.traverse(a=>{const o=a;if(o.isMesh){o.geometry&&i.add(o.geometry);const c=Array.isArray(o.material)?o.material:o.material?[o.material]:[];for(const l of c){n.add(l);const h=l;h.map&&h.map!==t&&r.add(h.map)}}});for(const a of i)a.dispose();for(const a of r)a.dispose();for(const a of n)a.dispose()}async loadXrKeysGlb(){if(!this.xrLoadStarted){this.xrLoadStarted=!0;try{const{GLTFLoader:e}=await Fh(async()=>{const{GLTFLoader:w}=await import("./vr-gltf.BVBIrPoq.js");return{GLTFLoader:w}},[],import.meta.url);if(this.disposed)return;const n=(await new e().loadAsync(hv)).scene;if(this.disposed){this.disposeObjectTree(n);return}const r=n.getObjectByName("lowercase"),a=n.getObjectByName("uppercase"),o=n.getObjectByName("number"),c=n.getObjectByName("shortkeymask"),l=n.getObjectByName("longkeymask"),h=n.getObjectByName("spacemask");if(!r||!a||!o||!c||!l||!h){this.disposeObjectTree(n),this.xrLoadFailed=!0,this.ensureFallbackPanel().mesh.visible=!0,this.fallbackDirty=!0;return}const d=r.material,u=(d==null?void 0:d.map)??null,f=new Set([r,a,o,c,l,h]),g=new Set,b=new Set,m=new Set;n.traverse(w=>{const y=w;if(!y.isMesh)return;!f.has(y)&&y.geometry&&b.add(y.geometry);const C=Array.isArray(y.material)?y.material:y.material?[y.material]:[];for(const A of C){g.add(A);const v=A;v.map&&v.map!==u&&m.add(v.map)}});const p=new Xt({map:u,transparent:!0,side:_t,depthTest:!1,depthWrite:!1});r.material=p,a.material=p,o.material=p,r.renderOrder=60,a.renderOrder=60,o.renderOrder=60,r.userData={vrRole:"kbd-xrkeys",vrGrabbableId:"keyboard"},a.userData={vrRole:"kbd-xrkeys",vrGrabbableId:"keyboard"},o.userData={vrRole:"kbd-xrkeys",vrGrabbableId:"keyboard"};const M=new Xt({color:6712947,transparent:!0,opacity:.72,side:_t,depthTest:!1,depthWrite:!1});c.material=M,l.material=M,h.material=M,c.renderOrder=61,l.renderOrder=61,h.renderOrder=61,c.position.y=5e-4,l.position.y=5e-4,h.position.y=5e-4,c.visible=!1,l.visible=!1,h.visible=!1;for(const w of b)w.dispose();for(const w of m)w.dispose();for(const w of g)w.dispose();if(this.xrKeysMat=p,this.xrMaskMat=M,this.xrKeyboards=[r,a,o],this.xrKeyMask=c,this.xrLongKeyMask=l,this.xrSpaceKeyMask=h,this.xrKeysMeta=n.children.filter(w=>w.name.startsWith("key")),this.xrKeyBounds=this.xrKeysMeta.map(w=>{const y=w.name,C=y==="keyspace"?.06675:y==="keydelete"||y==="keyenter"||y==="keyset"?.03225:.015;return{meta:w,x:w.position.x,z:w.position.z,halfW:C,halfH:.015}}),this.xrKeysGroup.add(r,a,o,c,l,h),this.interactables.push(r,a,o),this.xrLoaded=!0,this.fallbackPanel){const w=this.fallbackPanel.mesh,y=this.interactables.indexOf(w);y>=0&&this.interactables.splice(y,1),this.root.remove(w),this.fallbackPanel.dispose(),this.fallbackPanel=null}this.syncXrKeysetVisibility()}catch{this.disposed||(this.xrLoadFailed=!0,this.ensureFallbackPanel().mesh.visible=!0,this.fallbackDirty=!0)}}}syncXrKeysetVisibility(){for(let e=0;e<this.xrKeyboards.length;e++)this.xrKeyboards[e].visible=e===this.xrKeysetIndex,this.xrKeyboards[e].position.y=e===this.xrKeysetIndex?0:-.01}updateXrKeyHighlight(){this.xrKeyMask&&(this.xrKeyMask.visible=!1),this.xrLongKeyMask&&(this.xrLongKeyMask.visible=!1),this.xrSpaceKeyMask&&(this.xrSpaceKeyMask.visible=!1);const e=this.xrHoveredKeyMeta;if(!this.active||!this.xrLoaded||!e)return;const t=e.name,i=t==="keyspace"?this.xrSpaceKeyMask:t==="keydelete"||t==="keyenter"||t==="keyset"?this.xrLongKeyMask:this.xrKeyMask;i&&(i.position.set(e.position.x,8e-4,e.position.z),i.visible=!0,this.xrMaskMat&&this.xrMaskMat.color.setHex(this.xrPressed?16777215:6712947))}focusHiddenInput(){if(this.active)try{this.hiddenInput.focus({preventScroll:!0})}catch{}}isOpen(){return this.active}getMode(){return this.mode}getText(){return this.text}open(e,t,i,n){this.active=!0,this.mode=e,this.text=t.slice(0,140),this.xrUpper=!1,this.xrNumber=!1,this.xrKeysetIndex=0,this.fallbackShift=!1,this.xrHoveredKeyMeta=null,this.xrPressed=!1,this.fallbackHoveredKey=null,this.root.visible=!0,this.xrLoadStarted||this.loadXrKeysGlb(),!this.xrLoaded||this.xrLoadFailed?this.ensureFallbackPanel().mesh.visible=!0:this.fallbackPanel&&(this.fallbackPanel.mesh.visible=!1),this.fallbackDirty=!0,this.syncXrKeysetVisibility(),this.updateXrKeyHighlight();const{fx:r,fz:a}=zn(n);this.root.position.set(i.x+r*.92,i.y-.34,i.z+a*.92),this.root.rotation.set(-.22,n,0),this.hiddenInput.tabIndex=0,this.hiddenInput.removeAttribute("aria-hidden"),this.hiddenInput.value=this.text,this.focusHiddenInput()}syncExternalText(e){this.active&&e!==this.text&&(this.text=e.slice(0,140),this.hiddenInput.value=this.text)}close(e=!0){if(!this.active)return;const t=this.mode;this.active=!1,this.root.visible=!1,this.xrHoveredKeyMeta=null,this.xrPressed=!1,this.fallbackHoveredKey=null,this.updateXrKeyHighlight(),this.hiddenInput.blur(),this.hiddenInput.tabIndex=-1,this.hiddenInput.setAttribute("aria-hidden","true"),e&&this.callbacks.onClose(t)}applyCharacter(e){if(this.active){if(e==="delete"||e==="⌫")this.text=this.text.slice(0,-1);else if(e==="enter"||e==="↵"){const t=this.text.trim();this.callbacks.onSubmit(this.mode,t),this.mode==="comment"&&(this.text=""),this.close(!1),this.hiddenInput.value=this.text;return}else this.text=(this.text+e).slice(0,140);this.hiddenInput.value=this.text,this.callbacks.onTextChange(this.mode,this.text)}}handleHover(e){var r,a;if(!this.active)return;const t=(r=e==null?void 0:e.object.userData)==null?void 0:r.vrRole;let i=null;t==="kbd-fallback"&&(e!=null&&e.uv)&&this.fallbackPanel&&(i=((a=this.fallbackPanel.hitTestUv(e.uv))==null?void 0:a.region.id)??null),i!==this.fallbackHoveredKey&&(this.fallbackHoveredKey=i,this.fallbackDirty=!0);const n=t==="kbd-xrkeys"&&(e!=null&&e.uv)?this.findXrKeyByUv(e.uv):null;n!==this.xrHoveredKeyMeta&&(this.xrHoveredKeyMeta=n,this.updateXrKeyHighlight())}handlePointerDown(e){var i;if(!this.active||!e)return!1;const t=(i=e.object.userData)==null?void 0:i.vrRole;return t==="kbd-xrkeys"?(e.uv&&(this.xrHoveredKeyMeta=this.findXrKeyByUv(e.uv)),this.xrPressed=!0,this.updateXrKeyHighlight(),!0):t==="kbd-fallback"}handlePointerUp(){this.xrPressed&&(this.xrPressed=!1,this.updateXrKeyHighlight())}handleClick(e){var i;if(!this.active||!e)return!1;const t=(i=e.object.userData)==null?void 0:i.vrRole;if(t==="kbd-fallback"&&e.uv&&this.fallbackPanel){const n=this.fallbackPanel.hitTestUv(e.uv);if(!n)return!0;const r=n.region.id.startsWith("k:")?n.region.id.slice(2):n.region.id;return r==="⇧"?(this.fallbackShift=!this.fallbackShift,this.fallbackDirty=!0):r==="Space"?this.applyCharacter(" "):r==="⌫"||r==="↵"?this.applyCharacter(r):(this.applyCharacter(this.fallbackShift?r.toUpperCase():r),this.fallbackShift&&(this.fallbackShift=!1,this.fallbackDirty=!0)),this.focusHiddenInput(),!0}if(t==="kbd-xrkeys"&&e.uv){const n=this.findXrKeyByUv(e.uv);return n&&this.triggerXrKey(n.name),this.focusHiddenInput(),!0}return!1}findXrKeyByUv(e){const t=(e.x-.5)*.3495,i=(e.y*3-this.xrKeysetIndex-.5)*.1425,n=this.xrKeyBounds;for(let r=0;r<n.length;r++){const a=n[r];if(Math.abs(a.x-t)<a.halfW&&Math.abs(a.z-i)<a.halfH)return a.meta}return null}triggerXrKey(e){const t=dv[e];if(t){this.applyCharacter(t[this.xrKeysetIndex]),this.xrUpper&&!this.xrNumber&&e!=="keyspace"&&(this.xrUpper=!1,this.xrKeysetIndex=0,this.syncXrKeysetVisibility());return}switch(e){case"keydelete":this.applyCharacter("delete");break;case"keyenter":this.applyCharacter("enter");break;case"key20":this.xrNumber?this.applyCharacter("%"):(this.xrUpper=!this.xrUpper,this.xrKeysetIndex=this.xrUpper?1:0,this.syncXrKeysetVisibility());break;case"keyset":this.xrNumber?(this.xrNumber=!1,this.xrKeysetIndex=this.xrUpper?1:0):(this.xrNumber=!0,this.xrKeysetIndex=2),this.syncXrKeysetVisibility();break}}update(e=0){var t;this.active&&(t=this.fallbackPanel)!=null&&t.mesh.visible&&this.fallbackDirty&&this.redrawFallbackKeyboard()}redrawFallbackKeyboard(){const e=this.ensureFallbackPanel(),t=e.beginDraw(),i=e.pixelWidth,n=e.pixelHeight;t.fillStyle="rgba(10, 10, 10, 0.94)",Xe(t,4,4,i-8,n-8,24),t.fill(),t.strokeStyle=R.border,t.lineWidth=2,t.stroke();const r=18,a=10,o=(n-r*2-a*4)/5;for(let c=0;c<hc.length;c++){const l=hc[c],h=r+c*(o+a);if(l.length===1&&l[0]==="Space"){const u=i*.52,f=(i-u)*.5,g="k:Space";Nt(e,t,{id:g,x:f,y:h,w:u,h:o,radius:14,label:"Space",bg:this.fallbackHoveredKey===g?R.surfaceActive:R.surface,fg:R.textSecondary,font:`500 22px ${R.fontSans}`,border:R.border,truncate:!1});continue}const d=(i-r*2-a*(l.length-1))/l.length;for(let u=0;u<l.length;u++){const f=l[u],g=this.fallbackShift&&f.length===1?f.toUpperCase():f,b=r+u*(d+a),m=`k:${f}`,p=f==="⇧"&&this.fallbackShift,M=this.fallbackHoveredKey===m;Nt(e,t,{id:m,x:b,y:h,w:d,h:o,radius:12,label:g,bg:p?R.accent:M?R.surfaceActive:R.surface,fg:p?R.accentText:R.text,font:`500 26px ${R.fontSans}`,border:M?R.borderStrong:R.border,truncate:!1})}}e.endDraw(),this.fallbackDirty=!1}dispose(){var e,t,i,n,r,a,o,c;this.disposed=!0,this.close(!1),this.hiddenInput.removeEventListener("input",this.handleNativeInput),this.hiddenInput.removeEventListener("keydown",this.handleNativeKeydown),this.hiddenInput.remove(),(e=this.fallbackPanel)==null||e.dispose(),this.fallbackPanel=null;for(const l of this.xrKeyboards)l.geometry.dispose();this.xrKeyboards=[],(t=this.xrKeyMask)==null||t.geometry.dispose(),(i=this.xrLongKeyMask)==null||i.geometry.dispose(),(n=this.xrSpaceKeyMask)==null||n.geometry.dispose(),this.xrKeyMask=null,this.xrLongKeyMask=null,this.xrSpaceKeyMask=null,(a=(r=this.xrKeysMat)==null?void 0:r.map)==null||a.dispose(),(o=this.xrKeysMat)==null||o.dispose(),this.xrKeysMat=null,(c=this.xrMaskMat)==null||c.dispose(),this.xrMaskMat=null,this.xrKeysMeta=[]}}class fv{constructor(e){_(this,"root",new ei);_(this,"interactables",[]);_(this,"callbacks");_(this,"frameMesh");_(this,"frameMat");_(this,"remoteVideoMesh");_(this,"remoteVideoMat");_(this,"localPipMesh");_(this,"localPipMat");_(this,"uiPanel");_(this,"remoteVideoEl",null);_(this,"localVideoEl",null);_(this,"remoteTex",null);_(this,"localTex",null);_(this,"boundRemoteStream",null);_(this,"boundLocalStream",null);_(this,"boundLocalVideoEnabled",!1);_(this,"lastRemoteTrackTick",-1);_(this,"autoplayBlocked",!1);_(this,"snapshot");_(this,"hiddenByUser",!1);_(this,"hoveredId",null);_(this,"uiDirty",!0);_(this,"lastUiSig","");_(this,"userPositioned",!1);this.snapshot=e.snapshot,this.callbacks=e.callbacks,this.root.name="vr-video-call-panel",this.root.visible=!1,this.frameMat=new Xt({color:986895,transparent:!0,opacity:.94,side:_t,depthTest:!1,depthWrite:!1}),this.frameMesh=new Mt(new ni(.62,.46),this.frameMat),this.frameMesh.position.z=-.006,this.frameMesh.renderOrder=30,this.frameMesh.userData={vrRole:"call-frame",vrGrabbableId:"call"},this.root.add(this.frameMesh),this.remoteVideoMat=new Xt({color:1710618,side:_t,depthTest:!1,depthWrite:!1}),this.remoteVideoMesh=new Mt(new ni(.58,.34),this.remoteVideoMat),this.remoteVideoMesh.position.set(0,.04,.002),this.remoteVideoMesh.renderOrder=31,this.root.add(this.remoteVideoMesh),this.localPipMat=new Xt({color:2236962,side:_t,depthTest:!1,depthWrite:!1}),this.localPipMesh=new Mt(new ni(.15,.1),this.localPipMat),this.localPipMesh.position.set(.2,.145,.008),this.localPipMesh.renderOrder=32,this.localPipMesh.visible=!1,this.root.add(this.localPipMesh),this.uiPanel=new Ht({pixelWidth:620,pixelHeight:460,worldWidth:.62,worldHeight:.46,name:"vr-call-ui",renderOrder:33,depthTest:!1}),this.uiPanel.mesh.position.z=.012,this.uiPanel.mesh.userData={vrRole:"call-ui",vrGrabbableId:"call"},this.root.add(this.uiPanel.mesh),this.interactables.push(this.uiPanel.mesh,this.frameMesh)}markRepositioned(){this.userPositioned=!0}positionNextToViewer(e,t,i=!1){if(this.userPositioned&&!i)return;this.userPositioned=!1;const n=1.38,{fx:r,fz:a,rx:o,rz:c}=zn(t);this.root.position.set(e.x+r*n+o*.72,e.y+.16,e.z+a*n+c*.72),this.root.rotation.set(0,t-.34,0),this.root.scale.setScalar(1)}revealIfHidden(){this.hiddenByUser&&(this.hiddenByUser=!1),this.snapshot.callStatus!=="idle"&&(this.root.visible=!0,this.uiDirty=!0)}tryPlayRemote(){const e=this.remoteVideoEl;e&&e.play().then(()=>{this.autoplayBlocked&&(this.autoplayBlocked=!1,this.uiDirty=!0)}).catch(()=>{this.autoplayBlocked||(this.autoplayBlocked=!0,this.uiDirty=!0)})}bindStreams(){const e=this.snapshot.remoteCallStream,t=this.snapshot.remoteTrackTick;if(e!==this.boundRemoteStream||t!==this.lastRemoteTrackTick){const r=e!==this.boundRemoteStream;if(this.boundRemoteStream=e,this.lastRemoteTrackTick=t,e){if(!this.remoteVideoEl){const a=document.createElement("video");a.playsInline=!0,a.autoplay=!0,a.muted=!1,this.remoteVideoEl=a}(r||this.remoteVideoEl.srcObject!==e)&&(this.remoteVideoEl.srcObject=e),this.tryPlayRemote(),this.remoteTex||(this.remoteTex=new lr(this.remoteVideoEl),this.remoteTex.colorSpace=It,this.remoteTex.minFilter=gt,this.remoteTex.generateMipmaps=!1),this.remoteVideoMat.map!==this.remoteTex&&(this.remoteVideoMat.map=this.remoteTex,this.remoteVideoMat.color.setHex(16777215),this.remoteVideoMat.needsUpdate=!0)}else{if(this.autoplayBlocked&&(this.autoplayBlocked=!1,this.uiDirty=!0),this.remoteVideoEl){try{this.remoteVideoEl.pause()}catch{}this.remoteVideoEl.srcObject=null}this.remoteVideoMat.map=null,this.remoteVideoMat.color.setHex(1710618),this.remoteVideoMat.needsUpdate=!0}}const i=this.snapshot.localCallStream,n=this.snapshot.callMediaState.localVideoEnabled;if(i!==this.boundLocalStream||n!==this.boundLocalVideoEnabled)if(this.boundLocalStream=i,this.boundLocalVideoEnabled=n,i&&n){if(!this.localVideoEl){const r=document.createElement("video");r.playsInline=!0,r.autoplay=!0,r.muted=!0,this.localVideoEl=r}this.localVideoEl.srcObject=i,this.localVideoEl.play().catch(()=>{}),this.localTex||(this.localTex=new lr(this.localVideoEl),this.localTex.colorSpace=It,this.localTex.minFilter=gt,this.localTex.generateMipmaps=!1),this.localPipMat.map=this.localTex,this.localPipMat.color.setHex(16777215),this.localPipMat.needsUpdate=!0}else{if(this.localVideoEl){try{this.localVideoEl.pause()}catch{}this.localVideoEl.srcObject=null}this.localPipMat.map=null,this.localPipMat.color.setHex(2236962),this.localPipMat.needsUpdate=!0}}computeUiSignature(e){const t=e.callMediaState,i=e;return`${e.callStatus}|${e.peerRoleLabel}|${t.connectionPhase}|${t.localAudioEnabled?1:0}|${t.localVideoEnabled?1:0}|${t.remoteAudioEnabled?1:0}|${t.remoteVideoEnabled?1:0}|${t.switchingMedia?1:0}|${this.autoplayBlocked?1:0}|${i.callError??""}|${i.callNotice??""}`}updateSnapshot(e,t,i){const n=this.snapshot.callStatus;if(this.snapshot=e,e.callStatus==="idle"){this.hiddenByUser=!1,this.hoveredId=null,this.root.visible=!1,this.lastUiSig="",this.bindStreams();return}n==="idle"&&(this.hiddenByUser=!1,this.positionNextToViewer(t,i,!0)),this.root.visible=!this.hiddenByUser,this.bindStreams();const r=e.callStatus==="active";this.remoteVideoMesh.visible=r&&!!e.remoteCallStream&&e.callMediaState.remoteVideoEnabled,this.localPipMesh.visible=r&&!!e.localCallStream&&e.callMediaState.localVideoEnabled,this.localPipMesh.scale.x=e.callMediaState.facingMode==="user"?-1:1;const a=this.computeUiSignature(e);a!==this.lastUiSig&&(this.lastUiSig=a,this.uiDirty=!0)}isTriggerGrabHit(e){return e.object===this.frameMesh?!0:e.object===this.uiPanel.mesh&&e.uv?!this.uiPanel.hitTestUv(e.uv):!1}handleHover(e){var i;let t=null;(e==null?void 0:e.object)===this.uiPanel.mesh&&e.uv&&(t=((i=this.uiPanel.hitTestUv(e.uv))==null?void 0:i.region.id)??null),t!==this.hoveredId&&(this.hoveredId=t,this.uiDirty=!0)}handleClick(e){if(!e||e.object!==this.uiPanel.mesh||!e.uv)return!1;const t=this.uiPanel.hitTestUv(e.uv);if(!t)return!0;switch(t.region.id){case"accept":this.callbacks.onAcceptVideoCall();break;case"decline":this.callbacks.onDeclineVideoCall();break;case"cancel":this.callbacks.onCancelVideoCall();break;case"enable-audio":this.tryPlayRemote();break;case"mic":this.callbacks.onToggleCallAudio();break;case"cam":this.callbacks.onToggleCallVideo();break;case"hide":this.hiddenByUser=!0,this.hoveredId=null,this.root.visible=!1;break;case"end":this.callbacks.onEndVideoCall();break}return!0}getPhaseVisual(){switch(this.snapshot.callMediaState.connectionPhase){case"connected":return{label:"Live",color:R.online};case"reconnecting":return{label:"Reconnecting…",color:R.warn};case"failed":return{label:"Failed",color:R.danger};case"closed":return{label:"Closed",color:R.textMuted};case"connecting":default:return{label:"Connecting…",color:R.warn}}}redrawUi(){const e=this.uiPanel.beginDraw(),t=this.uiPanel.pixelWidth,i=this.uiPanel.pixelHeight,n=this.snapshot.callStatus,r=this.snapshot,a=r.callError||r.callNotice||null,o=!!r.callError;if(n==="incoming"||n==="outgoing"){e.fillStyle="rgba(10,10,10,0.92)",Xe(e,6,6,t-12,i-12,24),e.fill(),e.strokeStyle=R.borderStrong,e.lineWidth=2,e.stroke(),e.fillStyle=R.text,e.font=`600 32px ${R.fontSans}`,e.textAlign="center",e.textBaseline="middle";const g=n==="incoming"?`${this.snapshot.peerRoleLabel} is calling…`:`Calling ${this.snapshot.peerRoleLabel}…`;e.fillText(ui(e,g,t-64),t*.5,i*.36),a&&(e.fillStyle=o?R.danger:R.warn,e.font=`500 19px ${R.fontSans}`,e.fillText(ui(e,a,t-72),t*.5,i*.52)),n==="incoming"?(this.drawActionBtn(e,"accept",72,i-132,214,78,"Accept",R.online,R.accentText),this.drawActionBtn(e,"decline",t-286,i-132,214,78,"Decline",R.danger,R.text)):this.drawActionBtn(e,"cancel",t*.5-120,i-132,240,78,"Cancel",R.danger,R.text),this.uiPanel.endDraw(),this.uiDirty=!1;return}const c=this.getPhaseVisual();if(e.fillStyle="rgba(10,10,10,0.78)",Xe(e,18,16,286,44,14),e.fill(),e.fillStyle=c.color,e.beginPath(),e.arc(38,38,6,0,Math.PI*2),e.fill(),e.fillStyle=R.text,e.font=`500 20px ${R.fontSans}`,e.textAlign="left",e.textBaseline="middle",e.fillText(ui(e,`${this.snapshot.peerRoleLabel} · ${c.label}`,236),54,38),this.autoplayBlocked)this.drawActionBtn(e,"enable-audio",t*.5-175,i*.44-28,350,56,"Tap to enable call audio",R.warn,R.accentText);else if(!this.snapshot.callMediaState.remoteVideoEnabled){e.fillStyle=R.textSecondary,e.font=`500 24px ${R.fontSans}`,e.textAlign="center",e.textBaseline="middle";const g=this.snapshot.callMediaState.remoteAudioEnabled?"Camera off · Audio active":"Camera off · Remote muted";e.fillText(g,t*.5,i*.44)}if(a||this.snapshot.callMediaState.switchingMedia){const g=a||"Switching media…";e.fillStyle="rgba(10,10,10,0.84)",Xe(e,40,i-142,t-80,42,12),e.fill(),e.fillStyle=o?R.danger:R.warn,e.font=`500 18px ${R.fontSans}`,e.textAlign="center",e.textBaseline="middle",e.fillText(ui(e,g,t-110),t*.5,i-121)}const l=i-86,h=66,d=this.snapshot.callMediaState.localAudioEnabled,u=this.snapshot.callMediaState.localVideoEnabled,f=this.snapshot.callMediaState.switchingMedia;this.drawActionBtn(e,"mic",24,l,132,h,d?"Mic On":"Muted",d?R.surfaceActive:R.surface,R.text),this.drawActionBtn(e,"cam",168,l,136,h,f?"Switching…":u?"Cam On":"Cam Off",u?R.surfaceActive:R.surface,f?R.textMuted:R.text),this.drawActionBtn(e,"hide",316,l,118,h,"Hide",R.surface,R.textSecondary),this.drawActionBtn(e,"end",446,l,150,h,"End",R.danger,R.text),this.uiPanel.endDraw(),this.uiDirty=!1}drawActionBtn(e,t,i,n,r,a,o,c,l){const h=this.hoveredId===t;Nt(this.uiPanel,e,{id:t,x:i,y:n,w:r,h:a,radius:16,label:o,bg:c,fg:l,font:`600 20px ${R.fontSans}`,border:h?R.borderStrong:R.border,alpha:h?1:.9,textOffsetY:1})}update(){this.root.visible&&this.uiDirty&&this.redrawUi()}dispose(){var e,t;this.remoteVideoEl&&(this.remoteVideoEl.srcObject=null,Jr(this.remoteVideoEl),this.remoteVideoEl=null),this.localVideoEl&&(this.localVideoEl.srcObject=null,Jr(this.localVideoEl),this.localVideoEl=null),(e=this.remoteTex)==null||e.dispose(),(t=this.localTex)==null||t.dispose(),this.frameMesh.geometry.dispose(),this.frameMat.dispose(),this.remoteVideoMesh.geometry.dispose(),this.remoteVideoMat.dispose(),this.localPipMesh.geometry.dispose(),this.localPipMat.dispose(),this.uiPanel.dispose()}}class pv{constructor(e){_(this,"canvas");_(this,"renderer");_(this,"scene");_(this,"camera");_(this,"textures");_(this,"carousel");_(this,"fullscreen");_(this,"hud");_(this,"textInput");_(this,"overlays");_(this,"videoCall");_(this,"input");_(this,"snapshot");_(this,"callbacks");_(this,"capabilities");_(this,"sessionMode","preview");_(this,"options");_(this,"activeXrSession",null);_(this,"xrSessionEnding",!1);_(this,"xrTransitionInFlight",!1);_(this,"lastSourceRevision",null);_(this,"disposed",!1);_(this,"lastFrameTime",performance.now());_(this,"elapsedSec",0);_(this,"tmpViewerPos",new B);_(this,"tmpAnchorPos",new B);_(this,"tmpUiInteractables",[]);_(this,"tmpSceneInteractables",[]);_(this,"obsidianBgColor",new Ge(657930));_(this,"appliedEnvironment",null);_(this,"optionsSaveTimer",null);_(this,"pendingOptionsSave",null);_(this,"handleResize",()=>{if(this.disposed||this.renderer.xr.isPresenting)return;const e=Math.max(1,window.innerWidth),t=Math.max(1,window.innerHeight);this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t,!1)});_(this,"renderLoop",e=>{if(this.disposed)return;const t=Math.min(.05,Math.max(.001,(e-this.lastFrameTime)/1e3));this.lastFrameTime=e,this.elapsedSec+=t,this.input.update(t,e);const i=this.input.getViewerPose(this.tmpViewerPos);this.textures.update(t),this.carousel.update(t,i.position.y),this.fullscreen.update(t,this.elapsedSec,e),this.hud.update(),this.textInput.update(t),this.overlays.update(t,i.position,i.yaw,e),this.videoCall.update(),this.renderer.render(this.scene,this.camera)});var t;this.canvas=e.canvas,this.snapshot=e.snapshot,this.callbacks=e.callbacks,this.capabilities=e.capabilities,this.sessionMode=e.initialMode,this.lastSourceRevision=((t=e.snapshot.sourceStatus)==null?void 0:t.revision)??null,this.options=ev(),e.initialMode==="ar"&&(this.options.environment="passthrough"),this.renderer=new G0({canvas:this.canvas,antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.renderer.outputColorSpace=It,this.renderer.xr.enabled=!0,this.scene=new Jd,this.camera=new Qt(68,Math.max(1,window.innerWidth)/Math.max(1,window.innerHeight),.05,60),this.applyEnvironmentStyle(),this.textures=new Q0,this.carousel=new j0({textures:this.textures,options:this.options,onEmitScroll:(i,n,r,a,o)=>{i==="albums"?this.callbacks.onAlbumsScrollChange(n,r):this.callbacks.onScrollChange(n,r,a,o)},onRequestBuckets:i=>this.callbacks.onRequestBuckets(i),onLoadMore:()=>this.callbacks.onLoadMore()}),this.scene.add(this.carousel.root),this.fullscreen=new sv({textures:this.textures,callbacks:this.callbacks}),this.scene.add(this.fullscreen.root),this.hud=new lv({snapshot:this.snapshot,options:this.options,capabilities:this.capabilities,sessionMode:this.sessionMode,callbacks:this.callbacks,onOptionsChange:i=>this.applyOptions(i),onResetPosition:()=>this.recenterAll(),onResetDefaults:()=>{const i=tv(this.sessionMode==="ar"?"passthrough":"obsidian");this.applyOptions(i,!1),this.recenterAll()},onOpenTextInput:i=>this.openTextInput(i)}),this.scene.add(this.hud.navGroup),this.textInput=new uv({onTextChange:(i,n)=>{i==="comment"?(this.overlays.setSearchTypingText(""),this.callbacks.onTypingChange(n)):(this.overlays.setSearchTypingText(n),this.overlays.updateSnapshot(this.snapshot),this.callbacks.onSearchQueryChange(n,!1,!1))},onSubmit:(i,n)=>{this.overlays.setSearchTypingText(""),this.overlays.updateSnapshot(this.snapshot),i==="comment"?(this.callbacks.onTypingChange(n),this.callbacks.onCommitTyping()):this.callbacks.onSearchQueryChange(n,!0,!0)},onClose:i=>{this.overlays.setSearchTypingText(""),this.overlays.updateSnapshot(this.snapshot),i==="comment"&&this.callbacks.onDismissTyping()}}),this.scene.add(this.textInput.root),this.overlays=new cv({callbacks:this.callbacks,resolveAnchor:(i,n,r,a)=>this.resolveOverlayAnchor(i,n,r,a)}),this.scene.add(this.overlays.root),this.videoCall=new fv({snapshot:this.snapshot,callbacks:this.callbacks}),this.scene.add(this.videoCall.root),this.input=new av({renderer:this.renderer,camera:this.camera,domElement:this.canvas,options:this.options,callbacks:{getUiInteractables:()=>this.collectUiInteractables(),getSceneInteractables:()=>this.collectSceneInteractables(),getGrabbableForObject:i=>this.resolveGrabbable(i),shouldTriggerGrab:i=>this.shouldTriggerGrab(i),onHover:i=>this.handleHover(i),onPointerDown:i=>this.handlePointerDown(i),onPointerMove:i=>this.handlePointerMove(i),onPointerUp:i=>this.handlePointerUp(i),onClick:i=>this.handleClick(i),onDoubleClick:i=>this.handleDoubleClick(i),onLongPress:i=>this.handleLongPress(i),onScrollCarousel:(i,n,r,a)=>this.carousel.scrollBy(i,n,r,a),onScrollDrawer:i=>this.hud.handleScrollDrawer(i),onAdjustOption:(i,n)=>{const r={...this.options,radius:Math.min(Jt.radius.max,Math.max(Jt.radius.min,this.options.radius+i)),heightOffset:Math.min(Jt.heightOffset.max,Math.max(Jt.heightOffset.min,this.options.heightOffset+n))};this.applyOptions(r)},onFullscreenZoomDelta:i=>this.fullscreen.adjustZoom(i),onFullscreenNav:i=>{i>0?this.callbacks.onNextFullscreen():this.callbacks.onPrevFullscreen()},onBackAction:()=>{if(this.textInput.isOpen())this.textInput.close(!0);else if(this.fullscreen.isActive())this.callbacks.onCloseFullscreen();else{if(this.hud.closePopovers())return;this.snapshot.activeTab==="albums"&&this.snapshot.activeAlbumId&&this.callbacks.onCloseAlbum()}},isFullscreenActive:()=>this.fullscreen.isActive()}}),this.scene.add(this.input.rig),this.recenterAll(),this.updateSnapshot(this.snapshot),window.addEventListener("resize",this.handleResize),this.renderer.setAnimationLoop(this.renderLoop)}scheduleOptionsSave(e){this.pendingOptionsSave=e,this.optionsSaveTimer!==null&&clearTimeout(this.optionsSaveTimer),this.optionsSaveTimer=setTimeout(()=>{this.optionsSaveTimer=null;const t=this.pendingOptionsSave;this.pendingOptionsSave=null,t&&Ka(t)},350)}flushOptionsSave(){if(this.optionsSaveTimer!==null&&(clearTimeout(this.optionsSaveTimer),this.optionsSaveTimer=null),this.pendingOptionsSave){const e=this.pendingOptionsSave;this.pendingOptionsSave=null,Ka(e)}}applyEnvironmentStyle(e=!1){const t=this.options.environment;if(!e&&this.appliedEnvironment===t)return;this.appliedEnvironment=t,t==="passthrough"?(this.scene.background=null,this.renderer.setClearColor(0,0)):(this.scene.background=this.obsidianBgColor,this.renderer.setClearColor(657930,1))}async startXrSession(e){if(this.disposed||!navigator.xr||this.xrTransitionInFlight)return!1;this.xrTransitionInFlight=!0;let t=null;try{if(this.activeXrSession){this.xrSessionEnding=!0;try{await this.activeXrSession.end()}catch{}this.activeXrSession=null,this.xrSessionEnding=!1}const i=e==="ar"?"immersive-ar":"immersive-vr",n={optionalFeatures:["local-floor","bounded-floor","hand-tracking","layers"]};if(t=await navigator.xr.requestSession(i,n),this.disposed)return await t.end().catch(()=>{}),!1;const r=t;return r.addEventListener("end",()=>{this.activeXrSession===r&&(this.activeXrSession=null,!this.xrSessionEnding&&!this.disposed&&this.callbacks.onExitVr())}),await this.renderer.xr.setSession(r),this.disposed?(this.xrSessionEnding=!0,await r.end().catch(()=>{}),this.xrSessionEnding=!1,!1):(this.activeXrSession=r,this.sessionMode=e,this.options=dr({...this.options,environment:e==="ar"?"passthrough":"obsidian"}),this.applyEnvironmentStyle(),this.hud.updateOptions(this.options),this.hud.updateSessionMode(this.sessionMode,this.capabilities),setTimeout(()=>{this.disposed||this.recenterAll()},120),!0)}catch{return t&&(this.xrSessionEnding=!0,await t.end().catch(()=>{}),this.xrSessionEnding=!1),this.disposed||(this.activeXrSession=null,this.sessionMode="preview",this.applyEnvironmentStyle(),this.hud.updateSessionMode("preview",this.capabilities)),!1}finally{this.xrTransitionInFlight=!1}}async exitXrToPreview(){if(!(this.disposed||this.xrTransitionInFlight)){this.xrTransitionInFlight=!0;try{if(this.activeXrSession){this.xrSessionEnding=!0;try{await this.activeXrSession.end()}catch{}this.activeXrSession=null,this.xrSessionEnding=!1}this.disposed||(this.sessionMode="preview",this.applyEnvironmentStyle(),this.hud.updateSessionMode("preview",this.capabilities),this.recenterAll())}finally{this.xrTransitionInFlight=!1}}}applyOptions(e,t=!0){const i=this.options.environment;this.options=dr(e),t&&this.scheduleOptionsSave(this.options),this.carousel.setOptions(this.options),this.input.setOptions(this.options),this.hud.updateOptions(this.options),this.options.environment!==i&&this.applyEnvironmentStyle()}recenterAll(){this.input.resetRig();const e=this.input.getViewerPose(this.tmpViewerPos);this.carousel.root.position.set(e.position.x,0,e.position.z),this.carousel.root.rotation.set(0,e.yaw,0),this.hud.positionInFrontOfViewer(e.position,e.yaw),this.fullscreen.isActive()&&this.fullscreen.positionInFrontOfViewer(e.position,e.yaw,!0),this.snapshot.callStatus!=="idle"&&this.videoCall.positionNextToViewer(e.position,e.yaw,!0)}openTextInput(e){const t=this.input.getViewerPose(this.tmpViewerPos),i=e==="search"?this.snapshot.searchInput:this.snapshot.typingText;this.textInput.open(e,i,t.position,t.yaw),e==="search"&&(this.overlays.setSearchTypingText(i),this.overlays.updateSnapshot(this.snapshot))}resolveOverlayAnchor(e,t,i,n){var f;if(e){if(e.key.startsWith("media:")&&this.fullscreen.isActive()){const b=e.key.slice(6);if(((f=this.fullscreen.getCurrentAsset())==null?void 0:f.id)===b&&this.fullscreen.getMediaWorldPosition(e.rx,e.ry,n))return}if(this.carousel.getCardWorldPosition(e.key,e.rx,e.ry,n))return}const r=this.input.getViewerPose(this.tmpAnchorPos),a=this.fullscreen.isActive()?1.46:1.5,{fx:o,fz:c,rx:l,rz:h}=zn(r.yaw),d=(t-.5)*1.1,u=(.5-i)*.85;n.set(r.position.x+o*a+l*d,r.position.y+u,r.position.z+c*a+h*d)}collectUiInteractables(){const e=this.tmpUiInteractables;if(e.length=0,this.textInput.isOpen()){const n=this.textInput.interactables;for(let r=0;r<n.length;r++)e.push(n[r])}const t=this.hud.interactables;for(let n=0;n<t.length;n++)e.push(t[n]);if(this.videoCall.root.visible){const n=this.videoCall.interactables;for(let r=0;r<n.length;r++)e.push(n[r])}const i=this.overlays.interactables;for(let n=0;n<i.length;n++)e.push(i[n]);return e}collectSceneInteractables(){return this.fullscreen.isActive()?this.fullscreen.interactables:this.carousel.interactables}shouldTriggerGrab(e){return!!(this.hud.isTriggerGrabHit(e)||this.fullscreen.isTriggerGrabHit(e)||this.videoCall.isTriggerGrabHit(e)||this.overlays.isTriggerGrabHit(e))}resolveGrabbable(e){var i,n;const t=(i=e.userData)==null?void 0:i.vrGrabbableId;if(!t)return((n=e.userData)==null?void 0:n.vrRole)==="carousel-card"?{id:"carousel",object:this.carousel.root,allowScale:!1}:null;if(t==="nav")return{id:"nav",object:this.hud.navGroup,allowScale:!0};if(t==="fullscreen")return{id:"fullscreen",object:this.fullscreen.root,allowScale:!0,onGrabStart:()=>this.fullscreen.markRepositioned()};if(t==="keyboard")return{id:"keyboard",object:this.textInput.root,allowScale:!0};if(t==="call")return{id:"call",object:this.videoCall.root,allowScale:!0,onGrabStart:()=>this.videoCall.markRepositioned()};if(t.startsWith("overlay:")){const r=t.slice(8),a=this.overlays.getOverlayObjectById(r);return a?{id:t,object:a,allowScale:!0,onGrabMove:()=>{const o=this.input.getViewerPose(this.tmpViewerPos);this.overlays.handleOverlayGrabMove(r,o.position,o.yaw)},onGrabEnd:()=>{this.overlays.handleOverlayGrabEnd(r)}}:null}return null}handleHover(e){this.hud.handleHover(e),this.fullscreen.handleHover(e),this.videoCall.handleHover(e),this.textInput.handleHover(e),this.carousel.setHoveredObject((e==null?void 0:e.object)??null)}handlePointerDown(e){this.textInput.isOpen()&&this.textInput.handlePointerDown(e)||this.hud.handlePointerDown(e)||this.fullscreen.handlePointerDown(e)}handlePointerMove(e){this.hud.handlePointerMove(e),this.fullscreen.handlePointerMove(e)}handlePointerUp(e){this.textInput.handlePointerUp(),this.hud.handlePointerUp(),this.fullscreen.handlePointerUp(e)}handleLongPress(e){this.hud.handleLongPress(e)}handleClick(e){if(this.textInput.isOpen()){if(this.textInput.handleClick(e))return;if(!e){this.textInput.close(!0);return}}if(this.hud.handleClick(e)||this.videoCall.handleClick(e)||this.overlays.handleClick(e))return;if(this.fullscreen.isActive()){this.fullscreen.handleClick(e);return}const t=this.carousel.resolveHit((e==null?void 0:e.object)??null);if(t){if(t.kind==="photo-heart"&&t.asset){this.callbacks.onToggleLike(t.asset,jr(`asset:${t.asset.id}`,{x:50,y:50,rx:.5,ry:.5}));return}if(t.kind==="photo"&&t.asset&&typeof t.index=="number"){this.callbacks.onSelectAsset(t.asset,t.index);return}t.kind==="album"&&t.album&&this.callbacks.onOpenAlbum(t.album.id)}}handleDoubleClick(e){this.fullscreen.isActive()&&this.fullscreen.handleDoubleClick(e)}updateSnapshot(e){var r,a;const t=((r=this.snapshot.selectedAsset)==null?void 0:r.id)??null,i=((a=e.sourceStatus)==null?void 0:a.revision)??null;this.lastSourceRevision!==null&&i!==null&&i!==this.lastSourceRevision&&(this.carousel.resetBindings(),this.textures.clearCaches(),Dh()),this.lastSourceRevision=i,this.snapshot=e;const n=this.input.getViewerPose(this.tmpViewerPos);if(this.carousel.setDimmed(!!e.selectedAsset),this.carousel.updateSnapshot(e),this.fullscreen.updateSnapshot(e,n.position,n.yaw),this.hud.updateSnapshot(e),this.overlays.updateSnapshot(e),this.videoCall.updateSnapshot(e,n.position,n.yaw),this.textInput.isOpen()){const o=this.textInput.getMode()==="search"?e.searchInput:e.typingText;this.textInput.syncExternalText(o)}t&&!e.selectedAsset&&this.carousel.scrollToAssetIfNeeded(t)}applyRemoteScroll(e,t){this.carousel.applyRemoteScroll(e,t)}revealVideoCall(){this.videoCall.revealIfHidden()}async dispose(){if(!this.disposed){if(this.disposed=!0,this.flushOptionsSave(),window.removeEventListener("resize",this.handleResize),this.renderer.setAnimationLoop(null),this.input.dispose(),this.activeXrSession){this.xrSessionEnding=!0;try{await this.activeXrSession.end()}catch{}this.activeXrSession=null,this.xrSessionEnding=!1}this.carousel.dispose(),this.fullscreen.dispose(),this.hud.dispose(),this.textInput.dispose(),this.overlays.dispose(),this.videoCall.dispose(),this.textures.dispose(),this.renderer.dispose()}}}const Ov=Object.freeze(Object.defineProperty({__proto__:null,VrGalleryEngine:pv},Symbol.toStringTag,{value:"Module"}));export{Cv as $,st as A,fi as B,Ge as C,Nv as D,Tv as E,Pv as F,Mt as G,wv as H,cu as I,co as J,Ev as K,ms as L,Rv as M,_s as N,St as O,Lv as P,di as Q,la as R,It as S,_v as T,Av as U,We as V,ei as W,Qt as X,bv as Y,Zc as Z,Hc as _,Mv as a,au as a0,ir as a1,Ha as a2,Tt as a3,qc as a4,uo as a5,fo as a6,Ze as a7,ln as a8,ps as a9,Ji as aa,Ui as ab,Ov as ac,Sv as b,Uv as c,nr as d,Iv as e,ze as f,B as g,za as h,Dv as i,Fv as j,Ni as k,yv as l,kc as m,Yi as n,Sr as o,od as p,gt as q,Ut as r,ca as s,Pi as t,du as u,dn as v,Vc as w,vu as x,_t as y,Xt as z};
