/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var op=0,ru=1,lp=2;var Ha=1,cp=2,Pr=3,ni=0,tn=1,Et=2,_i=0,ii=1,ut=2,au=3,ou=4,hp=5;var ns=100,up=101,fp=102,dp=103,pp=104,mp=200,gp=201,bp=202,xp=203,$o=204,Zo=205,vp=206,_p=207,yp=208,Mp=209,Sp=210,wp=211,Tp=212,Ep=213,Ap=214,Qo=0,el=1,tl=2,Ms=3,nl=4,il=5,sl=6,rl=7,lu=0,Rp=1,Cp=2,Ln=0,cu=1,hu=2,uu=3,fu=4,du=5,pu=6,mu=7,Xh="attached",Pp="detached",gu=300,rs=301,Is=302,Il=303,Dl=304,Ga=306,is=1e3,Yt=1001,cr=1002,Lt=1003,Ll=1004;var Ds=1005;var lt=1006,Ir=1007;var bn=1008;var un=1009,bu=1010,xu=1011,Dr=1012,Fl=1013,ai=1014,nn=1015,Tn=1016,kl=1017,Nl=1018,Lr=1020,vu=35902,_u=35899,yu=1021,Mu=1022,sn=1023,di=1026,as=1027,Ul=1028,Ol=1029,Ls=1030,Bl=1031;var zl=1033,Va=33776,Wa=33777,qa=33778,Xa=33779,Hl=35840,Gl=35841,Vl=35842,Wl=35843,ql=36196,Xl=37492,jl=37496,Kl=37488,Yl=37489,Jl=37490,$l=37491,Zl=37808,Ql=37809,ec=37810,tc=37811,nc=37812,ic=37813,sc=37814,rc=37815,ac=37816,oc=37817,lc=37818,cc=37819,hc=37820,uc=37821,fc=36492,dc=36494,pc=36495,mc=36283,gc=36284,bc=36285,xc=36286,vc=2200,Ip=2201,Dp=2202,Ss=2300,ws=2301,Jo=2302,jh=2303,_s=2400,ys=2401,aa=2402,_c=2500,Lp=2501,Su=0,ja=1,Fr=2,Fp=3200;var wu=0,kp=1,Bi="",Tt="srgb",Qt="srgb-linear",oa="linear",bt="srgb";var vs=7680;var Kh=519,Np=512,Up=513,Op=514,yc=515,Bp=516,zp=517,Mc=518,Hp=519,al=35044,Tu=35048;var rn="300 es",ti=2e3,hr=2001;function Fg(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function kg(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function ur(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Gp(){let s=ur("canvas");return s.style.display="block",s}var xd={},fr=null;function la(...s){let e="THREE."+s.shift();fr?fr("log",e,...s):console.log(e,...s)}function Vp(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ge(...s){s=Vp(s);let e="THREE."+s.shift();if(fr)fr("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function je(...s){s=Vp(s);let e="THREE."+s.shift();if(fr)fr("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function ca(...s){let e=s.join(" ");e in xd||(xd[e]=!0,Ge(...s))}function Wp(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var qp={[Qo]:el,[tl]:sl,[nl]:rl,[Ms]:il,[el]:Qo,[sl]:tl,[rl]:nl,[il]:Ms},pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],vd=1234567,na=Math.PI/180,Ts=180/Math.PI;function zn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[s&255]+cn[s>>8&255]+cn[s>>16&255]+cn[s>>24&255]+"-"+cn[e&255]+cn[e>>8&255]+"-"+cn[e>>16&15|64]+cn[e>>24&255]+"-"+cn[t&63|128]+cn[t>>8&255]+"-"+cn[t>>16&255]+cn[t>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function it(s,e,t){return Math.max(e,Math.min(t,s))}function Eu(s,e){return(s%e+e)%e}function Ng(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Ug(s,e,t){return s!==e?(t-s)/(e-s):0}function ia(s,e,t){return(1-t)*s+t*e}function Og(s,e,t,n){return ia(s,e,1-Math.exp(-t*n))}function Bg(s,e=1){return e-Math.abs(Eu(s,e*2)-e)}function zg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Hg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Gg(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Vg(s,e){return s+Math.random()*(e-s)}function Wg(s){return s*(.5-Math.random())}function qg(s){s!==void 0&&(vd=s);let e=vd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Xg(s){return s*na}function jg(s){return s*Ts}function Kg(s){return(s&s-1)===0&&s!==0}function Yg(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Jg(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function $g(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),p=a((n-e)/2);switch(i){case"XYX":s.set(o*h,l*u,l*f,o*c);break;case"YZY":s.set(l*f,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*f,o*h,o*c);break;case"XZX":s.set(o*h,l*p,l*d,o*c);break;case"YXY":s.set(l*d,o*h,l*p,o*c);break;case"ZYZ":s.set(l*p,l*d,o*h,o*c);break;default:Ge("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ei(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function xt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var fn={DEG2RAD:na,RAD2DEG:Ts,generateUUID:zn,clamp:it,euclideanModulo:Eu,mapLinear:Ng,inverseLerp:Ug,lerp:ia,damp:Og,pingpong:Bg,smoothstep:zg,smootherstep:Hg,randInt:Gg,randFloat:Vg,randFloatSpread:Wg,seededRandom:qg,degToRad:Xg,radToDeg:jg,isPowerOfTwo:Kg,ceilPowerOfTwo:Yg,floorPowerOfTwo:Jg,setQuaternionFromProperEuler:$g,normalize:xt,denormalize:ei},we=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ht=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=r[a+0],d=r[a+1],p=r[a+2],b=r[a+3];if(u!==b||l!==f||c!==d||h!==p){let g=l*f+c*d+h*p+u*b;g<0&&(f=-f,d=-d,p=-p,b=-b,g=-g);let m=1-o;if(g<.9995){let x=Math.acos(g),v=Math.sin(x);m=Math.sin(m*x)/v,o=Math.sin(o*x)/v,l=l*m+f*o,c=c*m+d*o,h=h*m+p*o,u=u*m+b*o}else{l=l*m+f*o,c=c*m+d*o,h=h*m+p*o,u=u*m+b*o;let x=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=x,c*=x,h*=x,u*=x}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+h*u+l*d-c*f,e[t+1]=l*p+h*f+c*u-o*d,e[t+2]=c*p+h*d+o*f-l*u,e[t+3]=h*p-o*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),f=l(n/2),d=l(i/2),p=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-i)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_d.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_d.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-r*i),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return bh.copy(this).projectOnVector(e),this.sub(bh)}reflect(e){return this.sub(bh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bh=new F,_d=new Ht,tt=class s{constructor(e,t,n,i,r,a,o,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],b=i[0],g=i[3],m=i[6],x=i[1],v=i[4],y=i[7],w=i[2],A=i[5],M=i[8];return r[0]=a*b+o*x+l*w,r[3]=a*g+o*v+l*A,r[6]=a*m+o*y+l*M,r[1]=c*b+h*x+u*w,r[4]=c*g+h*v+u*A,r[7]=c*m+h*y+u*M,r[2]=f*b+d*x+p*w,r[5]=f*g+d*v+p*A,r[8]=f*m+d*y+p*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,p=t*u+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/p;return e[0]=u*b,e[1]=(i*c-h*n)*b,e[2]=(o*n-i*a)*b,e[3]=f*b,e[4]=(h*t-i*l)*b,e[5]=(i*r-o*t)*b,e[6]=d*b,e[7]=(n*l-c*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(xh.makeScale(e,t)),this}rotate(e){return this.premultiply(xh.makeRotation(-e)),this}translate(e,t){return this.premultiply(xh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},xh=new tt,yd=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Md=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zg(){let s={enabled:!0,workingColorSpace:Qt,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===bt&&(i.r=Fi(i.r),i.g=Fi(i.g),i.b=Fi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===bt&&(i.r=or(i.r),i.g=or(i.g),i.b=or(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Bi?oa:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return ca("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return ca("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Qt]:{primaries:e,whitePoint:n,transfer:oa,toXYZ:yd,fromXYZ:Md,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Tt},outputColorSpaceConfig:{drawingBufferColorSpace:Tt}},[Tt]:{primaries:e,whitePoint:n,transfer:bt,toXYZ:yd,fromXYZ:Md,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Tt}}}),s}var ot=Zg();function Fi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function or(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var js,ol=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{js===void 0&&(js=ur("canvas")),js.width=e.width,js.height=e.height;let i=js.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=js}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ur("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Fi(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Fi(t[n]/255)*255):t[n]=Fi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Qg=0,dr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qg++}),this.uuid=zn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(vh(i[a].image)):r.push(vh(i[a]))}else r=vh(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function vh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ol.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}var eb=0,_h=new F,Ft=class s extends pi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Yt,i=Yt,r=lt,a=bn,o=sn,l=un,c=s.DEFAULT_ANISOTROPY,h=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:eb++}),this.uuid=zn(),this.name="",this.source=new dr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new we(0,0),this.repeat=new we(1,1),this.center=new we(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(_h).x}get height(){return this.source.getSize(_h).y}get depth(){return this.source.getSize(_h).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case is:e.x=e.x-Math.floor(e.x);break;case Yt:e.x=e.x<0?0:1;break;case cr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case is:e.y=e.y-Math.floor(e.y);break;case Yt:e.y=e.y<0?0:1;break;case cr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ft.DEFAULT_IMAGE=null;Ft.DEFAULT_MAPPING=gu;Ft.DEFAULT_ANISOTROPY=1;var ct=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],b=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-b)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+b)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,y=(d+1)/2,w=(m+1)/2,A=(h+f)/4,M=(u+b)/4,_=(p+g)/4;return v>y&&v>w?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=A/n,r=M/n):y>w?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=A/i,r=_/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=M/r,i=_/r),this.set(n,i,r,t),this}let x=Math.sqrt((g-p)*(g-p)+(u-b)*(u-b)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(g-p)/x,this.y=(u-b)/x,this.z=(f-h)/x,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ll=class extends pi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:lt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t),this.textures=[];let i={width:e,height:t,depth:n.depth},r=new Ft(i),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:lt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new dr(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},en=class extends ll{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ha=class extends Ft{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=Yt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var cl=class extends Ft{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=Yt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ze=class s{constructor(e,t,n,i,r,a,o,l,c,h,u,f,d,p,b,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,h,u,f,d,p,b,g)}set(e,t,n,i,r,a,o,l,c,h,u,f,d,p,b,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=b,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Ks.setFromMatrixColumn(e,0).length(),r=1/Ks.setFromMatrixColumn(e,1).length(),a=1/Ks.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,d=a*u,p=o*h,b=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+p*c,t[5]=f-b*c,t[9]=-o*l,t[2]=b-f*c,t[6]=p+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,p=c*h,b=c*u;t[0]=f+b*o,t[4]=p*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-p,t[6]=b+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,p=c*h,b=c*u;t[0]=f-b*o,t[4]=-a*u,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*h,t[9]=b-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,d=a*u,p=o*h,b=o*u;t[0]=l*h,t[4]=p*c-d,t[8]=f*c+b,t[1]=l*u,t[5]=b*c+f,t[9]=d*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,p=o*l,b=o*c;t[0]=l*h,t[4]=b-f*u,t[8]=p*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+p,t[10]=f-b*u}else if(e.order==="XZY"){let f=a*l,d=a*c,p=o*l,b=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+b,t[5]=a*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=o*h,t[10]=b*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(tb,e,nb)}lookAt(e,t,n){let i=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Yi.crossVectors(n,Rn),Yi.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Yi.crossVectors(n,Rn)),Yi.normalize(),yo.crossVectors(Rn,Yi),i[0]=Yi.x,i[4]=yo.x,i[8]=Rn.x,i[1]=Yi.y,i[5]=yo.y,i[9]=Rn.y,i[2]=Yi.z,i[6]=yo.z,i[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],b=n[6],g=n[10],m=n[14],x=n[3],v=n[7],y=n[11],w=n[15],A=i[0],M=i[4],_=i[8],S=i[12],P=i[1],E=i[5],R=i[9],I=i[13],D=i[2],N=i[6],O=i[10],C=i[14],U=i[3],z=i[7],H=i[11],W=i[15];return r[0]=a*A+o*P+l*D+c*U,r[4]=a*M+o*E+l*N+c*z,r[8]=a*_+o*R+l*O+c*H,r[12]=a*S+o*I+l*C+c*W,r[1]=h*A+u*P+f*D+d*U,r[5]=h*M+u*E+f*N+d*z,r[9]=h*_+u*R+f*O+d*H,r[13]=h*S+u*I+f*C+d*W,r[2]=p*A+b*P+g*D+m*U,r[6]=p*M+b*E+g*N+m*z,r[10]=p*_+b*R+g*O+m*H,r[14]=p*S+b*I+g*C+m*W,r[3]=x*A+v*P+y*D+w*U,r[7]=x*M+v*E+y*N+w*z,r[11]=x*_+v*R+y*O+w*H,r[15]=x*S+v*I+y*C+w*W,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],b=e[7],g=e[11],m=e[15],x=l*d-c*f,v=o*d-c*u,y=o*f-l*u,w=a*d-c*h,A=a*f-l*h,M=a*u-o*h;return t*(b*x-g*v+m*y)-n*(p*x-g*w+m*A)+i*(p*v-b*w+m*M)-r*(p*y-b*A+g*M)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],b=e[13],g=e[14],m=e[15],x=t*o-n*a,v=t*l-i*a,y=t*c-r*a,w=n*l-i*o,A=n*c-r*o,M=i*c-r*l,_=h*b-u*p,S=h*g-f*p,P=h*m-d*p,E=u*g-f*b,R=u*m-d*b,I=f*m-d*g,D=x*I-v*R+y*E+w*P-A*S+M*_;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/D;return e[0]=(o*I-l*R+c*E)*N,e[1]=(i*R-n*I-r*E)*N,e[2]=(b*M-g*A+m*w)*N,e[3]=(f*A-u*M-d*w)*N,e[4]=(l*P-a*I-c*S)*N,e[5]=(t*I-i*P+r*S)*N,e[6]=(g*y-p*M-m*v)*N,e[7]=(h*M-f*y+d*v)*N,e[8]=(a*R-o*P+c*_)*N,e[9]=(n*P-t*R-r*_)*N,e[10]=(p*A-b*y+m*x)*N,e[11]=(u*y-h*A-d*x)*N,e[12]=(o*S-a*E-l*_)*N,e[13]=(t*E-n*S+i*_)*N,e[14]=(b*v-p*w-g*x)*N,e[15]=(h*w-u*v+f*x)*N,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,p=r*u,b=a*h,g=a*u,m=o*u,x=l*c,v=l*h,y=l*u,w=n.x,A=n.y,M=n.z;return i[0]=(1-(b+m))*w,i[1]=(d+y)*w,i[2]=(p-v)*w,i[3]=0,i[4]=(d-y)*A,i[5]=(1-(f+m))*A,i[6]=(g+x)*A,i[7]=0,i[8]=(p+v)*M,i[9]=(g-x)*M,i[10]=(1-(f+b))*M,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinant();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ks.set(i[0],i[1],i[2]).length(),o=Ks.set(i[4],i[5],i[6]).length(),l=Ks.set(i[8],i[9],i[10]).length();r<0&&(a=-a),$n.copy(this);let c=1/a,h=1/o,u=1/l;return $n.elements[0]*=c,$n.elements[1]*=c,$n.elements[2]*=c,$n.elements[4]*=h,$n.elements[5]*=h,$n.elements[6]*=h,$n.elements[8]*=u,$n.elements[9]*=u,$n.elements[10]*=u,t.setFromRotationMatrix($n),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,r,a,o=ti,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),p,b;if(l)p=r/(a-r),b=a*r/(a-r);else if(o===ti)p=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===hr)p=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=ti,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),p,b;if(l)p=1/(a-r),b=a/(a-r);else if(o===ti)p=-2/(a-r),b=-(a+r)/(a-r);else if(o===hr)p=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ks=new F,$n=new Ze,tb=new F(0,0,0),nb=new F(1,1,1),Yi=new F,yo=new F,Rn=new F,Sd=new Ze,wd=new Ht,si=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-it(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(it(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-it(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(it(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Sd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wd.setFromEuler(this),this.setFromQuaternion(wd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};si.DEFAULT_ORDER="XYZ";var pr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ib=0,Td=new F,Ys=new Ht,Ri=new Ze,Mo=new F,Kr=new F,sb=new F,rb=new Ht,Ed=new F(1,0,0),Ad=new F(0,1,0),Rd=new F(0,0,1),Cd={type:"added"},ab={type:"removed"},Js={type:"childadded",child:null},yh={type:"childremoved",child:null},At=class s extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ib++}),this.uuid=zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new F,t=new si,n=new Ht,i=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ze},normalMatrix:{value:new tt}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ys.setFromAxisAngle(e,t),this.quaternion.multiply(Ys),this}rotateOnWorldAxis(e,t){return Ys.setFromAxisAngle(e,t),this.quaternion.premultiply(Ys),this}rotateX(e){return this.rotateOnAxis(Ed,e)}rotateY(e){return this.rotateOnAxis(Ad,e)}rotateZ(e){return this.rotateOnAxis(Rd,e)}translateOnAxis(e,t){return Td.copy(e).applyQuaternion(this.quaternion),this.position.add(Td.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ed,e)}translateY(e){return this.translateOnAxis(Ad,e)}translateZ(e){return this.translateOnAxis(Rd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Mo.copy(e):Mo.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(Kr,Mo,this.up):Ri.lookAt(Mo,Kr,this.up),this.quaternion.setFromRotationMatrix(Ri),i&&(Ri.extractRotation(i.matrixWorld),Ys.setFromRotationMatrix(Ri),this.quaternion.premultiply(Ys.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cd),Js.child=e,this.dispatchEvent(Js),Js.child=null):je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ab),yh.child=e,this.dispatchEvent(yh),yh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cd),Js.child=e,this.dispatchEvent(Js),Js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,e,sb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,rb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),this.static!==!1&&(i.static=this.static),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),e.pivot!==null&&(this.pivot=e.pivot.clone()),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};At.DEFAULT_UP=new F(0,1,0);At.DEFAULT_MATRIX_AUTO_UPDATE=!0;At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Dt=class extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}},ob={type:"move"},mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let b of e.hand.values()){let g=t.getJointPose(b,n),m=this._getHandJoint(c,b);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ob)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Dt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Xp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ji={h:0,s:0,l:0},So={h:0,s:0,l:0};function Mh(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ot.workingColorSpace){if(e=Eu(e,1),t=it(t,0,1),n=it(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Mh(a,r,e+1/3),this.g=Mh(a,r,e),this.b=Mh(a,r,e-1/3)}return ot.colorSpaceToWorking(this,i),this}setStyle(e,t=Tt){function n(r){r!==void 0&&parseFloat(r)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tt){let n=Xp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fi(e.r),this.g=Fi(e.g),this.b=Fi(e.b),this}copyLinearToSRGB(e){return this.r=or(e.r),this.g=or(e.g),this.b=or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tt){return ot.workingToColorSpace(hn.copy(this),e),Math.round(it(hn.r*255,0,255))*65536+Math.round(it(hn.g*255,0,255))*256+Math.round(it(hn.b*255,0,255))}getHexString(e=Tt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(hn.copy(this),t);let n=hn.r,i=hn.g,r=hn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(hn.copy(this),t),e.r=hn.r,e.g=hn.g,e.b=hn.b,e}getStyle(e=Tt){ot.workingToColorSpace(hn.copy(this),e);let t=hn.r,n=hn.g,i=hn.b;return e!==Tt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ji),this.setHSL(Ji.h+e,Ji.s+t,Ji.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ji),e.getHSL(So);let n=ia(Ji.h,So.h,t),i=ia(Ji.s,So.s,t),r=ia(Ji.l,So.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new Xe;Xe.NAMES=Xp;var Pn=class extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new si,this.environmentIntensity=1,this.environmentRotation=new si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Zn=new F,Ci=new F,Sh=new F,Pi=new F,$s=new F,Zs=new F,Pd=new F,wh=new F,Th=new F,Eh=new F,Ah=new ct,Rh=new ct,Ch=new ct,ts=class s{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Zn.subVectors(e,t),i.cross(Zn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Zn.subVectors(i,t),Ci.subVectors(n,t),Sh.subVectors(e,t);let a=Zn.dot(Zn),o=Zn.dot(Ci),l=Zn.dot(Sh),c=Ci.dot(Ci),h=Ci.dot(Sh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,p=(a*h-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,Pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Pi.x),l.addScaledVector(a,Pi.y),l.addScaledVector(o,Pi.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return Ah.setScalar(0),Rh.setScalar(0),Ch.setScalar(0),Ah.fromBufferAttribute(e,t),Rh.fromBufferAttribute(e,n),Ch.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Ah,r.x),a.addScaledVector(Rh,r.y),a.addScaledVector(Ch,r.z),a}static isFrontFacing(e,t,n,i){return Zn.subVectors(n,t),Ci.subVectors(e,t),Zn.cross(Ci).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zn.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),Zn.cross(Ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;$s.subVectors(i,n),Zs.subVectors(r,n),wh.subVectors(e,n);let l=$s.dot(wh),c=Zs.dot(wh);if(l<=0&&c<=0)return t.copy(n);Th.subVectors(e,i);let h=$s.dot(Th),u=Zs.dot(Th);if(h>=0&&u<=h)return t.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector($s,a);Eh.subVectors(e,r);let d=$s.dot(Eh),p=Zs.dot(Eh);if(p>=0&&d<=p)return t.copy(r);let b=d*c-l*p;if(b<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Zs,o);let g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return Pd.subVectors(r,i),o=(u-h)/(u-h+(d-p)),t.copy(i).addScaledVector(Pd,o);let m=1/(g+b+f);return a=b*m,o=f*m,t.copy(n).addScaledVector($s,a).addScaledVector(Zs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},In=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Qn):Qn.fromBufferAttribute(r,a),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wo.copy(n.boundingBox)),wo.applyMatrix4(e.matrixWorld),this.union(wo)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Yr),To.subVectors(this.max,Yr),Qs.subVectors(e.a,Yr),er.subVectors(e.b,Yr),tr.subVectors(e.c,Yr),$i.subVectors(er,Qs),Zi.subVectors(tr,er),ms.subVectors(Qs,tr);let t=[0,-$i.z,$i.y,0,-Zi.z,Zi.y,0,-ms.z,ms.y,$i.z,0,-$i.x,Zi.z,0,-Zi.x,ms.z,0,-ms.x,-$i.y,$i.x,0,-Zi.y,Zi.x,0,-ms.y,ms.x,0];return!Ph(t,Qs,er,tr,To)||(t=[1,0,0,0,1,0,0,0,1],!Ph(t,Qs,er,tr,To))?!1:(Eo.crossVectors($i,Zi),t=[Eo.x,Eo.y,Eo.z],Ph(t,Qs,er,tr,To))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ii),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ii=[new F,new F,new F,new F,new F,new F,new F,new F],Qn=new F,wo=new In,Qs=new F,er=new F,tr=new F,$i=new F,Zi=new F,ms=new F,Yr=new F,To=new F,Eo=new F,gs=new F;function Ph(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){gs.fromArray(s,r);let o=i.x*Math.abs(gs.x)+i.y*Math.abs(gs.y)+i.z*Math.abs(gs.z),l=e.dot(gs),c=t.dot(gs),h=n.dot(gs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var zt=new F,Ao=new we,lb=0,ve=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lb++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=al,this.updateRanges=[],this.gpuType=nn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ao.fromBufferAttribute(this,t),Ao.applyMatrix3(e),this.setXY(t,Ao.x,Ao.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ei(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=xt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ei(t,this.array)),t}setX(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ei(t,this.array)),t}setY(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ei(t,this.array)),t}setZ(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ei(t,this.array)),t}setW(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),i=xt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),i=xt(i,this.array),r=xt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==al&&(e.usage=this.usage),e}};var Es=class extends ve{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ua=class extends ve{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ke=class extends ve{constructor(e,t,n){super(new Float32Array(e),t,n)}},cb=new In,Jr=new F,Ih=new F,yn=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):cb.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Jr.subVectors(e,this.center);let t=Jr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Jr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ih.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Jr.copy(e.center).add(Ih)),this.expandByPoint(Jr.copy(e.center).sub(Ih))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},hb=0,On=new Ze,Dh=new At,nr=new F,Cn=new In,$r=new In,Kt=new F,We=class s extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hb++}),this.uuid=zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fg(e)?ua:Es)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return On.makeRotationFromQuaternion(e),this.applyMatrix4(On),this}rotateX(e){return On.makeRotationX(e),this.applyMatrix4(On),this}rotateY(e){return On.makeRotationY(e),this.applyMatrix4(On),this}rotateZ(e){return On.makeRotationZ(e),this.applyMatrix4(On),this}translate(e,t,n){return On.makeTranslation(e,t,n),this.applyMatrix4(On),this}scale(e,t,n){return On.makeScale(e,t,n),this.applyMatrix4(On),this}lookAt(e){return Dh.lookAt(e),Dh.updateMatrix(),this.applyMatrix4(Dh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(nr).negate(),this.translate(nr.x,nr.y,nr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ke(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new In);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Kt.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(Kt),Kt.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(Kt)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];$r.setFromBufferAttribute(o),this.morphTargetsRelative?(Kt.addVectors(Cn.min,$r.min),Cn.expandByPoint(Kt),Kt.addVectors(Cn.max,$r.max),Cn.expandByPoint(Kt)):(Cn.expandByPoint($r.min),Cn.expandByPoint($r.max))}Cn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Kt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Kt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Kt.fromBufferAttribute(o,c),l&&(nr.fromBufferAttribute(e,c),Kt.add(nr)),i=Math.max(i,n.distanceToSquared(Kt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ve(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let _=0;_<n.count;_++)o[_]=new F,l[_]=new F;let c=new F,h=new F,u=new F,f=new we,d=new we,p=new we,b=new F,g=new F;function m(_,S,P){c.fromBufferAttribute(n,_),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,P),f.fromBufferAttribute(r,_),d.fromBufferAttribute(r,S),p.fromBufferAttribute(r,P),h.sub(c),u.sub(c),d.sub(f),p.sub(f);let E=1/(d.x*p.y-p.x*d.y);isFinite(E)&&(b.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(E),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(E),o[_].add(b),o[S].add(b),o[P].add(b),l[_].add(g),l[S].add(g),l[P].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let _=0,S=x.length;_<S;++_){let P=x[_],E=P.start,R=P.count;for(let I=E,D=E+R;I<D;I+=3)m(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let v=new F,y=new F,w=new F,A=new F;function M(_){w.fromBufferAttribute(i,_),A.copy(w);let S=o[_];v.copy(S),v.sub(w.multiplyScalar(w.dot(S))).normalize(),y.crossVectors(A,S);let E=y.dot(l[_])<0?-1:1;a.setXYZW(_,v.x,v.y,v.z,E)}for(let _=0,S=x.length;_<S;++_){let P=x[_],E=P.start,R=P.count;for(let I=E,D=E+R;I<D;I+=3)M(e.getX(I+0)),M(e.getX(I+1)),M(e.getX(I+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ve(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,u=new F;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),b=e.getX(f+1),g=e.getX(f+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Kt.fromBufferAttribute(e,t),Kt.normalize(),e.setXYZ(t,Kt.x,Kt.y,Kt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let b=0,g=l.length;b<g;b++){o.isInterleavedBufferAttribute?d=l[b]*o.data.stride+o.offset:d=l[b]*h;for(let m=0;m<h;m++)f[p++]=c[d++]}return new ve(f,h,u)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},gr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=al,this.updateRanges=[],this.version=0,this.uuid=zn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},gn=new F,br=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix4(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyNormalMatrix(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.transformDirection(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ei(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=xt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ei(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ei(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ei(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ei(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),i=xt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),i=xt(i,this.array),r=xt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){la("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new ve(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){la("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ub=0,Mn=class extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ub++}),this.uuid=zn(),this.name="",this.type="Material",this.blending=ii,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$o,this.blendDst=Zo,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=Ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vs,this.stencilZFail=vs,this.stencilZPass=vs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ii&&(n.blending=this.blending),this.side!==ni&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==$o&&(n.blendSrc=this.blendSrc),this.blendDst!==Zo&&(n.blendDst=this.blendDst),this.blendEquation!==ns&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ms&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Kh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==vs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==vs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Di=new F,Lh=new F,Ro=new F,Qi=new F,Fh=new F,Co=new F,kh=new F,Hn=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Di.copy(this.origin).addScaledVector(this.direction,t),Di.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Lh.copy(e).add(t).multiplyScalar(.5),Ro.copy(t).sub(e).normalize(),Qi.copy(this.origin).sub(Lh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ro),o=Qi.dot(this.direction),l=-Qi.dot(Ro),c=Qi.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*l-o,f=a*o-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let b=1/h;u*=b,f*=b,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Lh).addScaledVector(Ro,f),d}intersectSphere(e,t){Di.subVectors(e.center,this.origin);let n=Di.dot(this.direction),i=Di.dot(Di)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Di)!==null}intersectTriangle(e,t,n,i,r){Fh.subVectors(t,e),Co.subVectors(n,e),kh.crossVectors(Fh,Co);let a=this.direction.dot(kh),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Qi.subVectors(this.origin,e);let l=o*this.direction.dot(Co.crossVectors(Qi,Co));if(l<0)return null;let c=o*this.direction.dot(Fh.cross(Qi));if(c<0||l+c>a)return null;let h=-o*Qi.dot(kh);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wt=class extends Mn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=lu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Id=new Ze,bs=new Hn,Po=new yn,Dd=new F,Io=new F,Do=new F,Lo=new F,Nh=new F,Fo=new F,Ld=new F,ko=new F,Ye=class extends At{constructor(e=new We,t=new Wt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){Fo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Nh.fromBufferAttribute(u,e),a?Fo.addScaledVector(Nh,h):Fo.addScaledVector(Nh.sub(t),h))}t.add(Fo)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Po.copy(n.boundingSphere),Po.applyMatrix4(r),bs.copy(e.ray).recast(e.near),!(Po.containsPoint(bs.origin)===!1&&(bs.intersectSphere(Po,Dd)===null||bs.origin.distanceToSquared(Dd)>(e.far-e.near)**2))&&(Id.copy(r).invert(),bs.copy(e.ray).applyMatrix4(Id),!(n.boundingBox!==null&&bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,bs)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,b=f.length;p<b;p++){let g=f[p],m=a[g.materialIndex],x=Math.max(g.start,d.start),v=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let y=x,w=v;y<w;y+=3){let A=o.getX(y),M=o.getX(y+1),_=o.getX(y+2);i=No(this,m,e,n,c,h,u,A,M,_),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),b=Math.min(o.count,d.start+d.count);for(let g=p,m=b;g<m;g+=3){let x=o.getX(g),v=o.getX(g+1),y=o.getX(g+2);i=No(this,a,e,n,c,h,u,x,v,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,b=f.length;p<b;p++){let g=f[p],m=a[g.materialIndex],x=Math.max(g.start,d.start),v=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=x,w=v;y<w;y+=3){let A=y,M=y+1,_=y+2;i=No(this,m,e,n,c,h,u,A,M,_),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),b=Math.min(l.count,d.start+d.count);for(let g=p,m=b;g<m;g+=3){let x=g,v=g+1,y=g+2;i=No(this,a,e,n,c,h,u,x,v,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function fb(s,e,t,n,i,r,a,o){let l;if(e.side===tn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===ni,o),l===null)return null;ko.copy(o),ko.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(ko);return c<t.near||c>t.far?null:{distance:c,point:ko.clone(),object:s}}function No(s,e,t,n,i,r,a,o,l,c){s.getVertexPosition(o,Io),s.getVertexPosition(l,Do),s.getVertexPosition(c,Lo);let h=fb(s,e,t,n,Io,Do,Lo,Ld);if(h){let u=new F;ts.getBarycoord(Ld,Io,Do,Lo,u),i&&(h.uv=ts.getInterpolatedAttribute(i,o,l,c,u,new we)),r&&(h.uv1=ts.getInterpolatedAttribute(r,o,l,c,u,new we)),a&&(h.normal=ts.getInterpolatedAttribute(a,o,l,c,u,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new F,materialIndex:0};ts.getNormal(Io,Do,Lo,f.normal),h.face=f,h.barycoord=u}return h}var Fd=new F,kd=new ct,Nd=new ct,db=new F,Ud=new Ze,Uo=new F,Uh=new yn,Od=new Ze,Oh=new Hn,fa=class extends Ye{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Xh,this.bindMatrix=new Ze,this.bindMatrixInverse=new Ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new In),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Uo),this.boundingBox.expandByPoint(Uo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new yn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Uo),this.boundingSphere.expandByPoint(Uo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Uh.copy(this.boundingSphere),Uh.applyMatrix4(i),e.ray.intersectsSphere(Uh)!==!1&&(Od.copy(i).invert(),Oh.copy(e.ray).applyMatrix4(Od),!(this.boundingBox!==null&&Oh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Oh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ct,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Xh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Pp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ge("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;kd.fromBufferAttribute(i.attributes.skinIndex,e),Nd.fromBufferAttribute(i.attributes.skinWeight,e),Fd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=Nd.getComponent(r);if(a!==0){let o=kd.getComponent(r);Ud.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(db.copy(Fd).applyMatrix4(Ud),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},xr=class extends At{constructor(){super(),this.isBone=!0,this.type="Bone"}},mi=class extends Ft{constructor(e=null,t=1,n=1,i,r,a,o,l,c=Lt,h=Lt,u,f){super(null,a,o,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Bd=new Ze,pb=new Ze,da=class s{constructor(e=[],t=[]){this.uuid=zn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ge("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ze;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:pb;Bd.multiplyMatrices(o,t[r]),Bd.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new mi(t,e,e,sn,nn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(Ge("Skeleton: No bone found with UUID:",r),a=new xr),this.bones.push(a),this.boneInverses.push(new Ze().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},Gn=class extends ve{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ir=new Ze,zd=new Ze,Oo=[],Hd=new In,mb=new Ze,Zr=new Ye,Qr=new yn,pa=class extends Ye{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Gn(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,mb)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new In),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ir),Hd.copy(e.boundingBox).applyMatrix4(ir),this.boundingBox.union(Hd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new yn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ir),Qr.copy(e.boundingSphere).applyMatrix4(ir),this.boundingSphere.union(Qr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Zr.geometry=this.geometry,Zr.material=this.material,Zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qr.copy(this.boundingSphere),Qr.applyMatrix4(n),e.ray.intersectsSphere(Qr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ir),zd.multiplyMatrices(n,ir),Zr.matrixWorld=zd,Zr.raycast(e,Oo);for(let a=0,o=Oo.length;a<o;a++){let l=Oo[a];l.instanceId=r,l.object=this,t.push(l)}Oo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Gn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new mi(new Float32Array(i*this.count),i,this.count,Ul,nn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Bh=new F,gb=new F,bb=new tt,Bn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Bh.subVectors(n,t).cross(gb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Bh),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||bb.getNormalMatrix(e),i=this.coplanarPoint(Bh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},xs=new yn,xb=new we(.5,.5),Bo=new F,vr=class{constructor(e=new Bn,t=new Bn,n=new Bn,i=new Bn,r=new Bn,a=new Bn){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ti,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],b=r[9],g=r[10],m=r[11],x=r[12],v=r[13],y=r[14],w=r[15];if(i[0].setComponents(c-a,d-h,m-p,w-x).normalize(),i[1].setComponents(c+a,d+h,m+p,w+x).normalize(),i[2].setComponents(c+o,d+u,m+b,w+v).normalize(),i[3].setComponents(c-o,d-u,m-b,w-v).normalize(),n)i[4].setComponents(l,f,g,y).normalize(),i[5].setComponents(c-l,d-f,m-g,w-y).normalize();else if(i[4].setComponents(c-l,d-f,m-g,w-y).normalize(),t===ti)i[5].setComponents(c+l,d+f,m+g,w+y).normalize();else if(t===hr)i[5].setComponents(l,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(e){xs.center.set(0,0,0);let t=xb.distanceTo(e.center);return xs.radius=.7071067811865476+t,xs.applyMatrix4(e.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Bo.x=i.normal.x>0?e.max.x:e.min.x,Bo.y=i.normal.y>0?e.max.y:e.min.y,Bo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Bo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var _r=class extends Mn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},hl=new F,ul=new F,Gd=new Ze,ea=new Hn,zo=new yn,zh=new F,Vd=new F,As=class extends At{constructor(e=new We,t=new _r){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)hl.fromBufferAttribute(t,i-1),ul.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=hl.distanceTo(ul);e.setAttribute("lineDistance",new Ke(n,1))}else Ge("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zo.copy(n.boundingSphere),zo.applyMatrix4(i),zo.radius+=r,e.ray.intersectsSphere(zo)===!1)return;Gd.copy(i).invert(),ea.copy(e.ray).applyMatrix4(Gd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let b=d,g=p-1;b<g;b+=c){let m=h.getX(b),x=h.getX(b+1),v=Ho(this,e,ea,l,m,x,b);v&&t.push(v)}if(this.isLineLoop){let b=h.getX(p-1),g=h.getX(d),m=Ho(this,e,ea,l,b,g,p-1);m&&t.push(m)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let b=d,g=p-1;b<g;b+=c){let m=Ho(this,e,ea,l,b,b+1,b);m&&t.push(m)}if(this.isLineLoop){let b=Ho(this,e,ea,l,p-1,d,p-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ho(s,e,t,n,i,r,a){let o=s.geometry.attributes.position;if(hl.fromBufferAttribute(o,i),ul.fromBufferAttribute(o,r),t.distanceSqToSegment(hl,ul,zh,Vd)>n)return;zh.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(zh);if(!(c<e.near||c>e.far))return{distance:c,point:Vd.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var Wd=new F,qd=new F,ma=class extends As{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Wd.fromBufferAttribute(t,i),qd.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Wd.distanceTo(qd);e.setAttribute("lineDistance",new Ke(n,1))}else Ge("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ga=class extends As{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},yr=class extends Mn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Xd=new Ze,Yh=new Hn,Go=new yn,Vo=new F,ht=class extends At{constructor(e=new We,t=new yr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Go.copy(n.boundingSphere),Go.applyMatrix4(i),Go.radius+=r,e.ray.intersectsSphere(Go)===!1)return;Xd.copy(i).invert(),Yh.copy(e.ray).applyMatrix4(Xd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=f,b=d;p<b;p++){let g=c.getX(p);Vo.fromBufferAttribute(u,g),jd(Vo,g,l,i,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=f,b=d;p<b;p++)Vo.fromBufferAttribute(u,p),jd(Vo,p,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function jd(s,e,t,n,i,r,a){let o=Yh.distanceSqToPoint(s);if(o<t){let l=new F;Yh.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ba=class extends Ft{constructor(e=[],t=rs,n,i,r,a,o,l,c,h){super(e,t,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},gi=class extends Ft{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ss=class extends Ft{constructor(e,t,n=ai,i,r,a,o=Lt,l=Lt,c,h=di,u=1){if(h!==di&&h!==as)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new dr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},fl=class extends ss{constructor(e,t=ai,n=rs,i,r,a=Lt,o=Lt,l,c=di){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,i,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},xa=class extends Ft{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Mr=class s extends We{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,i,a,2),p("x","z","y",1,-1,e,n,-t,i,a,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(u,2));function p(b,g,m,x,v,y,w,A,M,_,S){let P=y/M,E=w/_,R=y/2,I=w/2,D=A/2,N=M+1,O=_+1,C=0,U=0,z=new F;for(let H=0;H<O;H++){let W=H*E-I;for(let X=0;X<N;X++){let J=X*P-R;z[b]=J*x,z[g]=W*v,z[m]=D,c.push(z.x,z.y,z.z),z[b]=0,z[g]=0,z[m]=A>0?1:-1,h.push(z.x,z.y,z.z),u.push(X/M),u.push(1-H/_),C+=1}}for(let H=0;H<_;H++)for(let W=0;W<M;W++){let X=f+W+N*H,J=f+W+N*(H+1),de=f+(W+1)+N*(H+1),ue=f+(W+1)+N*H;l.push(X,J,ue),l.push(J,de,ue),U+=6}o.addGroup(d,U,S),d+=U,f+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Sr=class s extends We{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new F,h=new we;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*i;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ke(a,3)),this.setAttribute("normal",new Ke(o,3)),this.setAttribute("uv",new Ke(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},va=class s extends We{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,b=[],g=n/2,m=0;x(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Ke(u,3)),this.setAttribute("normal",new Ke(f,3)),this.setAttribute("uv",new Ke(d,2));function x(){let y=new F,w=new F,A=0,M=(t-e)/n;for(let _=0;_<=r;_++){let S=[],P=_/r,E=P*(t-e)+e;for(let R=0;R<=i;R++){let I=R/i,D=I*l+o,N=Math.sin(D),O=Math.cos(D);w.x=E*N,w.y=-P*n+g,w.z=E*O,u.push(w.x,w.y,w.z),y.set(N,M,O).normalize(),f.push(y.x,y.y,y.z),d.push(I,1-P),S.push(p++)}b.push(S)}for(let _=0;_<i;_++)for(let S=0;S<r;S++){let P=b[S][_],E=b[S+1][_],R=b[S+1][_+1],I=b[S][_+1];(e>0||S!==0)&&(h.push(P,E,I),A+=3),(t>0||S!==r-1)&&(h.push(E,R,I),A+=3)}c.addGroup(m,A,0),m+=A}function v(y){let w=p,A=new we,M=new F,_=0,S=y===!0?e:t,P=y===!0?1:-1;for(let R=1;R<=i;R++)u.push(0,g*P,0),f.push(0,P,0),d.push(.5,.5),p++;let E=p;for(let R=0;R<=i;R++){let D=R/i*l+o,N=Math.cos(D),O=Math.sin(D);M.x=S*O,M.y=g*P,M.z=S*N,u.push(M.x,M.y,M.z),f.push(0,P,0),A.x=N*.5+.5,A.y=O*.5*P+.5,d.push(A.x,A.y),p++}for(let R=0;R<i;R++){let I=w+R,D=E+R;y===!0?h.push(D,D+1,I):h.push(D+1,D,I),_+=3}c.addGroup(m,_,y===!0?1:2),m+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ge("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],f=n[i+1]-h,d=(a-h)/f;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=t||(a.isVector2?new we:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,i=[],r=[],a=[],o=new F,l=new Ze;for(let d=0;d<=e;d++){let p=d/e;i[d]=this.getTangentAt(p,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(it(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(it(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],d*p)),a[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},wr=class extends Dn{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new we){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},dl=class extends wr{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Au(){let s=0,e=0,t=0,n=0;function i(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,i(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+n*o}}}var Wo=new F,Hh=new Au,Gh=new Au,Vh=new Au,Tr=class extends Dn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new F){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(Wo.subVectors(i[0],i[1]).add(i[0]),c=Wo);let u=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Wo.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Wo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),b=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);b<1e-4&&(b=1),p<1e-4&&(p=b),g<1e-4&&(g=b),Hh.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,b,g),Gh.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,b,g),Vh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,b,g)}else this.curveType==="catmullrom"&&(Hh.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Gh.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Vh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Hh.calc(l),Gh.calc(l),Vh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new F().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Kd(s,e,t,n,i){let r=(n-e)*.5,a=(i-t)*.5,o=s*s,l=s*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*s+t}function vb(s,e){let t=1-s;return t*t*e}function _b(s,e){return 2*(1-s)*s*e}function yb(s,e){return s*s*e}function sa(s,e,t,n){return vb(s,e)+_b(s,t)+yb(s,n)}function Mb(s,e){let t=1-s;return t*t*t*e}function Sb(s,e){let t=1-s;return 3*t*t*s*e}function wb(s,e){return 3*(1-s)*s*s*e}function Tb(s,e){return s*s*s*e}function ra(s,e,t,n,i){return Mb(s,e)+Sb(s,t)+wb(s,n)+Tb(s,i)}var _a=class extends Dn{constructor(e=new we,t=new we,n=new we,i=new we){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new we){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ra(e,i.x,r.x,a.x,o.x),ra(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},pl=class extends Dn{constructor(e=new F,t=new F,n=new F,i=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new F){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ra(e,i.x,r.x,a.x,o.x),ra(e,i.y,r.y,a.y,o.y),ra(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ya=class extends Dn{constructor(e=new we,t=new we){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new we){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new we){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ml=class extends Dn{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ma=class extends Dn{constructor(e=new we,t=new we,n=new we){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new we){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(sa(e,i.x,r.x,a.x),sa(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gl=class extends Dn{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(sa(e,i.x,r.x,a.x),sa(e,i.y,r.y,a.y),sa(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sa=class extends Dn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new we){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Kd(o,l.x,c.x,h.x,u.x),Kd(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new we().fromArray(i))}return this}},Yd=Object.freeze({__proto__:null,ArcCurve:dl,CatmullRomCurve3:Tr,CubicBezierCurve:_a,CubicBezierCurve3:pl,EllipseCurve:wr,LineCurve:ya,LineCurve3:ml,QuadraticBezierCurve:Ma,QuadraticBezierCurve3:gl,SplineCurve:Sa}),bl=class extends Dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Yd[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Yd[i.type]().fromJSON(i))}return this}},wa=class extends bl{constructor(e){super(),this.type="Path",this.currentPoint=new we,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ya(this.currentPoint.clone(),new we(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Ma(this.currentPoint.clone(),new we(e,t),new we(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){let o=new _a(this.currentPoint.clone(),new we(e,t),new we(n,i),new we(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Sa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,a,o,l),this}absellipse(e,t,n,i,r,a,o,l){let c=new wr(e,t,n,i,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Er=class extends wa{constructor(e){super(e),this.uuid=zn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new wa().fromJSON(i))}return this}};function Eb(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=jp(s,0,i,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Ib(s,e,r,t)),s.length>80*t){o=s[0],l=s[1];let h=o,u=l;for(let f=t;f<i;f+=t){let d=s[f],p=s[f+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Ta(r,a,t,o,l,c,0),a}function jp(s,e,t,n,i){let r;if(i===Gb(s,e,t,n)>0)for(let a=e;a<t;a+=n)r=Jd(a/n|0,s[a],s[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Jd(a/n|0,s[a],s[a+1],r);return r&&Ar(r,r.next)&&(Aa(r),r=r.next),r}function Rs(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Ar(t,t.next)||It(t.prev,t,t.next)===0)){if(Aa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ta(s,e,t,n,i,r,a){if(!s)return;!a&&r&&Nb(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?Rb(s,n,i,r):Ab(s)){e.push(l.i,s.i,c.i),Aa(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=Cb(Rs(s),e),Ta(s,e,t,n,i,r,2)):a===2&&Pb(s,e,t,n,i,r):Ta(Rs(s),e,t,n,i,r,1);break}}}function Ab(s){let e=s.prev,t=s,n=s.next;if(It(e,t,n)>=0)return!1;let i=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(i,r,a),u=Math.min(o,l,c),f=Math.max(i,r,a),d=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&ta(i,o,r,l,a,c,p.x,p.y)&&It(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Rb(s,e,t,n){let i=s.prev,r=s,a=s.next;if(It(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,u=r.y,f=a.y,d=Math.min(o,l,c),p=Math.min(h,u,f),b=Math.max(o,l,c),g=Math.max(h,u,f),m=Jh(d,p,e,t,n),x=Jh(b,g,e,t,n),v=s.prevZ,y=s.nextZ;for(;v&&v.z>=m&&y&&y.z<=x;){if(v.x>=d&&v.x<=b&&v.y>=p&&v.y<=g&&v!==i&&v!==a&&ta(o,h,l,u,c,f,v.x,v.y)&&It(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=d&&y.x<=b&&y.y>=p&&y.y<=g&&y!==i&&y!==a&&ta(o,h,l,u,c,f,y.x,y.y)&&It(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=m;){if(v.x>=d&&v.x<=b&&v.y>=p&&v.y<=g&&v!==i&&v!==a&&ta(o,h,l,u,c,f,v.x,v.y)&&It(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=x;){if(y.x>=d&&y.x<=b&&y.y>=p&&y.y<=g&&y!==i&&y!==a&&ta(o,h,l,u,c,f,y.x,y.y)&&It(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Cb(s,e){let t=s;do{let n=t.prev,i=t.next.next;!Ar(n,i)&&Yp(n,t,t.next,i)&&Ea(n,i)&&Ea(i,n)&&(e.push(n.i,t.i,i.i),Aa(t),Aa(t.next),t=s=i),t=t.next}while(t!==s);return Rs(t)}function Pb(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Bb(a,o)){let l=Jp(a,o);a=Rs(a,a.next),l=Rs(l,l.next),Ta(a,e,t,n,i,r,0),Ta(l,e,t,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function Ib(s,e,t,n){let i=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:s.length,c=jp(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Ob(c))}i.sort(Db);for(let r=0;r<i.length;r++)t=Lb(i[r],t);return t}function Db(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function Lb(s,e){let t=Fb(s,e);if(!t)return e;let n=Jp(t,s);return Rs(n,n.next),Rs(t,t.next)}function Fb(s,e){let t=e,n=s.x,i=s.y,r=-1/0,a;if(Ar(s,t))return t;do{if(Ar(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Kp(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let u=Math.abs(i-t.y)/(n-t.x);Ea(t,s)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&kb(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function kb(s,e){return It(s.prev,s,e.prev)<0&&It(e.next,s,s.next)<0}function Nb(s,e,t,n){let i=s;do i.z===0&&(i.z=Jh(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Ub(i)}function Ub(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,t*=2}while(e>1);return s}function Jh(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Ob(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Kp(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function ta(s,e,t,n,i,r,a,o){return!(s===a&&e===o)&&Kp(s,e,t,n,i,r,a,o)}function Bb(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!zb(s,e)&&(Ea(s,e)&&Ea(e,s)&&Hb(s,e)&&(It(s.prev,s,e.prev)||It(s,e.prev,e))||Ar(s,e)&&It(s.prev,s,s.next)>0&&It(e.prev,e,e.next)>0)}function It(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Ar(s,e){return s.x===e.x&&s.y===e.y}function Yp(s,e,t,n){let i=Xo(It(s,e,t)),r=Xo(It(s,e,n)),a=Xo(It(t,n,s)),o=Xo(It(t,n,e));return!!(i!==r&&a!==o||i===0&&qo(s,t,e)||r===0&&qo(s,n,e)||a===0&&qo(t,s,n)||o===0&&qo(t,e,n))}function qo(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Xo(s){return s>0?1:s<0?-1:0}function zb(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Yp(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Ea(s,e){return It(s.prev,s,s.next)<0?It(s,e,s.next)>=0&&It(s,s.prev,e)>=0:It(s,e,s.prev)<0||It(s,s.next,e)<0}function Hb(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Jp(s,e){let t=$h(s.i,s.x,s.y),n=$h(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Jd(s,e,t,n){let i=$h(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Aa(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function $h(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Gb(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var Zh=class{static triangulate(e,t,n=2){return Eb(e,t,n)}},lr=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];$d(e),Zd(n,e);let a=e.length;t.forEach($d);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,Zd(n,t[l]);let o=Zh.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function $d(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Zd(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var Ra=class s extends We{constructor(e=[new we(0,-.5),new we(.5,0),new we(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=it(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new F,f=new we,d=new F,p=new F,b=new F,g=0,m=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:g=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,d.x=m*1,d.y=-g,d.z=m*0,b.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(b.x,b.y,b.z);break;default:g=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=b.x,d.y+=b.y,d.z+=b.z,d.normalize(),l.push(d.x,d.y,d.z),b.copy(p)}for(let x=0;x<=t;x++){let v=n+x*h*i,y=Math.sin(v),w=Math.cos(v);for(let A=0;A<=e.length-1;A++){u.x=e[A].x*y,u.y=e[A].y,u.z=e[A].x*w,a.push(u.x,u.y,u.z),f.x=x/t,f.y=A/(e.length-1),o.push(f.x,f.y);let M=l[3*A+0]*y,_=l[3*A+1],S=l[3*A+0]*w;c.push(M,_,S)}}for(let x=0;x<t;x++)for(let v=0;v<e.length-1;v++){let y=v+x*e.length,w=y,A=y+e.length,M=y+e.length+1,_=y+1;r.push(w,A,_),r.push(M,_,A)}this.setIndex(r),this.setAttribute("position",new Ke(a,3)),this.setAttribute("uv",new Ke(o,2)),this.setAttribute("normal",new Ke(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var Gt=class s extends We{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,f=t/l,d=[],p=[],b=[],g=[];for(let m=0;m<h;m++){let x=m*f-a;for(let v=0;v<c;v++){let y=v*u-r;p.push(y,-x,0),b.push(0,0,1),g.push(v/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<o;x++){let v=x+c*m,y=x+c*(m+1),w=x+1+c*(m+1),A=x+1+c*m;d.push(v,y,A),d.push(y,w,A)}this.setIndex(d),this.setAttribute("position",new Ke(p,3)),this.setAttribute("normal",new Ke(b,3)),this.setAttribute("uv",new Ke(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ca=class s extends We{constructor(e=new Er([new we(0,.5),new we(-.5,-.5),new we(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ke(i,3)),this.setAttribute("normal",new Ke(r,3)),this.setAttribute("uv",new Ke(a,2));function c(h){let u=i.length/3,f=h.extractPoints(t),d=f.shape,p=f.holes;lr.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,m=p.length;g<m;g++){let x=p[g];lr.isClockWise(x)===!0&&(p[g]=x.reverse())}let b=lr.triangulateShape(d,p);for(let g=0,m=p.length;g<m;g++){let x=p[g];d=d.concat(x)}for(let g=0,m=d.length;g<m;g++){let x=d[g];i.push(x.x,x.y,0),r.push(0,0,1),a.push(x.x,x.y)}for(let g=0,m=b.length;g<m;g++){let x=b[g],v=x[0]+u,y=x[1]+u,w=x[2]+u;n.push(v,y,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Vb(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let a=t[e.shapes[i]];n.push(a)}return new s(n,e.curveSegments)}};function Vb(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var Pa=class s extends We{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new F,f=new F,d=[],p=[],b=[],g=[];for(let m=0;m<=n;m++){let x=[],v=m/n,y=0;m===0&&a===0?y=.5/t:m===n&&l===Math.PI&&(y=-.5/t);for(let w=0;w<=t;w++){let A=w/t;u.x=-e*Math.cos(i+A*r)*Math.sin(a+v*o),u.y=e*Math.cos(a+v*o),u.z=e*Math.sin(i+A*r)*Math.sin(a+v*o),p.push(u.x,u.y,u.z),f.copy(u).normalize(),b.push(f.x,f.y,f.z),g.push(A+y,1-v),x.push(c++)}h.push(x)}for(let m=0;m<n;m++)for(let x=0;x<t;x++){let v=h[m][x+1],y=h[m][x],w=h[m+1][x],A=h[m+1][x+1];(m!==0||a>0)&&d.push(v,y,A),(m!==n-1||l<Math.PI)&&d.push(y,w,A)}this.setIndex(d),this.setAttribute("position",new Ke(p,3)),this.setAttribute("normal",new Ke(b,3)),this.setAttribute("uv",new Ke(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Fs(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function dn(s){let e={};for(let t=0;t<s.length;t++){let n=Fs(s[t]);for(let i in n)e[i]=n[i]}return e}function Wb(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Ru(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var $p={clone:Fs,merge:dn},qb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ze=class extends Mn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qb,this.fragmentShader=Xb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fs(e.uniforms),this.uniformsGroups=Wb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},xl=class extends ze{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Cs=class extends Mn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wu,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Sn=class extends Cs{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new we(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return it(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var vl=class extends Mn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_l=class extends Mn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function jo(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function jb(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Qd(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)i[a++]=s[o+l]}return i}function Zp(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}var bi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},yl=class extends bi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_s,endingEnd:_s}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case ys:r=e,o=2*t-n;break;case aa:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ys:a=e,l=2*n-t;break;case aa:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(i-t),b=p*p,g=b*p,m=-f*g+2*f*b-f*p,x=(1+f)*g+(-1.5-2*f)*b+(-.5+f)*p+1,v=(-1-d)*g+(1.5+d)*b+.5*p,y=d*g-d*b;for(let w=0;w!==o;++w)r[w]=m*a[h+w]+x*a[c+w]+v*a[l+w]+y*a[u+w];return r}},Ia=class extends bi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Ml=class extends bi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Sl=class extends bi{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.settings||this.DefaultSettings_,u=h.inTangents,f=h.outTangents;if(!u||!f){let b=(n-t)/(i-t),g=1-b;for(let m=0;m!==o;++m)r[m]=a[c+m]*g+a[l+m]*b;return r}let d=o*2,p=e-1;for(let b=0;b!==o;++b){let g=a[c+b],m=a[l+b],x=p*d+b*2,v=f[x],y=f[x+1],w=e*d+b*2,A=u[w],M=u[w+1],_=(n-t)/(i-t),S,P,E,R,I;for(let D=0;D<8;D++){S=_*_,P=S*_,E=1-_,R=E*E,I=R*E;let O=I*t+3*R*_*v+3*E*S*A+P*i-n;if(Math.abs(O)<1e-10)break;let C=3*R*(v-t)+6*E*_*(A-v)+3*S*(i-A);if(Math.abs(C)<1e-10)break;_=_-O/C,_=Math.max(0,Math.min(1,_))}r[b]=I*g+3*R*_*y+3*E*S*M+P*m}return r}},wn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=jo(t,this.TimeBufferType),this.values=jo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:jo(e.times,Array),values:jo(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ia(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Sl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.settings=this.settings),t}setInterpolation(e){let t;switch(e){case Ss:t=this.InterpolantFactoryMethodDiscrete;break;case ws:t=this.InterpolantFactoryMethodLinear;break;case Jo:t=this.InterpolantFactoryMethodSmooth;break;case jh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ge("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ss;case this.InterpolantFactoryMethodLinear:return ws;case this.InterpolantFactoryMethodSmooth:return Jo;case this.InterpolantFactoryMethodBezier:return jh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(je("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(je("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){je("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){je("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&kg(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){je("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Jo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let b=t[u+p];if(b!==t[f+p]||b!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};wn.prototype.ValueTypeName="";wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=ws;var ki=class extends wn{constructor(e,t,n){super(e,t,n)}};ki.prototype.ValueTypeName="bool";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=Ss;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Da=class extends wn{constructor(e,t,n,i){super(e,t,n,i)}};Da.prototype.ValueTypeName="color";var xi=class extends wn{constructor(e,t,n,i){super(e,t,n,i)}};xi.prototype.ValueTypeName="number";var wl=class extends bi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)Ht.slerpFlat(r,0,a,c-o,a,c,l);return r}},Vn=class extends wn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new wl(this.times,this.values,this.getValueSize(),e)}};Vn.prototype.ValueTypeName="quaternion";Vn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ni=class extends wn{constructor(e,t,n){super(e,t,n)}};Ni.prototype.ValueTypeName="string";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=Ss;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Wn=class extends wn{constructor(e,t,n,i){super(e,t,n,i)}};Wn.prototype.ValueTypeName="vector";var Ui=class{constructor(e="",t=-1,n=[],i=_c){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=zn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Yb(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(wn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=jb(l);l=Qd(l,1,h),c=Qd(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new xi(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(Ge("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return je("AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,p,b){if(d.length!==0){let g=[],m=[];Zp(d,g,m,p),g.length!==0&&b.push(new u(f,g,m))}},i=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},p;for(p=0;p<f.length;p++)if(f[p].morphTargets)for(let b=0;b<f[p].morphTargets.length;b++)d[f[p].morphTargets[b]]=-1;for(let b in d){let g=[],m=[];for(let x=0;x!==f[p].morphTargets.length;++x){let v=f[p];g.push(v.time),m.push(v.morphTarget===b?1:0)}i.push(new xi(".morphTargetInfluence["+b+"]",g,m))}l=d.length*a}else{let d=".bones["+t[u].name+"]";n(Wn,d+".position",f,"pos",i),n(Vn,d+".quaternion",f,"rot",i),n(Wn,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,l,i,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Kb(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return xi;case"vector":case"vector2":case"vector3":case"vector4":return Wn;case"color":return Da;case"quaternion":return Vn;case"bool":case"boolean":return ki;case"string":return Ni}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Yb(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Kb(s.type);if(s.times===void 0){let t=[],n=[];Zp(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var fi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(ep(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!ep(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function ep(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Tl=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Qp=new Tl,vi=class{constructor(e){this.manager=e!==void 0?e:Qp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};vi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Li={},Qh=class extends Error{constructor(e,t){super(e),this.response=t}},Rr=class extends vi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=fi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Li[e]!==void 0){Li[e].push({onLoad:t,onProgress:n,onError:i});return}Li[e]=[],Li[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ge("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Li[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,b=0,g=new ReadableStream({start(m){x();function x(){u.read().then(({done:v,value:y})=>{if(v)m.close();else{b+=y.byteLength;let w=new ProgressEvent("progress",{lengthComputable:p,loaded:b,total:d});for(let A=0,M=h.length;A<M;A++){let _=h[A];_.onProgress&&_.onProgress(w)}m.enqueue(y),x()}},v=>{m.error(v)})}}});return new Response(g)}else throw new Qh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{fi.add(`file:${e}`,c);let h=Li[e];delete Li[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Li[e];if(h===void 0)throw this.manager.itemError(e),c;delete Li[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var sr=new WeakMap,El=class extends vi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=fi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=sr.get(a);u===void 0&&(u=[],sr.set(a,u)),u.push({onLoad:t,onError:i})}return a}let o=ur("img");function l(){h(),t&&t(this);let u=sr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}sr.delete(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),fi.remove(`image:${e}`);let f=sr.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(u)}sr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),fi.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var La=class extends vi{constructor(e){super(e)}load(e,t,n,i){let r=new Ft,a=new El(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Cr=class extends At{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Wh=new Ze,tp=new F,np=new F,Fa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new we(512,512),this.mapType=un,this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vr,this._frameExtents=new we(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;tp.setFromMatrixPosition(e.matrixWorld),t.position.copy(tp),np.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(np),t.updateMatrixWorld(),Wh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wh,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===hr||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Wh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ko=new F,Yo=new Ht,ui=new F,ka=class extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ko,Yo,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ko,Yo,ui.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(Ko,Yo,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ko,Yo,ui.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},es=new F,ip=new we,sp=new we,Pt=class extends ka{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ts*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(na*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ts*2*Math.atan(Math.tan(na*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(es.x,es.y).multiplyScalar(-e/es.z),es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(es.x,es.y).multiplyScalar(-e/es.z)}getViewSize(e,t){return this.getViewBounds(e,ip,sp),t.subVectors(sp,ip)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(na*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},eu=class extends Fa{constructor(){super(new Pt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ts*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Na=class extends Cr{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new eu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},tu=class extends Fa{constructor(){super(new Pt(90,1,.5,500)),this.isPointLightShadow=!0}},Ua=class extends Cr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new tu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},qn=class extends ka{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},nu=class extends Fa{constructor(){super(new qn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Oa=class extends Cr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new nu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Oi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Ps=class extends We{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var qh=new WeakMap,Ba=class extends vi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ge("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ge("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=fi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{if(qh.has(a)===!0)i&&i(qh.get(a)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return fi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),qh.set(l,c),fi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});fi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var rr=-90,ar=1,Al=class extends At{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Pt(rr,ar,e,t);i.layers=this.layers,this.add(i);let r=new Pt(rr,ar,e,t);r.layers=this.layers,this.add(r);let a=new Pt(rr,ar,e,t);a.layers=this.layers,this.add(a);let o=new Pt(rr,ar,e,t);o.layers=this.layers,this.add(o);let l=new Pt(rr,ar,e,t);l.layers=this.layers,this.add(l);let c=new Pt(rr,ar,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ti)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Rl=class extends Pt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Cl=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,a;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,a=i;r!==a;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,i){Ht.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let a=this._workIndex*r;Ht.multiplyQuaternionsFlat(e,a,e,t,e,n),Ht.slerpFlat(e,t,e,t,e,a,i)}_lerp(e,t,n,i,r){let a=1-i;for(let o=0;o!==r;++o){let l=t+o;e[l]=e[l]*a+e[n+o]*i}}_lerpAdditive(e,t,n,i,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*i}}},Cu="\\[\\]\\.:\\/",Jb=new RegExp("["+Cu+"]","g"),Pu="[^"+Cu+"]",$b="[^"+Cu.replace("\\.","")+"]",Zb=/((?:WC+[\/:])*)/.source.replace("WC",Pu),Qb=/(WCOD+)?/.source.replace("WCOD",$b),ex=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pu),tx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pu),nx=new RegExp("^"+Zb+Qb+ex+tx+"$"),ix=["material","materials","bones","map"],iu=class{constructor(e,t,n){let i=n||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Mt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Jb,"")}static parseTrackName(e){let t=nx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);ix.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ge("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;je("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mt.Composite=iu;Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray];Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Pl=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,a=r.length,o=new Array(a),l={endingStart:_s,endingEnd:_s};for(let c=0;c!==a;++c){let h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Ip,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,r=e._clip.duration,a=r/i,o=i/r;e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Lp:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case _c:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulate(i,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,a=n===Dp;if(e===0)return r===-1?i:a&&(r&1)===1?t-i:i;if(n===vc){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=t||i<0){let o=Math.floor(i/t);i-=t*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=i;if(a&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=ys,i.endingEnd=ys):(e?i.endingStart=this.zeroSlopeAtStart?ys:_s:i.endingStart=aa,t?i.endingEnd=this.zeroSlopeAtEnd?ys:_s:i.endingEnd=aa)}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=n,this}},sx=new Float32Array(1),za=class extends pi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){let f=i[u],d=f.name,p=h[d];if(p!==void 0)++p.referenceCount,a[u]=p;else{if(p=a[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,d));continue}let b=t&&t._propertyBindings[u].binding.parsedPath;p=new Cl(Mt.create(n,d,b),f.ValueTypeName,f.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,d),a[u]=p}o[u].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=i.length,i.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a[r],l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,f=(e._localRoot||this._root).uuid;delete u[f],l.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,a=i[t];a===void 0&&(a={},i[t]=a),a[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Ia(new Float32Array(2),new Float32Array(2),1,sx),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,a=typeof e=="string"?Ui.findByName(i,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip[o],c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=_c),l!==void 0){let u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new Pl(this,a,t,n);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?Ui.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a in n){let o=n[a].actionByRoot,l=o[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var rp=new Ze,ri=class{constructor(e,t,n=0,i=1/0){this.ray=new Hn(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new pr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):je("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return rp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(rp),this}intersectObject(e,t=!0,n=[]){return su(e,this,n,t),n.sort(ap),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)su(e[i],this,n,t);return n.sort(ap),n}};function ap(s,e){return s.distance-e.distance}function su(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)su(r[a],e,t,!0)}}function Iu(s,e,t,n){let i=rx(n);switch(t){case yu:return s*e;case Ul:return s*e/i.components*i.byteLength;case Ol:return s*e/i.components*i.byteLength;case Ls:return s*e*2/i.components*i.byteLength;case Bl:return s*e*2/i.components*i.byteLength;case Mu:return s*e*3/i.components*i.byteLength;case sn:return s*e*4/i.components*i.byteLength;case zl:return s*e*4/i.components*i.byteLength;case Va:case Wa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case qa:case Xa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Gl:case Wl:return Math.max(s,16)*Math.max(e,8)/4;case Hl:case Vl:return Math.max(s,8)*Math.max(e,8)/2;case ql:case Xl:case Kl:case Yl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case jl:case Jl:case $l:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Zl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ql:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case ec:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case tc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case nc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case ic:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case sc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case rc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case ac:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case oc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case lc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case cc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case hc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case uc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case fc:case dc:case pc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case mc:case gc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case bc:case xc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function rx(s){switch(s){case un:case bu:return{byteLength:1,components:1};case Dr:case xu:case Tn:return{byteLength:2,components:1};case kl:case Nl:return{byteLength:2,components:4};case ai:case Fl:case nn:return{byteLength:4,components:1};case vu:case _u:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"183"}}));typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="183");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Mm(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function ox(s){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],b=u[d];b.start<=p.start+p.count+1?p.count=Math.max(p.count,b.start+b.count-p.start):(++f,u[f]=b)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let b=u[d];s.bufferSubData(c,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var lx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cx=`#ifdef USE_ALPHAHASH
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
#endif`,hx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ux=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,px=`#ifdef USE_AOMAP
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
#endif`,mx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gx=`#ifdef USE_BATCHING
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
#endif`,bx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_x=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yx=`#ifdef USE_IRIDESCENCE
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
#endif`,Mx=`#ifdef USE_BUMPMAP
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
#endif`,Sx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ex=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ax=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Rx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Cx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ix=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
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
} // validated`,Dx=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Lx=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Fx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ux=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ox="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Hx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Gx=`#ifdef USE_ENVMAP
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
#endif`,Vx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,qx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yx=`#ifdef USE_GRADIENTMAP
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
}`,Jx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$x=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qx=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,ev=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,tv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,iv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
#endif`,av=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		float v = 0.5 / ( gv + gl );
		return v;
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
		float roughness = material.clearcoatRoughness;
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
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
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
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,ov=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,cv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,uv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bv=`#if defined( USE_POINTS_UV )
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
#endif`,xv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_v=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Mv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sv=`#ifdef USE_MORPHTARGETS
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
#endif`,wv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ev=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Av=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Pv=`#ifdef USE_NORMALMAP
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
#endif`,Iv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Nv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Uv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ov=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,Wv=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,qv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Xv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
}`,jv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kv=`#ifdef USE_SKINNING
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
#endif`,Yv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jv=`#ifdef USE_SKINNING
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
#endif`,$v=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,e_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,t_=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,n_=`#ifdef USE_TRANSMISSION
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
#endif`,i_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,o_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,l_=`uniform sampler2D t2D;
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
}`,c_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d_=`#include <common>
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
}`,p_=`#if DEPTH_PACKING == 3200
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
}`,m_=`#define DISTANCE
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
}`,g_=`#define DISTANCE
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
void main () {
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
}`,b_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,x_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v_=`uniform float scale;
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
}`,__=`uniform vec3 diffuse;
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
}`,y_=`#include <common>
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
}`,M_=`uniform vec3 diffuse;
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
}`,S_=`#define LAMBERT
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
}`,w_=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,T_=`#define MATCAP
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
}`,E_=`#define MATCAP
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
}`,A_=`#define NORMAL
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
}`,R_=`#define NORMAL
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
}`,C_=`#define PHONG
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
}`,P_=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,I_=`#define STANDARD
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
}`,D_=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <cube_uv_reflection_fragment>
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
}`,L_=`#define TOON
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
}`,F_=`#define TOON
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
}`,k_=`uniform float size;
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
}`,N_=`uniform vec3 diffuse;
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
}`,U_=`#include <common>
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
}`,O_=`uniform vec3 color;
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
}`,B_=`uniform float rotation;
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
}`,z_=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:lx,alphahash_pars_fragment:cx,alphamap_fragment:hx,alphamap_pars_fragment:ux,alphatest_fragment:fx,alphatest_pars_fragment:dx,aomap_fragment:px,aomap_pars_fragment:mx,batching_pars_vertex:gx,batching_vertex:bx,begin_vertex:xx,beginnormal_vertex:vx,bsdfs:_x,iridescence_fragment:yx,bumpmap_pars_fragment:Mx,clipping_planes_fragment:Sx,clipping_planes_pars_fragment:wx,clipping_planes_pars_vertex:Tx,clipping_planes_vertex:Ex,color_fragment:Ax,color_pars_fragment:Rx,color_pars_vertex:Cx,color_vertex:Px,common:Ix,cube_uv_reflection_fragment:Dx,defaultnormal_vertex:Lx,displacementmap_pars_vertex:Fx,displacementmap_vertex:kx,emissivemap_fragment:Nx,emissivemap_pars_fragment:Ux,colorspace_fragment:Ox,colorspace_pars_fragment:Bx,envmap_fragment:zx,envmap_common_pars_fragment:Hx,envmap_pars_fragment:Gx,envmap_pars_vertex:Vx,envmap_physical_pars_fragment:ev,envmap_vertex:Wx,fog_vertex:qx,fog_pars_vertex:Xx,fog_fragment:jx,fog_pars_fragment:Kx,gradientmap_pars_fragment:Yx,lightmap_pars_fragment:Jx,lights_lambert_fragment:$x,lights_lambert_pars_fragment:Zx,lights_pars_begin:Qx,lights_toon_fragment:tv,lights_toon_pars_fragment:nv,lights_phong_fragment:iv,lights_phong_pars_fragment:sv,lights_physical_fragment:rv,lights_physical_pars_fragment:av,lights_fragment_begin:ov,lights_fragment_maps:lv,lights_fragment_end:cv,logdepthbuf_fragment:hv,logdepthbuf_pars_fragment:uv,logdepthbuf_pars_vertex:fv,logdepthbuf_vertex:dv,map_fragment:pv,map_pars_fragment:mv,map_particle_fragment:gv,map_particle_pars_fragment:bv,metalnessmap_fragment:xv,metalnessmap_pars_fragment:vv,morphinstance_vertex:_v,morphcolor_vertex:yv,morphnormal_vertex:Mv,morphtarget_pars_vertex:Sv,morphtarget_vertex:wv,normal_fragment_begin:Tv,normal_fragment_maps:Ev,normal_pars_fragment:Av,normal_pars_vertex:Rv,normal_vertex:Cv,normalmap_pars_fragment:Pv,clearcoat_normal_fragment_begin:Iv,clearcoat_normal_fragment_maps:Dv,clearcoat_pars_fragment:Lv,iridescence_pars_fragment:Fv,opaque_fragment:kv,packing:Nv,premultiplied_alpha_fragment:Uv,project_vertex:Ov,dithering_fragment:Bv,dithering_pars_fragment:zv,roughnessmap_fragment:Hv,roughnessmap_pars_fragment:Gv,shadowmap_pars_fragment:Vv,shadowmap_pars_vertex:Wv,shadowmap_vertex:qv,shadowmask_pars_fragment:Xv,skinbase_vertex:jv,skinning_pars_vertex:Kv,skinning_vertex:Yv,skinnormal_vertex:Jv,specularmap_fragment:$v,specularmap_pars_fragment:Zv,tonemapping_fragment:Qv,tonemapping_pars_fragment:e_,transmission_fragment:t_,transmission_pars_fragment:n_,uv_pars_fragment:i_,uv_pars_vertex:s_,uv_vertex:r_,worldpos_vertex:a_,background_vert:o_,background_frag:l_,backgroundCube_vert:c_,backgroundCube_frag:h_,cube_vert:u_,cube_frag:f_,depth_vert:d_,depth_frag:p_,distance_vert:m_,distance_frag:g_,equirect_vert:b_,equirect_frag:x_,linedashed_vert:v_,linedashed_frag:__,meshbasic_vert:y_,meshbasic_frag:M_,meshlambert_vert:S_,meshlambert_frag:w_,meshmatcap_vert:T_,meshmatcap_frag:E_,meshnormal_vert:A_,meshnormal_frag:R_,meshphong_vert:C_,meshphong_frag:P_,meshphysical_vert:I_,meshphysical_frag:D_,meshtoon_vert:L_,meshtoon_frag:F_,points_vert:k_,points_frag:N_,shadow_vert:U_,shadow_frag:O_,sprite_vert:B_,sprite_frag:z_},De={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new we(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new we(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Mi={basic:{uniforms:dn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:dn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Xe(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:dn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:dn([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:dn([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new Xe(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:dn([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:dn([De.points,De.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:dn([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:dn([De.common,De.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:dn([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:dn([De.sprite,De.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:dn([De.common,De.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:dn([De.lights,De.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};Mi.physical={uniforms:dn([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new we(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new we},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new we},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var Sc={r:0,b:0,g:0},ks=new si,H_=new Ze;function G_(s,e,t,n,i,r){let a=new Xe(0),o=i===!0?0:1,l,c,h=null,u=0,f=null;function d(x){let v=x.isScene===!0?x.background:null;if(v&&v.isTexture){let y=x.backgroundBlurriness>0;v=e.get(v,y)}return v}function p(x){let v=!1,y=d(x);y===null?g(a,o):y&&y.isColor&&(g(y,1),v=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function b(x,v){let y=d(v);y&&(y.isCubeTexture||y.mapping===Ga)?(c===void 0&&(c=new Ye(new Mr(1,1,1),new ze({name:"BackgroundCubeMaterial",uniforms:Fs(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,A,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),ks.copy(v.backgroundRotation),ks.x*=-1,ks.y*=-1,ks.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ks.y*=-1,ks.z*=-1),c.material.uniforms.envMap.value=y,c.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(H_.makeRotationFromEuler(ks)),c.material.toneMapped=ot.getTransfer(y.colorSpace)!==bt,(h!==y||u!==y.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,f=s.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Ye(new Gt(2,2),new ze({name:"BackgroundMaterial",uniforms:Fs(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ot.getTransfer(y.colorSpace)!==bt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,f=s.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function g(x,v){x.getRGB(Sc,Ru(s)),t.buffers.color.setClear(Sc.r,Sc.g,Sc.b,v,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,v=1){a.set(x),o=v,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,g(a,o)},render:p,addToRenderList:b,dispose:m}}function V_(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,a=!1;function o(E,R,I,D,N){let O=!1,C=u(E,D,I,R);r!==C&&(r=C,c(r.object)),O=d(E,D,I,N),O&&p(E,D,I,N),N!==null&&e.update(N,s.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,y(E,R,I,D),N!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return s.createVertexArray()}function c(E){return s.bindVertexArray(E)}function h(E){return s.deleteVertexArray(E)}function u(E,R,I,D){let N=D.wireframe===!0,O=n[R.id];O===void 0&&(O={},n[R.id]=O);let C=E.isInstancedMesh===!0?E.id:0,U=O[C];U===void 0&&(U={},O[C]=U);let z=U[I.id];z===void 0&&(z={},U[I.id]=z);let H=z[N];return H===void 0&&(H=f(l()),z[N]=H),H}function f(E){let R=[],I=[],D=[];for(let N=0;N<t;N++)R[N]=0,I[N]=0,D[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:I,attributeDivisors:D,object:E,attributes:{},index:null}}function d(E,R,I,D){let N=r.attributes,O=R.attributes,C=0,U=I.getAttributes();for(let z in U)if(U[z].location>=0){let W=N[z],X=O[z];if(X===void 0&&(z==="instanceMatrix"&&E.instanceMatrix&&(X=E.instanceMatrix),z==="instanceColor"&&E.instanceColor&&(X=E.instanceColor)),W===void 0||W.attribute!==X||X&&W.data!==X.data)return!0;C++}return r.attributesNum!==C||r.index!==D}function p(E,R,I,D){let N={},O=R.attributes,C=0,U=I.getAttributes();for(let z in U)if(U[z].location>=0){let W=O[z];W===void 0&&(z==="instanceMatrix"&&E.instanceMatrix&&(W=E.instanceMatrix),z==="instanceColor"&&E.instanceColor&&(W=E.instanceColor));let X={};X.attribute=W,W&&W.data&&(X.data=W.data),N[z]=X,C++}r.attributes=N,r.attributesNum=C,r.index=D}function b(){let E=r.newAttributes;for(let R=0,I=E.length;R<I;R++)E[R]=0}function g(E){m(E,0)}function m(E,R){let I=r.newAttributes,D=r.enabledAttributes,N=r.attributeDivisors;I[E]=1,D[E]===0&&(s.enableVertexAttribArray(E),D[E]=1),N[E]!==R&&(s.vertexAttribDivisor(E,R),N[E]=R)}function x(){let E=r.newAttributes,R=r.enabledAttributes;for(let I=0,D=R.length;I<D;I++)R[I]!==E[I]&&(s.disableVertexAttribArray(I),R[I]=0)}function v(E,R,I,D,N,O,C){C===!0?s.vertexAttribIPointer(E,R,I,N,O):s.vertexAttribPointer(E,R,I,D,N,O)}function y(E,R,I,D){b();let N=D.attributes,O=I.getAttributes(),C=R.defaultAttributeValues;for(let U in O){let z=O[U];if(z.location>=0){let H=N[U];if(H===void 0&&(U==="instanceMatrix"&&E.instanceMatrix&&(H=E.instanceMatrix),U==="instanceColor"&&E.instanceColor&&(H=E.instanceColor)),H!==void 0){let W=H.normalized,X=H.itemSize,J=e.get(H);if(J===void 0)continue;let de=J.buffer,ue=J.type,q=J.bytesPerElement,Z=ue===s.INT||ue===s.UNSIGNED_INT||H.gpuType===Fl;if(H.isInterleavedBufferAttribute){let Y=H.data,fe=Y.stride,K=H.offset;if(Y.isInstancedInterleavedBuffer){for(let pe=0;pe<z.locationSize;pe++)m(z.location+pe,Y.meshPerAttribute);E.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let pe=0;pe<z.locationSize;pe++)g(z.location+pe);s.bindBuffer(s.ARRAY_BUFFER,de);for(let pe=0;pe<z.locationSize;pe++)v(z.location+pe,X/z.locationSize,ue,W,fe*q,(K+X/z.locationSize*pe)*q,Z)}else{if(H.isInstancedBufferAttribute){for(let Y=0;Y<z.locationSize;Y++)m(z.location+Y,H.meshPerAttribute);E.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let Y=0;Y<z.locationSize;Y++)g(z.location+Y);s.bindBuffer(s.ARRAY_BUFFER,de);for(let Y=0;Y<z.locationSize;Y++)v(z.location+Y,X/z.locationSize,ue,W,X*q,X/z.locationSize*Y*q,Z)}}else if(C!==void 0){let W=C[U];if(W!==void 0)switch(W.length){case 2:s.vertexAttrib2fv(z.location,W);break;case 3:s.vertexAttrib3fv(z.location,W);break;case 4:s.vertexAttrib4fv(z.location,W);break;default:s.vertexAttrib1fv(z.location,W)}}}}x()}function w(){S();for(let E in n){let R=n[E];for(let I in R){let D=R[I];for(let N in D){let O=D[N];for(let C in O)h(O[C].object),delete O[C];delete D[N]}}delete n[E]}}function A(E){if(n[E.id]===void 0)return;let R=n[E.id];for(let I in R){let D=R[I];for(let N in D){let O=D[N];for(let C in O)h(O[C].object),delete O[C];delete D[N]}}delete n[E.id]}function M(E){for(let R in n){let I=n[R];for(let D in I){let N=I[D];if(N[E.id]===void 0)continue;let O=N[E.id];for(let C in O)h(O[C].object),delete O[C];delete N[E.id]}}}function _(E){for(let R in n){let I=n[R],D=E.isInstancedMesh===!0?E.id:0,N=I[D];if(N!==void 0){for(let O in N){let C=N[O];for(let U in C)h(C[U].object),delete C[U];delete N[O]}delete I[D],Object.keys(I).length===0&&delete n[R]}}}function S(){P(),a=!0,r!==i&&(r=i,c(r.object))}function P(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:S,resetDefaultState:P,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfObject:_,releaseStatesOfProgram:M,initAttributes:b,enableAttribute:g,disableUnusedAttributes:x}}function W_(s,e,t){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];t.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)a(c[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let p=0;for(let b=0;b<u;b++)p+=h[b]*f[b];t.update(p,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function q_(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let M=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(M){return!(M!==sn&&n.convert(M)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(M){let _=M===Tn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==un&&n.convert(M)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&M!==nn&&!_)}function l(M){if(M==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ge("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),A=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:b,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:y,maxSamples:w,samples:A}}function X_(s){let e=this,t=null,n=0,i=!1,r=!1,a=new Bn,o=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,b=u.clipIntersection,g=u.clipShadows,m=s.get(u);if(!i||p===null||p.length===0||r&&!g)r?h(null):c();else{let x=r?0:n,v=x*4,y=m.clippingState||null;l.value=y,y=h(p,f,v,d);for(let w=0;w!==v;++w)y[w]=t[w];m.clippingState=y,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,p){let b=u!==null?u.length:0,g=null;if(b!==0){if(g=l.value,p!==!0||g===null){let m=d+b*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<m)&&(g=new Float32Array(m));for(let v=0,y=d;v!==b;++v,y+=4)a.copy(u[v]).applyMatrix4(x,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,g}}var os=4,em=[.125,.215,.35,.446,.526,.582],Us=20,j_=256,Ka=new qn,tm=new Xe,Du=null,Lu=0,Fu=0,ku=!1,K_=new F,Tc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=K_}=r;Du=this._renderer.getRenderTarget(),Lu=this._renderer.getActiveCubeFace(),Fu=this._renderer.getActiveMipmapLevel(),ku=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=im(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Du,Lu,Fu),this._renderer.xr.enabled=ku,e.scissorTest=!1,kr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===rs||e.mapping===Is?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Du=this._renderer.getRenderTarget(),Lu=this._renderer.getActiveCubeFace(),Fu=this._renderer.getActiveMipmapLevel(),ku=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:lt,minFilter:lt,generateMipmaps:!1,type:Tn,format:sn,colorSpace:Qt,depthBuffer:!1},i=nm(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nm(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Y_(r)),this._blurMaterial=$_(r,e,t),this._ggxMaterial=J_(r,e,t)}return i}_compileMaterial(e){let t=new Ye(new We,e);this._renderer.compile(t,Ka)}_sceneToCubeUV(e,t,n,i,r){let l=new Pt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(tm),u.toneMapping=Ln,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ye(new Mr,new Wt({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1})));let b=this._backgroundBox,g=b.material,m=!1,x=e.background;x?x.isColor&&(g.color.copy(x),e.background=null,m=!0):(g.color.copy(tm),m=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[v],r.y,r.z)):y===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[v]));let w=this._cubeSize;kr(i,y*w,v>2?w:0,w,w),u.setRenderTarget(i),m&&u.render(b,l),u.render(e,l)}u.toneMapping=d,u.autoClear=f,e.background=x}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===rs||e.mapping===Is;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=sm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=im());let r=i?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;kr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Ka)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodMeshes.length;for(let r=1;r<i;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let i=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h),f=0+c*1.25,d=u*f,{_lodMax:p}=this,b=this._sizeLods[n],g=3*b*(n>p-os?n-p+os:0),m=4*(this._cubeSize-b);l.envMap.value=e.texture,l.roughness.value=d,l.mipInt.value=p-t,kr(r,g,m,3*b,2*b),i.setRenderTarget(r),i.render(o,Ka),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=p-n,kr(e,g,m,3*b,2*b),i.setRenderTarget(e),i.render(o,Ka)}_blur(e,t,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&je("blur direction must be either latitudinal or longitudinal!");let h=3,u=this._lodMeshes[i];u.material=c;let f=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Us-1),b=r/p,g=isFinite(r)?1+Math.floor(h*b):Us;g>Us&&Ge(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Us}`);let m=[],x=0;for(let M=0;M<Us;++M){let _=M/b,S=Math.exp(-_*_/2);m.push(S),M===0?x+=S:M<g&&(x+=2*S)}for(let M=0;M<m.length;M++)m[M]=m[M]/x;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:v}=this;f.dTheta.value=p,f.mipInt.value=v-n;let y=this._sizeLods[i],w=3*y*(i>v-os?i-v+os:0),A=4*(this._cubeSize-y);kr(t,w,A,3*y,2*y),l.setRenderTarget(t),l.render(u,Ka)}};function Y_(s){let e=[],t=[],n=[],i=s,r=s-os+1+em.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);e.push(o);let l=1/o;a>s-os?l=em[a-s+os-1]:a===0&&(l=0),t.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,b=3,g=2,m=1,x=new Float32Array(b*p*d),v=new Float32Array(g*p*d),y=new Float32Array(m*p*d);for(let A=0;A<d;A++){let M=A%3*2/3-1,_=A>2?0:-1,S=[M,_,0,M+2/3,_,0,M+2/3,_+1,0,M,_,0,M+2/3,_+1,0,M,_+1,0];x.set(S,b*p*A),v.set(f,g*p*A);let P=[A,A,A,A,A,A];y.set(P,m*p*A)}let w=new We;w.setAttribute("position",new ve(x,b)),w.setAttribute("uv",new ve(v,g)),w.setAttribute("faceIndex",new ve(y,m)),n.push(new Ye(w,null)),i>os&&i--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function nm(s,e,t){let n=new en(s,e,t);return n.texture.mapping=Ga,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function kr(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function J_(s,e,t){return new ze({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:j_,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ac(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:_i,depthTest:!1,depthWrite:!1})}function $_(s,e,t){let n=new Float32Array(Us),i=new F(0,1,0);return new ze({name:"SphericalGaussianBlur",defines:{n:Us,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ac(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:_i,depthTest:!1,depthWrite:!1})}function im(){return new ze({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ac(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:_i,depthTest:!1,depthWrite:!1})}function sm(){return new ze({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ac(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_i,depthTest:!1,depthWrite:!1})}function Ac(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}var Ec=class extends en{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new ba(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Mr(5,5,5),r=new ze({name:"CubemapFromEquirect",uniforms:Fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:_i});r.uniforms.tEquirect.value=t;let a=new Ye(i,r),o=t.minFilter;return t.minFilter===bn&&(t.minFilter=lt),new Al(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}};function Z_(s){let e=new WeakMap,t=new WeakMap,n=null;function i(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Il||d===Dl)if(e.has(f)){let p=e.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let b=new Ec(p.height);return b.fromEquirectangularTexture(s,f),e.set(f,b),f.addEventListener("dispose",c),o(b.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture){let d=f.mapping,p=d===Il||d===Dl,b=d===rs||d===Is;if(p||b){let g=t.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new Tc(s)),g=p?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{let x=f.image;return p&&x&&x.height>0||b&&x&&l(x)?(n===null&&(n=new Tc(s)),g=p?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function o(f,d){return d===Il?f.mapping=rs:d===Dl&&(f.mapping=Is),f}function l(f){let d=0,p=6;for(let b=0;b<p;b++)f[b]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function Q_(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&ca("WebGLRenderer: "+n+" extension not supported."),i}}}function e1(s,e,t,n){let i={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let p in f.attributes)e.remove(f.attributes[p]);f.removeEventListener("dispose",a),delete i[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)e.update(f[d],s.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,p=u.attributes.position,b=0;if(p===void 0)return;if(d!==null){let x=d.array;b=d.version;for(let v=0,y=x.length;v<y;v+=3){let w=x[v+0],A=x[v+1],M=x[v+2];f.push(w,A,A,M,M,w)}}else{let x=p.array;b=p.version;for(let v=0,y=x.length/3-1;v<y;v+=3){let w=v+0,A=v+1,M=v+2;f.push(w,A,A,M,M,w)}}let g=new(p.count>=65535?ua:Es)(f,1);g.version=b;let m=r.get(u);m&&e.remove(m),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function t1(s,e,t){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){s.drawElements(n,d,r,f*a),t.update(d,n,1)}function c(f,d,p){p!==0&&(s.drawElementsInstanced(n,d,r,f*a,p),t.update(d,n,p))}function h(f,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];t.update(g,n,1)}function u(f,d,p,b){if(p===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)c(f[m]/a,d[m],b[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,b,0,p);let m=0;for(let x=0;x<p;x++)m+=d[x]*b[x];t.update(m,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function n1(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:je("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function i1(s,e,t){let n=new WeakMap,i=new ct;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let S=function(){M.dispose(),n.delete(o),o.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],v=0;d===!0&&(v=1),p===!0&&(v=2),b===!0&&(v=3);let y=o.attributes.position.count*v,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let A=new Float32Array(y*w*4*u),M=new ha(A,y,w,u);M.type=nn,M.needsUpdate=!0;let _=v*4;for(let P=0;P<u;P++){let E=g[P],R=m[P],I=x[P],D=y*w*4*P;for(let N=0;N<E.count;N++){let O=N*_;d===!0&&(i.fromBufferAttribute(E,N),A[D+O+0]=i.x,A[D+O+1]=i.y,A[D+O+2]=i.z,A[D+O+3]=0),p===!0&&(i.fromBufferAttribute(R,N),A[D+O+4]=i.x,A[D+O+5]=i.y,A[D+O+6]=i.z,A[D+O+7]=0),b===!0&&(i.fromBufferAttribute(I,N),A[D+O+8]=i.x,A[D+O+9]=i.y,A[D+O+10]=i.z,A[D+O+11]=I.itemSize===4?i.w:1)}}f={count:u,texture:M,size:new we(y,w)},n.set(o,f),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let d=0;for(let b=0;b<c.length;b++)d+=c[b];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function s1(s,e,t,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var r1={[cu]:"LINEAR_TONE_MAPPING",[hu]:"REINHARD_TONE_MAPPING",[uu]:"CINEON_TONE_MAPPING",[fu]:"ACES_FILMIC_TONE_MAPPING",[pu]:"AGX_TONE_MAPPING",[mu]:"NEUTRAL_TONE_MAPPING",[du]:"CUSTOM_TONE_MAPPING"};function a1(s,e,t,n,i){let r=new en(e,t,{type:s,depthBuffer:n,stencilBuffer:i}),a=new en(e,t,{type:Tn,depthBuffer:!1,stencilBuffer:!1}),o=new We;o.setAttribute("position",new Ke([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new Ke([0,2,0,0,2,0],2));let l=new xl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Ye(o,l),h=new qn(-1,1,1,-1,0,1),u=null,f=null,d=!1,p,b=null,g=[],m=!1;this.setSize=function(x,v){r.setSize(x,v),a.setSize(x,v);for(let y=0;y<g.length;y++){let w=g[y];w.setSize&&w.setSize(x,v)}},this.setEffects=function(x){g=x,m=g.length>0&&g[0].isRenderPass===!0;let v=r.width,y=r.height;for(let w=0;w<g.length;w++){let A=g[w];A.setSize&&A.setSize(v,y)}},this.begin=function(x,v){if(d||x.toneMapping===Ln&&g.length===0)return!1;if(b=v,v!==null){let y=v.width,w=v.height;(r.width!==y||r.height!==w)&&this.setSize(y,w)}return m===!1&&x.setRenderTarget(r),p=x.toneMapping,x.toneMapping=Ln,!0},this.hasRenderPass=function(){return m},this.end=function(x,v){x.toneMapping=p,d=!0;let y=r,w=a;for(let A=0;A<g.length;A++){let M=g[A];if(M.enabled!==!1&&(M.render(x,w,y,v),M.needsSwap!==!1)){let _=y;y=w,w=_}}if(u!==x.outputColorSpace||f!==x.toneMapping){u=x.outputColorSpace,f=x.toneMapping,l.defines={},ot.getTransfer(u)===bt&&(l.defines.SRGB_TRANSFER="");let A=r1[f];A&&(l.defines[A]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=y.texture,x.setRenderTarget(b),x.render(c,h),b=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){r.dispose(),a.dispose(),o.dispose(),l.dispose()}}var Sm=new Ft,Ou=new ss(1,1),wm=new ha,Tm=new cl,Em=new ba,rm=[],am=[],om=new Float32Array(16),lm=new Float32Array(9),cm=new Float32Array(4);function Or(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=rm[i];if(r===void 0&&(r=new Float32Array(i),rm[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function qt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Xt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Rc(s,e){let t=am[e];t===void 0&&(t=new Int32Array(e),am[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function o1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function l1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;s.uniform2fv(this.addr,e),Xt(t,e)}}function c1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;s.uniform3fv(this.addr,e),Xt(t,e)}}function h1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;s.uniform4fv(this.addr,e),Xt(t,e)}}function u1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Xt(t,e)}else{if(qt(t,n))return;cm.set(n),s.uniformMatrix2fv(this.addr,!1,cm),Xt(t,n)}}function f1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Xt(t,e)}else{if(qt(t,n))return;lm.set(n),s.uniformMatrix3fv(this.addr,!1,lm),Xt(t,n)}}function d1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Xt(t,e)}else{if(qt(t,n))return;om.set(n),s.uniformMatrix4fv(this.addr,!1,om),Xt(t,n)}}function p1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function m1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;s.uniform2iv(this.addr,e),Xt(t,e)}}function g1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;s.uniform3iv(this.addr,e),Xt(t,e)}}function b1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;s.uniform4iv(this.addr,e),Xt(t,e)}}function x1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function v1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;s.uniform2uiv(this.addr,e),Xt(t,e)}}function _1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;s.uniform3uiv(this.addr,e),Xt(t,e)}}function y1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;s.uniform4uiv(this.addr,e),Xt(t,e)}}function M1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Ou.compareFunction=t.isReversedDepthBuffer()?Mc:yc,r=Ou):r=Sm,t.setTexture2D(e||r,i)}function S1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Tm,i)}function w1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Em,i)}function T1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||wm,i)}function E1(s){switch(s){case 5126:return o1;case 35664:return l1;case 35665:return c1;case 35666:return h1;case 35674:return u1;case 35675:return f1;case 35676:return d1;case 5124:case 35670:return p1;case 35667:case 35671:return m1;case 35668:case 35672:return g1;case 35669:case 35673:return b1;case 5125:return x1;case 36294:return v1;case 36295:return _1;case 36296:return y1;case 35678:case 36198:case 36298:case 36306:case 35682:return M1;case 35679:case 36299:case 36307:return S1;case 35680:case 36300:case 36308:case 36293:return w1;case 36289:case 36303:case 36311:case 36292:return T1}}function A1(s,e){s.uniform1fv(this.addr,e)}function R1(s,e){let t=Or(e,this.size,2);s.uniform2fv(this.addr,t)}function C1(s,e){let t=Or(e,this.size,3);s.uniform3fv(this.addr,t)}function P1(s,e){let t=Or(e,this.size,4);s.uniform4fv(this.addr,t)}function I1(s,e){let t=Or(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function D1(s,e){let t=Or(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function L1(s,e){let t=Or(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function F1(s,e){s.uniform1iv(this.addr,e)}function k1(s,e){s.uniform2iv(this.addr,e)}function N1(s,e){s.uniform3iv(this.addr,e)}function U1(s,e){s.uniform4iv(this.addr,e)}function O1(s,e){s.uniform1uiv(this.addr,e)}function B1(s,e){s.uniform2uiv(this.addr,e)}function z1(s,e){s.uniform3uiv(this.addr,e)}function H1(s,e){s.uniform4uiv(this.addr,e)}function G1(s,e,t){let n=this.cache,i=e.length,r=Rc(t,i);qt(n,r)||(s.uniform1iv(this.addr,r),Xt(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Ou:a=Sm;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function V1(s,e,t){let n=this.cache,i=e.length,r=Rc(t,i);qt(n,r)||(s.uniform1iv(this.addr,r),Xt(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Tm,r[a])}function W1(s,e,t){let n=this.cache,i=e.length,r=Rc(t,i);qt(n,r)||(s.uniform1iv(this.addr,r),Xt(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Em,r[a])}function q1(s,e,t){let n=this.cache,i=e.length,r=Rc(t,i);qt(n,r)||(s.uniform1iv(this.addr,r),Xt(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||wm,r[a])}function X1(s){switch(s){case 5126:return A1;case 35664:return R1;case 35665:return C1;case 35666:return P1;case 35674:return I1;case 35675:return D1;case 35676:return L1;case 5124:case 35670:return F1;case 35667:case 35671:return k1;case 35668:case 35672:return N1;case 35669:case 35673:return U1;case 5125:return O1;case 36294:return B1;case 36295:return z1;case 36296:return H1;case 35678:case 36198:case 36298:case 36306:case 35682:return G1;case 35679:case 36299:case 36307:return V1;case 35680:case 36300:case 36308:case 36293:return W1;case 36289:case 36303:case 36311:case 36292:return q1}}var Bu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=E1(t.type)}},zu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=X1(t.type)}},Hu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},Nu=/(\w+)(\])?(\[|\.)?/g;function hm(s,e){s.seq.push(e),s.map[e.id]=e}function j1(s,e,t){let n=s.name,i=n.length;for(Nu.lastIndex=0;;){let r=Nu.exec(n),a=Nu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){hm(t,c===void 0?new Bu(o,s,e):new zu(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new Hu(o),hm(t,u)),t=u}}}var Nr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);j1(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function um(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var K1=37297,Y1=0;function J1(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var fm=new tt;function $1(s){ot._getMatrix(fm,ot.workingColorSpace,s);let e=`mat3( ${fm.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(s)){case oa:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function dm(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+J1(s.getShaderSource(e),o)}else return r}function Z1(s,e){let t=$1(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var Q1={[cu]:"Linear",[hu]:"Reinhard",[uu]:"Cineon",[fu]:"ACESFilmic",[pu]:"AgX",[mu]:"Neutral",[du]:"Custom"};function ey(s,e){let t=Q1[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var wc=new F;function ty(){ot.getLuminanceCoefficients(wc);let s=wc.x.toFixed(4),e=wc.y.toFixed(4),t=wc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ny(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ja).join(`
`)}function iy(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function sy(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Ja(s){return s!==""}function pm(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function mm(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ry=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gu(s){return s.replace(ry,oy)}var ay=new Map;function oy(s,e){let t=st[e];if(t===void 0){let n=ay.get(e);if(n!==void 0)t=st[n],Ge('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Gu(t)}var ly=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gm(s){return s.replace(ly,cy)}function cy(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function bm(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}var hy={[Ha]:"SHADOWMAP_TYPE_PCF",[Pr]:"SHADOWMAP_TYPE_VSM"};function uy(s){return hy[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var fy={[rs]:"ENVMAP_TYPE_CUBE",[Is]:"ENVMAP_TYPE_CUBE",[Ga]:"ENVMAP_TYPE_CUBE_UV"};function dy(s){return s.envMap===!1?"ENVMAP_TYPE_CUBE":fy[s.envMapMode]||"ENVMAP_TYPE_CUBE"}var py={[Is]:"ENVMAP_MODE_REFRACTION"};function my(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":py[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var gy={[lu]:"ENVMAP_BLENDING_MULTIPLY",[Rp]:"ENVMAP_BLENDING_MIX",[Cp]:"ENVMAP_BLENDING_ADD"};function by(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":gy[s.combine]||"ENVMAP_BLENDING_NONE"}function xy(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function vy(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=uy(t),c=dy(t),h=my(t),u=by(t),f=xy(t),d=ny(t),p=iy(r),b=i.createProgram(),g,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ja).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ja).join(`
`),m.length>0&&(m+=`
`)):(g=[bm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ja).join(`
`),m=[bm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ln?"#define TONE_MAPPING":"",t.toneMapping!==Ln?st.tonemapping_pars_fragment:"",t.toneMapping!==Ln?ey("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,Z1("linearToOutputTexel",t.outputColorSpace),ty(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ja).join(`
`)),a=Gu(a),a=pm(a,t),a=mm(a,t),o=Gu(o),o=pm(o,t),o=mm(o,t),a=gm(a),o=gm(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===rn?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===rn?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=x+g+a,y=x+m+o,w=um(i,i.VERTEX_SHADER,v),A=um(i,i.FRAGMENT_SHADER,y);i.attachShader(b,w),i.attachShader(b,A),t.index0AttributeName!==void 0?i.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(b,0,"position"),i.linkProgram(b);function M(E){if(s.debug.checkShaderErrors){let R=i.getProgramInfoLog(b)||"",I=i.getShaderInfoLog(w)||"",D=i.getShaderInfoLog(A)||"",N=R.trim(),O=I.trim(),C=D.trim(),U=!0,z=!0;if(i.getProgramParameter(b,i.LINK_STATUS)===!1)if(U=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,b,w,A);else{let H=dm(i,w,"vertex"),W=dm(i,A,"fragment");je("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(b,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+N+`
`+H+`
`+W)}else N!==""?Ge("WebGLProgram: Program Info Log:",N):(O===""||C==="")&&(z=!1);z&&(E.diagnostics={runnable:U,programLog:N,vertexShader:{log:O,prefix:g},fragmentShader:{log:C,prefix:m}})}i.deleteShader(w),i.deleteShader(A),_=new Nr(i,b),S=sy(i,b)}let _;this.getUniforms=function(){return _===void 0&&M(this),_};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=i.getProgramParameter(b,K1)),P},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Y1++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=w,this.fragmentShader=A,this}var _y=0,Vu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Wu(e),t.set(e,n)),n}},Wu=class{constructor(e){this.id=_y++,this.code=e,this.usedTimes=0}};function yy(s,e,t,n,i,r){let a=new pr,o=new Vu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f=n.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function b(_,S,P,E,R){let I=E.fog,D=R.geometry,N=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?E.environment:null,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,C=e.get(_.envMap||N,O),U=C&&C.mapping===Ga?C.image.height:null,z=d[_.type];_.precision!==null&&(f=n.getMaxPrecision(_.precision),f!==_.precision&&Ge("WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));let H=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,W=H!==void 0?H.length:0,X=0;D.morphAttributes.position!==void 0&&(X=1),D.morphAttributes.normal!==void 0&&(X=2),D.morphAttributes.color!==void 0&&(X=3);let J,de,ue,q;if(z){let mt=Mi[z];J=mt.vertexShader,de=mt.fragmentShader}else J=_.vertexShader,de=_.fragmentShader,o.update(_),ue=o.getVertexShaderID(_),q=o.getFragmentShaderID(_);let Z=s.getRenderTarget(),Y=s.state.buffers.depth.getReversed(),fe=R.isInstancedMesh===!0,K=R.isBatchedMesh===!0,pe=!!_.map,Oe=!!_.matcap,oe=!!C,Me=!!_.aoMap,me=!!_.lightMap,be=!!_.bumpMap,Ie=!!_.normalMap,B=!!_.displacementMap,ge=!!_.emissiveMap,Ee=!!_.metalnessMap,ke=!!_.roughnessMap,ye=_.anisotropy>0,k=_.clearcoat>0,T=_.dispersion>0,V=_.iridescence>0,ie=_.sheen>0,te=_.transmission>0,G=ye&&!!_.anisotropyMap,he=k&&!!_.clearcoatMap,ae=k&&!!_.clearcoatNormalMap,Se=k&&!!_.clearcoatRoughnessMap,Re=V&&!!_.iridescenceMap,le=V&&!!_.iridescenceThicknessMap,ce=ie&&!!_.sheenColorMap,Pe=ie&&!!_.sheenRoughnessMap,Te=!!_.specularMap,Ae=!!_.specularColorMap,Je=!!_.specularIntensityMap,j=te&&!!_.transmissionMap,_e=te&&!!_.thicknessMap,xe=!!_.gradientMap,Ce=!!_.alphaMap,ne=_.alphaTest>0,re=!!_.alphaHash,Ne=!!_.extensions,$e=Ln;_.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&($e=s.toneMapping);let vt={shaderID:z,shaderType:_.type,shaderName:_.name,vertexShader:J,fragmentShader:de,defines:_.defines,customVertexShaderID:ue,customFragmentShaderID:q,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:K,batchingColor:K&&R._colorsTexture!==null,instancing:fe,instancingColor:fe&&R.instanceColor!==null,instancingMorph:fe&&R.morphTexture!==null,outputColorSpace:Z===null?s.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Qt,alphaToCoverage:!!_.alphaToCoverage,map:pe,matcap:Oe,envMap:oe,envMapMode:oe&&C.mapping,envMapCubeUVHeight:U,aoMap:Me,lightMap:me,bumpMap:be,normalMap:Ie,displacementMap:B,emissiveMap:ge,normalMapObjectSpace:Ie&&_.normalMapType===kp,normalMapTangentSpace:Ie&&_.normalMapType===wu,metalnessMap:Ee,roughnessMap:ke,anisotropy:ye,anisotropyMap:G,clearcoat:k,clearcoatMap:he,clearcoatNormalMap:ae,clearcoatRoughnessMap:Se,dispersion:T,iridescence:V,iridescenceMap:Re,iridescenceThicknessMap:le,sheen:ie,sheenColorMap:ce,sheenRoughnessMap:Pe,specularMap:Te,specularColorMap:Ae,specularIntensityMap:Je,transmission:te,transmissionMap:j,thicknessMap:_e,gradientMap:xe,opaque:_.transparent===!1&&_.blending===ii&&_.alphaToCoverage===!1,alphaMap:Ce,alphaTest:ne,alphaHash:re,combine:_.combine,mapUv:pe&&p(_.map.channel),aoMapUv:Me&&p(_.aoMap.channel),lightMapUv:me&&p(_.lightMap.channel),bumpMapUv:be&&p(_.bumpMap.channel),normalMapUv:Ie&&p(_.normalMap.channel),displacementMapUv:B&&p(_.displacementMap.channel),emissiveMapUv:ge&&p(_.emissiveMap.channel),metalnessMapUv:Ee&&p(_.metalnessMap.channel),roughnessMapUv:ke&&p(_.roughnessMap.channel),anisotropyMapUv:G&&p(_.anisotropyMap.channel),clearcoatMapUv:he&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:ae&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:le&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&p(_.sheenRoughnessMap.channel),specularMapUv:Te&&p(_.specularMap.channel),specularColorMapUv:Ae&&p(_.specularColorMap.channel),specularIntensityMapUv:Je&&p(_.specularIntensityMap.channel),transmissionMapUv:j&&p(_.transmissionMap.channel),thicknessMapUv:_e&&p(_.thicknessMap.channel),alphaMapUv:Ce&&p(_.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Ie||ye),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!D.attributes.uv&&(pe||Ce),fog:!!I,useFog:_.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||D.attributes.normal===void 0&&Ie===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Y,skinning:R.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:X,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:$e,decodeVideoTexture:pe&&_.map.isVideoTexture===!0&&ot.getTransfer(_.map.colorSpace)===bt,decodeVideoTextureEmissive:ge&&_.emissiveMap.isVideoTexture===!0&&ot.getTransfer(_.emissiveMap.colorSpace)===bt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Et,flipSided:_.side===tn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ne&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&_.extensions.multiDraw===!0||K)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return vt.vertexUv1s=l.has(1),vt.vertexUv2s=l.has(2),vt.vertexUv3s=l.has(3),l.clear(),vt}function g(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)S.push(P),S.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(m(S,_),x(S,_),S.push(s.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function m(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapCubeUVHeight),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.morphAttributeCount),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function x(_,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),_.push(a.mask)}function v(_){let S=d[_.type],P;if(S){let E=Mi[S];P=$p.clone(E.uniforms)}else P=_.uniforms;return P}function y(_,S){let P=h.get(S);return P!==void 0?++P.usedTimes:(P=new vy(s,S,_,i),c.push(P),h.set(S,P)),P}function w(_){if(--_.usedTimes===0){let S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function A(_){o.remove(_)}function M(){o.dispose()}return{getParameters:b,getProgramCacheKey:g,getUniforms:v,acquireProgram:y,releaseProgram:w,releaseShaderCache:A,programs:c,dispose:M}}function My(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Sy(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function xm(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function vm(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,b,g,m){let x=s[e];return x===void 0?(x={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:b,renderOrder:f.renderOrder,z:g,group:m},s[e]=x):(x.id=f.id,x.object=f,x.geometry=d,x.material=p,x.materialVariant=a(f),x.groupOrder=b,x.renderOrder=f.renderOrder,x.z=g,x.group=m),e++,x}function l(f,d,p,b,g,m){let x=o(f,d,p,b,g,m);p.transmission>0?n.push(x):p.transparent===!0?i.push(x):t.push(x)}function c(f,d,p,b,g,m){let x=o(f,d,p,b,g,m);p.transmission>0?n.unshift(x):p.transparent===!0?i.unshift(x):t.unshift(x)}function h(f,d){t.length>1&&t.sort(f||Sy),n.length>1&&n.sort(d||xm),i.length>1&&i.sort(d||xm)}function u(){for(let f=e,d=s.length;f<d;f++){let p=s[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:u,sort:h}}function wy(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new vm,s.set(n,[a])):i>=r.length?(a=new vm,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function Ty(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new Xe};break;case"SpotLight":t={position:new F,direction:new F,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new F,halfWidth:new F,halfHeight:new F};break}return s[e.id]=t,t}}}function Ey(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Ay=0;function Ry(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Cy(s){let e=new Ty,t=Ey(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let i=new F,r=new Ze,a=new Ze;function o(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,p=0,b=0,g=0,m=0,x=0,v=0,y=0,w=0,A=0,M=0;c.sort(Ry);for(let S=0,P=c.length;S<P;S++){let E=c[S],R=E.color,I=E.intensity,D=E.distance,N=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===Ls?N=E.shadow.map.texture:N=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)h+=R.r*I,u+=R.g*I,f+=R.b*I;else if(E.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(E.sh.coefficients[O],I);M++}else if(E.isDirectionalLight){let O=e.get(E);if(O.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let C=E.shadow,U=t.get(E);U.shadowIntensity=C.intensity,U.shadowBias=C.bias,U.shadowNormalBias=C.normalBias,U.shadowRadius=C.radius,U.shadowMapSize=C.mapSize,n.directionalShadow[d]=U,n.directionalShadowMap[d]=N,n.directionalShadowMatrix[d]=E.shadow.matrix,x++}n.directional[d]=O,d++}else if(E.isSpotLight){let O=e.get(E);O.position.setFromMatrixPosition(E.matrixWorld),O.color.copy(R).multiplyScalar(I),O.distance=D,O.coneCos=Math.cos(E.angle),O.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),O.decay=E.decay,n.spot[b]=O;let C=E.shadow;if(E.map&&(n.spotLightMap[w]=E.map,w++,C.updateMatrices(E),E.castShadow&&A++),n.spotLightMatrix[b]=C.matrix,E.castShadow){let U=t.get(E);U.shadowIntensity=C.intensity,U.shadowBias=C.bias,U.shadowNormalBias=C.normalBias,U.shadowRadius=C.radius,U.shadowMapSize=C.mapSize,n.spotShadow[b]=U,n.spotShadowMap[b]=N,y++}b++}else if(E.isRectAreaLight){let O=e.get(E);O.color.copy(R).multiplyScalar(I),O.halfWidth.set(E.width*.5,0,0),O.halfHeight.set(0,E.height*.5,0),n.rectArea[g]=O,g++}else if(E.isPointLight){let O=e.get(E);if(O.color.copy(E.color).multiplyScalar(E.intensity),O.distance=E.distance,O.decay=E.decay,E.castShadow){let C=E.shadow,U=t.get(E);U.shadowIntensity=C.intensity,U.shadowBias=C.bias,U.shadowNormalBias=C.normalBias,U.shadowRadius=C.radius,U.shadowMapSize=C.mapSize,U.shadowCameraNear=C.camera.near,U.shadowCameraFar=C.camera.far,n.pointShadow[p]=U,n.pointShadowMap[p]=N,n.pointShadowMatrix[p]=E.shadow.matrix,v++}n.point[p]=O,p++}else if(E.isHemisphereLight){let O=e.get(E);O.skyColor.copy(E.color).multiplyScalar(I),O.groundColor.copy(E.groundColor).multiplyScalar(I),n.hemi[m]=O,m++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=De.LTC_FLOAT_1,n.rectAreaLTC2=De.LTC_FLOAT_2):(n.rectAreaLTC1=De.LTC_HALF_1,n.rectAreaLTC2=De.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let _=n.hash;(_.directionalLength!==d||_.pointLength!==p||_.spotLength!==b||_.rectAreaLength!==g||_.hemiLength!==m||_.numDirectionalShadows!==x||_.numPointShadows!==v||_.numSpotShadows!==y||_.numSpotMaps!==w||_.numLightProbes!==M)&&(n.directional.length=d,n.spot.length=b,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+w-A,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=M,_.directionalLength=d,_.pointLength=p,_.spotLength=b,_.rectAreaLength=g,_.hemiLength=m,_.numDirectionalShadows=x,_.numPointShadows=v,_.numSpotShadows=y,_.numSpotMaps=w,_.numLightProbes=M,n.version=Ay++)}function l(c,h){let u=0,f=0,d=0,p=0,b=0,g=h.matrixWorldInverse;for(let m=0,x=c.length;m<x;m++){let v=c[m];if(v.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),u++}else if(v.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),d++}else if(v.isRectAreaLight){let y=n.rectArea[p];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),a.identity(),r.copy(v.matrixWorld),r.premultiply(g),a.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),p++}else if(v.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){let y=n.hemi[b];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(g),b++}}}return{setup:o,setupView:l,state:n}}function _m(s){let e=new Cy(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Py(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new _m(s),e.set(i,[o])):r>=a.length?(o=new _m(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Iy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dy=`uniform sampler2D shadow_pass;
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
}`,Ly=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Fy=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],ym=new Ze,Ya=new F,Uu=new F;function ky(s,e,t){let n=new vr,i=new we,r=new we,a=new ct,o=new vl,l=new _l,c={},h=t.maxTextureSize,u={[ni]:tn,[tn]:ni,[Et]:Et},f=new ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new we},radius:{value:4}},vertexShader:Iy,fragmentShader:Dy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new We;p.setAttribute("position",new ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Ye(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ha;let m=this.type;this.render=function(A,M,_){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===cp&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Ha);let S=s.getRenderTarget(),P=s.getActiveCubeFace(),E=s.getActiveMipmapLevel(),R=s.state;R.setBlending(_i),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let I=m!==this.type;I&&M.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(N=>N.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,N=A.length;D<N;D++){let O=A[D],C=O.shadow;if(C===void 0){Ge("WebGLShadowMap:",O,"has no shadow.");continue}if(C.autoUpdate===!1&&C.needsUpdate===!1)continue;i.copy(C.mapSize);let U=C.getFrameExtents();i.multiply(U),r.copy(C.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/U.x),i.x=r.x*U.x,C.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/U.y),i.y=r.y*U.y,C.mapSize.y=r.y));let z=s.state.buffers.depth.getReversed();if(C.camera._reversedDepth=z,C.map===null||I===!0){if(C.map!==null&&(C.map.depthTexture!==null&&(C.map.depthTexture.dispose(),C.map.depthTexture=null),C.map.dispose()),this.type===Pr){if(O.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}C.map=new en(i.x,i.y,{format:Ls,type:Tn,minFilter:lt,magFilter:lt,generateMipmaps:!1}),C.map.texture.name=O.name+".shadowMap",C.map.depthTexture=new ss(i.x,i.y,nn),C.map.depthTexture.name=O.name+".shadowMapDepth",C.map.depthTexture.format=di,C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=Lt,C.map.depthTexture.magFilter=Lt}else O.isPointLight?(C.map=new Ec(i.x),C.map.depthTexture=new fl(i.x,ai)):(C.map=new en(i.x,i.y),C.map.depthTexture=new ss(i.x,i.y,ai)),C.map.depthTexture.name=O.name+".shadowMap",C.map.depthTexture.format=di,this.type===Ha?(C.map.depthTexture.compareFunction=z?Mc:yc,C.map.depthTexture.minFilter=lt,C.map.depthTexture.magFilter=lt):(C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=Lt,C.map.depthTexture.magFilter=Lt);C.camera.updateProjectionMatrix()}let H=C.map.isWebGLCubeRenderTarget?6:1;for(let W=0;W<H;W++){if(C.map.isWebGLCubeRenderTarget)s.setRenderTarget(C.map,W),s.clear();else{W===0&&(s.setRenderTarget(C.map),s.clear());let X=C.getViewport(W);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),R.viewport(a)}if(O.isPointLight){let X=C.camera,J=C.matrix,de=O.distance||X.far;de!==X.far&&(X.far=de,X.updateProjectionMatrix()),Ya.setFromMatrixPosition(O.matrixWorld),X.position.copy(Ya),Uu.copy(X.position),Uu.add(Ly[W]),X.up.copy(Fy[W]),X.lookAt(Uu),X.updateMatrixWorld(),J.makeTranslation(-Ya.x,-Ya.y,-Ya.z),ym.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),C._frustum.setFromProjectionMatrix(ym,X.coordinateSystem,X.reversedDepth)}else C.updateMatrices(O);n=C.getFrustum(),y(M,_,C.camera,O,this.type)}C.isPointLightShadow!==!0&&this.type===Pr&&x(C,_),C.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(S,P,E)};function x(A,M){let _=e.update(b);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new en(i.x,i.y,{format:Ls,type:Tn})),f.uniforms.shadow_pass.value=A.map.depthTexture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(M,null,_,f,b,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(M,null,_,d,b,null)}function v(A,M,_,S){let P=null,E=_.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(E!==void 0)P=E;else if(P=_.isPointLight===!0?l:o,s.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let R=P.uuid,I=M.uuid,D=c[R];D===void 0&&(D={},c[R]=D);let N=D[I];N===void 0&&(N=P.clone(),D[I]=N,M.addEventListener("dispose",w)),P=N}if(P.visible=M.visible,P.wireframe=M.wireframe,S===Pr?P.side=M.shadowSide!==null?M.shadowSide:M.side:P.side=M.shadowSide!==null?M.shadowSide:u[M.side],P.alphaMap=M.alphaMap,P.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,P.map=M.map,P.clipShadows=M.clipShadows,P.clippingPlanes=M.clippingPlanes,P.clipIntersection=M.clipIntersection,P.displacementMap=M.displacementMap,P.displacementScale=M.displacementScale,P.displacementBias=M.displacementBias,P.wireframeLinewidth=M.wireframeLinewidth,P.linewidth=M.linewidth,_.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let R=s.properties.get(P);R.light=_}return P}function y(A,M,_,S,P){if(A.visible===!1)return;if(A.layers.test(M.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&P===Pr)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,A.matrixWorld);let I=e.update(A),D=A.material;if(Array.isArray(D)){let N=I.groups;for(let O=0,C=N.length;O<C;O++){let U=N[O],z=D[U.materialIndex];if(z&&z.visible){let H=v(A,z,S,P);A.onBeforeShadow(s,A,M,_,I,H,U),s.renderBufferDirect(_,null,I,H,A,U),A.onAfterShadow(s,A,M,_,I,H,U)}}}else if(D.visible){let N=v(A,D,S,P);A.onBeforeShadow(s,A,M,_,I,N,null),s.renderBufferDirect(_,null,I,N,A,null),A.onAfterShadow(s,A,M,_,I,N,null)}}let R=A.children;for(let I=0,D=R.length;I<D;I++)y(R[I],M,_,S,P)}function w(A){A.target.removeEventListener("dispose",w);for(let _ in c){let S=c[_],P=A.target.uuid;P in S&&(S[P].dispose(),delete S[P])}}}function Ny(s,e){function t(){let j=!1,_e=new ct,xe=null,Ce=new ct(0,0,0,0);return{setMask:function(ne){xe!==ne&&!j&&(s.colorMask(ne,ne,ne,ne),xe=ne)},setLocked:function(ne){j=ne},setClear:function(ne,re,Ne,$e,vt){vt===!0&&(ne*=$e,re*=$e,Ne*=$e),_e.set(ne,re,Ne,$e),Ce.equals(_e)===!1&&(s.clearColor(ne,re,Ne,$e),Ce.copy(_e))},reset:function(){j=!1,xe=null,Ce.set(-1,0,0,0)}}}function n(){let j=!1,_e=!1,xe=null,Ce=null,ne=null;return{setReversed:function(re){if(_e!==re){let Ne=e.get("EXT_clip_control");re?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),_e=re;let $e=ne;ne=null,this.setClear($e)}},getReversed:function(){return _e},setTest:function(re){re?Z(s.DEPTH_TEST):Y(s.DEPTH_TEST)},setMask:function(re){xe!==re&&!j&&(s.depthMask(re),xe=re)},setFunc:function(re){if(_e&&(re=qp[re]),Ce!==re){switch(re){case Qo:s.depthFunc(s.NEVER);break;case el:s.depthFunc(s.ALWAYS);break;case tl:s.depthFunc(s.LESS);break;case Ms:s.depthFunc(s.LEQUAL);break;case nl:s.depthFunc(s.EQUAL);break;case il:s.depthFunc(s.GEQUAL);break;case sl:s.depthFunc(s.GREATER);break;case rl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ce=re}},setLocked:function(re){j=re},setClear:function(re){ne!==re&&(ne=re,_e&&(re=1-re),s.clearDepth(re))},reset:function(){j=!1,xe=null,Ce=null,ne=null,_e=!1}}}function i(){let j=!1,_e=null,xe=null,Ce=null,ne=null,re=null,Ne=null,$e=null,vt=null;return{setTest:function(mt){j||(mt?Z(s.STENCIL_TEST):Y(s.STENCIL_TEST))},setMask:function(mt){_e!==mt&&!j&&(s.stencilMask(mt),_e=mt)},setFunc:function(mt,Un,Ai){(xe!==mt||Ce!==Un||ne!==Ai)&&(s.stencilFunc(mt,Un,Ai),xe=mt,Ce=Un,ne=Ai)},setOp:function(mt,Un,Ai){(re!==mt||Ne!==Un||$e!==Ai)&&(s.stencilOp(mt,Un,Ai),re=mt,Ne=Un,$e=Ai)},setLocked:function(mt){j=mt},setClear:function(mt){vt!==mt&&(s.clearStencil(mt),vt=mt)},reset:function(){j=!1,_e=null,xe=null,Ce=null,ne=null,re=null,Ne=null,$e=null,vt=null}}}let r=new t,a=new n,o=new i,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],p=null,b=!1,g=null,m=null,x=null,v=null,y=null,w=null,A=null,M=new Xe(0,0,0),_=0,S=!1,P=null,E=null,R=null,I=null,D=null,N=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,C=0,U=s.getParameter(s.VERSION);U.indexOf("WebGL")!==-1?(C=parseFloat(/^WebGL (\d)/.exec(U)[1]),O=C>=1):U.indexOf("OpenGL ES")!==-1&&(C=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),O=C>=2);let z=null,H={},W=s.getParameter(s.SCISSOR_BOX),X=s.getParameter(s.VIEWPORT),J=new ct().fromArray(W),de=new ct().fromArray(X);function ue(j,_e,xe,Ce){let ne=new Uint8Array(4),re=s.createTexture();s.bindTexture(j,re),s.texParameteri(j,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(j,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ne=0;Ne<xe;Ne++)j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?s.texImage3D(_e,0,s.RGBA,1,1,Ce,0,s.RGBA,s.UNSIGNED_BYTE,ne):s.texImage2D(_e+Ne,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ne);return re}let q={};q[s.TEXTURE_2D]=ue(s.TEXTURE_2D,s.TEXTURE_2D,1),q[s.TEXTURE_CUBE_MAP]=ue(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[s.TEXTURE_2D_ARRAY]=ue(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),q[s.TEXTURE_3D]=ue(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Z(s.DEPTH_TEST),a.setFunc(Ms),be(!1),Ie(ru),Z(s.CULL_FACE),Me(_i);function Z(j){h[j]!==!0&&(s.enable(j),h[j]=!0)}function Y(j){h[j]!==!1&&(s.disable(j),h[j]=!1)}function fe(j,_e){return u[j]!==_e?(s.bindFramebuffer(j,_e),u[j]=_e,j===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=_e),j===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=_e),!0):!1}function K(j,_e){let xe=d,Ce=!1;if(j){xe=f.get(_e),xe===void 0&&(xe=[],f.set(_e,xe));let ne=j.textures;if(xe.length!==ne.length||xe[0]!==s.COLOR_ATTACHMENT0){for(let re=0,Ne=ne.length;re<Ne;re++)xe[re]=s.COLOR_ATTACHMENT0+re;xe.length=ne.length,Ce=!0}}else xe[0]!==s.BACK&&(xe[0]=s.BACK,Ce=!0);Ce&&s.drawBuffers(xe)}function pe(j){return p!==j?(s.useProgram(j),p=j,!0):!1}let Oe={[ns]:s.FUNC_ADD,[up]:s.FUNC_SUBTRACT,[fp]:s.FUNC_REVERSE_SUBTRACT};Oe[dp]=s.MIN,Oe[pp]=s.MAX;let oe={[mp]:s.ZERO,[gp]:s.ONE,[bp]:s.SRC_COLOR,[$o]:s.SRC_ALPHA,[Sp]:s.SRC_ALPHA_SATURATE,[yp]:s.DST_COLOR,[vp]:s.DST_ALPHA,[xp]:s.ONE_MINUS_SRC_COLOR,[Zo]:s.ONE_MINUS_SRC_ALPHA,[Mp]:s.ONE_MINUS_DST_COLOR,[_p]:s.ONE_MINUS_DST_ALPHA,[wp]:s.CONSTANT_COLOR,[Tp]:s.ONE_MINUS_CONSTANT_COLOR,[Ep]:s.CONSTANT_ALPHA,[Ap]:s.ONE_MINUS_CONSTANT_ALPHA};function Me(j,_e,xe,Ce,ne,re,Ne,$e,vt,mt){if(j===_i){b===!0&&(Y(s.BLEND),b=!1);return}if(b===!1&&(Z(s.BLEND),b=!0),j!==hp){if(j!==g||mt!==S){if((m!==ns||y!==ns)&&(s.blendEquation(s.FUNC_ADD),m=ns,y=ns),mt)switch(j){case ii:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ut:s.blendFunc(s.ONE,s.ONE);break;case au:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ou:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:je("WebGLState: Invalid blending: ",j);break}else switch(j){case ii:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ut:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case au:je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ou:je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:je("WebGLState: Invalid blending: ",j);break}x=null,v=null,w=null,A=null,M.set(0,0,0),_=0,g=j,S=mt}return}ne=ne||_e,re=re||xe,Ne=Ne||Ce,(_e!==m||ne!==y)&&(s.blendEquationSeparate(Oe[_e],Oe[ne]),m=_e,y=ne),(xe!==x||Ce!==v||re!==w||Ne!==A)&&(s.blendFuncSeparate(oe[xe],oe[Ce],oe[re],oe[Ne]),x=xe,v=Ce,w=re,A=Ne),($e.equals(M)===!1||vt!==_)&&(s.blendColor($e.r,$e.g,$e.b,vt),M.copy($e),_=vt),g=j,S=!1}function me(j,_e){j.side===Et?Y(s.CULL_FACE):Z(s.CULL_FACE);let xe=j.side===tn;_e&&(xe=!xe),be(xe),j.blending===ii&&j.transparent===!1?Me(_i):Me(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),a.setFunc(j.depthFunc),a.setTest(j.depthTest),a.setMask(j.depthWrite),r.setMask(j.colorWrite);let Ce=j.stencilWrite;o.setTest(Ce),Ce&&(o.setMask(j.stencilWriteMask),o.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),o.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),ge(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?Z(s.SAMPLE_ALPHA_TO_COVERAGE):Y(s.SAMPLE_ALPHA_TO_COVERAGE)}function be(j){P!==j&&(j?s.frontFace(s.CW):s.frontFace(s.CCW),P=j)}function Ie(j){j!==op?(Z(s.CULL_FACE),j!==E&&(j===ru?s.cullFace(s.BACK):j===lp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Y(s.CULL_FACE),E=j}function B(j){j!==R&&(O&&s.lineWidth(j),R=j)}function ge(j,_e,xe){j?(Z(s.POLYGON_OFFSET_FILL),(I!==_e||D!==xe)&&(I=_e,D=xe,a.getReversed()&&(_e=-_e),s.polygonOffset(_e,xe))):Y(s.POLYGON_OFFSET_FILL)}function Ee(j){j?Z(s.SCISSOR_TEST):Y(s.SCISSOR_TEST)}function ke(j){j===void 0&&(j=s.TEXTURE0+N-1),z!==j&&(s.activeTexture(j),z=j)}function ye(j,_e,xe){xe===void 0&&(z===null?xe=s.TEXTURE0+N-1:xe=z);let Ce=H[xe];Ce===void 0&&(Ce={type:void 0,texture:void 0},H[xe]=Ce),(Ce.type!==j||Ce.texture!==_e)&&(z!==xe&&(s.activeTexture(xe),z=xe),s.bindTexture(j,_e||q[j]),Ce.type=j,Ce.texture=_e)}function k(){let j=H[z];j!==void 0&&j.type!==void 0&&(s.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function T(){try{s.compressedTexImage2D(...arguments)}catch(j){je("WebGLState:",j)}}function V(){try{s.compressedTexImage3D(...arguments)}catch(j){je("WebGLState:",j)}}function ie(){try{s.texSubImage2D(...arguments)}catch(j){je("WebGLState:",j)}}function te(){try{s.texSubImage3D(...arguments)}catch(j){je("WebGLState:",j)}}function G(){try{s.compressedTexSubImage2D(...arguments)}catch(j){je("WebGLState:",j)}}function he(){try{s.compressedTexSubImage3D(...arguments)}catch(j){je("WebGLState:",j)}}function ae(){try{s.texStorage2D(...arguments)}catch(j){je("WebGLState:",j)}}function Se(){try{s.texStorage3D(...arguments)}catch(j){je("WebGLState:",j)}}function Re(){try{s.texImage2D(...arguments)}catch(j){je("WebGLState:",j)}}function le(){try{s.texImage3D(...arguments)}catch(j){je("WebGLState:",j)}}function ce(j){J.equals(j)===!1&&(s.scissor(j.x,j.y,j.z,j.w),J.copy(j))}function Pe(j){de.equals(j)===!1&&(s.viewport(j.x,j.y,j.z,j.w),de.copy(j))}function Te(j,_e){let xe=c.get(_e);xe===void 0&&(xe=new WeakMap,c.set(_e,xe));let Ce=xe.get(j);Ce===void 0&&(Ce=s.getUniformBlockIndex(_e,j.name),xe.set(j,Ce))}function Ae(j,_e){let Ce=c.get(_e).get(j);l.get(_e)!==Ce&&(s.uniformBlockBinding(_e,Ce,j.__bindingPointIndex),l.set(_e,Ce))}function Je(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},z=null,H={},u={},f=new WeakMap,d=[],p=null,b=!1,g=null,m=null,x=null,v=null,y=null,w=null,A=null,M=new Xe(0,0,0),_=0,S=!1,P=null,E=null,R=null,I=null,D=null,J.set(0,0,s.canvas.width,s.canvas.height),de.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Z,disable:Y,bindFramebuffer:fe,drawBuffers:K,useProgram:pe,setBlending:Me,setMaterial:me,setFlipSided:be,setCullFace:Ie,setLineWidth:B,setPolygonOffset:ge,setScissorTest:Ee,activeTexture:ke,bindTexture:ye,unbindTexture:k,compressedTexImage2D:T,compressedTexImage3D:V,texImage2D:Re,texImage3D:le,updateUBOMapping:Te,uniformBlockBinding:Ae,texStorage2D:ae,texStorage3D:Se,texSubImage2D:ie,texSubImage3D:te,compressedTexSubImage2D:G,compressedTexSubImage3D:he,scissor:ce,viewport:Pe,reset:Je}}function Uy(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new we,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(k,T){return d?new OffscreenCanvas(k,T):ur("canvas")}function b(k,T,V){let ie=1,te=ye(k);if((te.width>V||te.height>V)&&(ie=V/Math.max(te.width,te.height)),ie<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let G=Math.floor(ie*te.width),he=Math.floor(ie*te.height);u===void 0&&(u=p(G,he));let ae=T?p(G,he):u;return ae.width=G,ae.height=he,ae.getContext("2d").drawImage(k,0,0,G,he),Ge("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+G+"x"+he+")."),ae}else return"data"in k&&Ge("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),k;return k}function g(k){return k.generateMipmaps}function m(k){s.generateMipmap(k)}function x(k){return k.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?s.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(k,T,V,ie,te=!1){if(k!==null){if(s[k]!==void 0)return s[k];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let G=T;if(T===s.RED&&(V===s.FLOAT&&(G=s.R32F),V===s.HALF_FLOAT&&(G=s.R16F),V===s.UNSIGNED_BYTE&&(G=s.R8)),T===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(G=s.R8UI),V===s.UNSIGNED_SHORT&&(G=s.R16UI),V===s.UNSIGNED_INT&&(G=s.R32UI),V===s.BYTE&&(G=s.R8I),V===s.SHORT&&(G=s.R16I),V===s.INT&&(G=s.R32I)),T===s.RG&&(V===s.FLOAT&&(G=s.RG32F),V===s.HALF_FLOAT&&(G=s.RG16F),V===s.UNSIGNED_BYTE&&(G=s.RG8)),T===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(G=s.RG8UI),V===s.UNSIGNED_SHORT&&(G=s.RG16UI),V===s.UNSIGNED_INT&&(G=s.RG32UI),V===s.BYTE&&(G=s.RG8I),V===s.SHORT&&(G=s.RG16I),V===s.INT&&(G=s.RG32I)),T===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(G=s.RGB8UI),V===s.UNSIGNED_SHORT&&(G=s.RGB16UI),V===s.UNSIGNED_INT&&(G=s.RGB32UI),V===s.BYTE&&(G=s.RGB8I),V===s.SHORT&&(G=s.RGB16I),V===s.INT&&(G=s.RGB32I)),T===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(G=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(G=s.RGBA16UI),V===s.UNSIGNED_INT&&(G=s.RGBA32UI),V===s.BYTE&&(G=s.RGBA8I),V===s.SHORT&&(G=s.RGBA16I),V===s.INT&&(G=s.RGBA32I)),T===s.RGB&&(V===s.UNSIGNED_INT_5_9_9_9_REV&&(G=s.RGB9_E5),V===s.UNSIGNED_INT_10F_11F_11F_REV&&(G=s.R11F_G11F_B10F)),T===s.RGBA){let he=te?oa:ot.getTransfer(ie);V===s.FLOAT&&(G=s.RGBA32F),V===s.HALF_FLOAT&&(G=s.RGBA16F),V===s.UNSIGNED_BYTE&&(G=he===bt?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT_4_4_4_4&&(G=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(G=s.RGB5_A1)}return(G===s.R16F||G===s.R32F||G===s.RG16F||G===s.RG32F||G===s.RGBA16F||G===s.RGBA32F)&&e.get("EXT_color_buffer_float"),G}function y(k,T){let V;return k?T===null||T===ai||T===Lr?V=s.DEPTH24_STENCIL8:T===nn?V=s.DEPTH32F_STENCIL8:T===Dr&&(V=s.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ai||T===Lr?V=s.DEPTH_COMPONENT24:T===nn?V=s.DEPTH_COMPONENT32F:T===Dr&&(V=s.DEPTH_COMPONENT16),V}function w(k,T){return g(k)===!0||k.isFramebufferTexture&&k.minFilter!==Lt&&k.minFilter!==lt?Math.log2(Math.max(T.width,T.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?T.mipmaps.length:1}function A(k){let T=k.target;T.removeEventListener("dispose",A),_(T),T.isVideoTexture&&h.delete(T)}function M(k){let T=k.target;T.removeEventListener("dispose",M),P(T)}function _(k){let T=n.get(k);if(T.__webglInit===void 0)return;let V=k.source,ie=f.get(V);if(ie){let te=ie[T.__cacheKey];te.usedTimes--,te.usedTimes===0&&S(k),Object.keys(ie).length===0&&f.delete(V)}n.remove(k)}function S(k){let T=n.get(k);s.deleteTexture(T.__webglTexture);let V=k.source,ie=f.get(V);delete ie[T.__cacheKey],a.memory.textures--}function P(k){let T=n.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),n.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(T.__webglFramebuffer[ie]))for(let te=0;te<T.__webglFramebuffer[ie].length;te++)s.deleteFramebuffer(T.__webglFramebuffer[ie][te]);else s.deleteFramebuffer(T.__webglFramebuffer[ie]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[ie])}else{if(Array.isArray(T.__webglFramebuffer))for(let ie=0;ie<T.__webglFramebuffer.length;ie++)s.deleteFramebuffer(T.__webglFramebuffer[ie]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ie=0;ie<T.__webglColorRenderbuffer.length;ie++)T.__webglColorRenderbuffer[ie]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[ie]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let V=k.textures;for(let ie=0,te=V.length;ie<te;ie++){let G=n.get(V[ie]);G.__webglTexture&&(s.deleteTexture(G.__webglTexture),a.memory.textures--),n.remove(V[ie])}n.remove(k)}let E=0;function R(){E=0}function I(){let k=E;return k>=i.maxTextures&&Ge("WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+i.maxTextures),E+=1,k}function D(k){let T=[];return T.push(k.wrapS),T.push(k.wrapT),T.push(k.wrapR||0),T.push(k.magFilter),T.push(k.minFilter),T.push(k.anisotropy),T.push(k.internalFormat),T.push(k.format),T.push(k.type),T.push(k.generateMipmaps),T.push(k.premultiplyAlpha),T.push(k.flipY),T.push(k.unpackAlignment),T.push(k.colorSpace),T.join()}function N(k,T){let V=n.get(k);if(k.isVideoTexture&&Ee(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&V.__version!==k.version){let ie=k.image;if(ie===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{q(V,k,T);return}}else k.isExternalTexture&&(V.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+T)}function O(k,T){let V=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&V.__version!==k.version){q(V,k,T);return}else k.isExternalTexture&&(V.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+T)}function C(k,T){let V=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&V.__version!==k.version){q(V,k,T);return}t.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+T)}function U(k,T){let V=n.get(k);if(k.isCubeDepthTexture!==!0&&k.version>0&&V.__version!==k.version){Z(V,k,T);return}t.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+T)}let z={[is]:s.REPEAT,[Yt]:s.CLAMP_TO_EDGE,[cr]:s.MIRRORED_REPEAT},H={[Lt]:s.NEAREST,[Ll]:s.NEAREST_MIPMAP_NEAREST,[Ds]:s.NEAREST_MIPMAP_LINEAR,[lt]:s.LINEAR,[Ir]:s.LINEAR_MIPMAP_NEAREST,[bn]:s.LINEAR_MIPMAP_LINEAR},W={[Np]:s.NEVER,[Hp]:s.ALWAYS,[Up]:s.LESS,[yc]:s.LEQUAL,[Op]:s.EQUAL,[Mc]:s.GEQUAL,[Bp]:s.GREATER,[zp]:s.NOTEQUAL};function X(k,T){if(T.type===nn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===lt||T.magFilter===Ir||T.magFilter===Ds||T.magFilter===bn||T.minFilter===lt||T.minFilter===Ir||T.minFilter===Ds||T.minFilter===bn)&&Ge("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(k,s.TEXTURE_WRAP_S,z[T.wrapS]),s.texParameteri(k,s.TEXTURE_WRAP_T,z[T.wrapT]),(k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY)&&s.texParameteri(k,s.TEXTURE_WRAP_R,z[T.wrapR]),s.texParameteri(k,s.TEXTURE_MAG_FILTER,H[T.magFilter]),s.texParameteri(k,s.TEXTURE_MIN_FILTER,H[T.minFilter]),T.compareFunction&&(s.texParameteri(k,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(k,s.TEXTURE_COMPARE_FUNC,W[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Lt||T.minFilter!==Ds&&T.minFilter!==bn||T.type===nn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");s.texParameterf(k,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function J(k,T){let V=!1;k.__webglInit===void 0&&(k.__webglInit=!0,T.addEventListener("dispose",A));let ie=T.source,te=f.get(ie);te===void 0&&(te={},f.set(ie,te));let G=D(T);if(G!==k.__cacheKey){te[G]===void 0&&(te[G]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,V=!0),te[G].usedTimes++;let he=te[k.__cacheKey];he!==void 0&&(te[k.__cacheKey].usedTimes--,he.usedTimes===0&&S(T)),k.__cacheKey=G,k.__webglTexture=te[G].texture}return V}function de(k,T,V){return Math.floor(Math.floor(k/V)/T)}function ue(k,T,V,ie){let G=k.updateRanges;if(G.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,V,ie,T.data);else{G.sort((le,ce)=>le.start-ce.start);let he=0;for(let le=1;le<G.length;le++){let ce=G[he],Pe=G[le],Te=ce.start+ce.count,Ae=de(Pe.start,T.width,4),Je=de(ce.start,T.width,4);Pe.start<=Te+1&&Ae===Je&&de(Pe.start+Pe.count-1,T.width,4)===Ae?ce.count=Math.max(ce.count,Pe.start+Pe.count-ce.start):(++he,G[he]=Pe)}G.length=he+1;let ae=s.getParameter(s.UNPACK_ROW_LENGTH),Se=s.getParameter(s.UNPACK_SKIP_PIXELS),Re=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let le=0,ce=G.length;le<ce;le++){let Pe=G[le],Te=Math.floor(Pe.start/4),Ae=Math.ceil(Pe.count/4),Je=Te%T.width,j=Math.floor(Te/T.width),_e=Ae,xe=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Je),s.pixelStorei(s.UNPACK_SKIP_ROWS,j),t.texSubImage2D(s.TEXTURE_2D,0,Je,j,_e,xe,V,ie,T.data)}k.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,ae),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Se),s.pixelStorei(s.UNPACK_SKIP_ROWS,Re)}}function q(k,T,V){let ie=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ie=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ie=s.TEXTURE_3D);let te=J(k,T),G=T.source;t.bindTexture(ie,k.__webglTexture,s.TEXTURE0+V);let he=n.get(G);if(G.version!==he.__version||te===!0){t.activeTexture(s.TEXTURE0+V);let ae=ot.getPrimaries(ot.workingColorSpace),Se=T.colorSpace===Bi?null:ot.getPrimaries(T.colorSpace),Re=T.colorSpace===Bi||ae===Se?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let le=b(T.image,!1,i.maxTextureSize);le=ke(T,le);let ce=r.convert(T.format,T.colorSpace),Pe=r.convert(T.type),Te=v(T.internalFormat,ce,Pe,T.colorSpace,T.isVideoTexture);X(ie,T);let Ae,Je=T.mipmaps,j=T.isVideoTexture!==!0,_e=he.__version===void 0||te===!0,xe=G.dataReady,Ce=w(T,le);if(T.isDepthTexture)Te=y(T.format===as,T.type),_e&&(j?t.texStorage2D(s.TEXTURE_2D,1,Te,le.width,le.height):t.texImage2D(s.TEXTURE_2D,0,Te,le.width,le.height,0,ce,Pe,null));else if(T.isDataTexture)if(Je.length>0){j&&_e&&t.texStorage2D(s.TEXTURE_2D,Ce,Te,Je[0].width,Je[0].height);for(let ne=0,re=Je.length;ne<re;ne++)Ae=Je[ne],j?xe&&t.texSubImage2D(s.TEXTURE_2D,ne,0,0,Ae.width,Ae.height,ce,Pe,Ae.data):t.texImage2D(s.TEXTURE_2D,ne,Te,Ae.width,Ae.height,0,ce,Pe,Ae.data);T.generateMipmaps=!1}else j?(_e&&t.texStorage2D(s.TEXTURE_2D,Ce,Te,le.width,le.height),xe&&ue(T,le,ce,Pe)):t.texImage2D(s.TEXTURE_2D,0,Te,le.width,le.height,0,ce,Pe,le.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){j&&_e&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ce,Te,Je[0].width,Je[0].height,le.depth);for(let ne=0,re=Je.length;ne<re;ne++)if(Ae=Je[ne],T.format!==sn)if(ce!==null)if(j){if(xe)if(T.layerUpdates.size>0){let Ne=Iu(Ae.width,Ae.height,T.format,T.type);for(let $e of T.layerUpdates){let vt=Ae.data.subarray($e*Ne/Ae.data.BYTES_PER_ELEMENT,($e+1)*Ne/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ne,0,0,$e,Ae.width,Ae.height,1,ce,vt)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ne,0,0,0,Ae.width,Ae.height,le.depth,ce,Ae.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ne,Te,Ae.width,Ae.height,le.depth,0,Ae.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else j?xe&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ne,0,0,0,Ae.width,Ae.height,le.depth,ce,Pe,Ae.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ne,Te,Ae.width,Ae.height,le.depth,0,ce,Pe,Ae.data)}else{j&&_e&&t.texStorage2D(s.TEXTURE_2D,Ce,Te,Je[0].width,Je[0].height);for(let ne=0,re=Je.length;ne<re;ne++)Ae=Je[ne],T.format!==sn?ce!==null?j?xe&&t.compressedTexSubImage2D(s.TEXTURE_2D,ne,0,0,Ae.width,Ae.height,ce,Ae.data):t.compressedTexImage2D(s.TEXTURE_2D,ne,Te,Ae.width,Ae.height,0,Ae.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):j?xe&&t.texSubImage2D(s.TEXTURE_2D,ne,0,0,Ae.width,Ae.height,ce,Pe,Ae.data):t.texImage2D(s.TEXTURE_2D,ne,Te,Ae.width,Ae.height,0,ce,Pe,Ae.data)}else if(T.isDataArrayTexture)if(j){if(_e&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ce,Te,le.width,le.height,le.depth),xe)if(T.layerUpdates.size>0){let ne=Iu(le.width,le.height,T.format,T.type);for(let re of T.layerUpdates){let Ne=le.data.subarray(re*ne/le.data.BYTES_PER_ELEMENT,(re+1)*ne/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,re,le.width,le.height,1,ce,Pe,Ne)}T.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,ce,Pe,le.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Te,le.width,le.height,le.depth,0,ce,Pe,le.data);else if(T.isData3DTexture)j?(_e&&t.texStorage3D(s.TEXTURE_3D,Ce,Te,le.width,le.height,le.depth),xe&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,ce,Pe,le.data)):t.texImage3D(s.TEXTURE_3D,0,Te,le.width,le.height,le.depth,0,ce,Pe,le.data);else if(T.isFramebufferTexture){if(_e)if(j)t.texStorage2D(s.TEXTURE_2D,Ce,Te,le.width,le.height);else{let ne=le.width,re=le.height;for(let Ne=0;Ne<Ce;Ne++)t.texImage2D(s.TEXTURE_2D,Ne,Te,ne,re,0,ce,Pe,null),ne>>=1,re>>=1}}else if(Je.length>0){if(j&&_e){let ne=ye(Je[0]);t.texStorage2D(s.TEXTURE_2D,Ce,Te,ne.width,ne.height)}for(let ne=0,re=Je.length;ne<re;ne++)Ae=Je[ne],j?xe&&t.texSubImage2D(s.TEXTURE_2D,ne,0,0,ce,Pe,Ae):t.texImage2D(s.TEXTURE_2D,ne,Te,ce,Pe,Ae);T.generateMipmaps=!1}else if(j){if(_e){let ne=ye(le);t.texStorage2D(s.TEXTURE_2D,Ce,Te,ne.width,ne.height)}xe&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ce,Pe,le)}else t.texImage2D(s.TEXTURE_2D,0,Te,ce,Pe,le);g(T)&&m(ie),he.__version=G.version,T.onUpdate&&T.onUpdate(T)}k.__version=T.version}function Z(k,T,V){if(T.image.length!==6)return;let ie=J(k,T),te=T.source;t.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+V);let G=n.get(te);if(te.version!==G.__version||ie===!0){t.activeTexture(s.TEXTURE0+V);let he=ot.getPrimaries(ot.workingColorSpace),ae=T.colorSpace===Bi?null:ot.getPrimaries(T.colorSpace),Se=T.colorSpace===Bi||he===ae?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let Re=T.isCompressedTexture||T.image[0].isCompressedTexture,le=T.image[0]&&T.image[0].isDataTexture,ce=[];for(let re=0;re<6;re++)!Re&&!le?ce[re]=b(T.image[re],!0,i.maxCubemapSize):ce[re]=le?T.image[re].image:T.image[re],ce[re]=ke(T,ce[re]);let Pe=ce[0],Te=r.convert(T.format,T.colorSpace),Ae=r.convert(T.type),Je=v(T.internalFormat,Te,Ae,T.colorSpace),j=T.isVideoTexture!==!0,_e=G.__version===void 0||ie===!0,xe=te.dataReady,Ce=w(T,Pe);X(s.TEXTURE_CUBE_MAP,T);let ne;if(Re){j&&_e&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ce,Je,Pe.width,Pe.height);for(let re=0;re<6;re++){ne=ce[re].mipmaps;for(let Ne=0;Ne<ne.length;Ne++){let $e=ne[Ne];T.format!==sn?Te!==null?j?xe&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ne,0,0,$e.width,$e.height,Te,$e.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ne,Je,$e.width,$e.height,0,$e.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):j?xe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ne,0,0,$e.width,$e.height,Te,Ae,$e.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ne,Je,$e.width,$e.height,0,Te,Ae,$e.data)}}}else{if(ne=T.mipmaps,j&&_e){ne.length>0&&Ce++;let re=ye(ce[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ce,Je,re.width,re.height)}for(let re=0;re<6;re++)if(le){j?xe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,ce[re].width,ce[re].height,Te,Ae,ce[re].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Je,ce[re].width,ce[re].height,0,Te,Ae,ce[re].data);for(let Ne=0;Ne<ne.length;Ne++){let vt=ne[Ne].image[re].image;j?xe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ne+1,0,0,vt.width,vt.height,Te,Ae,vt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ne+1,Je,vt.width,vt.height,0,Te,Ae,vt.data)}}else{j?xe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Te,Ae,ce[re]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Je,Te,Ae,ce[re]);for(let Ne=0;Ne<ne.length;Ne++){let $e=ne[Ne];j?xe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ne+1,0,0,Te,Ae,$e.image[re]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ne+1,Je,Te,Ae,$e.image[re])}}}g(T)&&m(s.TEXTURE_CUBE_MAP),G.__version=te.version,T.onUpdate&&T.onUpdate(T)}k.__version=T.version}function Y(k,T,V,ie,te,G){let he=r.convert(V.format,V.colorSpace),ae=r.convert(V.type),Se=v(V.internalFormat,he,ae,V.colorSpace),Re=n.get(T),le=n.get(V);if(le.__renderTarget=T,!Re.__hasExternalTextures){let ce=Math.max(1,T.width>>G),Pe=Math.max(1,T.height>>G);te===s.TEXTURE_3D||te===s.TEXTURE_2D_ARRAY?t.texImage3D(te,G,Se,ce,Pe,T.depth,0,he,ae,null):t.texImage2D(te,G,Se,ce,Pe,0,he,ae,null)}t.bindFramebuffer(s.FRAMEBUFFER,k),ge(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ie,te,le.__webglTexture,0,B(T)):(te===s.TEXTURE_2D||te>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ie,te,le.__webglTexture,G),t.bindFramebuffer(s.FRAMEBUFFER,null)}function fe(k,T,V){if(s.bindRenderbuffer(s.RENDERBUFFER,k),T.depthBuffer){let ie=T.depthTexture,te=ie&&ie.isDepthTexture?ie.type:null,G=y(T.stencilBuffer,te),he=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ge(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,B(T),G,T.width,T.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,B(T),G,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,G,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,he,s.RENDERBUFFER,k)}else{let ie=T.textures;for(let te=0;te<ie.length;te++){let G=ie[te],he=r.convert(G.format,G.colorSpace),ae=r.convert(G.type),Se=v(G.internalFormat,he,ae,G.colorSpace);ge(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,B(T),Se,T.width,T.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,B(T),Se,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Se,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function K(k,T,V){let ie=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,k),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let te=n.get(T.depthTexture);if(te.__renderTarget=T,(!te.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),ie){if(te.__webglInit===void 0&&(te.__webglInit=!0,T.depthTexture.addEventListener("dispose",A)),te.__webglTexture===void 0){te.__webglTexture=s.createTexture(),t.bindTexture(s.TEXTURE_CUBE_MAP,te.__webglTexture),X(s.TEXTURE_CUBE_MAP,T.depthTexture);let Re=r.convert(T.depthTexture.format),le=r.convert(T.depthTexture.type),ce;T.depthTexture.format===di?ce=s.DEPTH_COMPONENT24:T.depthTexture.format===as&&(ce=s.DEPTH24_STENCIL8);for(let Pe=0;Pe<6;Pe++)s.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,ce,T.width,T.height,0,Re,le,null)}}else N(T.depthTexture,0);let G=te.__webglTexture,he=B(T),ae=ie?s.TEXTURE_CUBE_MAP_POSITIVE_X+V:s.TEXTURE_2D,Se=T.depthTexture.format===as?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===di)ge(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Se,ae,G,0,he):s.framebufferTexture2D(s.FRAMEBUFFER,Se,ae,G,0);else if(T.depthTexture.format===as)ge(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Se,ae,G,0,he):s.framebufferTexture2D(s.FRAMEBUFFER,Se,ae,G,0);else throw new Error("Unknown depthTexture format")}function pe(k){let T=n.get(k),V=k.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==k.depthTexture){let ie=k.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ie){let te=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ie.removeEventListener("dispose",te)};ie.addEventListener("dispose",te),T.__depthDisposeCallback=te}T.__boundDepthTexture=ie}if(k.depthTexture&&!T.__autoAllocateDepthBuffer)if(V)for(let ie=0;ie<6;ie++)K(T.__webglFramebuffer[ie],k,ie);else{let ie=k.texture.mipmaps;ie&&ie.length>0?K(T.__webglFramebuffer[0],k,0):K(T.__webglFramebuffer,k,0)}else if(V){T.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[ie]),T.__webglDepthbuffer[ie]===void 0)T.__webglDepthbuffer[ie]=s.createRenderbuffer(),fe(T.__webglDepthbuffer[ie],k,!1);else{let te=k.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,G=T.__webglDepthbuffer[ie];s.bindRenderbuffer(s.RENDERBUFFER,G),s.framebufferRenderbuffer(s.FRAMEBUFFER,te,s.RENDERBUFFER,G)}}else{let ie=k.texture.mipmaps;if(ie&&ie.length>0?t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),fe(T.__webglDepthbuffer,k,!1);else{let te=k.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,G=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,G),s.framebufferRenderbuffer(s.FRAMEBUFFER,te,s.RENDERBUFFER,G)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Oe(k,T,V){let ie=n.get(k);T!==void 0&&Y(ie.__webglFramebuffer,k,k.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&pe(k)}function oe(k){let T=k.texture,V=n.get(k),ie=n.get(T);k.addEventListener("dispose",M);let te=k.textures,G=k.isWebGLCubeRenderTarget===!0,he=te.length>1;if(he||(ie.__webglTexture===void 0&&(ie.__webglTexture=s.createTexture()),ie.__version=T.version,a.memory.textures++),G){V.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(T.mipmaps&&T.mipmaps.length>0){V.__webglFramebuffer[ae]=[];for(let Se=0;Se<T.mipmaps.length;Se++)V.__webglFramebuffer[ae][Se]=s.createFramebuffer()}else V.__webglFramebuffer[ae]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){V.__webglFramebuffer=[];for(let ae=0;ae<T.mipmaps.length;ae++)V.__webglFramebuffer[ae]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(he)for(let ae=0,Se=te.length;ae<Se;ae++){let Re=n.get(te[ae]);Re.__webglTexture===void 0&&(Re.__webglTexture=s.createTexture(),a.memory.textures++)}if(k.samples>0&&ge(k)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ae=0;ae<te.length;ae++){let Se=te[ae];V.__webglColorRenderbuffer[ae]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[ae]);let Re=r.convert(Se.format,Se.colorSpace),le=r.convert(Se.type),ce=v(Se.internalFormat,Re,le,Se.colorSpace,k.isXRRenderTarget===!0),Pe=B(k);s.renderbufferStorageMultisample(s.RENDERBUFFER,Pe,ce,k.width,k.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ae,s.RENDERBUFFER,V.__webglColorRenderbuffer[ae])}s.bindRenderbuffer(s.RENDERBUFFER,null),k.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),fe(V.__webglDepthRenderbuffer,k,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(G){t.bindTexture(s.TEXTURE_CUBE_MAP,ie.__webglTexture),X(s.TEXTURE_CUBE_MAP,T);for(let ae=0;ae<6;ae++)if(T.mipmaps&&T.mipmaps.length>0)for(let Se=0;Se<T.mipmaps.length;Se++)Y(V.__webglFramebuffer[ae][Se],k,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Se);else Y(V.__webglFramebuffer[ae],k,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);g(T)&&m(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(he){for(let ae=0,Se=te.length;ae<Se;ae++){let Re=te[ae],le=n.get(Re),ce=s.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(ce=k.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ce,le.__webglTexture),X(ce,Re),Y(V.__webglFramebuffer,k,Re,s.COLOR_ATTACHMENT0+ae,ce,0),g(Re)&&m(ce)}t.unbindTexture()}else{let ae=s.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(ae=k.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ae,ie.__webglTexture),X(ae,T),T.mipmaps&&T.mipmaps.length>0)for(let Se=0;Se<T.mipmaps.length;Se++)Y(V.__webglFramebuffer[Se],k,T,s.COLOR_ATTACHMENT0,ae,Se);else Y(V.__webglFramebuffer,k,T,s.COLOR_ATTACHMENT0,ae,0);g(T)&&m(ae),t.unbindTexture()}k.depthBuffer&&pe(k)}function Me(k){let T=k.textures;for(let V=0,ie=T.length;V<ie;V++){let te=T[V];if(g(te)){let G=x(k),he=n.get(te).__webglTexture;t.bindTexture(G,he),m(G),t.unbindTexture()}}}let me=[],be=[];function Ie(k){if(k.samples>0){if(ge(k)===!1){let T=k.textures,V=k.width,ie=k.height,te=s.COLOR_BUFFER_BIT,G=k.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,he=n.get(k),ae=T.length>1;if(ae)for(let Re=0;Re<T.length;Re++)t.bindFramebuffer(s.FRAMEBUFFER,he.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Re,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,he.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Re,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer);let Se=k.texture.mipmaps;Se&&Se.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let Re=0;Re<T.length;Re++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(te|=s.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(te|=s.STENCIL_BUFFER_BIT)),ae){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,he.__webglColorRenderbuffer[Re]);let le=n.get(T[Re]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,le,0)}s.blitFramebuffer(0,0,V,ie,0,0,V,ie,te,s.NEAREST),l===!0&&(me.length=0,be.length=0,me.push(s.COLOR_ATTACHMENT0+Re),k.depthBuffer&&k.resolveDepthBuffer===!1&&(me.push(G),be.push(G),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,be)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,me))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ae)for(let Re=0;Re<T.length;Re++){t.bindFramebuffer(s.FRAMEBUFFER,he.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Re,s.RENDERBUFFER,he.__webglColorRenderbuffer[Re]);let le=n.get(T[Re]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,he.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Re,s.TEXTURE_2D,le,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.resolveDepthBuffer===!1&&l){let T=k.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function B(k){return Math.min(i.maxSamples,k.samples)}function ge(k){let T=n.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ee(k){let T=a.render.frame;h.get(k)!==T&&(h.set(k,T),k.update())}function ke(k,T){let V=k.colorSpace,ie=k.format,te=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||V!==Qt&&V!==Bi&&(ot.getTransfer(V)===bt?(ie!==sn||te!==un)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):je("WebGLTextures: Unsupported texture color space:",V)),T}function ye(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(c.width=k.naturalWidth||k.width,c.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(c.width=k.displayWidth,c.height=k.displayHeight):(c.width=k.width,c.height=k.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=R,this.setTexture2D=N,this.setTexture2DArray=O,this.setTexture3D=C,this.setTextureCube=U,this.rebindTextures=Oe,this.setupRenderTarget=oe,this.updateRenderTargetMipmap=Me,this.updateMultisampleRenderTarget=Ie,this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=ge,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Oy(s,e){function t(n,i=Bi){let r,a=ot.getTransfer(i);if(n===un)return s.UNSIGNED_BYTE;if(n===kl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Nl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===vu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===_u)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===bu)return s.BYTE;if(n===xu)return s.SHORT;if(n===Dr)return s.UNSIGNED_SHORT;if(n===Fl)return s.INT;if(n===ai)return s.UNSIGNED_INT;if(n===nn)return s.FLOAT;if(n===Tn)return s.HALF_FLOAT;if(n===yu)return s.ALPHA;if(n===Mu)return s.RGB;if(n===sn)return s.RGBA;if(n===di)return s.DEPTH_COMPONENT;if(n===as)return s.DEPTH_STENCIL;if(n===Ul)return s.RED;if(n===Ol)return s.RED_INTEGER;if(n===Ls)return s.RG;if(n===Bl)return s.RG_INTEGER;if(n===zl)return s.RGBA_INTEGER;if(n===Va||n===Wa||n===qa||n===Xa)if(a===bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Hl||n===Gl||n===Vl||n===Wl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Hl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Gl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Vl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ql||n===Xl||n===jl||n===Kl||n===Yl||n===Jl||n===$l)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ql||n===Xl)return a===bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===jl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Kl)return r.COMPRESSED_R11_EAC;if(n===Yl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Jl)return r.COMPRESSED_RG11_EAC;if(n===$l)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Zl||n===Ql||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc||n===ac||n===oc||n===lc||n===cc||n===hc||n===uc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Zl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ql)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ec)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===tc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===nc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ic)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===sc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===rc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ac)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===oc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===lc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===cc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===uc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fc||n===dc||n===pc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===fc)return a===bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===dc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===pc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===mc||n===gc||n===bc||n===xc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===mc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===gc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===bc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Lr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var By=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zy=`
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

}`,qu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new xa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ze({vertexShader:By,fragmentShader:zy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ye(new Gt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xu=class extends pi{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,b=typeof XRWebGLBinding<"u",g=new qu,m={},x=t.getContextAttributes(),v=null,y=null,w=[],A=[],M=new we,_=null,S=new Pt;S.viewport=new ct;let P=new Pt;P.viewport=new ct;let E=[S,P],R=new Rl,I=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let Z=w[q];return Z===void 0&&(Z=new mr,w[q]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(q){let Z=w[q];return Z===void 0&&(Z=new mr,w[q]=Z),Z.getGripSpace()},this.getHand=function(q){let Z=w[q];return Z===void 0&&(Z=new mr,w[q]=Z),Z.getHandSpace()};function N(q){let Z=A.indexOf(q.inputSource);if(Z===-1)return;let Y=w[Z];Y!==void 0&&(Y.update(q.inputSource,q.frame,c||a),Y.dispatchEvent({type:q.type,data:q.inputSource}))}function O(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",C);for(let q=0;q<w.length;q++){let Z=A[q];Z!==null&&(A[q]=null,w[q].disconnect(Z))}I=null,D=null,g.reset();for(let q in m)delete m[q];e.setRenderTarget(v),d=null,f=null,u=null,i=null,y=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&b&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(v=e.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",O),i.addEventListener("inputsourceschange",C),x.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(M),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Y=null,fe=null,K=null;x.depth&&(K=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Y=x.stencil?as:di,fe=x.stencil?Lr:ai);let pe={colorFormat:t.RGBA8,depthFormat:K,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(pe),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new en(f.textureWidth,f.textureHeight,{format:sn,type:un,depthTexture:new ss(f.textureWidth,f.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Y={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,Y),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new en(d.framebufferWidth,d.framebufferHeight,{format:sn,type:un,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),ue.setContext(i),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function C(q){for(let Z=0;Z<q.removed.length;Z++){let Y=q.removed[Z],fe=A.indexOf(Y);fe>=0&&(A[fe]=null,w[fe].disconnect(Y))}for(let Z=0;Z<q.added.length;Z++){let Y=q.added[Z],fe=A.indexOf(Y);if(fe===-1){for(let pe=0;pe<w.length;pe++)if(pe>=A.length){A.push(Y),fe=pe;break}else if(A[pe]===null){A[pe]=Y,fe=pe;break}if(fe===-1)break}let K=w[fe];K&&K.connect(Y)}}let U=new F,z=new F;function H(q,Z,Y){U.setFromMatrixPosition(Z.matrixWorld),z.setFromMatrixPosition(Y.matrixWorld);let fe=U.distanceTo(z),K=Z.projectionMatrix.elements,pe=Y.projectionMatrix.elements,Oe=K[14]/(K[10]-1),oe=K[14]/(K[10]+1),Me=(K[9]+1)/K[5],me=(K[9]-1)/K[5],be=(K[8]-1)/K[0],Ie=(pe[8]+1)/pe[0],B=Oe*be,ge=Oe*Ie,Ee=fe/(-be+Ie),ke=Ee*-be;if(Z.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(ke),q.translateZ(Ee),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),K[10]===-1)q.projectionMatrix.copy(Z.projectionMatrix),q.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let ye=Oe+Ee,k=oe+Ee,T=B-ke,V=ge+(fe-ke),ie=Me*oe/k*ye,te=me*oe/k*ye;q.projectionMatrix.makePerspective(T,V,ie,te,ye,k),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function W(q,Z){Z===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(Z.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let Z=q.near,Y=q.far;g.texture!==null&&(g.depthNear>0&&(Z=g.depthNear),g.depthFar>0&&(Y=g.depthFar)),R.near=P.near=S.near=Z,R.far=P.far=S.far=Y,(I!==R.near||D!==R.far)&&(i.updateRenderState({depthNear:R.near,depthFar:R.far}),I=R.near,D=R.far),R.layers.mask=q.layers.mask|6,S.layers.mask=R.layers.mask&-5,P.layers.mask=R.layers.mask&-3;let fe=q.parent,K=R.cameras;W(R,fe);for(let pe=0;pe<K.length;pe++)W(K[pe],fe);K.length===2?H(R,S,P):R.projectionMatrix.copy(S.projectionMatrix),X(q,R,fe)};function X(q,Z,Y){Y===null?q.matrix.copy(Z.matrixWorld):(q.matrix.copy(Y.matrixWorld),q.matrix.invert(),q.matrix.multiply(Z.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(Z.projectionMatrix),q.projectionMatrixInverse.copy(Z.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Ts*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(R)},this.getCameraTexture=function(q){return m[q]};let J=null;function de(q,Z){if(h=Z.getViewerPose(c||a),p=Z,h!==null){let Y=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let fe=!1;Y.length!==R.cameras.length&&(R.cameras.length=0,fe=!0);for(let oe=0;oe<Y.length;oe++){let Me=Y[oe],me=null;if(d!==null)me=d.getViewport(Me);else{let Ie=u.getViewSubImage(f,Me);me=Ie.viewport,oe===0&&(e.setRenderTargetTextures(y,Ie.colorTexture,Ie.depthStencilTexture),e.setRenderTarget(y))}let be=E[oe];be===void 0&&(be=new Pt,be.layers.enable(oe),be.viewport=new ct,E[oe]=be),be.matrix.fromArray(Me.transform.matrix),be.matrix.decompose(be.position,be.quaternion,be.scale),be.projectionMatrix.fromArray(Me.projectionMatrix),be.projectionMatrixInverse.copy(be.projectionMatrix).invert(),be.viewport.set(me.x,me.y,me.width,me.height),oe===0&&(R.matrix.copy(be.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),fe===!0&&R.cameras.push(be)}let K=i.enabledFeatures;if(K&&K.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&b){u=n.getBinding();let oe=u.getDepthInformation(Y[0]);oe&&oe.isValid&&oe.texture&&g.init(oe,i.renderState)}if(K&&K.includes("camera-access")&&b){e.state.unbindTexture(),u=n.getBinding();for(let oe=0;oe<Y.length;oe++){let Me=Y[oe].camera;if(Me){let me=m[Me];me||(me=new xa,m[Me]=me);let be=u.getCameraImage(Me);me.sourceTexture=be}}}}for(let Y=0;Y<w.length;Y++){let fe=A[Y],K=w[Y];fe!==null&&K!==void 0&&K.update(fe,Z,c||a)}J&&J(q,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),p=null}let ue=new Mm;ue.setAnimationLoop(de),this.setAnimationLoop=function(q){J=q},this.dispose=function(){}}},Ns=new si,Hy=new Ze;function Gy(s,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Ru(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,x,v,y){m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),b(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,x,v):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===tn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===tn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let x=e.get(m),v=x.envMap,y=x.envMapRotation;v&&(g.envMap.value=v,Ns.copy(y),Ns.x*=-1,Ns.y*=-1,Ns.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ns.y*=-1,Ns.z*=-1),g.envMapRotation.value.setFromMatrix4(Hy.makeRotationFromEuler(Ns)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,x,v){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*x,g.scale.value=v*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,x){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===tn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function b(g,m){let x=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Vy(s,e,t,n){let i={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,v){let y=v.program;n.uniformBlockBinding(x,y)}function c(x,v){let y=i[x.id];y===void 0&&(p(x),y=h(x),i[x.id]=y,x.addEventListener("dispose",g));let w=v.program;n.updateUBOMapping(x,w);let A=e.render.frame;r[x.id]!==A&&(f(x),r[x.id]=A)}function h(x){let v=u();x.__bindingPointIndex=v;let y=s.createBuffer(),w=x.__size,A=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,w,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,y),y}function u(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return je("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){let v=i[x.id],y=x.uniforms,w=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let A=0,M=y.length;A<M;A++){let _=Array.isArray(y[A])?y[A]:[y[A]];for(let S=0,P=_.length;S<P;S++){let E=_[S];if(d(E,A,S,w)===!0){let R=E.__offset,I=Array.isArray(E.value)?E.value:[E.value],D=0;for(let N=0;N<I.length;N++){let O=I[N],C=b(O);typeof O=="number"||typeof O=="boolean"?(E.__data[0]=O,s.bufferSubData(s.UNIFORM_BUFFER,R+D,E.__data)):O.isMatrix3?(E.__data[0]=O.elements[0],E.__data[1]=O.elements[1],E.__data[2]=O.elements[2],E.__data[3]=0,E.__data[4]=O.elements[3],E.__data[5]=O.elements[4],E.__data[6]=O.elements[5],E.__data[7]=0,E.__data[8]=O.elements[6],E.__data[9]=O.elements[7],E.__data[10]=O.elements[8],E.__data[11]=0):(O.toArray(E.__data,D),D+=C.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,R,E.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(x,v,y,w){let A=x.value,M=v+"_"+y;if(w[M]===void 0)return typeof A=="number"||typeof A=="boolean"?w[M]=A:w[M]=A.clone(),!0;{let _=w[M];if(typeof A=="number"||typeof A=="boolean"){if(_!==A)return w[M]=A,!0}else if(_.equals(A)===!1)return _.copy(A),!0}return!1}function p(x){let v=x.uniforms,y=0,w=16;for(let M=0,_=v.length;M<_;M++){let S=Array.isArray(v[M])?v[M]:[v[M]];for(let P=0,E=S.length;P<E;P++){let R=S[P],I=Array.isArray(R.value)?R.value:[R.value];for(let D=0,N=I.length;D<N;D++){let O=I[D],C=b(O),U=y%w,z=U%C.boundary,H=U+z;y+=z,H!==0&&w-H<C.storage&&(y+=w-H),R.__data=new Float32Array(C.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=y,y+=C.storage}}}let A=y%w;return A>0&&(y+=w-A),x.__size=y,x.__cache={},this}function b(x){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=48,v.storage=48):x.isMatrix4?(v.boundary=64,v.storage=64):x.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Ge("WebGLRenderer: Unsupported uniform value type.",x),v}function g(x){let v=x.target;v.removeEventListener("dispose",g);let y=a.indexOf(v.__bindingPointIndex);a.splice(y,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function m(){for(let x in i)s.deleteBuffer(i[x]);a=[],i={},r={}}return{bind:l,update:c,dispose:m}}var Wy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yi=null;function qy(){return yi===null&&(yi=new mi(Wy,16,16,Ls,Tn),yi.name="DFG_LUT",yi.minFilter=lt,yi.magFilter=lt,yi.wrapS=Yt,yi.wrapT=Yt,yi.generateMipmaps=!1,yi.needsUpdate=!0),yi}var Ur=class{constructor(e={}){let{canvas:t=Gp(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=un}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let b=d,g=new Set([zl,Bl,Ol]),m=new Set([un,ai,Dr,Lr,kl,Nl]),x=new Uint32Array(4),v=new Int32Array(4),y=null,w=null,A=[],M=[],_=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ln,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,P=!1;this._outputColorSpace=Tt;let E=0,R=0,I=null,D=-1,N=null,O=new ct,C=new ct,U=null,z=new Xe(0),H=0,W=t.width,X=t.height,J=1,de=null,ue=null,q=new ct(0,0,W,X),Z=new ct(0,0,W,X),Y=!1,fe=new vr,K=!1,pe=!1,Oe=new Ze,oe=new F,Me=new ct,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function Ie(){return I===null?J:1}let B=n;function ge(L,$){return t.getContext(L,$)}try{let L={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"183"}`),t.addEventListener("webglcontextlost",Ne,!1),t.addEventListener("webglcontextrestored",$e,!1),t.addEventListener("webglcontextcreationerror",vt,!1),B===null){let $="webgl2";if(B=ge($,L),B===null)throw ge($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw je("WebGLRenderer: "+L.message),L}let Ee,ke,ye,k,T,V,ie,te,G,he,ae,Se,Re,le,ce,Pe,Te,Ae,Je,j,_e,xe,Ce;function ne(){Ee=new Q_(B),Ee.init(),_e=new Oy(B,Ee),ke=new q_(B,Ee,e,_e),ye=new Ny(B,Ee),ke.reversedDepthBuffer&&f&&ye.buffers.depth.setReversed(!0),k=new n1(B),T=new My,V=new Uy(B,Ee,ye,T,ke,_e,k),ie=new Z_(S),te=new ox(B),xe=new V_(B,te),G=new e1(B,te,k,xe),he=new s1(B,G,te,xe,k),Ae=new i1(B,ke,V),ce=new X_(T),ae=new yy(S,ie,Ee,ke,xe,ce),Se=new Gy(S,T),Re=new wy,le=new Py(Ee),Te=new G_(S,ie,ye,he,p,l),Pe=new ky(S,he,ke),Ce=new Vy(B,k,ke,ye),Je=new W_(B,Ee,k),j=new t1(B,Ee,k),k.programs=ae.programs,S.capabilities=ke,S.extensions=Ee,S.properties=T,S.renderLists=Re,S.shadowMap=Pe,S.state=ye,S.info=k}ne(),b!==un&&(_=new a1(b,t.width,t.height,i,r));let re=new Xu(S,B);this.xr=re,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let L=Ee.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=Ee.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(L){L!==void 0&&(J=L,this.setSize(W,X,!1))},this.getSize=function(L){return L.set(W,X)},this.setSize=function(L,$,se=!0){if(re.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}W=L,X=$,t.width=Math.floor(L*J),t.height=Math.floor($*J),se===!0&&(t.style.width=L+"px",t.style.height=$+"px"),_!==null&&_.setSize(t.width,t.height),this.setViewport(0,0,L,$)},this.getDrawingBufferSize=function(L){return L.set(W*J,X*J).floor()},this.setDrawingBufferSize=function(L,$,se){W=L,X=$,J=se,t.width=Math.floor(L*se),t.height=Math.floor($*se),this.setViewport(0,0,L,$)},this.setEffects=function(L){if(b===un){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let $=0;$<L.length;$++)if(L[$].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}_.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(O)},this.getViewport=function(L){return L.copy(q)},this.setViewport=function(L,$,se,ee){L.isVector4?q.set(L.x,L.y,L.z,L.w):q.set(L,$,se,ee),ye.viewport(O.copy(q).multiplyScalar(J).round())},this.getScissor=function(L){return L.copy(Z)},this.setScissor=function(L,$,se,ee){L.isVector4?Z.set(L.x,L.y,L.z,L.w):Z.set(L,$,se,ee),ye.scissor(C.copy(Z).multiplyScalar(J).round())},this.getScissorTest=function(){return Y},this.setScissorTest=function(L){ye.setScissorTest(Y=L)},this.setOpaqueSort=function(L){de=L},this.setTransparentSort=function(L){ue=L},this.getClearColor=function(L){return L.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(L=!0,$=!0,se=!0){let ee=0;if(L){let Q=!1;if(I!==null){let Le=I.texture.format;Q=g.has(Le)}if(Q){let Le=I.texture.type,Ue=m.has(Le),Fe=Te.getClearColor(),Be=Te.getClearAlpha(),Ve=Fe.r,et=Fe.g,rt=Fe.b;Ue?(x[0]=Ve,x[1]=et,x[2]=rt,x[3]=Be,B.clearBufferuiv(B.COLOR,0,x)):(v[0]=Ve,v[1]=et,v[2]=rt,v[3]=Be,B.clearBufferiv(B.COLOR,0,v))}else ee|=B.COLOR_BUFFER_BIT}$&&(ee|=B.DEPTH_BUFFER_BIT),se&&(ee|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&B.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ne,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",vt,!1),Te.dispose(),Re.dispose(),le.dispose(),T.dispose(),ie.dispose(),he.dispose(),xe.dispose(),Ce.dispose(),ae.dispose(),re.dispose(),re.removeEventListener("sessionstart",hd),re.removeEventListener("sessionend",ud),ds.stop()};function Ne(L){L.preventDefault(),la("WebGLRenderer: Context Lost."),P=!0}function $e(){la("WebGLRenderer: Context Restored."),P=!1;let L=k.autoReset,$=Pe.enabled,se=Pe.autoUpdate,ee=Pe.needsUpdate,Q=Pe.type;ne(),k.autoReset=L,Pe.enabled=$,Pe.autoUpdate=se,Pe.needsUpdate=ee,Pe.type=Q}function vt(L){je("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function mt(L){let $=L.target;$.removeEventListener("dispose",mt),Un($)}function Un(L){Ai(L),T.remove(L)}function Ai(L){let $=T.get(L).programs;$!==void 0&&($.forEach(function(se){ae.releaseProgram(se)}),L.isShaderMaterial&&ae.releaseShaderCache(L))}this.renderBufferDirect=function(L,$,se,ee,Q,Le){$===null&&($=me);let Ue=Q.isMesh&&Q.matrixWorld.determinant()<0,Fe=Rg(L,$,se,ee,Q);ye.setMaterial(ee,Ue);let Be=se.index,Ve=1;if(ee.wireframe===!0){if(Be=G.getWireframeAttribute(se),Be===void 0)return;Ve=2}let et=se.drawRange,rt=se.attributes.position,qe=et.start*Ve,_t=(et.start+et.count)*Ve;Le!==null&&(qe=Math.max(qe,Le.start*Ve),_t=Math.min(_t,(Le.start+Le.count)*Ve)),Be!==null?(qe=Math.max(qe,0),_t=Math.min(_t,Be.count)):rt!=null&&(qe=Math.max(qe,0),_t=Math.min(_t,rt.count));let Ot=_t-qe;if(Ot<0||Ot===1/0)return;xe.setup(Q,ee,Fe,se,Be);let Nt,yt=Je;if(Be!==null&&(Nt=te.get(Be),yt=j,yt.setIndex(Nt)),Q.isMesh)ee.wireframe===!0?(ye.setLineWidth(ee.wireframeLinewidth*Ie()),yt.setMode(B.LINES)):yt.setMode(B.TRIANGLES);else if(Q.isLine){let ln=ee.linewidth;ln===void 0&&(ln=1),ye.setLineWidth(ln*Ie()),Q.isLineSegments?yt.setMode(B.LINES):Q.isLineLoop?yt.setMode(B.LINE_LOOP):yt.setMode(B.LINE_STRIP)}else Q.isPoints?yt.setMode(B.POINTS):Q.isSprite&&yt.setMode(B.TRIANGLES);if(Q.isBatchedMesh)if(Q._multiDrawInstances!==null)ca("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),yt.renderMultiDrawInstances(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount,Q._multiDrawInstances);else if(Ee.get("WEBGL_multi_draw"))yt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let ln=Q._multiDrawStarts,He=Q._multiDrawCounts,An=Q._multiDrawCount,dt=Be?te.get(Be).bytesPerElement:1,Jn=T.get(ee).currentProgram.getUniforms();for(let hi=0;hi<An;hi++)Jn.setValue(B,"_gl_DrawID",hi),yt.render(ln[hi]/dt,He[hi])}else if(Q.isInstancedMesh)yt.renderInstances(qe,Ot,Q.count);else if(se.isInstancedBufferGeometry){let ln=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,He=Math.min(se.instanceCount,ln);yt.renderInstances(qe,Ot,He)}else yt.render(qe,Ot)};function cd(L,$,se){L.transparent===!0&&L.side===Et&&L.forceSinglePass===!1?(L.side=tn,L.needsUpdate=!0,_o(L,$,se),L.side=ni,L.needsUpdate=!0,_o(L,$,se),L.side=Et):_o(L,$,se)}this.compile=function(L,$,se=null){se===null&&(se=L),w=le.get(se),w.init($),M.push(w),se.traverseVisible(function(Q){Q.isLight&&Q.layers.test($.layers)&&(w.pushLight(Q),Q.castShadow&&w.pushShadow(Q))}),L!==se&&L.traverseVisible(function(Q){Q.isLight&&Q.layers.test($.layers)&&(w.pushLight(Q),Q.castShadow&&w.pushShadow(Q))}),w.setupLights();let ee=new Set;return L.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Le=Q.material;if(Le)if(Array.isArray(Le))for(let Ue=0;Ue<Le.length;Ue++){let Fe=Le[Ue];cd(Fe,se,Q),ee.add(Fe)}else cd(Le,se,Q),ee.add(Le)}),w=M.pop(),ee},this.compileAsync=function(L,$,se=null){let ee=this.compile(L,$,se);return new Promise(Q=>{function Le(){if(ee.forEach(function(Ue){T.get(Ue).currentProgram.isReady()&&ee.delete(Ue)}),ee.size===0){Q(L);return}setTimeout(Le,10)}Ee.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let mh=null;function Ag(L){mh&&mh(L)}function hd(){ds.stop()}function ud(){ds.start()}let ds=new Mm;ds.setAnimationLoop(Ag),typeof self<"u"&&ds.setContext(self),this.setAnimationLoop=function(L){mh=L,re.setAnimationLoop(L),L===null?ds.stop():ds.start()},re.addEventListener("sessionstart",hd),re.addEventListener("sessionend",ud),this.render=function(L,$){if($!==void 0&&$.isCamera!==!0){je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;let se=re.enabled===!0&&re.isPresenting===!0,ee=_!==null&&(I===null||se)&&_.begin(S,I);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(_===null||_.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera($),$=re.getCamera()),L.isScene===!0&&L.onBeforeRender(S,L,$,I),w=le.get(L,M.length),w.init($),M.push(w),Oe.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),fe.setFromProjectionMatrix(Oe,ti,$.reversedDepth),pe=this.localClippingEnabled,K=ce.init(this.clippingPlanes,pe),y=Re.get(L,A.length),y.init(),A.push(y),re.enabled===!0&&re.isPresenting===!0){let Ue=S.xr.getDepthSensingMesh();Ue!==null&&gh(Ue,$,-1/0,S.sortObjects)}gh(L,$,0,S.sortObjects),y.finish(),S.sortObjects===!0&&y.sort(de,ue),be=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,be&&Te.addToRenderList(y,L),this.info.render.frame++,K===!0&&ce.beginShadows();let Q=w.state.shadowsArray;if(Pe.render(Q,L,$),K===!0&&ce.endShadows(),this.info.autoReset===!0&&this.info.reset(),(ee&&_.hasRenderPass())===!1){let Ue=y.opaque,Fe=y.transmissive;if(w.setupLights(),$.isArrayCamera){let Be=$.cameras;if(Fe.length>0)for(let Ve=0,et=Be.length;Ve<et;Ve++){let rt=Be[Ve];dd(Ue,Fe,L,rt)}be&&Te.render(L);for(let Ve=0,et=Be.length;Ve<et;Ve++){let rt=Be[Ve];fd(y,L,rt,rt.viewport)}}else Fe.length>0&&dd(Ue,Fe,L,$),be&&Te.render(L),fd(y,L,$)}I!==null&&R===0&&(V.updateMultisampleRenderTarget(I),V.updateRenderTargetMipmap(I)),ee&&_.end(S),L.isScene===!0&&L.onAfterRender(S,L,$),xe.resetDefaultState(),D=-1,N=null,M.pop(),M.length>0?(w=M[M.length-1],K===!0&&ce.setGlobalState(S.clippingPlanes,w.state.camera)):w=null,A.pop(),A.length>0?y=A[A.length-1]:y=null};function gh(L,$,se,ee){if(L.visible===!1)return;if(L.layers.test($.layers)){if(L.isGroup)se=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update($);else if(L.isLight)w.pushLight(L),L.castShadow&&w.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||fe.intersectsSprite(L)){ee&&Me.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Oe);let Ue=he.update(L),Fe=L.material;Fe.visible&&y.push(L,Ue,Fe,se,Me.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||fe.intersectsObject(L))){let Ue=he.update(L),Fe=L.material;if(ee&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Me.copy(L.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),Me.copy(Ue.boundingSphere.center)),Me.applyMatrix4(L.matrixWorld).applyMatrix4(Oe)),Array.isArray(Fe)){let Be=Ue.groups;for(let Ve=0,et=Be.length;Ve<et;Ve++){let rt=Be[Ve],qe=Fe[rt.materialIndex];qe&&qe.visible&&y.push(L,Ue,qe,se,Me.z,rt)}}else Fe.visible&&y.push(L,Ue,Fe,se,Me.z,null)}}let Le=L.children;for(let Ue=0,Fe=Le.length;Ue<Fe;Ue++)gh(Le[Ue],$,se,ee)}function fd(L,$,se,ee){let{opaque:Q,transmissive:Le,transparent:Ue}=L;w.setupLightsView(se),K===!0&&ce.setGlobalState(S.clippingPlanes,se),ee&&ye.viewport(O.copy(ee)),Q.length>0&&vo(Q,$,se),Le.length>0&&vo(Le,$,se),Ue.length>0&&vo(Ue,$,se),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function dd(L,$,se,ee){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[ee.id]===void 0){let qe=Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[ee.id]=new en(1,1,{generateMipmaps:!0,type:qe?Tn:un,minFilter:bn,samples:Math.max(4,ke.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace})}let Le=w.state.transmissionRenderTarget[ee.id],Ue=ee.viewport||O;Le.setSize(Ue.z*S.transmissionResolutionScale,Ue.w*S.transmissionResolutionScale);let Fe=S.getRenderTarget(),Be=S.getActiveCubeFace(),Ve=S.getActiveMipmapLevel();S.setRenderTarget(Le),S.getClearColor(z),H=S.getClearAlpha(),H<1&&S.setClearColor(16777215,.5),S.clear(),be&&Te.render(se);let et=S.toneMapping;S.toneMapping=Ln;let rt=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),w.setupLightsView(ee),K===!0&&ce.setGlobalState(S.clippingPlanes,ee),vo(L,se,ee),V.updateMultisampleRenderTarget(Le),V.updateRenderTargetMipmap(Le),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let _t=0,Ot=$.length;_t<Ot;_t++){let Nt=$[_t],{object:yt,geometry:ln,material:He,group:An}=Nt;if(He.side===Et&&yt.layers.test(ee.layers)){let dt=He.side;He.side=tn,He.needsUpdate=!0,pd(yt,se,ee,ln,He,An),He.side=dt,He.needsUpdate=!0,qe=!0}}qe===!0&&(V.updateMultisampleRenderTarget(Le),V.updateRenderTargetMipmap(Le))}S.setRenderTarget(Fe,Be,Ve),S.setClearColor(z,H),rt!==void 0&&(ee.viewport=rt),S.toneMapping=et}function vo(L,$,se){let ee=$.isScene===!0?$.overrideMaterial:null;for(let Q=0,Le=L.length;Q<Le;Q++){let Ue=L[Q],{object:Fe,geometry:Be,group:Ve}=Ue,et=Ue.material;et.allowOverride===!0&&ee!==null&&(et=ee),Fe.layers.test(se.layers)&&pd(Fe,$,se,Be,et,Ve)}}function pd(L,$,se,ee,Q,Le){L.onBeforeRender(S,$,se,ee,Q,Le),L.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),Q.onBeforeRender(S,$,se,ee,L,Le),Q.transparent===!0&&Q.side===Et&&Q.forceSinglePass===!1?(Q.side=tn,Q.needsUpdate=!0,S.renderBufferDirect(se,$,ee,Q,L,Le),Q.side=ni,Q.needsUpdate=!0,S.renderBufferDirect(se,$,ee,Q,L,Le),Q.side=Et):S.renderBufferDirect(se,$,ee,Q,L,Le),L.onAfterRender(S,$,se,ee,Q,Le)}function _o(L,$,se){$.isScene!==!0&&($=me);let ee=T.get(L),Q=w.state.lights,Le=w.state.shadowsArray,Ue=Q.state.version,Fe=ae.getParameters(L,Q.state,Le,$,se),Be=ae.getProgramCacheKey(Fe),Ve=ee.programs;ee.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?$.environment:null,ee.fog=$.fog;let et=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;ee.envMap=ie.get(L.envMap||ee.environment,et),ee.envMapRotation=ee.environment!==null&&L.envMap===null?$.environmentRotation:L.envMapRotation,Ve===void 0&&(L.addEventListener("dispose",mt),Ve=new Map,ee.programs=Ve);let rt=Ve.get(Be);if(rt!==void 0){if(ee.currentProgram===rt&&ee.lightsStateVersion===Ue)return gd(L,Fe),rt}else Fe.uniforms=ae.getUniforms(L),L.onBeforeCompile(Fe,S),rt=ae.acquireProgram(Fe,Be),Ve.set(Be,rt),ee.uniforms=Fe.uniforms;let qe=ee.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(qe.clippingPlanes=ce.uniform),gd(L,Fe),ee.needsLights=Pg(L),ee.lightsStateVersion=Ue,ee.needsLights&&(qe.ambientLightColor.value=Q.state.ambient,qe.lightProbe.value=Q.state.probe,qe.directionalLights.value=Q.state.directional,qe.directionalLightShadows.value=Q.state.directionalShadow,qe.spotLights.value=Q.state.spot,qe.spotLightShadows.value=Q.state.spotShadow,qe.rectAreaLights.value=Q.state.rectArea,qe.ltc_1.value=Q.state.rectAreaLTC1,qe.ltc_2.value=Q.state.rectAreaLTC2,qe.pointLights.value=Q.state.point,qe.pointLightShadows.value=Q.state.pointShadow,qe.hemisphereLights.value=Q.state.hemi,qe.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,qe.spotLightMatrix.value=Q.state.spotLightMatrix,qe.spotLightMap.value=Q.state.spotLightMap,qe.pointShadowMatrix.value=Q.state.pointShadowMatrix),ee.currentProgram=rt,ee.uniformsList=null,rt}function md(L){if(L.uniformsList===null){let $=L.currentProgram.getUniforms();L.uniformsList=Nr.seqWithValue($.seq,L.uniforms)}return L.uniformsList}function gd(L,$){let se=T.get(L);se.outputColorSpace=$.outputColorSpace,se.batching=$.batching,se.batchingColor=$.batchingColor,se.instancing=$.instancing,se.instancingColor=$.instancingColor,se.instancingMorph=$.instancingMorph,se.skinning=$.skinning,se.morphTargets=$.morphTargets,se.morphNormals=$.morphNormals,se.morphColors=$.morphColors,se.morphTargetsCount=$.morphTargetsCount,se.numClippingPlanes=$.numClippingPlanes,se.numIntersection=$.numClipIntersection,se.vertexAlphas=$.vertexAlphas,se.vertexTangents=$.vertexTangents,se.toneMapping=$.toneMapping}function Rg(L,$,se,ee,Q){$.isScene!==!0&&($=me),V.resetTextureUnits();let Le=$.fog,Ue=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?$.environment:null,Fe=I===null?S.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Qt,Be=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,Ve=ie.get(ee.envMap||Ue,Be),et=ee.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,rt=!!se.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),qe=!!se.morphAttributes.position,_t=!!se.morphAttributes.normal,Ot=!!se.morphAttributes.color,Nt=Ln;ee.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Nt=S.toneMapping);let yt=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,ln=yt!==void 0?yt.length:0,He=T.get(ee),An=w.state.lights;if(K===!0&&(pe===!0||L!==N)){let jt=L===N&&ee.id===D;ce.setState(ee,L,jt)}let dt=!1;ee.version===He.__version?(He.needsLights&&He.lightsStateVersion!==An.state.version||He.outputColorSpace!==Fe||Q.isBatchedMesh&&He.batching===!1||!Q.isBatchedMesh&&He.batching===!0||Q.isBatchedMesh&&He.batchingColor===!0&&Q.colorTexture===null||Q.isBatchedMesh&&He.batchingColor===!1&&Q.colorTexture!==null||Q.isInstancedMesh&&He.instancing===!1||!Q.isInstancedMesh&&He.instancing===!0||Q.isSkinnedMesh&&He.skinning===!1||!Q.isSkinnedMesh&&He.skinning===!0||Q.isInstancedMesh&&He.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&He.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&He.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&He.instancingMorph===!1&&Q.morphTexture!==null||He.envMap!==Ve||ee.fog===!0&&He.fog!==Le||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==ce.numPlanes||He.numIntersection!==ce.numIntersection)||He.vertexAlphas!==et||He.vertexTangents!==rt||He.morphTargets!==qe||He.morphNormals!==_t||He.morphColors!==Ot||He.toneMapping!==Nt||He.morphTargetsCount!==ln)&&(dt=!0):(dt=!0,He.__version=ee.version);let Jn=He.currentProgram;dt===!0&&(Jn=_o(ee,$,Q));let hi=!1,ps=!1,qs=!1,wt=Jn.getUniforms(),Zt=He.uniforms;if(ye.useProgram(Jn.program)&&(hi=!0,ps=!0,qs=!0),ee.id!==D&&(D=ee.id,ps=!0),hi||N!==L){ye.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),wt.setValue(B,"projectionMatrix",L.projectionMatrix),wt.setValue(B,"viewMatrix",L.matrixWorldInverse);let Ki=wt.map.cameraPosition;Ki!==void 0&&Ki.setValue(B,oe.setFromMatrixPosition(L.matrixWorld)),ke.logarithmicDepthBuffer&&wt.setValue(B,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&wt.setValue(B,"isOrthographic",L.isOrthographicCamera===!0),N!==L&&(N=L,ps=!0,qs=!0)}if(He.needsLights&&(An.state.directionalShadowMap.length>0&&wt.setValue(B,"directionalShadowMap",An.state.directionalShadowMap,V),An.state.spotShadowMap.length>0&&wt.setValue(B,"spotShadowMap",An.state.spotShadowMap,V),An.state.pointShadowMap.length>0&&wt.setValue(B,"pointShadowMap",An.state.pointShadowMap,V)),Q.isSkinnedMesh){wt.setOptional(B,Q,"bindMatrix"),wt.setOptional(B,Q,"bindMatrixInverse");let jt=Q.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),wt.setValue(B,"boneTexture",jt.boneTexture,V))}Q.isBatchedMesh&&(wt.setOptional(B,Q,"batchingTexture"),wt.setValue(B,"batchingTexture",Q._matricesTexture,V),wt.setOptional(B,Q,"batchingIdTexture"),wt.setValue(B,"batchingIdTexture",Q._indirectTexture,V),wt.setOptional(B,Q,"batchingColorTexture"),Q._colorsTexture!==null&&wt.setValue(B,"batchingColorTexture",Q._colorsTexture,V));let ji=se.morphAttributes;if((ji.position!==void 0||ji.normal!==void 0||ji.color!==void 0)&&Ae.update(Q,se,Jn),(ps||He.receiveShadow!==Q.receiveShadow)&&(He.receiveShadow=Q.receiveShadow,wt.setValue(B,"receiveShadow",Q.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&$.environment!==null&&(Zt.envMapIntensity.value=$.environmentIntensity),Zt.dfgLUT!==void 0&&(Zt.dfgLUT.value=qy()),ps&&(wt.setValue(B,"toneMappingExposure",S.toneMappingExposure),He.needsLights&&Cg(Zt,qs),Le&&ee.fog===!0&&Se.refreshFogUniforms(Zt,Le),Se.refreshMaterialUniforms(Zt,ee,J,X,w.state.transmissionRenderTarget[L.id]),Nr.upload(B,md(He),Zt,V)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Nr.upload(B,md(He),Zt,V),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&wt.setValue(B,"center",Q.center),wt.setValue(B,"modelViewMatrix",Q.modelViewMatrix),wt.setValue(B,"normalMatrix",Q.normalMatrix),wt.setValue(B,"modelMatrix",Q.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){let jt=ee.uniformsGroups;for(let Ki=0,Xs=jt.length;Ki<Xs;Ki++){let bd=jt[Ki];Ce.update(bd,Jn),Ce.bind(bd,Jn)}}return Jn}function Cg(L,$){L.ambientLightColor.needsUpdate=$,L.lightProbe.needsUpdate=$,L.directionalLights.needsUpdate=$,L.directionalLightShadows.needsUpdate=$,L.pointLights.needsUpdate=$,L.pointLightShadows.needsUpdate=$,L.spotLights.needsUpdate=$,L.spotLightShadows.needsUpdate=$,L.rectAreaLights.needsUpdate=$,L.hemisphereLights.needsUpdate=$}function Pg(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(L,$,se){let ee=T.get(L);ee.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),T.get(L.texture).__webglTexture=$,T.get(L.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:se,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,$){let se=T.get(L);se.__webglFramebuffer=$,se.__useDefaultFramebuffer=$===void 0};let Ig=B.createFramebuffer();this.setRenderTarget=function(L,$=0,se=0){I=L,E=$,R=se;let ee=null,Q=!1,Le=!1;if(L){let Fe=T.get(L);if(Fe.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(B.FRAMEBUFFER,Fe.__webglFramebuffer),O.copy(L.viewport),C.copy(L.scissor),U=L.scissorTest,ye.viewport(O),ye.scissor(C),ye.setScissorTest(U),D=-1;return}else if(Fe.__webglFramebuffer===void 0)V.setupRenderTarget(L);else if(Fe.__hasExternalTextures)V.rebindTextures(L,T.get(L.texture).__webglTexture,T.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let et=L.depthTexture;if(Fe.__boundDepthTexture!==et){if(et!==null&&T.has(et)&&(L.width!==et.image.width||L.height!==et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");V.setupDepthRenderbuffer(L)}}let Be=L.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(Le=!0);let Ve=T.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Ve[$])?ee=Ve[$][se]:ee=Ve[$],Q=!0):L.samples>0&&V.useMultisampledRTT(L)===!1?ee=T.get(L).__webglMultisampledFramebuffer:Array.isArray(Ve)?ee=Ve[se]:ee=Ve,O.copy(L.viewport),C.copy(L.scissor),U=L.scissorTest}else O.copy(q).multiplyScalar(J).floor(),C.copy(Z).multiplyScalar(J).floor(),U=Y;if(se!==0&&(ee=Ig),ye.bindFramebuffer(B.FRAMEBUFFER,ee)&&ye.drawBuffers(L,ee),ye.viewport(O),ye.scissor(C),ye.setScissorTest(U),Q){let Fe=T.get(L.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+$,Fe.__webglTexture,se)}else if(Le){let Fe=$;for(let Be=0;Be<L.textures.length;Be++){let Ve=T.get(L.textures[Be]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Be,Ve.__webglTexture,se,Fe)}}else if(L!==null&&se!==0){let Fe=T.get(L.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Fe.__webglTexture,se)}D=-1},this.readRenderTargetPixels=function(L,$,se,ee,Q,Le,Ue,Fe=0){if(!(L&&L.isWebGLRenderTarget)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=T.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ue!==void 0&&(Be=Be[Ue]),Be){ye.bindFramebuffer(B.FRAMEBUFFER,Be);try{let Ve=L.textures[Fe],et=Ve.format,rt=Ve.type;if(L.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Fe),!ke.textureFormatReadable(et)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ke.textureTypeReadable(rt)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=L.width-ee&&se>=0&&se<=L.height-Q&&B.readPixels($,se,ee,Q,_e.convert(et),_e.convert(rt),Le)}finally{let Ve=I!==null?T.get(I).__webglFramebuffer:null;ye.bindFramebuffer(B.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(L,$,se,ee,Q,Le,Ue,Fe=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=T.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ue!==void 0&&(Be=Be[Ue]),Be)if($>=0&&$<=L.width-ee&&se>=0&&se<=L.height-Q){ye.bindFramebuffer(B.FRAMEBUFFER,Be);let Ve=L.textures[Fe],et=Ve.format,rt=Ve.type;if(L.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Fe),!ke.textureFormatReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ke.textureTypeReadable(rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qe=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,qe),B.bufferData(B.PIXEL_PACK_BUFFER,Le.byteLength,B.STREAM_READ),B.readPixels($,se,ee,Q,_e.convert(et),_e.convert(rt),0);let _t=I!==null?T.get(I).__webglFramebuffer:null;ye.bindFramebuffer(B.FRAMEBUFFER,_t);let Ot=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Wp(B,Ot,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,qe),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Le),B.deleteBuffer(qe),B.deleteSync(Ot),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,$=null,se=0){let ee=Math.pow(2,-se),Q=Math.floor(L.image.width*ee),Le=Math.floor(L.image.height*ee),Ue=$!==null?$.x:0,Fe=$!==null?$.y:0;V.setTexture2D(L,0),B.copyTexSubImage2D(B.TEXTURE_2D,se,0,0,Ue,Fe,Q,Le),ye.unbindTexture()};let Dg=B.createFramebuffer(),Lg=B.createFramebuffer();this.copyTextureToTexture=function(L,$,se=null,ee=null,Q=0,Le=0){let Ue,Fe,Be,Ve,et,rt,qe,_t,Ot,Nt=L.isCompressedTexture?L.mipmaps[Le]:L.image;if(se!==null)Ue=se.max.x-se.min.x,Fe=se.max.y-se.min.y,Be=se.isBox3?se.max.z-se.min.z:1,Ve=se.min.x,et=se.min.y,rt=se.isBox3?se.min.z:0;else{let Zt=Math.pow(2,-Q);Ue=Math.floor(Nt.width*Zt),Fe=Math.floor(Nt.height*Zt),L.isDataArrayTexture?Be=Nt.depth:L.isData3DTexture?Be=Math.floor(Nt.depth*Zt):Be=1,Ve=0,et=0,rt=0}ee!==null?(qe=ee.x,_t=ee.y,Ot=ee.z):(qe=0,_t=0,Ot=0);let yt=_e.convert($.format),ln=_e.convert($.type),He;$.isData3DTexture?(V.setTexture3D($,0),He=B.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(V.setTexture2DArray($,0),He=B.TEXTURE_2D_ARRAY):(V.setTexture2D($,0),He=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,$.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,$.unpackAlignment);let An=B.getParameter(B.UNPACK_ROW_LENGTH),dt=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Jn=B.getParameter(B.UNPACK_SKIP_PIXELS),hi=B.getParameter(B.UNPACK_SKIP_ROWS),ps=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Nt.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Nt.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Ve),B.pixelStorei(B.UNPACK_SKIP_ROWS,et),B.pixelStorei(B.UNPACK_SKIP_IMAGES,rt);let qs=L.isDataArrayTexture||L.isData3DTexture,wt=$.isDataArrayTexture||$.isData3DTexture;if(L.isDepthTexture){let Zt=T.get(L),ji=T.get($),jt=T.get(Zt.__renderTarget),Ki=T.get(ji.__renderTarget);ye.bindFramebuffer(B.READ_FRAMEBUFFER,jt.__webglFramebuffer),ye.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ki.__webglFramebuffer);for(let Xs=0;Xs<Be;Xs++)qs&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,T.get(L).__webglTexture,Q,rt+Xs),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,T.get($).__webglTexture,Le,Ot+Xs)),B.blitFramebuffer(Ve,et,Ue,Fe,qe,_t,Ue,Fe,B.DEPTH_BUFFER_BIT,B.NEAREST);ye.bindFramebuffer(B.READ_FRAMEBUFFER,null),ye.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Q!==0||L.isRenderTargetTexture||T.has(L)){let Zt=T.get(L),ji=T.get($);ye.bindFramebuffer(B.READ_FRAMEBUFFER,Dg),ye.bindFramebuffer(B.DRAW_FRAMEBUFFER,Lg);for(let jt=0;jt<Be;jt++)qs?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Zt.__webglTexture,Q,rt+jt):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Zt.__webglTexture,Q),wt?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ji.__webglTexture,Le,Ot+jt):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ji.__webglTexture,Le),Q!==0?B.blitFramebuffer(Ve,et,Ue,Fe,qe,_t,Ue,Fe,B.COLOR_BUFFER_BIT,B.NEAREST):wt?B.copyTexSubImage3D(He,Le,qe,_t,Ot+jt,Ve,et,Ue,Fe):B.copyTexSubImage2D(He,Le,qe,_t,Ve,et,Ue,Fe);ye.bindFramebuffer(B.READ_FRAMEBUFFER,null),ye.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else wt?L.isDataTexture||L.isData3DTexture?B.texSubImage3D(He,Le,qe,_t,Ot,Ue,Fe,Be,yt,ln,Nt.data):$.isCompressedArrayTexture?B.compressedTexSubImage3D(He,Le,qe,_t,Ot,Ue,Fe,Be,yt,Nt.data):B.texSubImage3D(He,Le,qe,_t,Ot,Ue,Fe,Be,yt,ln,Nt):L.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Le,qe,_t,Ue,Fe,yt,ln,Nt.data):L.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Le,qe,_t,Nt.width,Nt.height,yt,Nt.data):B.texSubImage2D(B.TEXTURE_2D,Le,qe,_t,Ue,Fe,yt,ln,Nt);B.pixelStorei(B.UNPACK_ROW_LENGTH,An),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,dt),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Jn),B.pixelStorei(B.UNPACK_SKIP_ROWS,hi),B.pixelStorei(B.UNPACK_SKIP_IMAGES,ps),Le===0&&$.generateMipmaps&&B.generateMipmap(He),ye.unbindTexture()},this.initRenderTarget=function(L){T.get(L).__webglFramebuffer===void 0&&V.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?V.setTextureCube(L,0):L.isData3DTexture?V.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?V.setTexture2DArray(L,0):V.setTexture2D(L,0),ye.unbindTexture()},this.resetState=function(){E=0,R=0,I=null,ye.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};var Cc={pinkGold:{id:"pinkGold",name:"\u7EEF\u6A31\u6D41\u91D1",swatch:"linear-gradient(135deg, #ffd89b 0%, #f79ac0 50%, #8ec5fc 100%)",accent:"#f9b8cf",accentSoft:"rgba(249, 184, 207, 0.24)",palette:[[2.38,1.08,1.56],[2.65,1.92,1.12],[1.18,1.88,2.75],[2.68,1.48,2.12],[3.05,2.86,3.05]],ageColor:[3.65,2.65,1.58],starBody:[3.85,2.25,1.05],starCore:[10,9.2,6.2],skyBase:[.005,.004,.01],skyGlow:[.014,.008,.02],floorHaze:[.02,.011,.026],auroraA:[.12,.5,.72],auroraB:[.58,.18,.58],nebulaA:[.78,.22,.56],nebulaB:[.78,.5,.18],ribbonColor:[2.85,2.2,2.55],textColor:"#fdeef4",textShadow:"0 1px 2px #000, 0 0 6px #f7bfd6, 0 0 18px #e48bb0",sparkColors:[[3.9,3,1.5],[3.8,2,3],[2.1,3.4,4.1]]},classicEmerald:{id:"classicEmerald",name:"\u7ECF\u5178\u7EFF\u91D1",swatch:"linear-gradient(135deg, #ffd866 0%, #34e0a1 35%, #48a8ff 70%, #cf7bff 100%)",accent:"#f8d47b",accentSoft:"rgba(248, 212, 123, 0.24)",palette:[[3.45,2.25,.38],[.28,2.85,1.72],[.35,1.85,3.65],[2.55,.62,3.35],[3.55,3.35,3.15]],ageColor:[3.85,2.92,1.12],starBody:[3.65,2.35,.72],starCore:[9.8,8.9,6.5],skyBase:[.003,.006,.011],skyGlow:[.01,.018,.038],floorHaze:[.022,.032,.056],auroraA:[.08,.55,.48],auroraB:[.34,.24,.78],nebulaA:[.16,.46,.72],nebulaB:[.62,.34,.16],ribbonColor:[2.95,2.48,1.48],textColor:"#fdf2d6",textShadow:"0 1px 2px #000, 0 0 6px #f6d37b, 0 0 18px #d78a35",sparkColors:[[4.3,2.9,.7],[.8,2.6,4.5],[.7,3.9,2.4],[3.6,1.3,4.4]]},auroraIce:{id:"auroraIce",name:"\u661F\u6CB3\u51B0\u84DD",swatch:"linear-gradient(135deg, #b8f6ff 0%, #5e9bff 100%)",accent:"#9eeeff",accentSoft:"rgba(158, 238, 255, 0.24)",palette:[[.38,1.38,3.25],[.45,2.35,3.55],[.42,2.85,2.25],[3.35,2.28,.62],[2.95,3.22,3.55]],ageColor:[2.75,3.65,4.05],starBody:[1.95,3.05,3.95],starCore:[9,9.8,10.6],skyBase:[.003,.006,.012],skyGlow:[.006,.014,.024],floorHaze:[.009,.024,.04],auroraA:[.06,.64,.82],auroraB:[.18,.36,.86],nebulaA:[.14,.5,.84],nebulaB:[.12,.68,.62],ribbonColor:[1.92,2.95,3.45],textColor:"#e6f7ff",textShadow:"0 1px 2px #000, 0 0 6px #9ae8ff, 0 0 18px #58a6ff",sparkColors:[[1.9,3.5,4.2],[1.6,3.9,3.2],[3.9,4.2,4.5]]},violetNebula:{id:"violetNebula",name:"\u7D2B\u971E\u661F\u68A6",swatch:"linear-gradient(135deg, #c9a0ff 0%, #ff7ec9 60%, #ffd48e 100%)",accent:"#dbb6ff",accentSoft:"rgba(219, 182, 255, 0.24)",palette:[[1.42,.82,2.35],[2.05,1.24,2.72],[2.55,1.22,2.38],[2.65,2.02,1.55],[3.15,2.86,3.45]],ageColor:[3.65,2.25,3.05],starBody:[3.15,2.25,3.75],starCore:[9.6,9,10.4],skyBase:[.006,.004,.012],skyGlow:[.015,.007,.024],floorHaze:[.024,.011,.036],auroraA:[.6,.18,.84],auroraB:[.8,.2,.58],nebulaA:[.54,.18,.82],nebulaB:[.82,.26,.62],ribbonColor:[2.68,2.02,3.25],textColor:"#f4eaff",textShadow:"0 1px 2px #000, 0 0 6px #d6a4ff, 0 0 18px #a15eff",sparkColors:[[3.4,2.2,4.2],[3.9,2,3.4],[4.1,3.5,2.2]]}};var $a={low:{id:"low",label:"\u6D41\u7545",scaleDesktop:.16,scaleMobile:.12,maxDpr:1,maxDim:1280,sizeBoost:1.24},medium:{id:"medium",label:"\u6807\u51C6",scaleDesktop:.3,scaleMobile:.2,maxDpr:1.25,maxDim:1600,sizeBoost:1.14},high:{id:"high",label:"\u7CBE\u7EC6",scaleDesktop:.56,scaleMobile:.35,maxDpr:1.5,maxDim:1920,sizeBoost:1.04}};var Qe=Math.PI*2;var Br=512,ju=["M -30 -42 C -13 -62 31 -57 28 -31 C 27 -15 12 -7 -7 -5 C 15 -8 37 1 35 24 C 32 53 -9 60 -33 41","M -34 -32 C -26 -58 27 -62 33 -33 C 39 -10 -3 9 -31 48 Q -2 43 34 48","M -21 -25 Q -4 -34 8 -52 Q 3 -3 4 47"];var Am={0:[[[0,.5],[.28,.42],[.36,0],[.28,-.42],[0,-.5],[-.28,-.42],[-.36,0],[-.28,.42],[0,.5]]],1:[[[-.26,.25],[.05,.5],[.05,-.5]],[[-.22,-.5],[.28,-.5]]],2:[[[-.3,.28],[-.15,.48],[.15,.5],[.32,.3],[.26,.05],[-.32,-.5],[.34,-.5]]],3:[[[-.28,.34],[-.05,.5],[.22,.44],[.32,.22],[.16,.02],[-.08,.02],[.2,-.04],[.34,-.26],[.2,-.48],[-.08,-.5],[-.32,-.34]]],4:[[[.18,-.5],[.18,.5],[-.34,-.14],[.36,-.14]]],5:[[[.3,.5],[-.24,.5],[-.28,.06],[.08,.1],[.32,-.08],[.3,-.34],[.08,-.5],[-.26,-.44]]],6:[[[.24,.42],[.02,.5],[-.24,.32],[-.34,-.06],[-.24,-.42],[.02,-.5],[.28,-.38],[.32,-.1],[.1,.08],[-.22,.04],[-.33,-.1]]],7:[[[-.32,.5],[.34,.5],[.02,-.05],[-.12,-.5]]],8:[[[0,.03],[.24,.14],[.28,.34],[.14,.49],[-.14,.49],[-.28,.34],[-.24,.14],[0,.03]],[[0,.03],[.28,-.1],[.34,-.32],[.18,-.5],[-.18,-.5],[-.34,-.32],[-.28,-.1],[0,.03]]],9:[[[.33,.1],[.22,-.04],[-.1,-.08],[-.32,.1],[-.28,.38],[-.02,.5],[.24,.42],[.34,.06],[.24,-.32],[-.02,-.5],[-.24,-.42]]]},Os=(s,e,t)=>Math.max(e,Math.min(t,s)),pn=s=>{let e=Os(s,0,1);return e*e*(3-2*e)};function Xy(s){return String(s??"").replace(/\D+/g,"").slice(0,4)}function jy(){let s=new Float32Array(Br*ju.length*4),e=document.createElementNS("http://www.w3.org/2000/svg","path");ju.forEach((n,i)=>{e.setAttribute("d",n);let r=e.getTotalLength();for(let a=0;a<Br;a++){let o=e.getPointAtLength(r*a/(Br-1)),l=(i*Br+a)*4;s[l]=o.x*.01,s[l+1]=-o.y*.01}});let t=new mi(s,Br,ju.length,sn,nn);return t.needsUpdate=!0,t}var Bs=class{constructor(e=2026){this.s=e|0||1}rand(){let e=this.s;return e^=e<<13,e^=e>>>17,e^=e<<5,this.s=e,(e>>>0)/4294967296}between(e,t){return e+(t-e)*this.rand()}int(e){return Math.floor(this.rand()*e)}normal(e=0,t=1){let n=Math.max(1e-7,this.rand()),i=this.rand();return e+t*Math.sqrt(-2*Math.log(n))*Math.cos(Qe*i)}pick(e,t){if(!t)return e[this.int(e.length)];let n=this.rand();for(let i=0;i<e.length;i++)if(n-=t[i],n<=0)return e[i];return e[e.length-1]}};var Ku=.18,Rm=9.51,Jt=4.84,Ky=4.57;function Fn(s){let e=Os(Math.abs(s-Jt)/Ky,0,1),t=e*e*(3-2*e),n=Math.sin(e*Math.PI)*.6;return .43+2.96*t+n}function Yy(s,e={}){let{baseY:t=1.66,zCenter:n=2.05,digitH:i=1.88,digitW:r=.98,gap:a=.24}=e,o=Array.from(s).filter(d=>Am[d]);if(!o.length)return{segments:[],totalLen:0,centers:[{x:0,topY:t+i*.6,z:n}],zCenter:n};let l=o.length,c=l*r+(l-1)*a,h=[],u=[],f=0;return o.forEach((d,p)=>{let b=-c/2+r/2+p*(r+a);u.push({x:b,topY:t+i*.56,z:n});for(let g of Am[d])for(let m=0;m<g.length-1;m++){let[x,v]=g[m],[y,w]=g[m+1],A=b+x*r,M=t+v*i,_=b+y*r,S=t+w*i,P=Math.hypot(_-A,S-M);P>1e-4&&(f+=P,h.push({x0:A,y0:M,x1:_,y1:S,acc:f}))}}),{segments:h,totalLen:f,centers:u,zCenter:n}}var Jy=`
uniform float u_time;
uniform float u_pixelScale;
uniform float u_sizeBoost;
uniform float u_scatter;
uniform float u_scatterTwist;
uniform float u_countdown;
uniform float u_countdownRestore;
uniform float u_yearProgress;
uniform bool u_treeVisible;
uniform highp sampler2D u_digits;
uniform float u_intro;
uniform vec3 u_palette[5];
uniform vec3 u_ageColor;
uniform vec3 u_starBody;
uniform vec3 u_starCore;
uniform vec3 u_skyAtmo;
uniform vec3 u_pulseOrigin;
uniform float u_pulseAge;
uniform float u_pulseStrength;

attribute vec3 aScatterPos;
attribute vec3 aColorSpec; // x: \u4E3B\u8272\u8C03\u7D22\u5F15(0..4), y: \u4EAE\u5EA6\u589E\u76CA, z: \u8F85\u52A9\u8272\u6DF7\u5408\u6743\u91CD
attribute float aSize;
attribute float aPhase;
attribute float aKind;
attribute float aSpeed;

out vec3 v_color;
out float v_phase;
out float v_speed;
out float v_rippleBoost;
flat out int v_kind;

vec2 rot2(vec2 v, float a) {
  float c = cos(a);
  float s = sin(a);
  return mat2(c, -s, s, c) * v;
}

vec3 resolveRoleColor(float role, float secondaryBlend) {
  int idx = int(clamp(floor(role + 0.5), 0.0, 4.0));
  vec3 c0 = u_palette[0];
  vec3 base = c0;
  if (idx == 1) base = u_palette[1];
  else if (idx == 2) base = u_palette[2];
  else if (idx == 3) base = u_palette[3];
  else if (idx == 4) base = u_palette[4];

  vec3 highlight = mix(u_palette[4], vec3(1.0, 0.96, 0.98), 0.28);
  return mix(base, highlight, secondaryBlend * 0.22);
}

void main() {
  int kind = int(aKind + 0.5);
  bool treeBody = kind == 1 || kind == 2 || kind == 3 || kind == 8 || kind == 11
    || kind == 15 || kind == 16 || kind == 17 || kind == 18 || kind == 19
    || (kind == 10 && position.y >= 0.35);
  if (!u_treeVisible && (treeBody || kind == 6)) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }
  vec3 pTree = position;

  // 1. \u82B1\u6811\u4E0E\u661F\u76D8\u5E95\u5EA7\u65CB\u8F6C\u52A8\u6001\uFF08Y-up\uFF09
  if (kind == 5 || kind == 12) {
    pTree.y = mod(position.y - u_time * aSpeed + 38.0, 29.0) - 4.0;
    pTree.x += sin(u_time * 0.39 + aPhase) * 0.85;
    pTree.z += cos(u_time * 0.28 + aPhase * 0.81) * 0.48;
  } else if (kind == 15) {
    // 2026/2027 \u5E74\u4EFD\u59CB\u7EC8\u6CBF Y \u8F74\u6B63\u5BF9\u76F8\u673A\u5C4F\u5E55\u524D\u65B9\uFF0C\u65CB\u8F6C\u4EFB\u610F\u89C6\u89D2\u90FD\u4E0D\u4F1A\u53CD\u5B57
    vec3 camRight = vec3(modelViewMatrix[0][0], 0.0, modelViewMatrix[2][0]);
    float rLen = length(camRight);
    camRight = rLen > 1e-4 ? camRight / rLen : vec3(-1.0, 0.0, 0.0);
    vec3 camFront = vec3(modelViewMatrix[0][2], 0.0, modelViewMatrix[2][2]);
    float fLen = length(camFront);
    camFront = fLen > 1e-4 ? camFront / fLen : vec3(0.0, 0.0, -1.0);
    pTree = vec3(0.0, position.y, 0.0) + camRight * position.x + camFront * position.z;
  } else if (kind == 1 || kind == 2 || kind == 3 || kind == 7 || kind == 8 || kind == 10 || kind == 11 || kind == 16 || kind == 17 || kind == 18 || kind == 19) {
    float spin = u_time * ((pTree.y < 0.35) ? 0.016 : 0.022);
    pTree.xz = rot2(pTree.xz, spin);
    if (kind == 16) {
      // \u6C99\u6F0F\u8170\u90E8\u5411\u4E0B\u503E\u6CFB\u7684\u7480\u74A8\u91D1\u6C99\u7EC6\u6D41
      float fall = fract(u_time * 0.56 + aPhase * 0.159);
      pTree.y = mix(5.44, 2.80, fall);
      float waistDist = abs(pTree.y - 4.84) / 2.75;
      float pinch = 0.22 + 0.78 * smoothstep(0.0, 0.22, waistDist);
      float splashT = max(0.0, (fall - 0.86) / 0.14);
      float splash = 1.0 + 1.55 * splashT * splashT;
      pTree.xz *= pinch * splash;
      pTree.x += sin(u_time * 4.5 + aPhase * 3.0) * 0.018;
      pTree.z += cos(u_time * 3.9 + aPhase * 2.4) * 0.018;
    } else if (kind == 1 || kind == 2) {
      float breeze = 0.022 * clamp((pTree.y - 3.2) / 5.5, 0.0, 1.0);
      pTree.xz += breeze * vec2(sin(u_time * 1.1 + aPhase), cos(u_time * 0.95 + aPhase));
    } else if (kind != 17) {
      float taper = clamp((9.51 - pTree.y) / 2.9, 0.0, 1.0);
      pTree.xz += 0.005 * taper * vec2(sin(u_time * 1.2 + aPhase), cos(u_time * 1.1 + aPhase));
    }
  } else if (kind == 0 || kind == 13 || kind == 14) {
    pTree.xz = rot2(pTree.xz, u_time * 0.010);
    if (kind == 14) {
      pTree.y += 0.13 * sin(u_time * aSpeed + aPhase);
      pTree.xz += 0.18 * vec2(sin(u_time * 0.19 + aPhase), cos(u_time * 0.17 + aPhase));
    }
  }

  // 2. \u5149\u7F8A\u7684\u661F\u5C18\u5148\u805A\u5728\u6C99\u6F0F\u7EC6\u9888\uFF0C\u518D\u6CBF\u4E0A\u4E0B\u4E24\u4FA7\u7684\u73BB\u7483\u5C55\u5F00\u3002
  float introFade = 1.0;
  float introLead = 0.0;
  float introScale = 1.0;

  if (u_intro < 0.999) {
    if (u_intro <= 0.001 && kind != 4) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      gl_PointSize = 0.0;
      return;
    }
    if (kind == 4 || kind == 5 || kind == 12) {
      introFade = smoothstep(0.0, 0.22, u_intro);
    } else if (kind == 0 || kind == 6 || kind == 7 || kind == 13 || kind == 14 || kind == 17) {
      float floorP = smoothstep(0.0, 0.34, u_intro);
      if (floorP <= 0.001) {
        gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        gl_PointSize = 0.0;
        return;
      }
      pTree.xz = rot2(pTree.xz * mix(0.08, 1.0, floorP), (1.0 - floorP) * 2.1);
      introFade = floorP;
      introScale = mix(0.45, 1.0, floorP);
    } else {
      float yRef = (kind == 16) ? pTree.y : position.y;
      float h = clamp(abs(yRef - ${Jt}) / 4.67, 0.0, 1.0);
      float front = mix(-0.06, 1.06, smoothstep(0.125, 0.82, u_intro));
      float appear = smoothstep(h - 0.06, h + 0.05, front);
      if (appear <= 0.001) {
        gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        gl_PointSize = 0.0;
        return;
      }
      float leadEnv = 1.0 - smoothstep(0.82, 0.96, u_intro);
      if (kind == 15) {
        pTree.y += sign(${Jt} - pTree.y) * (1.0 - appear) * 0.32;
        introFade = appear;
        introScale = mix(0.38, 1.0, appear);
        float numLeadMask = (aColorSpec.x >= 3.0 && u_yearProgress >= 0.0)
          ? clamp(u_yearProgress * 2.0 + 0.08, 0.08, 1.0)
          : 1.0;
        introLead = sin(appear * 3.14159265) * 0.95 * numLeadMask * leadEnv;
      } else {
        pTree.xz = rot2(pTree.xz * mix(0.58, 1.0, appear), (1.0 - appear) * 1.9);
        pTree.y = mix(${Jt}, pTree.y, .80 + .20 * appear);
        introFade = appear;
        introScale = mix(0.35, 1.0, appear);
        introLead = sin(appear * 3.14159265) * 1.35 * leadEnv;
      }
    }
  }

  // \u4EC5\u86CB\u7CD5\u4F53\u7C92\u5B50\u91CD\u7EC4\u3002\u5012\u8BA1\u65F6\u6570\u5B57\u968F\u76F8\u673A\u671D\u5411\u6392\u5217\uFF0C\u4FDD\u7559\u8584\u8584\u4E00\u5C42\u666F\u6DF1\u3002
  float digitAmount = 0.0;
  float sparkle = 0.0;
  if (u_countdown >= 0.0 && treeBody) {
    float phase = min(u_countdown, 2.999);
    int digit = int(phase);
    float seed = fract(aPhase * 19.431 + aSpeed * 0.391);
    int sampleId = int(seed * ${Br}.0);
    sparkle = fract(aPhase * 37.127 + aSpeed * 5.391);
    float delay = 0.12 * sparkle;
    float fly = smoothstep(delay, delay + 0.56, fract(phase));
    vec2 stroke = texelFetch(u_digits, ivec2(sampleId, digit), 0).rg;
    if (digit > 0) {
      vec2 previous = texelFetch(u_digits, ivec2(sampleId, digit - 1), 0).rg;
      stroke = mix(previous, stroke, fly);
    }

    float aspect = projectionMatrix[1][1] / projectionMatrix[0][0];
    float scale = mix(5.55, 6.9, smoothstep(0.5, 1.3, aspect));
    float spreadRadius = 0.069 * sqrt(fract(aPhase * 77.75 + aSpeed * 56.33));
    vec2 spread = vec2(cos(aPhase * 12.4), sin(aPhase * 12.4)) * spreadRadius;
    vec3 target = vec3((stroke + spread) * scale, (seed - 0.5) * 0.7);
    target += vec3(cos(aPhase), sin(aPhase * 2.7), sin(aPhase * 1.8)) * sin(fly * 3.14159265) * 0.48;
    vec3 digitPos = vec3(0.0, 5.43, 0.0) + transpose(mat3(modelViewMatrix)) * target;
    digitAmount = (digit == 0 ? fly : 1.0) * (1.0 - u_countdownRestore);
    pTree = mix(pTree, digitPos, digitAmount);
  }

  // 3. \u86CB\u7CD5 <-> \u661F\u4E91 \u5E73\u6ED1\u53D8\u5F62
  vec3 p = pTree;
  float morph = 0.0;
  if (u_scatter > 0.001) {
    morph = smoothstep(0.0, 1.0, u_scatter);
    if (kind != 4 && kind != 5 && kind != 12) {
      float scatterHash = fract(aPhase * 13.719 + float(kind) * 0.173);
      if (scatterHash > 0.36) {
        float keepFade = 1.0 - smoothstep(0.02, 0.26, morph);
        if (keepFade <= 0.001) {
          gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
          gl_PointSize = 0.0;
          return;
        }
        introFade *= keepFade;
        introScale *= mix(0.25, 1.0, keepFade);
      }
      introFade *= mix(1.0, 0.54, morph);
      introScale *= mix(1.0, 0.82, morph);
    }
    vec3 pScatter = aScatterPos;
    if (kind != 4 && kind != 5 && kind != 12) {
      float sSpin = u_time * 0.025 + aSpeed * 0.02;
      pScatter.xz = rot2(pScatter.xz, sSpin);
      pScatter.y += 0.18 * sin(u_time * 0.7 + aPhase);
    } else if (kind == 5 || kind == 12) {
      pScatter.y = pTree.y;
      pScatter.xz = pTree.xz;
    }
    p = mix(pTree, pScatter, morph);
    if (kind != 4 && kind != 5 && kind != 12) {
      float swirl = sin(morph * 3.14159265) * u_scatterTwist;
      float radialAtten = clamp(length(p.xz) * 0.16, 0.15, 1.45);
      p.xz = rot2(p.xz, swirl * radialAtten);
    }
  }

  // 4. \u70B9\u51FB / \u634F\u5408\u89E6\u53D1\u7684 3D \u661F\u5149\u8109\u51B2\u6CE2\u7EB9
  v_rippleBoost = introLead;
  if (u_pulseStrength > 0.001 && kind != 4 && kind != 5 && kind != 12) {
    vec3 diff = p - u_pulseOrigin;
    float dist = length(diff);
    float waveRadius = u_pulseAge * 13.0;
    float bandArg = (dist - waveRadius) * 0.72;
    float band = exp(-bandArg * bandArg);
    float env = exp(-u_pulseAge * 1.45) * u_pulseStrength;
    float wave = band * env;
    vec3 pushDir = dist > 0.001 ? diff / dist : vec3(0.0, 1.0, 0.0);
    p += pushDir * wave * 0.36;
    v_rippleBoost += wave * 1.55;
  }

  // 4b. \u86CB\u7CD5\u8FB9\u7F18\u6D41\u5149\u8109\u51B2
  if ((kind == 1 || kind == 2) && u_intro > 0.85 && morph < 0.85) {
    float hNorm = clamp((pTree.y - 0.36) / 5.7, 0.0, 1.0);
    float c1 = fract(u_time * 0.16);
    float d1 = hNorm - c1;
    if (d1 > 0.5) d1 -= 1.0; else if (d1 < -0.5) d1 += 1.0;
    float w1Arg = d1 * (d1 > 0.0 ? 22.0 : 10.0);
    float w1 = exp(-w1Arg * w1Arg);
    float cometBoost = w1 * smoothstep(0.85, 1.0, u_intro) * (1.0 - smoothstep(0.15, 0.85, morph));
    v_rippleBoost += cometBoost * (kind == 2 ? 0.72 : 0.42);
  }

  vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
  vec4 clip = projectionMatrix * mvPos;
  gl_Position = clip;

  bool useYearSweep = u_yearProgress >= 0.0;
  float yp = clamp(u_yearProgress, 0.0, 1.0);
  float yearActiveGlow = useYearSweep ? sin(yp * 3.14159265) : 0.0;
  float yearLit = 1.0;
  float yearEdge = 0.0;
  if (kind == 15 && useYearSweep) {
    if (aColorSpec.x < 3.0) {
      float hTop = clamp((position.y - 6.985) / 1.15, 0.0, 1.0);
      float drainLine = mix(1.08, -0.08, yp);
      yearLit = 1.0 - smoothstep(drainLine - 0.08, drainLine + 0.08, hTop);
      float dTop = (hTop - drainLine) * 11.0;
      yearEdge = exp(-dTop * dTop) * yearActiveGlow;
    } else {
      float hBot = clamp((position.y - 1.030) / 1.28, 0.0, 1.0);
      float fillLine = mix(-0.08, 1.08, yp);
      yearLit = 1.0 - smoothstep(fillLine - 0.08, fillLine + 0.08, hBot);
      float dBot = (hBot - fillLine) * 11.0;
      yearEdge = exp(-dBot * dBot) * yearActiveGlow;
    }
  }

  float sz = aSize * u_pixelScale * u_sizeBoost * introScale / max(clip.w, 0.1);
  if (kind == 6) sz *= 1.0 + 0.11 * sin(u_time * 3.4 + aPhase);
  else if (kind == 0) sz *= 1.22;
  else if (kind == 13) sz *= 1.12;
  else if (kind == 1) sz *= 0.82;
  else if (kind == 2) sz *= 0.85;
  else if (kind == 5) sz *= 1.25;
  else if (kind == 15) sz *= useYearSweep ? (mix(0.92, 1.34, yearLit) + 0.44 * yearEdge) : 1.15;
  else if (kind == 16) sz *= (1.00 + 0.12 * sin(u_time * 10.0 + aPhase)) * (1.0 + 0.34 * yearActiveGlow);
  else if (kind == 17) sz *= 1.08;
  else if (kind == 18) sz *= 0.86;
  else if (kind == 19) sz *= 0.88;

  if (v_rippleBoost > 0.01) sz *= 1.0 + min(0.55, v_rippleBoost * 0.30);

  float maxSize = (kind == 6) ? 96.0
    : ((kind == 12) ? 52.0
    : ((kind == 5) ? 16.0
    : ((kind == 13) ? 10.0
    : ((kind == 11 || kind == 10) ? 26.0
    : ((kind == 15) ? 18.0
    : ((kind == 4 || kind == 7) ? 9.0 : 12.0))))));
  gl_PointSize = clamp(sz, 1.5, maxSize);

  vec3 col;
  if (kind == 15) {
    // \u6C99\u6F0F\u4E0A\u4E0B\u53CC\u5E74\u4EFD\u6570\u5B57\uFF08\u9AD8\u5BF9\u6BD4\u540C\u6B65\u5207\u6362\uFF1A2026 \u7531\u4E0A\u81F3\u4E0B\u6E10\u6DE1\u4F46\u4FDD\u7559\u67D4\u548C\u8F6E\u5ED3 / 2027 \u540C\u6B65\u7531\u4E0B\u81F3\u4E0A\u70BD\u4EAE\uFF09
    if (aColorSpec.x < 3.0) {
      float topLight = useYearSweep ? (mix(0.20, 1.75, yearLit) + 1.15 * yearEdge) : 1.14;
      v_rippleBoost *= useYearSweep ? clamp(yearLit + yearEdge, 0.04, 1.0) : 1.0;
      vec3 topBase = mix(u_palette[2], vec3(3.6, 3.8, 4.2), 0.55);
      vec3 topScan = vec3(5.0, 4.5, 3.0) * yearEdge * 0.95;
      col = (topBase * topLight + topScan) * aColorSpec.y * introFade;
    } else {
      float botLight = useYearSweep ? (mix(0.14, 1.90, yearLit) + 1.35 * yearEdge) : 1.14;
      v_rippleBoost *= useYearSweep ? clamp(yearLit + yearEdge, 0.04, 1.0) : 1.0;
      vec3 rimGlow = mix(u_palette[4], vec3(3.8, 3.1, 1.6), 0.55);
      vec3 botBase = mix(u_ageColor * 0.95, rimGlow, aColorSpec.z * 0.42);
      vec3 botScan = vec3(5.4, 4.4, 1.9) * yearEdge * 1.10;
      col = (botBase * botLight + botScan) * aColorSpec.y * introFade;
    }
  } else if (kind == 16) {
    // \u6C99\u6F0F\u503E\u6CFB\u91D1\u6C99\u6D41\u5149\uFF08\u5207\u6362\u671F\u95F4\u80FD\u91CF\u66B4\u6DA8\uFF0C\u547C\u5E94\u4E0A\u4E0B\u5E74\u4EFD\u4F20\u5149\uFF09
    float fh = clamp(aColorSpec.x, 0.0, 1.0);
    float coreness = clamp(aColorSpec.z, 0.0, 1.0);
    vec3 goldSand = vec3(4.2, 3.3, 1.25);
    vec3 ivorySand = vec3(4.6, 4.2, 3.0);
    vec3 sandCol = mix(goldSand, ivorySand, coreness * 0.52 + fh * 0.18);
    float streamBoost = 1.0 + 0.95 * yearActiveGlow;
    col = sandCol * aColorSpec.y * introFade * streamBoost;
  } else if (kind == 17) {
    // \u5E95\u5EA7\u661F\u6CB3\u6D9F\u6F2A\u5149\u73AF\uFF08\u6DF1\u7A7A\u66DC\u77F3\u5E95 + \u9999\u69DF\u91D1\u523B\u7EBF\u4E0E\u661F\u73AF\uFF09
    vec3 astrolabeBase = vec3(0.16, 0.22, 0.26);
    vec3 astrolabeGold = mix(vec3(2.95, 2.32, 1.12), u_palette[0] * 0.72 + vec3(1.15, 1.05, 1.10), 0.30);
    col = mix(astrolabeBase, astrolabeGold, aColorSpec.z) * aColorSpec.y * introFade;
  } else if (kind == 18) {
    // \u4E0B\u8154\u91D1\u8272\u6C99\u4E18\u9897\u7C92\uFF08\u968F 2027 \u70B9\u4EAE\u540C\u6B65\u5145\u76C8\u6696\u91D1\u5149\u611F\uFF09
    vec3 duneBase = mix(vec3(3.15, 2.38, 0.96), vec3(3.85, 3.35, 2.15), aColorSpec.z);
    vec3 duneCol = mix(duneBase, u_palette[0] * 1.18, 0.22);
    float duneGain = useYearSweep ? mix(0.68, 1.35, yp) : 1.15;
    col = duneCol * aColorSpec.y * introFade * duneGain;
  } else if (kind == 19) {
    // \u6C99\u6F0F\u4E0A\u4E0B\u96D5\u82B1\u91D1\u5C5E\u7AEF\u76D6\u4E0E\u6676\u83B9\u9576\u8FB9
    vec3 capBase = mix(u_palette[0], vec3(3.45, 2.85, 1.65), 0.52);
    vec3 capRim = mix(u_palette[4], vec3(3.9, 3.65, 2.95), 0.45);
    col = mix(capBase, capRim, aColorSpec.z * 0.58) * aColorSpec.y * introFade * 1.18;
  } else if (kind == 11) {
    vec3 tierCol = resolveRoleColor(aColorSpec.x, 0.0);
    vec3 pearlCol = mix(vec3(3.15, 2.85, 2.95), tierCol * 1.15, 0.35);
    col = pearlCol * aColorSpec.y * introFade;
  } else {
    col = resolveRoleColor(aColorSpec.x, aColorSpec.z) * aColorSpec.y * introFade;
  }

  // \u5229\u7528 modelViewMatrix \u7B2C 2 \u5217 + \u7B2C 4 \u5217\u76F4\u63A5\u6C42\u8F74\u5FC3 clip.w\uFF0C\u907F\u514D\u989D\u5916\u77E9\u9635\u4E58\u6CD5
  vec4 axisClip = projectionMatrix * vec4(modelViewMatrix[3].xyz + modelViewMatrix[1].xyz * p.y, 1.0);
  float facing = clamp((axisClip.w - clip.w) / max(length(p.xz), 0.05), -1.0, 1.0);

  if (kind == 1 || kind == 2 || kind == 8) {
    col *= mix(0.54 + 0.46 * smoothstep(-0.65, 0.65, facing), 1.0, morph * 0.65);
  } else if (kind == 3 || kind == 11 || kind == 18 || kind == 19) {
    col *= mix(0.76 + 0.24 * smoothstep(-0.65, 0.65, facing), 1.0, morph * 0.65);
  }

  // \u5927\u6C14\u900F\u89C6\uFF1A\u8FDC\u7AEF\u7C92\u5B50\u7565\u6697\u5E76\u5411\u4E3B\u9898\u591C\u7A7A\u8272\u8C03\u878D\u5408
  if (kind != 4 && kind != 6 && kind != 16) {
    float depthNorm = clamp((clip.w - 8.0) / 28.0, 0.0, 1.0);
    float depthAtten = mix(1.12, 0.72, depthNorm);
    float luma = dot(col, vec3(0.299, 0.587, 0.114));
    vec3 atmoTint = vec3(luma) * 0.82 + u_skyAtmo * 14.0;
    col = mix(col, atmoTint, depthNorm * 0.10) * depthAtten;
  }

  // \u4FDD\u7559\u6F0F\u6597\u811A\u4E0B\u5185\u5708\u5149\u7EB9\uFF0C\u7531\u5185\u800C\u5916\u4EAE\u5EA6\u9010\u5C42\u9012\u51CF\uFF08\u53C2\u8003 003-\u5723\u8BDE\u6811\uFF09
  if (kind == 0 || kind == 13 || kind == 14 || kind == 7 || kind == 17 || (kind == 10 && position.y < 0.35)) {
    float dist = length(position.xz);
    float radialTier = mix(1.62, 0.44, smoothstep(3.2, 15.8, dist));
    float rippleBand = 0.86 + 0.14 * cos(dist * 2.15);
    float outer = smoothstep(6.5, 13.0, dist);
    float foreground = smoothstep(0.35, 1.0, -clip.y / max(clip.w, 0.1));
    float fgDim = 1.0 - outer * (0.18 + 0.12 * foreground);
    col *= mix(radialTier * rippleBand * fgDim, 1.0, morph);
  }
  float digitLight = digitAmount * (1.0 - morph);
  if (digitLight > 0.0) {
    float glint = pow(max(1e-4, sparkle), 8.0);
    vec3 ageNorm = u_ageColor / max(max(u_ageColor.r, max(u_ageColor.g, u_ageColor.b)), 0.001);
    vec3 topNorm = u_palette[4] / max(max(u_palette[4].r, max(u_palette[4].g, u_palette[4].b)), 0.001);
    vec3 roleRaw = resolveRoleColor(aColorSpec.x, 0.0);
    vec3 roleNorm = roleRaw / max(max(roleRaw.r, max(roleRaw.g, roleRaw.b)), 0.001);
    vec3 digitTint = mix(mix(ageNorm, roleNorm, 0.38), mix(topNorm, vec3(1.0), 0.25), 0.26 + 0.48 * glint);
    col = mix(col, digitTint * (0.22 + 3.1 * glint), digitLight);
    float digitSize = mix(2.25, 6.7, glint) * clamp(u_pixelScale / 850.0, 0.92, 1.40);
    gl_PointSize = mix(gl_PointSize, digitSize, digitLight);
    v_rippleBoost *= 1.0 - digitLight;
  }
  v_color = col;
  v_phase = aPhase;
  v_speed = aSpeed;
  v_kind = digitLight > 0.5 ? 1 : kind;
}
`,$y=`
uniform float u_time;
uniform float u_densityNormalizer;
uniform vec3 u_starCore;

in vec3 v_color;
in float v_phase;
in float v_speed;
in float v_rippleBoost;
flat in int v_kind;

out vec4 fragColor;

void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float rr = dot(p, p);
  if (rr > 1.0) discard;

  float glow = 0.0;
  float gain = 0.46;
  float pulse = 0.86 + 0.14 * sin(u_time * (1.5 + v_speed) + v_phase * 7.2);

  // \u9AD8\u5360\u6BD4\u5706\u70B9\u7C92\u5B50\u7684\u5FEB\u901F\u5408\u5E76\u8DEF\u5F84
  if (v_kind <= 3 || v_kind == 8 || v_kind == 13 || v_kind == 14 || v_kind == 15 || v_kind == 17 || v_kind == 18 || v_kind == 19) {
    float expK = (v_kind == 2 || v_kind == 15 || v_kind == 18 || v_kind == 19) ? 19.5 : ((v_kind == 0 || v_kind == 1 || v_kind == 3) ? 17.5 : 13.0);
    float haloK = (v_kind == 15) ? 0.068 : ((v_kind == 8) ? 0.045 : ((v_kind == 1 || v_kind == 19) ? 0.044 : 0.022));
    glow = 0.92 * exp(-rr * expK) + haloK * exp(-rr * 2.8);
    if (v_kind == 0) gain = 0.54;
    else if (v_kind == 1) gain = 0.56;
    else if (v_kind == 2) gain = 0.68;
    else if (v_kind == 3) gain = 0.54;
    else if (v_kind == 8) gain = 0.33;
    else if (v_kind == 13) gain = 0.72;
    else if (v_kind == 14) gain = 0.78;
    else if (v_kind == 15) gain = 0.64;
    else if (v_kind == 17) gain = 0.45;
    else if (v_kind == 18) gain = 0.82;
    else if (v_kind == 19) gain = 0.88;
  } else if (v_kind == 4) {
    glow = 0.90 * exp(-rr * 12.0) + 0.018 * exp(-rr * 3.0);
    pulse = 0.70 + 0.30 * pow(max(1e-4, 0.5 + 0.5 * sin(u_time * 2.3 + v_phase * 6.8)), 3.0);
    gain = 1.05;
  } else if (v_kind == 5) {
    float a = v_phase * 1.9;
    vec2 q = mat2(cos(a), -sin(a), sin(a), cos(a)) * p;
    float diamond = 1.0 - smoothstep(0.32, 0.63, abs(q.x) + 0.80 * abs(q.y));
    float shape = fract(v_phase * 3.34) > 0.82 ? diamond : exp(-rr * 9.0);
    glow = 0.60 * exp(-rr * 10.0) + 0.18 * shape;
    gain = 0.58;
  } else if (v_kind == 7 || v_kind == 10) {
    float sharp = (v_kind == 10) ? 30.0 : 24.0;
    float crossRay = exp(-abs(p.x) * sharp) * exp(-abs(p.y) * 2.6)
                   + exp(-abs(p.y) * sharp) * exp(-abs(p.x) * 2.6);
    glow = 1.05 * exp(-rr * (v_kind == 10 ? 35.0 : 25.0)) + (v_kind == 10 ? 0.20 : 0.075) * crossRay;
    if (v_kind == 10) {
      pulse = 0.35 + 0.65 * pow(max(1e-4, 0.5 + 0.5 * sin(u_time * (1.4 + v_speed) + v_phase)), 5.0);
      gain = 1.12;
    } else {
      gain = 0.88;
    }
  } else if (v_kind == 11) {
    // \u5976\u6CB9\u73CD\u73E0\u7403\u88C5\u9970\uFF1A\u67D4\u548C\u7403\u9762 + \u4E2D\u5FC3\u9AD8\u4EAE\u73E0\u5149
    glow = 0.78 * exp(-rr * 5.8) + 0.22 * exp(-rr * 18.0);
    pulse = 0.88 + 0.12 * sin(u_time * (1.1 + v_speed) + v_phase);
    gain = 0.76;
  } else if (v_kind == 12) {
    glow = 0.25 * (1.0 - smoothstep(0.55, 1.0, sqrt(rr))) + 0.18 * exp(-rr * 3.0);
    pulse = 0.95 + 0.05 * sin(u_time * 1.3 + v_phase);
    gain = 0.45;
  } else if (v_kind == 16) {
    glow = 0.88 * exp(-rr * 9.5) + 0.08 * exp(-rr * 2.8);
    pulse = 0.84 + 0.16 * sin(u_time * 11.0 + v_phase * 5.1);
    gain = 0.88;
  } else {
    glow = 0.95 * exp(-rr * 7.0) + 0.025 * exp(-rr * 2.0);
    pulse = 0.95 + 0.05 * sin(u_time * 1.3 + v_phase);
    gain = 0.75;
  }

  vec3 emission = v_color * glow;
  if (v_kind == 11) {
    emission += vec3(1.0, 0.96, 0.98) * 0.58 * exp(-rr * 34.0);
  }
  if (v_rippleBoost > 0.01) {
    emission += (u_starCore * 0.12 + v_color * 0.72) * glow * v_rippleBoost;
  }

  float normalization = (v_kind == 6) ? 1.0 : u_densityNormalizer;
  vec3 outCol = emission * pulse * gain * normalization;
  if (any(isnan(outCol)) || any(isinf(outCol))) outCol = vec3(0.0);
  fragColor = vec4(clamp(outCol, vec3(0.0), vec3(24.0)), 1.0);
}
`,Za=[[0,1],[.27038122,.37214782],[.95105652,.30901699],[.43748599,-.14214782],[.58778525,-.80901699],[0,-.46],[-.58778525,-.80901699],[-.43748599,-.14214782],[-.95105652,.30901699],[-.27038122,.37214782]],Im=5.1,Pc=2.15,Yu=.83,Dm=224,Cm=`
uniform float u_time;
uniform float u_pixelScale;
uniform float u_scatter;
uniform float u_intro;
uniform float u_countdownVisibility;

out float v_flash;
out float v_morph;

void main() {
  float morph = smoothstep(0.0, 1.0, u_scatter);
  vec3 p = mix(position, vec3(0.0, ${Im}, 0.0), morph);

  float starP = smoothstep(0.70, 0.92, u_intro) * u_countdownVisibility;
  v_flash = starP;
  v_morph = morph;
  if (starP <= 0.001) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }

  float pop = starP * (1.0 + 0.34 * sin(starP * 3.14159265));
  vec4 clip = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  gl_Position = clip;
  float szScale = mix(1.18, 1.62, morph);
  float sz = szScale * ${Pc} * u_pixelScale * pop / max(clip.w, 0.1);
  gl_PointSize = clamp(sz, 2.0, ${Dm}.0);
}
`,Pm=`
uniform float u_time;
uniform vec3 u_starBody;
uniform vec3 u_starCore;
uniform bool u_depthOnly;

in float v_flash;
in float v_morph;
out vec4 fragColor;

float star5_sdf(vec2 p) {
  const vec2 v[10] = vec2[10](
    ${Za.map(([s,e])=>`vec2(${s.toFixed(8)}, ${e.toFixed(8)})`).join(`,
    `)}
  );
  p /= ${Yu};
  float d2 = 100.0;
  bool inside = false;
  for (int i = 0; i < 10; ++i) {
    vec2 a = v[i];
    vec2 b = v[(i + 1) % 10];
    vec2 e = b - a;
    vec2 w = p - a;
    vec2 nearest = w - e * clamp(dot(w, e) / dot(e, e), 0.0, 1.0);
    d2 = min(d2, dot(nearest, nearest));
    if ((a.y > p.y) != (b.y > p.y)) {
      float crossingX = a.x + (p.y - a.y) * (b.x - a.x) / (b.y - a.y);
      if (p.x < crossingX) inside = !inside;
    }
  }
  return ${Yu} * sqrt(d2) * (inside ? -1.0 : 1.0);
}

void main() {
  if (v_flash <= 0.001) discard;
  vec2 pointCoord = gl_PointCoord * 2.0 - 1.0;
  vec2 p = vec2(pointCoord.x, -pointCoord.y) * ${Pc};
  float sd = star5_sdf(p) - 0.006;
  if (u_depthOnly) {
    if (sd > 0.0) discard;
    fragColor = vec4(0.0);
    return;
  }
  discard;

  float r = length(p);
  float ang = atan(p.y, p.x);
  float raysPrimary = pow(max(1e-4, abs(cos((ang - u_time * 0.12) * 2.0))), 18.0) * exp(-r * 1.45);
  float raysSecondary = pow(max(1e-4, abs(cos((ang + u_time * 0.08 + 0.785398) * 2.0))), 26.0) * exp(-r * 1.95) * 0.58;
  float flare = exp(-abs(p.y) * 22.0) * exp(-abs(p.x) * 1.35) * (0.28 + 0.06 * sin(u_time * 2.3));
  float edgeFade = (1.0 - smoothstep(1.60, 2.10, r)) * (1.0 - smoothstep(1.70, 2.10, abs(p.x)));

  float aa = max(fwidth(sd), 0.006);
  float coverage = 1.0 - smoothstep(-aa, aa, sd);
  float center = exp(-dot(p, p) * 6.0);
  vec3 starBodyCol = mix(u_starBody, u_starCore, center) * coverage * v_morph;
  vec3 cakeHaloCol = vec3(1.85, 0.72, 0.14) * exp(-dot(p, p) * 1.4) * 0.16 * edgeFade * (1.0 - v_morph);
  vec3 body = starBodyCol + cakeHaloCol;

  float halo = exp(-max(sd, 0.0) * 7.0) * (1.0 - coverage) * 0.28;
  vec3 glow = (u_starBody * 0.30 + vec3(0.10)) * halo;
  glow += (u_starCore * 0.09) * exp(-dot(p, p) * 2.6);
  glow += (u_starBody * 0.22 + u_starCore * 0.07) * (raysPrimary + raysSecondary);
  glow += (u_starCore * 0.12 + u_starBody * 0.18) * flare;
  glow *= edgeFade * v_morph;
  float flicker = mix(0.88 + 0.12 * sin(u_time * 9.3), 0.96 + 0.04 * sin(u_time * 1.7), v_morph);
  float scatterDim = 1.0 - smoothstep(0.04, 0.36, v_morph);
  if (scatterDim <= 0.002) discard;
  fragColor = vec4((body + glow) * flicker * v_flash * scatterDim, 1.0);
}
`,Zy=`
uniform float u_time;
uniform float u_pixelScale;
uniform float u_intro;

attribute float aSize;
attribute float aPhase;
attribute float aSpeed;
attribute float aSpin;

uniform float u_scatter;
out float v_rot;
out float v_alpha;
out float v_phase;

void main() {
  vec3 p = position;
  float drift = u_time * 0.20 + sin(u_time * 0.19) * 0.6;
  p.y = mod(position.y - u_time * aSpeed + 30.0, 24.0) - 2.5;
  p.x = mod(position.x + drift * (0.5 + aSpeed * 0.25) + sin(u_time * 0.48 + aPhase) * 1.15 + 14.0, 28.0) - 14.0;
  p.z = position.z + cos(u_time * 0.36 + aPhase * 0.7) * 0.85;

  vec4 clip = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  gl_Position = clip;

  float wrapFade = smoothstep(-2.3, 0.4, p.y)
    * (1.0 - smoothstep(18.5, 21.3, p.y))
    * smoothstep(3.5, 7.5, clip.w);
  float introFade = smoothstep(0.18, 0.55, u_intro);
  v_alpha = wrapFade * introFade * (1.0 - smoothstep(12.5, 14.0, abs(p.x))) * mix(0.68, 0.28, u_scatter);
  v_rot = aPhase + u_time * aSpin;
  v_phase = aPhase;

  gl_PointSize = clamp(aSize / max(clip.w, 0.1), 0.020, 0.082) * u_pixelScale;
}
`,Qy=`
uniform float u_time;
uniform vec3 u_tint;

in float v_rot;
in float v_alpha;
in float v_phase;
out vec4 fragColor;

float sdSeg(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-5), 0.0, 1.0);
  return length(pa - ba * h);
}

float sdBox(vec2 p, vec2 b) {
  vec2 d = abs(p) - b;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}

void main() {
  if (v_alpha <= 0.005) discard;
  vec2 uv = gl_PointCoord * 2.0 - 1.0;
  float r = length(uv);
  if (r > 1.0) discard;

  float mask = 1.0 - smoothstep(0.88, 1.0, r);
  float shimmer = 0.84 + 0.16 * sin(u_time * 2.6 + v_phase * 4.0);
  bool isLantern = fract(v_phase * 1.73) >= 0.48;

  if (isLantern) {
    // Festive red-gold Chinese palace lantern hanging upright with gentle pendulum sway.
    float sway = 0.20 * sin(u_time * 1.15 + v_phase * 2.4);
    float cs = cos(sway);
    float sn = sin(sway);
    vec2 q = mat2(cs, -sn, sn, cs) * vec2(uv.x, -uv.y);
    float aa = max(0.025, 0.75 * length(dFdx(q)));

    vec2 bp = q - vec2(0.0, 0.08);
    float dBody = length(vec2(bp.x / 0.42, bp.y / 0.34)) - 1.0;
    dBody *= 0.34;
    float dTopCap = sdBox(q - vec2(0.0, 0.42), vec2(0.18, 0.045));
    float dBotCap = sdBox(q - vec2(0.0, -0.26), vec2(0.16, 0.04));
    float dCord = sdSeg(q, vec2(0.0, 0.46), vec2(0.0, 0.72)) - 0.022;
    float dTassel = sdSeg(q, vec2(0.0, -0.30), vec2(sin(u_time * 1.8 + v_phase) * 0.06, -0.68)) - 0.024;
    float dTasselL = sdSeg(q, vec2(0.0, -0.36), vec2(-0.08 + sin(u_time * 1.8 + v_phase) * 0.04, -0.60)) - 0.015;
    float dTasselR = sdSeg(q, vec2(0.0, -0.36), vec2(0.08 + sin(u_time * 1.8 + v_phase) * 0.04, -0.60)) - 0.015;

    float bodyMask = 1.0 - smoothstep(-aa, aa, dBody);
    float rib = 0.80 + 0.20 * cos(bp.x * 16.5);
    float innerGlow = exp(-dot(bp * vec2(2.2, 2.6), bp * vec2(2.2, 2.6)));
    vec3 bodyCol = mix(vec3(1.12, 0.22, 0.16), vec3(1.28, 0.74, 0.24), innerGlow * 0.82) * rib;

    float goldD = min(min(dTopCap, dBotCap), min(dCord, min(dTassel, min(dTasselL, dTasselR))));
    float goldMask = 1.0 - smoothstep(-aa, aa, goldD);
    vec3 goldCol = vec3(1.20, 0.88, 0.34);

    float dAll = min(dBody, goldD);
    float halo = exp(-max(dAll, 0.0) * 14.0) * 0.08;
    vec3 col = bodyCol * bodyMask + goldCol * goldMask + vec3(1.15, 0.45, 0.20) * halo;
    fragColor = vec4(col * shimmer * mask * v_alpha, 1.0);
  } else {
    // Crisp engraved gold-foil diamond medallion with inner 4-point star emblem.
    float cs = cos(v_rot);
    float sn = sin(v_rot);
    vec2 q = mat2(cs, -sn, sn, cs) * uv;
    float aa = max(0.025, 0.75 * length(dFdx(q)));

    float dDia = (abs(q.x) + abs(q.y)) * 0.70710678 - 0.50;
    float outerBorder = 1.0 - smoothstep(-aa, aa, abs(dDia + 0.02) - 0.038);
    float innerBorder = 1.0 - smoothstep(-aa, aa, abs(dDia + 0.13) - 0.020);
    float plate = (1.0 - smoothstep(-aa, aa, dDia)) * 0.28;

    float starX = abs(q.x) + pow(max(1e-4, abs(q.y)), 0.75) * 0.85 - 0.28;
    float starY = abs(q.y) + pow(max(1e-4, abs(q.x)), 0.75) * 0.85 - 0.28;
    float dStar = min(starX, starY) * 0.65;
    float starMask = 1.0 - smoothstep(-aa, aa, dStar);

    float shape = max(max(outerBorder, innerBorder), max(starMask, plate));
    float halo = exp(-max(dDia, 0.0) * 15.0) * 0.08;
    float glint = 0.82 + 0.28 * pow(max(1e-4, sin(dot(uv, vec2(0.8, -0.6)) * 3.0 + u_time * 2.2 + v_phase)), 4.0);
    vec3 goldCol = mix(vec3(1.18, 0.88, 0.36), u_tint, 0.10);
    vec3 col = goldCol * (shape * glint + halo);
    fragColor = vec4(col * shimmer * mask * v_alpha, 1.0);
  }
}
`,eM=`
uniform float u_time;
uniform float u_pixelScale;
uniform float u_scatter;
uniform float u_intro;
uniform bool u_treeVisible;

attribute float aShape;
attribute vec3 aColor;
attribute float aSize;
attribute float aPhase;
attribute float aSpeed;

out vec3 v_color;
out float v_alpha;
out float v_phase;
flat out int v_shape;

vec2 rot2(vec2 v, float a) {
  float c = cos(a);
  float s = sin(a);
  return mat2(c, -s, s, c) * v;
}

void main() {
  float reveal = smoothstep(0.10, 0.88, u_scatter) * smoothstep(0.70, 1.0, u_intro);
  if (!u_treeVisible || reveal <= 0.005) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }

  vec3 p = position;
  p.xz = rot2(p.xz, u_time * 0.025 + aSpeed * 0.015);
  p.y += 0.34 * sin(u_time * (0.65 + aSpeed * 0.35) + aPhase);
  p.x += 0.18 * cos(u_time * 0.42 + aPhase * 1.3);

  vec4 clip = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  gl_Position = clip;

  float depthFade = 1.0 - smoothstep(26.0, 44.0, clip.w);
  v_color = aColor;
  v_alpha = reveal * depthFade * 0.42;
  v_phase = aPhase;
  v_shape = int(aShape + 0.5);

  float sz = aSize * u_pixelScale * reveal / max(clip.w, 0.1);
  gl_PointSize = clamp(sz, 3.0, 30.0);
}
`,tM=`
uniform float u_time;

in vec3 v_color;
in float v_alpha;
in float v_phase;
flat in int v_shape;

out vec4 fragColor;

void main() {
  if (v_alpha <= 0.01) discard;
  vec2 uv = gl_PointCoord * 2.0 - 1.0;
  vec2 q = vec2(uv.x, -uv.y);

  // \u8F7B\u5FAE\u6447\u6446\u65CB\u8F6C\uFF08\u7403\u4F53\u9664\u5916\uFF09
  if (v_shape != 2) {
    float sway = 0.14 * sin(u_time * 1.6 + v_phase);
    float c = cos(sway);
    float s = sin(sway);
    q = mat2(c, -s, s, c) * q;
  }

  float mask = 0.0;
  vec3 col = v_color;

  if (v_shape == 0) {
    // 1. \u6696\u5149\u5B54\u660E\u706F / \u65B0\u5E74\u82B1\u706F + \u91D1\u8272\u6D41\u82CF
    float bx = q.x / (0.48 * (0.90 + 0.18 * q.y));
    float by = (q.y - 0.18) / 0.56;
    float dBody = max(abs(bx) - 0.92, abs(by) - 0.94);
    float dRound = length(vec2(bx, by * 0.92)) - 1.0;
    float dLantern = mix(dBody, dRound, 0.55);
    float dCap = max(abs(q.x) - 0.28, abs(q.y - 0.70) - 0.06);
    float dBot = max(abs(q.x) - 0.24, abs(q.y + 0.34) - 0.05);
    float dTassel = max(abs(q.x) - 0.045, max(-0.88 - q.y, q.y + 0.36));
    float bodyMask = 1.0 - smoothstep(-0.05, 0.05, min(dLantern, min(dCap, dBot)));
    float tasselMask = (1.0 - smoothstep(-0.01, 0.03, dTassel)) * 0.85;
    mask = max(bodyMask, tasselMask);

    float coreGlow = exp(-length(q - vec2(0.0, 0.08)) * 2.8);
    vec3 lanternCol = mix(v_color * 0.85, vec3(1.55, 0.98, 0.36), 0.52) + vec3(0.55, 0.42, 0.14) * coreGlow;
    col = mix(vec3(1.22, 0.90, 0.36), lanternCol, step(0.5, bodyMask));
    if (bodyMask < 0.1) col = vec3(1.25, 0.88, 0.32);
  } else if (v_shape == 1) {
    // 2. \u4E94\u74E3\u661F\u5149\u7E41\u82B1
    float r = length(q);
    float ang = atan(q.y, q.x);
    float petalR = 0.46 + 0.28 * pow(max(1e-4, 0.5 + 0.5 * cos(ang * 5.0)), 1.4);
    mask = 1.0 - smoothstep(petalR - 0.06, petalR + 0.06, r);
    float centerGlow = exp(-r * r * 14.0);
    col = mix(v_color * (0.92 + 0.25 * (1.0 - r)), vec3(1.45, 1.18, 0.55), centerGlow);
  } else if (v_shape == 2) {
    // 3. \u91D1\u5C5E\u5149\u6CFD\u661F\u6CB3\u5F69\u7403
    float r = length(q) / 0.76;
    if (r > 1.08) discard;
    mask = 1.0 - smoothstep(0.92, 1.02, r);
    float nz = sqrt(max(0.0, 1.0 - min(1.0, r * r)));
    vec3 nrm = normalize(vec3(q / 0.76, nz));
    float diff = max(0.25, dot(nrm, normalize(vec3(-0.4, 0.5, 0.76))));
    float spec = pow(max(1e-4, dot(nrm, normalize(vec3(-0.32, 0.42, 0.85)))), 18.0);
    col = v_color * diff + vec3(1.0, 0.96, 0.92) * spec * 0.90;
  } else {
    // 4. \u7EA2\u91D1\u65B0\u6625\u798F\u793C\u76D2
    vec2 bp = q - vec2(0.0, -0.06);
    float dBox = max(abs(bp.x), abs(bp.y)) - 0.54;
    float dLid = max(abs(q.x) - 0.60, abs(q.y - 0.42) - 0.11);
    float dBowL = length(vec2((q.x + 0.18) / 0.18, (q.y - 0.62) / 0.12)) - 1.0;
    float dBowR = length(vec2((q.x - 0.18) / 0.18, (q.y - 0.62) / 0.12)) - 1.0;
    float boxMask = 1.0 - smoothstep(-0.04, 0.04, min(dBox, dLid));
    float bowMask = 1.0 - smoothstep(-0.08, 0.08, min(dBowL, dBowR));
    mask = max(boxMask, bowMask);
    float ribbon = max(
      1.0 - smoothstep(0.08, 0.13, abs(bp.x)),
      1.0 - smoothstep(0.08, 0.13, abs(bp.y))
    );
    vec3 ribbonCol = vec3(1.22, 0.96, 0.46);
    col = mix(vec3(1.08, 0.24, 0.30) * (0.85 + 0.25 * q.y), ribbonCol, clamp(max(ribbon, bowMask), 0.0, 1.0));
  }

  float alpha = mask * v_alpha;
  if (alpha <= 0.01) discard;
  fragColor = vec4(col, alpha);
}
`,nM=`
attribute vec3 aNormal;
attribute float aSize;
attribute float aPhase;
attribute float aRole;
attribute float aMix;

uniform float u_time;
uniform float u_pixelScale;
uniform float u_scatter;
uniform float u_intro;
uniform bool u_treeVisible;
uniform float u_focusDim;
uniform vec3 u_accent;

out vec3 v_color;
out float v_alpha;
out float v_sparkle;

void main() {
  float reveal = smoothstep(0.18, 0.88, u_scatter) * smoothstep(0.68, 0.94, u_intro);
  if (!u_treeVisible || reveal <= 0.002) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    v_alpha = 0.0;
    v_color = vec3(0.0);
    v_sparkle = 0.0;
    return;
  }

  float scaleIn = mix(0.45, 1.0, reveal);
  float bob = sin(u_time * 0.95) * 0.12;
  vec3 rotPos;
  vec3 col;
  float alpha;
  float sparkle = 0.0;

  if (aRole < 1.5 || aRole > 3.5) {
    float beat = 1.0 + 0.020 * sin(u_time * 2.05) + 0.008 * sin(u_time * 4.10 + 0.55);
    float spin = sin(u_time * 0.55) * 0.24 + (1.0 - reveal) * 0.85;
    float cs = cos(spin);
    float sn = sin(spin);
    vec3 bp = position * beat;
    rotPos = vec3(bp.x * cs + bp.z * sn, bp.y, -bp.x * sn + bp.z * cs);
    vec3 rotN = vec3(aNormal.x * cs + aNormal.z * sn, aNormal.y, -aNormal.x * sn + aNormal.z * cs);

    vec3 wp = rotPos * scaleIn + vec3(0.0, 4.65 + bob, 0.0);
    vec4 viewPos = modelViewMatrix * vec4(wp, 1.0);
    vec3 viewN = normalize(mat3(modelViewMatrix) * rotN);
    vec3 viewDir = normalize(-viewPos.xyz);
    float ndv = abs(dot(viewN, viewDir));
    float fresnel = pow(max(1e-4, 1.0 - clamp(ndv, 0.0, 1.0)), 2.15);
    float twinkle = 0.78 + 0.22 * sin(u_time * 2.8 + aPhase * 5.0);

    vec3 heartBase = mix(vec3(1.65, 0.54, 1.38), vec3(2.20, 0.96, 1.85), aMix);
    vec3 rimPearl = vec3(2.72, 2.06, 2.56);
    col = mix(heartBase, rimPearl, fresnel * 0.68);

    float rimSize = 1.0;
    if (aRole < 0.5) {
      alpha = (0.11 + 1.50 * fresnel) * twinkle;
      sparkle = fresnel * (0.45 + 0.55 * fract(aPhase * 3.17));
      rimSize = 0.84 + 0.42 * fresnel;
    } else if (aRole > 3.5) {
      alpha = (0.42 + 1.05 * fresnel) * (0.76 + 0.24 * sin(u_time * 3.1 + aPhase * 6.0));
      col = mix(heartBase, rimPearl, 0.32 + 0.56 * fresnel);
      sparkle = (0.45 + 0.55 * fresnel) * (0.45 + 0.55 * fract(aPhase * 4.37));
      rimSize = 0.86 + 0.38 * fresnel;
    } else {
      alpha = (0.16 + 0.34 * fresnel) * (0.65 + 0.35 * sin(u_time * 3.4 + aPhase * 7.0));
      col = mix(col, rimPearl, 0.35);
      sparkle = 0.55 + 0.45 * sin(u_time * 4.2 + aPhase * 6.0);
      rimSize = 1.02;
    }

    vec4 clip = projectionMatrix * viewPos;
    gl_Position = clip;
    v_color = mix(col, col * (0.65 + 0.60 * u_accent), 0.22);
    v_alpha = clamp(alpha, 0.0, 1.0) * reveal * mix(1.0, 0.22, clamp(u_focusDim, 0.0, 1.0));
    v_sparkle = sparkle;
    gl_PointSize = clamp(aSize * rimSize * scaleIn * u_pixelScale / max(clip.w, 0.1), 1.1, 16.0);
    return;
  }

  float isRing1 = aRole < 2.5 ? 1.0 : 0.0;
  float ringSpin = (isRing1 > 0.5 ? u_time * 0.07 : -u_time * 0.065) + (1.0 - reveal) * 0.7;
  float rcs = cos(ringSpin);
  float rsn = sin(ringSpin);
  rotPos = vec3(position.x * rcs + position.z * rsn, position.y, -position.x * rsn + position.z * rcs);

  float wave = pow(max(1e-4, 0.5 + 0.5 * sin(aPhase * 2.0 - u_time * (isRing1 > 0.5 ? 1.15 : -0.95))), 4.0);
  float ringTwinkle = 0.74 + 0.26 * sin(u_time * 3.0 + aPhase * 9.0);
  col = mix(vec3(1.58, 0.96, 1.92), vec3(2.35, 1.72, 2.38), wave * 0.65 + aMix * 0.25);

  vec3 wp = rotPos * scaleIn + vec3(0.0, 4.65 + bob, 0.0);
  vec4 viewPos = modelViewMatrix * vec4(wp, 1.0);
  vec4 clip = projectionMatrix * viewPos;
  gl_Position = clip;
  v_color = mix(col, col * (0.65 + 0.60 * u_accent), 0.22);
  v_alpha = clamp((0.26 + 0.68 * wave) * ringTwinkle, 0.0, 1.0) * reveal * mix(1.0, 0.22, clamp(u_focusDim, 0.0, 1.0));
  v_sparkle = wave * 0.92;
  gl_PointSize = clamp(aSize * (0.85 + 0.45 * wave) * scaleIn * u_pixelScale / max(clip.w, 0.1), 1.1, 16.0);
}
`,iM=`
in vec3 v_color;
in float v_alpha;
in float v_sparkle;

out vec4 fragColor;

void main() {
  if (v_alpha <= 0.004) discard;
  vec2 uv = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(uv, uv);
  if (r2 > 1.0) discard;

  float core = exp(-r2 * 14.5);
  float halo = exp(-r2 * 4.2) * 0.28;
  float glint = 0.0;
  if (v_sparkle > 0.72) {
    float ax = exp(-abs(uv.y) * 16.0) * exp(-abs(uv.x) * 3.4);
    float ay = exp(-abs(uv.x) * 16.0) * exp(-abs(uv.y) * 3.4);
    glint = (ax + ay) * (v_sparkle - 0.72) * 1.15;
  }

  float intensity = core + halo + glint;
  float alpha = intensity * v_alpha;
  if (alpha <= 0.004) discard;
  fragColor = vec4(v_color * (0.72 + 0.58 * core + glint * 0.5), alpha);
}
`,Ic=class{constructor(e){this.particleCount=0,this.ageText="2027",this._lastQualityScale=.3,this._lastSizeBoost=1.14,this.group=new Dt,this.geometry=new We,this.uniforms={u_time:{value:0},u_pixelScale:{value:500},u_sizeBoost:{value:1.14},u_densityNormalizer:{value:1.45},u_scatter:{value:0},u_scatterTwist:{value:1.35},u_countdown:{value:-1},u_countdownRestore:{value:0},u_yearProgress:{value:0},u_treeVisible:{value:!0},u_digits:{value:null},u_intro:{value:0},u_palette:{value:e.palette.map(oe=>new F(oe[0],oe[1],oe[2]))},u_ageColor:{value:new F(...e.ageColor||[3.45,.92,1.32])},u_starBody:{value:new F(...e.starBody)},u_skyAtmo:{value:new F(...e.skyGlow)},u_starCore:{value:new F(...e.starCore)},u_pulseOrigin:{value:new F(0,4.6,0)},u_pulseAge:{value:10},u_pulseStrength:{value:0}},this.material=new ze({glslVersion:rn,uniforms:this.uniforms,vertexShader:Jy,fragmentShader:$y,transparent:!0,depthWrite:!1,depthTest:!1,blending:ut}),this.points=new ht(this.geometry,this.material),this.points.frustumCulled=!1,this.starGeometry=new We,this.starGeometry.setAttribute("position",new Ke([0,8.75,0],3)),this.starUniforms={u_time:{value:0},u_pixelScale:{value:500},u_scatter:{value:0},u_intro:{value:0},u_countdownVisibility:{value:1},u_starBody:{value:new F(...e.starBody)},u_starCore:{value:new F(...e.starCore)},u_depthOnly:{value:!1}},this.starMaterial=new ze({glslVersion:rn,uniforms:this.starUniforms,vertexShader:Cm,fragmentShader:Pm,transparent:!0,depthWrite:!1,depthTest:!1,blending:ut}),this.starPoints=new ht(this.starGeometry,this.starMaterial),this.starPoints.frustumCulled=!1,this._starHitPoint=new F,this.starDepthPoints=new ht(this.starGeometry,new ze({glslVersion:rn,uniforms:{...this.starUniforms,u_depthOnly:{value:!0}},vertexShader:Cm,fragmentShader:Pm,colorWrite:!1,depthWrite:!0})),this.starDepthPoints.frustumCulled=!1;let t=new Bs(992026),n=22,i=new Float32Array(n*3),r=new Float32Array(n),a=new Float32Array(n),o=new Float32Array(n),l=new Float32Array(n);for(let oe=0;oe<n;oe++)i[oe*3]=t.between(-13.5,13.5),i[oe*3+1]=t.between(-2,21.5),i[oe*3+2]=t.between(-7,10.5),r[oe]=t.between(.8,1.3),a[oe]=t.between(0,Qe),o[oe]=t.between(.45,.88),l[oe]=(t.rand()<.5?-1:1)*t.between(.22,.55);this.bigSnowGeometry=new We,this.bigSnowGeometry.setAttribute("position",new ve(i,3)),this.bigSnowGeometry.setAttribute("aSize",new ve(r,1)),this.bigSnowGeometry.setAttribute("aPhase",new ve(a,1)),this.bigSnowGeometry.setAttribute("aSpeed",new ve(o,1)),this.bigSnowGeometry.setAttribute("aSpin",new ve(l,1));let c=e.palette[2],h=Math.max(1,c[0],c[1],c[2]);this.bigSnowUniforms={u_scatter:this.uniforms.u_scatter,u_time:{value:0},u_pixelScale:{value:500},u_intro:{value:0},u_tint:{value:new F(c[0]/h,c[1]/h,c[2]/h)}},this.bigSnowMaterial=new ze({glslVersion:rn,uniforms:this.bigSnowUniforms,vertexShader:Zy,fragmentShader:Qy,transparent:!0,depthWrite:!1,depthTest:!1,blending:ut}),this.bigSnowPoints=new ht(this.bigSnowGeometry,this.bigSnowMaterial),this.bigSnowPoints.frustumCulled=!1;let u=new Bs(5202026),f=18,d=new Float32Array(f*3),p=new Float32Array(f),b=new Float32Array(f*3),g=new Float32Array(f),m=new Float32Array(f),x=new Float32Array(f),v=[[1.08,.82,.34],[1.06,.44,.72],[1.05,.32,.46],[1.02,.96,.92],[.45,.82,1.12],[.84,.56,1.08]];for(let oe=0;oe<f;oe++){let Me=u.between(10.5,18.5),me=u.between(0,Qe),be=u.between(-.55,.65),Ie=Math.cos(be)*Me;d[oe*3]=Ie*Math.cos(me),d[oe*3+1]=4.6+Math.sin(be)*Me*.68+u.normal(0,.6),d[oe*3+2]=Ie*Math.sin(me),p[oe]=u.pick([0,1,2],[.4,.4,.2]);let B=v[u.int(v.length)];b[oe*3]=B[0],b[oe*3+1]=B[1],b[oe*3+2]=B[2],g[oe]=u.between(.26,.48),m[oe]=u.between(0,Qe),x[oe]=u.between(.35,.95)}this.scatterOrnamentsGeometry=new We,this.scatterOrnamentsGeometry.setAttribute("position",new ve(d,3)),this.scatterOrnamentsGeometry.setAttribute("aShape",new ve(p,1)),this.scatterOrnamentsGeometry.setAttribute("aColor",new ve(b,3)),this.scatterOrnamentsGeometry.setAttribute("aSize",new ve(g,1)),this.scatterOrnamentsGeometry.setAttribute("aPhase",new ve(m,1)),this.scatterOrnamentsGeometry.setAttribute("aSpeed",new ve(x,1)),this.scatterOrnamentsUniforms={u_time:{value:0},u_pixelScale:{value:500},u_scatter:{value:0},u_intro:{value:0},u_treeVisible:{value:!0}},this.scatterOrnamentsMaterial=new ze({glslVersion:rn,uniforms:this.scatterOrnamentsUniforms,vertexShader:eM,fragmentShader:tM,transparent:!0,depthWrite:!1,depthTest:!1,blending:ii}),this.scatterOrnamentsPoints=new ht(this.scatterOrnamentsGeometry,this.scatterOrnamentsMaterial),this.scatterOrnamentsPoints.frustumCulled=!1,this.scatterOrnamentsPoints.visible=!1;let y=new Bs(20270520),w=4400,A=3200,M=450,_=850,S=750,P=w+A+M+_+S,E=new Float32Array(P*3),R=new Float32Array(P*3),I=new Float32Array(P),D=new Float32Array(P),N=new Float32Array(P),O=new Float32Array(P),C=3.85,U=3.65,z=1.72,H=0,W=.06,X=oe=>{let Me=Math.sin(oe),me=Math.cos(oe),be=16*Me*Me*Me,Ie=13*me-5*Math.cos(2*oe)-2*Math.cos(3*oe)-Math.cos(4*oe);return[be/16,(Ie+2.2)/15.2]},J=512,de=new Float64Array(J+1),[ue,q]=X(0);for(let oe=1;oe<=J;oe++){let Me=oe/J*Qe,[me,be]=X(Me),Ie=Math.hypot((me-ue)*C,(be-q)*U);de[oe]=de[oe-1]+Ie,ue=me,q=be}let Z=de[J]||1;for(let oe=1;oe<=J;oe++)de[oe]/=Z;let Y=oe=>{let Me=0,me=J;for(;Me+1<me;){let ge=Me+me>>1;de[ge]<oe?Me=ge:me=ge}let be=de[Me],Ie=de[me],B=Ie>be?(oe-be)/(Ie-be):0;return(Me+B)/J*Qe},fe=(oe,Me,me,be)=>{let Ie=Math.sin(oe),B=Math.cos(oe),[ge,Ee]=X(oe),ke=48*Ie*Ie*B,ye=-13*Ie+10*Math.sin(2*oe)+6*Math.sin(3*oe)+4*Math.sin(4*oe),k=ke/16*C,T=ye/15.2*U,V=Math.hypot(k,T),ie,te;if(V<1e-4){let Ae=ge-H,Je=Ee-W,j=Math.hypot(Ae,Je)||1;ie=Ae/j,te=Je/j}else ie=-T/V,te=k/V;let G=Math.sin(Me)*be,he=.86+.14*Ie*Ie,ae=(H+(ge-H)*G)*C,Se=(W+(Ee-W)*G)*U,Re=me*Math.cos(Me)*he*z*be,le=ie*Math.sin(Me),ce=te*Math.sin(Me),Pe=me*Math.cos(Me)*(C/(z*he))*.52,Te=Math.hypot(le,ce,Pe)||1;return[ae,Se,Re,le/Te,ce/Te,Pe/Te]},K=0;for(let oe=0;oe<w;oe++){let Me=Y(y.rand()),me=Math.pow(y.rand(),.36)*(Math.PI*.5),be=y.rand()<.5?-1:1,Ie=y.between(.988,1.012),[B,ge,Ee,ke,ye,k]=fe(Me,me,be,Ie);E[K*3]=B,E[K*3+1]=ge,E[K*3+2]=Ee,R[K*3]=ke,R[K*3+1]=ye,R[K*3+2]=k,I[K]=y.between(.036,.105),D[K]=y.between(0,Qe),N[K]=0,O[K]=y.rand(),K++}for(let oe=0;oe<A;oe++){let Me=Y((oe+y.rand())/A),me=Math.PI*.5-Math.pow(y.rand(),1.65)*.36,be=y.rand()<.5?-1:1,Ie=y.rand()<.22?y.between(1,1.055):y.between(.965,1.01),[B,ge,Ee,ke,ye,k]=fe(Me,me,be,Ie);E[K*3]=B,E[K*3+1]=ge,E[K*3+2]=Ee,R[K*3]=ke,R[K*3+1]=ye,R[K*3+2]=k,I[K]=y.between(.03,.092),D[K]=y.between(0,Qe),N[K]=4,O[K]=y.rand(),K++}for(let oe=0;oe<M;oe++){let Me=Y(y.rand()),me=Math.pow(y.rand(),.65)*(Math.PI*.5),be=y.rand()<.5?-1:1,Ie=y.between(.55,.92),[B,ge,Ee,ke,ye,k]=fe(Me,me,be,Ie);E[K*3]=B,E[K*3+1]=ge,E[K*3+2]=Ee,R[K*3]=ke,R[K*3+1]=ye,R[K*3+2]=k,I[K]=y.between(.048,.115),D[K]=y.between(0,Qe),N[K]=1,O[K]=y.rand(),K++}let pe=(oe,Me,me,be,Ie,B)=>{let ge=Math.cos(Ie),Ee=Math.sin(Ie),ke=Math.cos(B),ye=Math.sin(B);for(let k=0;k<oe;k++){let T=k/oe*Qe+y.between(-.06,.06),V=y.rand()<.18?.11:.035,ie=y.normal(0,V),te=Math.cos(T)*(me+ie),G=y.normal(0,V*.85),he=Math.sin(T)*(be+ie*.5),ae=te*ge-G*Ee,Se=te*Ee+G*ge,Re=Se*ke-he*ye,le=Se*ye+he*ke;E[K*3]=ae,E[K*3+1]=Re,E[K*3+2]=le,R[K*3]=0,R[K*3+1]=1,R[K*3+2]=0,I[K]=y.rand()<.12?y.between(.095,.155):y.between(.036,.088),D[K]=T,N[K]=Me,O[K]=y.rand(),K++}};pe(_,2,6.75,3.1,-.34,.28),pe(S,3,6.1,2.85,.4,-.24),this.scatterHeartGeometry=new We,this.scatterHeartGeometry.setAttribute("position",new ve(E,3)),this.scatterHeartGeometry.setAttribute("aNormal",new ve(R,3)),this.scatterHeartGeometry.setAttribute("aSize",new ve(I,1)),this.scatterHeartGeometry.setAttribute("aPhase",new ve(D,1)),this.scatterHeartGeometry.setAttribute("aRole",new ve(N,1)),this.scatterHeartGeometry.setAttribute("aMix",new ve(O,1)),this.scatterHeartUniforms={u_time:{value:0},u_pixelScale:{value:500},u_scatter:{value:0},u_intro:{value:0},u_treeVisible:{value:!0},u_focusDim:{value:0},u_accent:{value:new F(c[0]/h,c[1]/h,c[2]/h)}},this.scatterHeartMaterial=new ze({glslVersion:rn,uniforms:this.scatterHeartUniforms,vertexShader:nM,fragmentShader:iM,transparent:!0,depthWrite:!1,depthTest:!1,blending:ut}),this.scatterHeartPoints=new ht(this.scatterHeartGeometry,this.scatterHeartMaterial),this.scatterHeartPoints.frustumCulled=!1,this.scatterHeartPoints.visible=!1,this.group.add(this.points),this.group.add(this.starPoints);let Oe=[];for(let oe=0;oe<=44;oe++){let Me=Ku+oe/44*(Rm-Ku),be=Me<=.64||Me>=9.03?3.76:Fn(Me)*.96;Oe.push(new we(be,Me))}this.hourglassDepthGeometry=new Ra(Oe,32),this.hourglassDepthMaterial=new Wt({colorWrite:!1,depthWrite:!0,depthTest:!0,side:Et}),this.hourglassDepthMesh=new Ye(this.hourglassDepthGeometry,this.hourglassDepthMaterial),this.hourglassDepthMesh.renderOrder=-10,this.hourglassDepthMesh.frustumCulled=!1,this._hourglassRaycaster=new ri,this._hourglassNdc=new we,this._hourglassHitVec=new F,this.group.add(this.bigSnowPoints),this.group.add(this.scatterOrnamentsPoints),this.group.add(this.scatterHeartPoints)}setAge(e){let t=Xy(e);t!==this.ageText&&(this.ageText=t,this.geometry.getAttribute("position")&&this.rebuild(this._lastQualityScale,this._lastSizeBoost))}rebuild(e,t=1.14){this._lastQualityScale=e,this._lastSizeBoost=t;let n=new Bs(2026),i=new Bs(8202026),r=[],a=[],o=[],l=[],c=[],h=[],u=[],f=C=>Math.max(1,Math.round(C*e)),d=(C,U,z,H,W)=>{if(H===4||H===5||H===12)return[C,U,z];let X=Math.atan2(z,C)+W.normal(0,.65)+U*.22,J=H===0||H===13||H===14?W.between(6.5,19.5):W.between(3.2,13.8),de=W.between(-.68,.78),ue=4.6+Math.sin(de)*J*.68+W.normal(0,.45),q=Math.cos(de)*J;return[q*Math.cos(X),ue,q*Math.sin(X)]},p=(C,U,z,H,W,X,J,de,ue=0,q=n)=>{r.push(C,U,z);let[Z,Y,fe]=d(C,U,z,de,q);a.push(Z,Y,fe),o.push(H,W,X),l.push(J),c.push(q.between(0,Qe)),h.push(de),u.push(ue)};for(let C=0;C<f(5500);C++){let U=3.99*Math.sqrt(n.rand()),z=n.between(0,Qe),H=n.between(.1,.22),W=pn((U-3.02)/.97),X=n.between(.26,.58)*(.62+.38*W);p(U*Math.cos(z),H,U*Math.sin(z),0,X,W*.48,n.between(.042,.084),17)}let b=[2.4,3.2,4.1,5.1,6.2,7.4,8.7,10.1,11.6,13.2,14.9,16.6],g=b.map(C=>Math.pow(C,.8)),m=g.reduce((C,U)=>C+U,0),x=()=>{let C=n.rand()*m;for(let U=0;U<b.length;U++)if(C-=g[U],C<=0)return U;return b.length-1},v=(C,U,z)=>{let H=((U*2+C*.55)%Qe+Qe)%Qe/Qe;return z.rand()<.1?4:H<.25?z.rand()<.78?0:4:H<.5?z.rand()<.78?2:1:H<.75?z.rand()<.78?1:2:z.rand()<.78?3:2};for(let C=0;C<f(52e3);C++){let U=b[x()],z=n.between(0,Qe),H=U+.075*Math.sin(3*z+U*.8)+.04*Math.sin(7*z-U)+n.normal(0,.12+U*.018),W=pn((H-10.5)/6.5),X=v(H,z,n),J=H<5.5?n.between(.64,1.14):H<10.5?n.between(.42,.86):n.between(.2,.48)*(1-W);H+=.1*Math.pow(Math.max(0,H-10),2),p(H*Math.cos(z),n.normal(.02,.045),H*Math.sin(z),X,J,.24,n.between(.044,.092),0)}for(let C=0;C<f(36e3);C++){let U=Math.sqrt(n.between(4,275.56000000000006)),z=n.between(0,Qe),H=pn((U-10.5)/6.5),W=Os((U-2.4)/14.2,0,1),X=v(U,z,n),J=n.between(.32,.76)*(1.24-.72*W)*(1-H*.58);U+=.1*Math.pow(Math.max(0,U-10),2),p(U*Math.cos(z),n.normal(.01,.05),U*Math.sin(z),X,J,.18,n.between(.042,.09),0)}for(let C=0;C<f(16e3);C++){let U=n.int(4),z=n.between(2.8,16),H=U*Math.PI/2+z*.33+n.normal(0,.11),W=Os((z-2.4)/14.2,0,1),X=n.between(.38,.92)*(1.2-.68*W)*(1-pn((z-10.5)/6.5)*.58);z+=.1*Math.pow(Math.max(0,z-10),2);let J=U===0?n.rand()<.78?0:4:U===1?n.rand()<.78?2:4:U===2?n.rand()<.78?1:0:n.rand()<.78?3:2;p(z*Math.cos(H),n.normal(.04,.035),z*Math.sin(H),J,X,.2,n.between(.046,.095),0)}for(let C=0;C<f(2800);C++){let U=Math.sqrt(n.between(10.240000000000002,262.44)),z=n.between(0,Qe),H=1-pn((U-10)/6.2);U+=.1*Math.pow(Math.max(0,U-10),2);let W=n.pick([0,2,4,1,3]);p(U*Math.cos(z),n.between(.03,.12),U*Math.sin(z),W,.76*H,.2,n.between(.085,.175),7)}for(let C=0;C<f(3600);C++){let U=Math.sqrt(i.between(20.25,272.25)),z=i.between(0,Qe),H=i.between(.26,.62)*(1-pn((U-9.8)/6.5)),W=i.pick([0,2,4,1,3]);p(U*Math.cos(z),i.between(.025,.1),U*Math.sin(z),W,H,.2,i.between(.085,.165),13,0,i)}for(let C=0;C<f(1600);C++){let U=Math.sqrt(i.between(36,420.25)),z=i.between(0,Qe),H=-Math.log(Math.max(1e-7,i.rand()))+.08,W=(1-pn((U-10)/11))*Math.exp(-H*.18),X=i.pick([0,2,4,1,3]);p(U*Math.cos(z),H,U*Math.sin(z),X,W*i.between(.22,.52),.15,i.between(.075,.155),14,i.between(.2,.65),i)}let y=(C,U,z,H)=>{let W=Math.round(f(z)*.36),X=Math.max(40,f(z)-W);for(let ue=0;ue<W;ue++){let q=3.81*Math.sqrt(n.rand()),Z=n.between(0,Qe),Y=H?w(C,U,n.rand()):w(C,U,Math.pow(n.rand(),.75)),fe=pn((q-2.95)/.86);p(q*Math.cos(Z),Y,q*Math.sin(Z),0,n.between(.46,.94)*(.65+.56*fe),fe,n.between(.028,.056),19)}let J=[[3.87,0,.48],[3.65,H?-.04:.04,.78],[3.31,H?-.072:.072,1]];for(let ue=0;ue<X;ue++){let q=n.between(0,Qe),Z=n.rand(),Y=Z<J[0][2]?J[0]:Z<J[1][2]?J[1]:J[2],fe=Y[0]+n.normal(0,.007),K=w(C,U,n.rand())+Y[1],pe=Math.abs(Math.sin((K-C)/Math.max(.01,U-C)*Math.PI));p(fe*Math.cos(q),K,fe*Math.sin(q),0,n.between(.76,1.3)*(.74+.34*pe),.6+.36*pe,n.between(.026,.054),19)}for(let ue=0;ue<16;ue++){let q=ue/16*Qe,Z=H?U-.02:C+.02;for(let Y=0;Y<f(110);Y++){let fe=n.between(.42,3.78),K=q+n.normal(0,.006);p(fe*Math.cos(K),Z+n.normal(0,.008),fe*Math.sin(K),4,n.between(.72,1.18),.88,n.between(.026,.052),19)}}let de=H?U-.015:C+.015;for(let ue=0;ue<f(900);ue++){let q=n.between(0,Qe),Z=2.45+n.normal(0,.007);p(Z*Math.cos(q),de+n.normal(0,.006),Z*Math.sin(q),4,n.between(.74,1.18),.88,n.between(.024,.048),19)}for(let ue=0;ue<12;ue++){let q=ue/12*Qe;for(let Z=0;Z<f(40);Z++){let Y=n.between(2.23,2.65);p(Y*Math.cos(q+n.normal(0,.005)),de+n.normal(0,.006),Y*Math.sin(q+n.normal(0,.005)),4,n.between(.84,1.28),.94,n.between(.026,.05),19)}}for(let ue=0;ue<f(550);ue++){let q=n.between(0,Qe),Z=1.48+n.normal(0,.006);p(Z*Math.cos(q),de+n.normal(0,.006),Z*Math.sin(q),4,n.between(.76,1.22),.9,n.between(.024,.046),19)}for(let ue=0;ue<8;ue++){let q=ue/8*Qe;for(let Z=0;Z<f(45);Z++){let Y=n.between(.28,1.42);p(Y*Math.cos(q+n.normal(0,.005)),de+n.normal(0,.006),Y*Math.sin(q+n.normal(0,.005)),4,n.between(.86,1.32),.95,n.between(.024,.048),19)}}for(let ue=0;ue<36;ue++){let q=ue/36*Qe;p(3.87*Math.cos(q),(C+U)*.5,3.87*Math.sin(q),4,1.24,.9,n.between(.046,.068),11,n.between(.2,.8))}},w=(C,U,z)=>C+(U-C)*z;y(Ku,.64,17500,!1),y(9.03,Rm,17500,!0);for(let C=0;C<f(2600);C++){let U=n.between(0,Qe),z=n.rand(),H=z<.25?4.71+n.normal(0,.005):z<.5?4.97+n.normal(0,.005):n.between(4.71,4.97),W=z<.5?.054:.038,X=Fn(H)+W+n.normal(0,.005);p(X*Math.cos(U),H,X*Math.sin(U),z<.5?4:0,n.between(.84,1.34),.9,n.between(.026,.052),19)}for(let C=0;C<f(900);C++){let U=n.between(0,Qe),z=C%2===0?1:-1,H=Jt+z*.11*Math.sin(U*8)+n.normal(0,.004),W=Fn(H)+.05+n.normal(0,.004);p(W*Math.cos(U),H,W*Math.sin(U),4,n.between(.88,1.32),.94,n.between(.024,.046),19)}let A=Fn(Jt)+.062;for(let C=0;C<16;C++){let U=C/16*Qe;p(A*Math.cos(U),Jt,A*Math.sin(U),4,1.2,.9,n.between(.042,.06),11,n.between(.2,.8))}for(let C of[.7,1.91,3.2,3.96,5.72,6.48,7.77,8.98]){let U=Fn(C)+.015;for(let z=0;z<f(720);z++){let H=n.between(0,Qe),W=U+n.normal(0,.005),X=C+n.normal(0,.005);p(W*Math.cos(H),X,W*Math.sin(H),0,n.between(.76,1.24),.86,n.between(.026,.052),19)}}for(let C=0;C<4;C++){let U=Math.PI/4+C*Math.PI/2,z=3.65*Math.cos(U),H=3.65*Math.sin(U);for(let W=0;W<f(1350);W++){let X=n.between(.6,9.09),J=.04+.009*Math.cos(X*6.8),de=n.between(0,Qe),ue=Math.sqrt(n.rand())*J;p(z+ue*Math.cos(de),X,H+ue*Math.sin(de),0,n.between(.72,1.22),.78,n.between(.026,.052),19)}for(let W of[.74,2.11,3.47,4.84,6.21,7.57,8.93])for(let X=0;X<f(140);X++){let J=n.between(0,Qe),de=.088+n.normal(0,.005);p(z+de*Math.cos(J),W+n.normal(0,.011),H+de*Math.sin(J),4,n.between(.88,1.34),.94,n.between(.026,.05),19)}for(let W of[4.66,5.02])for(let X=0;X<f(70);X++){let J=n.between(0,Qe),de=.072+n.normal(0,.004);p(z+de*Math.cos(J),W+n.normal(0,.008),H+de*Math.sin(J),4,n.between(.84,1.28),.92,n.between(.024,.046),19)}}let M=f(7e4);for(let C=0;C<M;C++){let U=n.rand()*2-1,z=Math.sign(U)*Math.pow(Math.abs(U),.82),H=Jt+z*4.22,W=Fn(H)+n.normal(0,.0065),X=n.between(0,Qe),J=1-pn(Math.abs(H-Jt)/1.6),de=pn((Math.abs(H-Jt)-2.9)/1.35),ue=H>Jt?n.pick([2,1,4,3]):n.pick([0,4,2,1,3]),q=n.between(.42,.9)*(.76+.56*J+.34*de);p(W*Math.cos(X),H,W*Math.sin(X),ue,q,.34+.52*J,n.between(.028,.058),1)}let _=f(3200);for(let C=0;C<_;C++){let U=n.between(3.7,5.98),z=Math.max(.24,Fn(U)-.055)+n.normal(0,.005),H=n.between(0,Qe),W=1-pn(Math.abs(U-Jt)/1.15),X=U>Jt?n.pick([2,4]):n.pick([0,4]);p(z*Math.cos(H),U,z*Math.sin(H),X,n.between(.56,1.04)*(.65+.45*W),.72+.24*W,n.between(.024,.048),1)}let S=Math.max(40,f(540));for(let C=0;C<24;C++){let U=C/24*Qe;for(let z=0;z<S;z++){let H=n.between(.63,9.05),W=Fn(H)+n.normal(0,.005),X=U+n.normal(0,.005),J=C%6===0?4:C%3===0?3:H>Jt?2:0;p(W*Math.cos(X),H,W*Math.sin(X),J,n.between(.76,1.26),.82,n.between(.028,.056),2)}}let P=f(1800);for(let C of[-1,1])for(let U=0;U<P;U++){let z=U/Math.max(1,P-1),H=w(.68,9,z)+n.normal(0,.007),W=Fn(H)+.004+n.normal(0,.004),X=C*z*Qe*1.25+(C>0?0:Math.PI*.5)+n.normal(0,.005),J=C>0?H>Jt?4:0:H>Jt?2:3;p(W*Math.cos(X),H,W*Math.sin(X),J,n.between(.72,1.18),.78,n.between(.026,.052),2)}let E=f(26e3);for(let C=0;C<E;C++){let U=n.between(5,6.86),z=Fn(U)*.9,H=Math.sqrt(n.rand()),W=z*H,X=n.between(0,Qe),J=5.95+.83*Math.pow(H,1.35)+.026*Math.sin(H*24-X*2);if(U>J){let de=Math.max(5,J-n.between(0,.2)),ue=Math.min(W,Fn(de)*.9),q=H>.88?.22:0,Z=H<.22?.26:0;p(ue*Math.cos(X),de,ue*Math.sin(X),Z>0?4:n.pick([2,1,4]),n.between(.84,1.34)+q+Z,Math.min(1,.74+q+Z*.6),n.between(.028,.058),3)}else p(W*Math.cos(X),U,W*Math.sin(X),n.pick([2,1,3,4]),n.between(.4,.82),.28,n.between(.028,.056),3)}let R=f(34e3);for(let C=0;C<R;C++){let U=Math.sqrt(n.rand()),z=n.between(0,Qe),H=2.88-1.28*Math.pow(U,1.2)+.03*Math.sin(z*12)*U*(1-U),W=n.rand()<.36?H-n.between(0,.18):n.between(.64,H),J=Fn(W)*.91*U,de=H-W<.2,ue=.08*Math.sin(W*18+U*4),q=de&&U<.24?.24:0,Z=de&&U>.88?.18:0,Y=(de?n.between(.86,1.34)+q+Z:n.between(.46,.9))+ue,fe=de?Math.min(1,n.between(.58,.98)+q*.5):n.between(.12,.5);p(J*Math.cos(z),Math.max(.64,W),J*Math.sin(z),q>0?4:0,Math.max(.2,Y),fe,n.between(.028,.058),18)}let I=f(6600);for(let C=0;C<I;C++){let U=n.rand(),z=w(2.8,5.44,U),H=n.between(.02,.088),W=n.between(0,Qe);p(H*Math.cos(W),z,H*Math.sin(W),U,n.between(.88,1.44),n.between(.28,.96),n.between(.028,.058),16)}let D=(C,U,z,H)=>{let{segments:W,totalLen:X}=Yy(C,U);if(!C||W.length===0)return;let J=f(H);for(let de=0;de<J;de++){let ue=n.rand()*X,q=0,Z=W.length-1;for(;q<Z;){let Ee=q+Z>>1;W[Ee].acc<ue?q=Ee+1:Z=Ee}let Y=W[q],fe=q>0?W[q-1].acc:0,K=Os((ue-fe)/Math.max(1e-5,Y.acc-fe),0,1),pe=Y.x0+(Y.x1-Y.x0)*K,Oe=Y.y0+(Y.y1-Y.y0)*K,oe=n.between(0,Qe),Me=U.thickness??.064,me=Math.sqrt(n.rand())*Me,be=pe+me*Math.cos(oe),Ie=Oe+me*Math.sin(oe),B=U.zCenter+n.between(-.06,.06),ge=me/Me;p(be,Ie,B,z,n.between(.72,1.12),1-ge,n.between(.038,.076),15)}},N=Number(this.ageText),O=this.ageText&&Number.isFinite(N)&&N>1?String(N-1):"";D(O,{baseY:7.56,zCenter:.36,digitH:1.15,digitW:.58,gap:.14,thickness:.062},2,12e3),D(this.ageText,{baseY:1.67,zCenter:.56,digitH:1.28,digitW:.64,gap:.16,thickness:.066},4,18500);for(let C=0;C<f(65);C++){let U=n.between(0,Qe),z=n.between(.72,9.51),H=Fn(z)+n.between(.1,.85);p(H*Math.cos(U),z,H*Math.sin(U),n.pick([0,1,2,4]),.85,.36,n.between(.16,.3),10,n.between(.2,1.3))}for(let C=0;C<f(40);C++){let U=n.between(5.4,15),z=n.between(0,Qe),H=n.pick([4,0,1,3]);p(U*Math.cos(z),n.between(.05,.18),U*Math.sin(z),H,.78,.2,n.between(.15,.28),10,n.between(.2,1.2))}for(let C=0;C<f(14e3);C++){let U=n.pick([0,2,1,3,4]);p(n.between(-45,45),n.between(-7,33),n.between(-45,45),U,n.between(.45,1.15),.15,n.between(.09,.216),4)}for(let C=0;C<f(3200);C++){let U=n.pick([0,2,1,3,4]);p(n.between(-18,18),n.between(-4,27),n.between(-18,18),U,n.between(.68,1.25),.2,n.between(.1125,.275),5,n.between(.45,1.15))}return this.particleCount=r.length/3+1,this.uniforms.u_densityNormalizer.value=Os(Math.pow(.75/e,.55),.75,2.15),this.uniforms.u_sizeBoost.value=t,this.geometry.setAttribute("position",new Ke(r,3)),this.geometry.setAttribute("aScatterPos",new Ke(a,3)),this.geometry.setAttribute("aColorSpec",new Ke(o,3)),this.geometry.setAttribute("aSize",new Ke(l,1)),this.geometry.setAttribute("aPhase",new Ke(c,1)),this.geometry.setAttribute("aKind",new Ke(h,1)),this.geometry.setAttribute("aSpeed",new Ke(u,1)),this.geometry.computeBoundingSphere(),this.particleCount}triggerPulse(e){this.uniforms.u_pulseOrigin.value.copy(e),this.uniforms.u_pulseAge.value=0,this.uniforms.u_pulseStrength.value=1}prepareCountdown(){this.uniforms.u_digits.value??=jy()}setTreeVisible(e){this.uniforms.u_treeVisible.value=e,this.starPoints.visible=e,this.starDepthPoints.visible=!!e&&this.uniforms.u_scatter.value<.18,this.hourglassDepthMesh.visible=!!e&&this.uniforms.u_scatter.value<.18&&this.uniforms.u_intro.value>.35,this.scatterOrnamentsUniforms.u_treeVisible.value=e,this.scatterOrnamentsPoints.visible=!!e&&this.uniforms.u_scatter.value>.1&&this.uniforms.u_intro.value>.7,this.scatterHeartUniforms.u_treeVisible.value=e,this.scatterHeartPoints.visible=!!e&&this.uniforms.u_scatter.value>.08&&this.uniforms.u_intro.value>.7}update(e,t,n,i,r=1,a=-1,o=0,l=-1,c=0){this.uniforms.u_time.value=t,this.uniforms.u_pixelScale.value=n,this.uniforms.u_scatter.value=i,this.uniforms.u_intro.value=r,this.uniforms.u_countdown.value=a,this.uniforms.u_countdownRestore.value=o,this.uniforms.u_yearProgress.value=l,this.hourglassDepthMesh.visible=!!this.uniforms.u_treeVisible.value&&i<.18&&r>.35,this.scatterOrnamentsPoints.visible=!!this.uniforms.u_treeVisible.value&&i>.1&&r>.7,this.scatterHeartPoints.visible=!!this.uniforms.u_treeVisible.value&&i>.08&&r>.7,this.starUniforms.u_time.value=t,this.starUniforms.u_pixelScale.value=n,this.starUniforms.u_scatter.value=i,this.starUniforms.u_intro.value=r,this.starUniforms.u_countdownVisibility.value=1-pn(a/.58)*(1-pn(i))*(1-o),this.bigSnowUniforms.u_time.value=t,this.bigSnowUniforms.u_pixelScale.value=n,this.bigSnowUniforms.u_intro.value=r,this.scatterOrnamentsUniforms.u_time.value=t,this.scatterOrnamentsUniforms.u_pixelScale.value=n,this.scatterOrnamentsUniforms.u_scatter.value=i,this.scatterOrnamentsUniforms.u_intro.value=r,this.scatterHeartUniforms.u_time.value=t,this.scatterHeartUniforms.u_pixelScale.value=n,this.scatterHeartUniforms.u_scatter.value=i,this.scatterHeartUniforms.u_intro.value=r;let h=1-Math.exp(-Math.max(e,0)*7);this.scatterHeartUniforms.u_focusDim.value+=(c-this.scatterHeartUniforms.u_focusDim.value)*h,this.uniforms.u_pulseStrength.value>.001&&(this.uniforms.u_pulseAge.value+=e,this.uniforms.u_pulseAge.value>3.2&&(this.uniforms.u_pulseStrength.value=0))}setLerpedTheme(e,t,n,i,r){for(let l=0;l<5;l++)this.uniforms.u_palette.value[l].copy(e[l]);r&&this.uniforms.u_ageColor.value.copy(r),i&&this.uniforms.u_skyAtmo.value.copy(i),this.uniforms.u_starBody.value.copy(t),this.uniforms.u_starCore.value.copy(n),this.starUniforms.u_starBody.value.copy(t),this.starUniforms.u_starCore.value.copy(n);let a=e[2],o=Math.max(1,a.x,a.y,a.z);this.bigSnowUniforms.u_tint.value.set(a.x/o,a.y/o,a.z/o),this.scatterHeartUniforms.u_accent.value.set(a.x/o,a.y/o,a.z/o)}starBodyDepthAtNDC(e,t,n,i,r,a){if(!this.starDepthPoints.visible)return 1/0;let o=this.starUniforms,l=pn((o.u_intro.value-.7)/.22)*o.u_countdownVisibility.value;if(l<=.001)return 1/0;let c=this._starHitPoint.fromBufferAttribute(this.starGeometry.getAttribute("position"),0);c.y=fn.lerp(c.y,Im,pn(o.u_scatter.value)),e.updateMatrixWorld(),this.starPoints.localToWorld(c).applyMatrix4(e.matrixWorldInverse);let h=-c.z;if(h<e.near||h>e.far)return 1/0;c.applyMatrix4(e.projectionMatrix);let u=l*(1+.34*Math.sin(Math.PI*l)),f=fn.lerp(1.18,1.62,pn(o.u_scatter.value)),d=Os(f*Pc*o.u_pixelScale.value*u/Math.max(h,.1),2,Math.min(Dm,a)),p=Pc/(d*Yu),b=(t-c.x)*i*p,g=(n-c.y)*r*p;if(Math.abs(b)>1||Math.abs(g)>1)return 1/0;let m=!1;for(let x=0;x<Za.length;x++){let[v,y]=Za[x],[w,A]=Za[(x+1)%Za.length];y>g!=A>g&&b<v+(w-v)*(g-y)/(A-y)&&(m=!m)}return m?h:1/0}hourglassDepthAtNDC(e,t,n){if(!this.hourglassDepthMesh?.visible||!e)return 1/0;e.updateMatrixWorld(),this._hourglassRaycaster.setFromCamera(this._hourglassNdc.set(t,n),e);let i=this._hourglassRaycaster.intersectObject(this.hourglassDepthMesh,!1);if(!i.length)return 1/0;let r=-this._hourglassHitVec.copy(i[0].point).applyMatrix4(e.matrixWorldInverse).z;return r>e.near&&r<e.far?r:1/0}dispose(){this.uniforms.u_digits.value?.dispose(),this.geometry.dispose(),this.material.dispose(),this.starGeometry.dispose(),this.starMaterial.dispose(),this.starDepthPoints.material.dispose(),this.hourglassDepthGeometry.dispose(),this.hourglassDepthMaterial.dispose(),this.bigSnowGeometry.dispose(),this.bigSnowMaterial.dispose(),this.scatterOrnamentsGeometry.dispose(),this.scatterOrnamentsMaterial.dispose(),this.scatterHeartGeometry.dispose(),this.scatterHeartMaterial.dispose()}};var sM=8,Ju=4.78,Lm=.16,Dc=.28,zr=[5.95,7.35,8.75,10.15,11.55,12.95];function $u(s){return!s||s<=0?0:Math.min(zr.length,Math.ceil(s/sM))}function Fm(s){return .14-s*.014}function Zu(s,e,t){let n=s*1.14*Math.cos(e),i=s*.96*Math.sin(e),r=i*Math.sin(Lm),a=i*Math.cos(Lm);return t.set(n*Math.cos(Dc)+r*Math.sin(Dc),-n*Math.sin(Dc)+r*Math.cos(Dc)+Ju,a),t}var rM=`
uniform float u_time;
uniform float u_intro;
uniform float u_trackCount;

attribute float aEdge;
attribute float aProgress;
attribute float aTier;

out float v_edge;
out float v_progress;
out float v_facing;
out float v_tier;

void main() {
  if (aTier >= u_trackCount - 0.5) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    v_edge = aEdge;
    v_progress = aProgress;
    v_facing = 0.0;
    v_tier = aTier;
    return;
  }

  vec3 p = position;
  float unfurl = smoothstep(0.36, 0.92, u_intro);
  p.xz *= mix(0.32, 1.0, unfurl);

  // Explicit scalar tilt matching computeOrbitPosition (ORBIT_TILT_X=0.16, ORBIT_TILT_Z=0.28)
  float cx = cos(0.16);
  float sx = sin(0.16);
  float cz = cos(0.28);
  float sz = sin(0.28);
  float y1 = p.y * cx + p.z * sx;
  float z1 = -p.y * sx + p.z * cx;
  float x2 = p.x * cz + y1 * sz;
  float y2 = -p.x * sz + y1 * cz + 4.78;
  p = vec3(x2, y2, z1);

  vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
  vec4 clip = projectionMatrix * mvPos;
  gl_Position = clip;

  vec4 axisClip = projectionMatrix * vec4(modelViewMatrix[3].xyz + modelViewMatrix[1].xyz * p.y, 1.0);
  v_facing = clamp((axisClip.w - clip.w) / max(length(p.xz), 0.05), -1.0, 1.0);
  v_edge = aEdge;
  v_progress = aProgress;
  v_tier = aTier;
}
`,aM=`
uniform float u_time;
uniform float u_scatter;
uniform float u_intro;
uniform float u_trackCount;
uniform vec3 u_ribbonColor;

in float v_edge;
in float v_progress;
in float v_facing;
in float v_tier;

out vec4 fragColor;

void main() {
  if (v_tier >= u_trackCount - 0.5) discard;
  float fadeScatter = 1.0 - smoothstep(0.0, 0.45, u_scatter);
  if (fadeScatter <= 0.001) discard;

  float reveal = smoothstep(0.34, 0.94, u_intro);
  if (reveal <= 0.001) discard;

  float edgeBase = max(1e-4, 1.0 - abs(v_edge));
  float center = pow(edgeBase, 1.55);
  float coreFilament = pow(edgeBase, 4.5);
  float shimmer = 0.80 + 0.20 * sin(v_progress * 44.0 - u_time * 2.2 + v_tier * 1.9);
  float depth = 0.44 + 0.56 * smoothstep(-0.65, 0.65, v_facing);

  float c1 = fract(u_time * ((0.14 - v_tier * 0.014) / 6.2831853) + v_tier * 0.27);
  float d1 = v_progress - c1;
  if (d1 > 0.5) d1 -= 1.0; else if (d1 < -0.5) d1 += 1.0;
  float c2 = fract(c1 + 0.5);
  float d2 = v_progress - c2;
  if (d2 > 0.5) d2 -= 1.0; else if (d2 < -0.5) d2 += 1.0;
  float d1k = d1 * 12.0;
  float d2k = d2 * 14.0;
  float comet = (exp(-d1k * d1k) + exp(-d2k * d2k) * 0.78)
    * smoothstep(0.55, 1.0, u_intro) * fadeScatter;

  vec3 warmGold = vec3(3.15, 2.48, 1.28);
  vec3 softHalo = mix(u_ribbonColor, warmGold, 0.52 - 0.10 * mod(v_tier, 2.0));

  float intensity = (0.11 * center + 0.26 * coreFilament) * shimmer * fadeScatter * reveal;
  vec3 col = softHalo * depth * intensity
           + (softHalo * 0.36 + vec3(0.24, 0.20, 0.12)) * comet * (0.45 * center + 0.65 * coreFilament) * depth;

  if (any(isnan(col)) || any(isinf(col))) col = vec3(0.0);
  float alpha = intensity + comet * center * 0.10;
  if (isnan(alpha) || isinf(alpha)) alpha = 0.0;
  fragColor = vec4(clamp(col, vec3(0.0), vec3(24.0)), clamp(alpha, 0.0, 1.0));
}
`,oM=`
uniform float u_time;
uniform float u_intro;
uniform float u_trackCount;

attribute float aRadius;
attribute float aAngle;
attribute float aTier;
attribute float aSize;
attribute float aPhase;

out float v_alpha;
out float v_tier;

void main() {
  if (aTier >= u_trackCount - 0.5) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    v_alpha = 0.0;
    v_tier = aTier;
    return;
  }

  float a = aAngle + u_time * (0.14 - aTier * 0.014);
  vec3 p = vec3(aRadius * 1.14 * cos(a), 0.0, aRadius * 0.96 * sin(a));
  float unfurl = smoothstep(0.36, 0.92, u_intro);
  p.xz *= mix(0.32, 1.0, unfurl);

  float cx = cos(0.16);
  float sx = sin(0.16);
  float cz = cos(0.28);
  float sz = sin(0.28);
  float y1 = p.y * cx + p.z * sx;
  float z1 = -p.y * sx + p.z * cx;
  float x2 = p.x * cz + y1 * sz;
  float y2 = -p.x * sz + y1 * cz + 4.78;
  p = vec3(x2, y2, z1);

  vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mvPos;
  gl_PointSize = clamp(aSize * 210.0 / max(-mvPos.z, 2.0), 1.6, 7.5);
  v_alpha = 0.50 + 0.50 * sin(u_time * 2.8 + aPhase);
  v_tier = aTier;
}
`,lM=`
uniform float u_scatter;
uniform float u_intro;
uniform float u_trackCount;
uniform vec3 u_ribbonColor;

in float v_alpha;
in float v_tier;
out vec4 fragColor;

void main() {
  if (v_tier >= u_trackCount - 0.5) discard;
  float fade = (1.0 - smoothstep(0.0, 0.45, u_scatter)) * smoothstep(0.34, 0.94, u_intro);
  if (fade <= 0.004) discard;
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(p, p);
  if (r2 > 1.0) discard;
  float glow = exp(-r2 * 6.0) + 0.25 * exp(-r2 * 2.2);
  vec3 col = mix(u_ribbonColor, vec3(3.15, 2.55, 1.45), 0.55 - 0.10 * mod(v_tier, 2.0));
  fragColor = vec4(col * glow * v_alpha * fade * 0.65, glow * v_alpha * fade * 0.65);
}
`,Lc=class{constructor(e){this.geometry=this._buildGeometry(),this.uniforms={u_time:{value:0},u_scatter:{value:0},u_intro:{value:0},u_trackCount:{value:0},u_ribbonColor:{value:new F(...e.ribbonColor)}},this.material=new ze({glslVersion:rn,uniforms:this.uniforms,vertexShader:rM,fragmentShader:aM,transparent:!0,depthWrite:!1,depthTest:!1,side:Et,blending:ut}),this.mesh=new Ye(this.geometry,this.material),this.mesh.frustumCulled=!1,this.trailGeometry=this._buildTrailPointsGeometry(),this.trailMaterial=new ze({glslVersion:rn,uniforms:this.uniforms,vertexShader:oM,fragmentShader:lM,transparent:!0,depthWrite:!1,depthTest:!1,blending:ut}),this.trailPoints=new ht(this.trailGeometry,this.trailMaterial),this.trailPoints.frustumCulled=!1,this.mesh.add(this.trailPoints)}_buildTrailPointsGeometry(){let e=zr,t=220,n=e.length*t,i=new Float32Array(n*3),r=new Float32Array(n),a=new Float32Array(n),o=new Float32Array(n),l=new Float32Array(n),c=new Float32Array(n),h=202741,u=()=>(h=h*16807%2147483647,(h-1)/2147483646),f=0;for(let p=0;p<e.length;p++)for(let b=0;b<t;b++)r[f]=e[p]+(u()-.5)*.26,a[f]=b/t*Math.PI*2+(u()-.5)*.14,o[f]=p,l[f]=.2+u()*.42,c[f]=u()*Math.PI*2,f++;let d=new We;return d.setAttribute("position",new ve(i,3)),d.setAttribute("aRadius",new ve(r,1)),d.setAttribute("aAngle",new ve(a,1)),d.setAttribute("aTier",new ve(o,1)),d.setAttribute("aSize",new ve(l,1)),d.setAttribute("aPhase",new ve(c,1)),d}_buildGeometry(){let t=zr,n=[],i=[],r=[],a=[],o=[];for(let c=0;c<t.length;c++){let h=n.length/3,u=t[c],f=u*1.14,d=u*.96,p=.18+c%2*.08;for(let b=0;b<=160;b++){let g=b/160,m=g*Math.PI*2,x=Math.cos(m),v=Math.sin(m);for(let y of[-1,1])n.push(f*x,y*p,d*v),i.push(y),r.push(g),a.push(c)}for(let b=0;b<160;b++){let g=h+b*2;o.push(g,g+1,g+2,g+1,g+3,g+2)}}let l=new We;return l.setAttribute("position",new Ke(n,3)),l.setAttribute("aEdge",new Ke(i,1)),l.setAttribute("aProgress",new Ke(r,1)),l.setAttribute("aTier",new Ke(a,1)),l.setIndex(o),l}update(e,t,n,i=1,r=0){this.uniforms.u_time.value=e,this.uniforms.u_scatter.value=t,this.uniforms.u_intro.value=i,this.uniforms.u_trackCount.value=r,this.uniforms.u_ribbonColor.value.copy(n)}dispose(){this.geometry.dispose(),this.material.dispose(),this.trailGeometry?.dispose(),this.trailMaterial?.dispose()}};var zi=600,cM=`
uniform float u_pixelScale;

attribute vec3 aColor;
attribute float aSize;
attribute float aLife;

out vec3 v_color;
out float v_life;

void main() {
  v_color = aColor;
  v_life = aLife;
  if (aLife <= 0.001) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }
  vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
  vec4 clip = projectionMatrix * mvPos;
  gl_Position = clip;
  float sz = aSize * u_pixelScale / max(clip.w, 0.1);
  gl_PointSize = clamp(sz * (0.4 + 0.8 * sin(aLife * 3.14159)), 0.0, 42.0);
}
`,hM=`
in vec3 v_color;
in float v_life;

out vec4 fragColor;

void main() {
  if (v_life <= 0.001) discard;
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float rr = dot(p, p);
  if (rr > 1.0) discard;

  float rays = exp(-abs(p.x) * 20.0) * exp(-abs(p.y) * 2.5)
             + exp(-abs(p.y) * 20.0) * exp(-abs(p.x) * 2.5);
  float glow = 1.05 * exp(-rr * 18.0) + 0.24 * rays;
  float fade = pow(max(1e-4, v_life), 0.75);

  fragColor = vec4(v_color * glow * fade, 1.0);
}
`,Fc=class{constructor(){this.positions=new Float32Array(zi*3),this.velocities=new Float32Array(zi*3),this.colors=new Float32Array(zi*3),this.sizes=new Float32Array(zi),this.ages=new Float32Array(zi),this.maxAges=new Float32Array(zi),this.lives=new Float32Array(zi),this.cursor=0,this.geometry=new We,this.geometry.setAttribute("position",new ve(this.positions,3)),this.geometry.setAttribute("aColor",new ve(this.colors,3)),this.geometry.setAttribute("aSize",new ve(this.sizes,1)),this.geometry.setAttribute("aLife",new ve(this.lives,1)),this.uniforms={u_pixelScale:{value:500}},this.material=new ze({glslVersion:rn,uniforms:this.uniforms,vertexShader:cM,fragmentShader:hM,transparent:!0,depthWrite:!1,depthTest:!1,blending:ut}),this.points=new ht(this.geometry,this.material),this.points.frustumCulled=!1}trigger(e,t){for(let i=0;i<90;i++){let r=this.cursor;this.cursor=(this.cursor+1)%zi;let a=r*3;this.positions[a]=e.x+(Math.random()-.5)*.25,this.positions[a+1]=e.y+(Math.random()-.5)*.25,this.positions[a+2]=e.z+(Math.random()-.5)*.25;let o=Math.random()*Math.PI*2,l=Math.acos(2*Math.random()-1),c=1.6+Math.random()*4.2;this.velocities[a]=Math.sin(l)*Math.cos(o)*c,this.velocities[a+1]=Math.cos(l)*c*.85+.85,this.velocities[a+2]=Math.sin(l)*Math.sin(o)*c;let h=t[i%t.length];this.colors[a]=h[0],this.colors[a+1]=h[1],this.colors[a+2]=h[2],this.sizes[r]=.2+Math.random()*.34,this.ages[r]=0,this.maxAges[r]=.75+Math.random()*.85,this.lives[r]=1}this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aColor.needsUpdate=!0,this.geometry.attributes.aSize.needsUpdate=!0,this.geometry.attributes.aLife.needsUpdate=!0}update(e,t){this.uniforms.u_pixelScale.value=t;let n=!1;for(let i=0;i<zi;i++){if(this.lives[i]<=0)continue;n=!0,this.ages[i]+=e;let r=this.ages[i]/this.maxAges[i];if(r>=1){this.lives[i]=0;continue}this.lives[i]=1-r;let a=i*3,o=Math.exp(-e*2.1);this.velocities[a]*=o,this.velocities[a+1]=this.velocities[a+1]*o-.75*e,this.velocities[a+2]*=o,this.positions[a]+=this.velocities[a]*e,this.positions[a+1]+=this.velocities[a+1]*e,this.positions[a+2]+=this.velocities[a+2]*e}n&&(this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aLife.needsUpdate=!0)}dispose(){this.geometry.dispose(),this.material.dispose()}};var uM=`
out vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,fM=`
uniform vec3 u_color;
uniform float u_opacity;
in vec2 vUv;
out vec4 fragColor;

void main() {
  float side = (vUv.y - 0.5) * 2.0;
  float along = clamp(vUv.x, 0.0, 1.0);
  float headT = (along - 0.94) * 18.0;
  float headGlow = exp(-headT * headT) * exp(-side * side * 5.0);
  float alongSafe = max(1e-4, along);
  float tail = pow(alongSafe, 2.3) * smoothstep(0.0, 0.12, along);
  float core = exp(-side * side * (10.5 - 5.5 * along));
  vec3 col = u_color * (tail * core * 0.72 + headGlow * 1.1)
           + vec3(1.0, 0.96, 0.90) * (headGlow * 1.45 + tail * core * 0.35 * pow(alongSafe, 4.0));
  fragColor = vec4(col * u_opacity, 1.0);
}
`,kc=class{constructor(e=3.5){this.positions=new Float32Array(12),this.geometry=new We,this.posAttr=new ve(this.positions,3),this.posAttr.setUsage(Tu),this.geometry.setAttribute("position",this.posAttr),this.geometry.setAttribute("uv",new ve(new Float32Array([0,0,0,1,1,0,1,1]),2)),this.geometry.setIndex([0,1,2,2,1,3]),this.uniforms={u_color:{value:new F(1,.9,.7)},u_opacity:{value:0}},this.material=new ze({glslVersion:rn,uniforms:this.uniforms,vertexShader:uM,fragmentShader:fM,transparent:!0,depthWrite:!1,depthTest:!1,side:Et,blending:ut}),this.mesh=new Ye(this.geometry,this.material),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.active=!1,this.cooldown=e,this.age=0,this.duration=1.4,this.speed=24,this.trailLength=16,this.halfWidth=.22,this.startPos=new F,this.dir=new F,this._head=new F,this._tail=new F,this._forwardXZ=new F,this._rightXZ=new F,this._viewDir=new F,this._side=new F}_spawn(e){this._forwardXZ.set(-e.position.x,0,-e.position.z),this._forwardXZ.lengthSq()<1e-4?this._forwardXZ.set(0,0,-1):this._forwardXZ.normalize(),this._rightXZ.set(-this._forwardXZ.z,0,this._forwardXZ.x);let t=26+Math.random()*11,n=Math.random()<.5?1:-1,i=n*(7+Math.random()*9),r=11.5+Math.random()*7.5;this.startPos.copy(this._forwardXZ).multiplyScalar(t).addScaledVector(this._rightXZ,i),this.startPos.y=r;let a=-n*(15+Math.random()*11),o=-(5+Math.random()*4.5),l=(Math.random()-.5)*6;this.dir.set(0,o,0).addScaledVector(this._rightXZ,a).addScaledVector(this._forwardXZ,l).normalize(),this.duration=1.2+Math.random()*.45,this.speed=21+Math.random()*9,this.trailLength=13+Math.random()*6,this.halfWidth=.18+Math.random()*.08,this.age=0,this.active=!0,this.mesh.visible=!0}update(e,t,n,i){if(n<.98){this.mesh.visible=!1;return}if(!this.active){if(this.cooldown-=e,this.cooldown>0)return;this._spawn(t)}this.age+=e;let r=this.age/this.duration;if(r>=1){this.active=!1,this.mesh.visible=!1,this.cooldown=6.5+Math.random()*5;return}let a=Math.min(1,r/.15),o=1-Math.max(0,Math.min(1,(r-.65)/.35)),l=a*a*o*o;i&&this.uniforms.u_color.value.copy(i),this.uniforms.u_opacity.value=l*.95;let c=this.speed*this.age;this._head.copy(this.startPos).addScaledVector(this.dir,c);let h=Math.min(this.trailLength,c*.85+.6);this._tail.copy(this._head).addScaledVector(this.dir,-h),this._viewDir.subVectors(t.position,this._head).normalize(),this._side.crossVectors(this.dir,this._viewDir),this._side.lengthSq()<1e-6?this._side.set(0,1,0):this._side.normalize(),this._side.multiplyScalar(this.halfWidth);let u=this.positions;u[0]=this._tail.x-this._side.x,u[1]=this._tail.y-this._side.y,u[2]=this._tail.z-this._side.z,u[3]=this._tail.x+this._side.x,u[4]=this._tail.y+this._side.y,u[5]=this._tail.z+this._side.z,u[6]=this._head.x-this._side.x,u[7]=this._head.y-this._side.y,u[8]=this._head.z-this._side.z,u[9]=this._head.x+this._side.x,u[10]=this._head.y+this._side.y,u[11]=this._head.z+this._side.z,this.posAttr.needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}};var Si=(s,e,t)=>Math.max(e,Math.min(t,s)),Qa=(s,e,t)=>{let n=Si((t-s)/(e-s),0,1);return n*n*(3-2*n)};var $t=Math.PI*2,Hr=1.2,km=["circle","heart","star","roundedRect"];function dM(s){let e=new Er;if(s==="heart"){for(let r=0;r<=48;r++){let a=r/48*$t,o=16*Math.pow(Math.sin(a),3),l=13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a),c=o/33,h=l/33+.055;r===0?e.moveTo(c,h):e.lineTo(c,h)}return e}if(s==="star"){for(let a=0;a<=10;a++){let o=Math.PI/2+a*Math.PI/5,l=a%2===0?.52:.28,c=Math.cos(o)*l,h=Math.sin(o)*l-.015;a===0?e.moveTo(c,h):e.lineTo(c,h)}return e}let t=.42,n=.018;return e.moveTo(-t+n,-t),e.lineTo(t-n,-t),e.quadraticCurveTo(t,-t,t,-t+n),e.lineTo(t,t-n),e.quadraticCurveTo(t,t,t-n,t),e.lineTo(-t+n,t),e.quadraticCurveTo(-t,t,-t,t-n),e.lineTo(-t,-t+n),e.quadraticCurveTo(-t,-t,-t+n,-t),e}function pM(s,e=.022){let t=s.length,n=[],i=[];for(let a=0;a<t;a++){let o=s[a];n.push(o.x,o.y,-e),n.push(o.x,o.y,e)}for(let a=0;a<t-1;a++){let o=a*2,l=o+1,c=o+2,h=o+3;i.push(o,c,l,l,c,h)}let r=new We;return r.setAttribute("position",new Ke(n,3)),r.setIndex(i),r.computeVertexNormals(),r}function mM(s,e){let n=document.createElement("canvas");n.width=512,n.height=512;let i=n.getContext?.("2d",{colorSpace:"srgb"})||n.getContext?.("2d");if(i&&typeof i.createLinearGradient=="function"&&s?.length){let a=c=>[256+c.x/1.24*512,256-c.y/1.24*512],o=()=>{i.beginPath(),s.forEach((c,h)=>{let[u,f]=a(c);h===0?i.moveTo(u,f):i.lineTo(u,f)}),i.closePath()};i.save(),i.shadowColor="rgba(255, 224, 152, 0.78)",i.shadowBlur=24,i.strokeStyle="rgba(255, 224, 152, 0.55)",i.lineWidth=18,i.lineJoin="round",o(),i.stroke(),i.restore();let l=i.createLinearGradient(0,0,512,512);l.addColorStop(0,"#f8dfaf"),l.addColorStop(.28,"#d9a85b"),l.addColorStop(.55,"#9d7236"),l.addColorStop(.8,"#ebc587"),l.addColorStop(1,"#b17e3c"),i.strokeStyle=l,i.lineWidth=13,i.lineJoin="round",o(),i.stroke(),i.strokeStyle="rgba(255, 244, 212, 0.85)",i.lineWidth=3,i.lineJoin="round",o(),i.stroke()}let r=new gi(n);return r.colorSpace=Tt,r.generateMipmaps=!0,r.minFilter=bn,r.magFilter=lt,r.anisotropy=Math.min(8,e?.capabilities?.getMaxAnisotropy?.()||4),r}var gM=[{id:"demo-lantern",title:"\u5C81\u672B\u6696\u706F",sub:"WARM LANTERNS",c0:"#2d1521",c1:"#8b3e2f",c2:"#f6c86e",motif:"lantern"},{id:"demo-firework",title:"\u661F\u6CB3\u70DF\u706B",sub:"STARLIGHT SKY",c0:"#0d192e",c1:"#1e3c58",c2:"#ffd984",motif:"firework"},{id:"demo-hearth",title:"\u56F4\u7089\u591C\u8BDD",sub:"COZY NIGHT",c0:"#1f1612",c1:"#59331e",c2:"#f8be6f",motif:"hearth"},{id:"demo-journey",title:"\u5954\u8D74\u65B0\u7A0B",sub:"NEW HORIZON",c0:"#0d221c",c1:"#1e5442",c2:"#f5d27a",motif:"horizon"},{id:"demo-joy",title:"\u5C81\u5C81\u5E38\u6B22\u6109",sub:"ETERNAL JOY",c0:"#23162b",c1:"#4f2c5c",c2:"#f7c5df",motif:"blossom"},{id:"demo-dawn",title:"\u65B0\u5149\u542F\u5E55",sub:"FIRST DAWN",c0:"#0e1d1e",c1:"#234c49",c2:"#ffe194",motif:"moon"}];function bM(s){if(typeof document>"u"||typeof document.createElement!="function")return null;let e=512,t=document.createElement("canvas");if(!t)return null;t.width=e,t.height=e;let n=t.getContext?.("2d",{colorSpace:"srgb"})||t.getContext?.("2d");if(!n||typeof n.createLinearGradient!="function")return null;let i=n.createLinearGradient(0,0,e*.85,e);i.addColorStop(0,s.c0),i.addColorStop(.58,s.c1),i.addColorStop(1,"#120f17"),n.fillStyle=i,n.fillRect(0,0,e,e);let r=n.createRadialGradient(e*.5,e*.42,12,e*.5,e*.42,220);r.addColorStop(0,s.c2+"dd"),r.addColorStop(.28,s.c2+"4d"),r.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=r,n.fillRect(0,0,e,e);let a=s.title.charCodeAt(0)*137+91,o=()=>(a=a*16807%2147483647,(a-1)/2147483646);for(let l=0;l<42;l++){let c=o()*e,h=o()*e*.88,u=1.2+o()*3.8;n.fillStyle=l%3===0?"rgba(255,248,220,0.82)":s.c2+"99",n.beginPath(),n.arc(c,h,u,0,$t),n.fill()}if(n.save(),s.motif==="lantern")for(let[l,c,h]of[[190,200,34],[310,175,42],[250,250,28]])n.fillStyle="#ffdf88",n.beginPath(),n.ellipse(l,c,h*.72,h,0,0,$t),n.fill(),n.strokeStyle="rgba(255,190,90,0.5)",n.lineWidth=2,n.beginPath(),n.moveTo(l,c+h),n.lineTo(l,c+h+22),n.stroke();else if(s.motif==="firework"){n.strokeStyle=s.c2,n.lineWidth=2.2;for(let l=0;l<20;l++){let c=l/20*$t;n.globalAlpha=.45+o()*.5,n.beginPath(),n.moveTo(256+Math.cos(c)*16,200+Math.sin(c)*16),n.lineTo(256+Math.cos(c)*(88+o()*38),200+Math.sin(c)*(88+o()*38)),n.stroke()}}else if(s.motif==="hearth")n.fillStyle="#fff0b8",n.beginPath(),n.moveTo(256,128),n.bezierCurveTo(306,186,304,256,256,266),n.bezierCurveTo(208,256,206,186,256,128),n.fill(),n.fillStyle="rgba(255,160,72,0.55)",n.beginPath(),n.ellipse(256,274,96,16,0,0,$t),n.fill();else if(s.motif==="horizon")n.fillStyle="rgba(8, 20, 18, 0.65)",n.beginPath(),n.moveTo(0,320),n.quadraticCurveTo(130,238,260,286),n.quadraticCurveTo(390,224,512,312),n.lineTo(512,512),n.lineTo(0,512),n.closePath(),n.fill(),n.fillStyle="#fff4c8",n.beginPath(),n.arc(256,226,40,0,$t),n.fill();else if(s.motif==="blossom"){n.fillStyle="rgba(255,220,238,0.88)";for(let l=0;l<5;l++){let c=l/5*$t-Math.PI/2;n.beginPath(),n.ellipse(256+Math.cos(c)*34,208+Math.sin(c)*34,24,16,c,0,$t),n.fill()}n.fillStyle="#ffe59c",n.beginPath(),n.arc(256,208,12,0,$t),n.fill()}else n.fillStyle="#fff6d6",n.beginPath(),n.arc(256,202,58,0,$t),n.fill(),n.fillStyle=s.c1,n.beginPath(),n.arc(278,188,52,0,$t),n.fill();return n.restore(),n.strokeStyle="rgba(255, 234, 184, 0.42)",n.lineWidth=2,n.beginPath(),n.arc(e/2,e/2,e*.43,0,$t),n.stroke(),typeof n.fillText=="function"&&(n.textAlign="center",n.textBaseline="middle",n.fillStyle="rgba(255, 248, 228, 0.96)",n.shadowColor="rgba(0, 0, 0, 0.72)",n.shadowBlur=12,n.font='400 48px "Ma Shan Zheng", "Long Cang", "STKaiti", "KaiTi", serif',n.fillText(s.title,e/2,e*.72),n.shadowBlur=0,n.fillStyle="rgba(255, 230, 178, 0.72)",n.font="500 13px system-ui, -apple-system, sans-serif",n.fillText(s.sub,e/2,e*.8)),t}var Nc=class{constructor(e){this.renderer=e,this.group=new Dt,this.items=[],this.visible=!0,this.anyOpacityVisible=!1,this.themeAccent=new Xe("#f9dda0"),this._camDir=new F,this._targetPos=new F,this._lookDummy=new At,this._orbitDummy=new At,this._orbitLookAt=new F,this._orbitPos=new F,this._projVec=new F,this._worldPos=new F,this._camRight=new F,this._camUp=new F,this._raycaster=new ri,this._pointer=new we,this._localRay=new Hn,this._inverse=new Ze,this.photoRadius=.46,this.frameSize=1.24,this.sharedPhotoGeom=new Sr(this.photoRadius,64),this.sharedBackGeom=this.sharedPhotoGeom.clone();let t=this.sharedBackGeom.getAttribute("uv");for(let n=0;n<t.count;n++)t.setX(n,1-t.getX(n));this.sharedFrameGeom=new Sr(this.frameSize*.5,64),this.sharedFrameTex=this._createLuminousRingTexture(),this.sharedRimGeom=new va(.505,.505,.038,64,1,!0),this.sharedRimGeom.rotateX(Math.PI/2),this.shapeKits={circle:{photoGeom:this.sharedPhotoGeom,backGeom:this.sharedBackGeom,frameGeom:this.sharedFrameGeom,frameTex:this.sharedFrameTex,rimGeom:this.sharedRimGeom}};for(let n of["heart","star","roundedRect"]){let i=dM(n),r=i.getPoints(48),a=new Ca(i,16),o=a.getAttribute("position"),l=a.getAttribute("uv");if(o&&l){let p=n==="roundedRect"?.84:n==="star"?1.04:.96;for(let b=0;b<o.count;b++)l.setXY(b,Si(o.getX(b)/p+.5,0,1),Si(o.getY(b)/p+.5,0,1));l.needsUpdate=!0}let c=a.clone(),h=c.getAttribute("uv");for(let p=0;p<h.count;p++)h.setX(p,1-h.getX(p));let u=pM(r,.022),f=new Gt(this.frameSize,this.frameSize),d=mM(r,this.renderer);this.shapeKits[n]={photoGeom:a,backGeom:c,frameGeom:f,frameTex:d,rimGeom:u}}this._sortList=[],this._layoutList=[],this.uploads=[],this.loading=!1}hasVisiblePhotos(){return this.visible&&this.items.length>0}getTrackCount(){return $u(this.visible?this.items.length:0)}getUserItems(){return this.items.filter(e=>!e.isDemo)}clearDemoPhotos(){let e=[],t=!1;for(let n of this.items)n.isDemo?(this._disposeItem(n),t=!0):e.push(n);t&&(this.items=e,this._relayout())}seedDefaultMemoryPhotos(){if(!(this.getUserItems().length>0)&&!this.items.some(e=>e.isDemo))for(let e of gM){let t=bM(e);this.addPhoto({id:e.id,dataUrl:"",isDemo:!0,canvas:t})}}shouldRender(){return this.hasVisiblePhotos()&&this.anyOpacityVisible}setVisible(e){this.visible=!!e,this.visible||(this.anyOpacityVisible=!1,this.group.visible=!1)}setThemeAccent(e){this.themeAccent.set(e);let t=new Xe("#ffffff").lerp(this.themeAccent,.15);for(let n of this.items)n.frameMat.color.copy(t)}_createLuminousRingTexture(){let i=this.photoRadius/this.frameSize*512-2,r=209,a=document.createElement("canvas");a.width=512,a.height=512;let o=a.getContext("2d",{colorSpace:"srgb"})||a.getContext("2d"),l=o.createRadialGradient(256,256,r-1,256,256,246);l.addColorStop(0,"rgba(255, 220, 151, 0.18)"),l.addColorStop(.45,"rgba(255, 210, 125, 0.06)"),l.addColorStop(1,"rgba(255, 190, 80, 0)"),o.fillStyle=l,o.beginPath(),o.arc(256,256,246,0,$t),o.arc(256,256,r-1,0,$t),o.fill("evenodd"),o.save(),o.beginPath(),o.arc(256,256,r,0,Math.PI*2),o.arc(256,256,i,0,Math.PI*2),o.clip("evenodd");let c=o.createLinearGradient(256-r,256-r,256+r,256+r);c.addColorStop(0,"#f8dfaf"),c.addColorStop(.24,"#d9a85b"),c.addColorStop(.5,"#8f642f"),c.addColorStop(.76,"#ebc587"),c.addColorStop(1,"#a27035"),o.fillStyle=c,o.fillRect(0,0,512,512);let h=(i+r)*.5,u=o.createRadialGradient(256,256,i,256,256,r);u.addColorStop(0,"rgba(255, 237, 194, 0.12)"),u.addColorStop(.58,"rgba(255, 242, 215, 0.31)"),u.addColorStop(1,"rgba(255, 232, 188, 0.10)"),o.strokeStyle=u,o.lineWidth=r-i,o.beginPath(),o.arc(256,256,h,0,Math.PI*2),o.stroke(),o.restore(),o.strokeStyle="rgba(255, 235, 190, 0.66)",o.lineWidth=2,o.beginPath(),o.arc(256,256,r-1.5,0,Math.PI*2),o.stroke(),o.strokeStyle="rgba(255, 229, 179, 0.45)",o.lineWidth=1.5,o.beginPath(),o.arc(256,256,i+2.5,0,Math.PI*2),o.stroke(),o.strokeStyle="rgba(255, 242, 213, 0.58)",o.lineWidth=3,o.lineCap="round",o.beginPath(),o.arc(256,256,r-5,-2.38,-1.72),o.stroke();let f=new gi(a);return f.colorSpace=Tt,f.generateMipmaps=!0,f.minFilter=bn,f.magFilter=lt,f.anisotropy=Math.min(8,this.renderer?.capabilities?.getMaxAnisotropy?.()||4),f}enqueuePrint(e,t){t?this.uploads.unshift({...e,large:t}):this.uploads.push(e),this.loading||(this.loading=!0,requestAnimationFrame(()=>this.uploadPrint()))}async uploadPrint(){let e=this.uploads.shift();if(!e){this.loading=!1;return}let{tex:t,cardGroup:n,dataUrl:i,large:r}=e;try{if(!n.parent||t.userData.large)return;let a=new Image;if(a.decoding="async",a.src=await ASSETS.picture(i),await a.decode(),!n.parent)return;let o=Math.min(1,(r?1536:384)/Math.max(a.naturalWidth,a.naturalHeight)),l=document.createElement("canvas");l.width=Math.round(a.naturalWidth*o),l.height=Math.round(a.naturalHeight*o);let c=l.getContext("2d",{colorSpace:"srgb"});c&&(c.imageSmoothingQuality="high",c.drawImage(a,0,0,l.width,l.height)),t.image&&t.dispose(),t.image=c?l:a,t.userData.large=!!r,t.needsUpdate=!0,this.renderer?.initTexture?.(t)}catch(a){console.warn("\u7167\u7247\u8F7D\u5165\u5931\u8D25",a.name)}finally{this.uploads.length?requestAnimationFrame(()=>this.uploadPrint()):this.loading=!1}}addPhoto({id:e,dataUrl:t,isDemo:n=!1,canvas:i=null,aspect:r}){if(n||this.clearDemoPhotos(),this.items.some(M=>M.id===e))return;let a=new Dt;a.scale.setScalar(.001),a.visible=!1;let o=new Ft;o.colorSpace=Tt,o.generateMipmaps=!0,o.minFilter=bn,o.magFilter=lt,o.anisotropy=Math.min(16,this.renderer?.capabilities?.getMaxAnisotropy?.()||8),i?(o.image=i,o.needsUpdate=!0):this.enqueuePrint({tex:o,cardGroup:a,dataUrl:t},!1);let l=new Wt({map:o,transparent:!0,opacity:1,toneMapped:!1,depthWrite:!1,depthTest:!0}),c=Number.isFinite(r)&&r>0,h=c?1.12*Math.min(1,r):1.1,u=c?1.12/Math.max(1,r):1.1,f=c?"roundedRect":km[this.items.length%km.length],d=this.shapeKits[f]||this.shapeKits.circle,p=new Ye(d.photoGeom,l);p.position.z=.022;let b=new Dt,g=new Wt({color:"#b88948",transparent:!0,toneMapped:!1,depthWrite:!1,depthTest:!0,side:Et}),m=new Ye(d.rimGeom,g),x=new Ye(d.backGeom,l);x.rotation.y=Math.PI,x.position.z=-p.position.z;let v=new Xe("#ffffff").lerp(this.themeAccent,.15),y=new Wt({map:d.frameTex,color:v,transparent:!0,opacity:0,toneMapped:!1,depthWrite:!1,depthTest:!0,side:Et}),w=new Ye(d.frameGeom,y);c&&b.scale.set(h/.84,u/.84,1),b.add(m,w,x,p),a.add(b),this.group.add(a);let A=(this.items.length*1.618+.37)%1;this.items.push({id:e,dataUrl:t,isDemo:!!n,shapeKind:f,orbitR:6.1,orbitAngle:0,orbitTier:0,cardW:h,cardH:u,cardGroup:a,coin:b,rim:m,back:x,metal:g,frameMesh:w,photoMesh:p,photoMat:l,frameMat:y,tex:o,treeBase:new F,scatterBase:new F,targetPos:new F,screenPos:new we,baseScreenPos:new we,screenRadius:0,depth:0,phase:A*Math.PI*2,isFocused:!1,hasOrbitInit:!1,flipTime:Hr,flipStart:0,currentOpacity:0,sortDepth:0}),this._relayout()}removePhoto(e){let t=this.items.findIndex(i=>i.id===e);if(t===-1)return;let[n]=this.items.splice(t,1);this._disposeItem(n),this.items.length===0?(this.anyOpacityVisible=!1,this.group.visible=!1,this._sortList.length=0):this._relayout()}clear(){this.uploads.length=0;for(let e of this.items)this._disposeItem(e);this.items=[],this.anyOpacityVisible=!1,this.group.visible=!1,this._sortList.length=0}_disposeItem(e){this.group.remove(e.cardGroup),e.tex.dispose(),e.photoMat.dispose(),e.frameMat.dispose(),e.metal.dispose()}_relayout(){let e=this.items.length;if(!e)return;let t=Math.max(1,$u(e)),n=Math.floor(e/t),i=e%t,r=0;for(let a=0;a<t;a++){let o=n+(a<i?1:0),l=zr[a];for(let c=0;c<o;c++){let h=this.items[r++],u=c/o*$t+.35+a*.55;h.orbitR=l,h.orbitAngle=u,h.orbitTier=a,Zu(l,u,h.treeBase),h.hasOrbitInit||h.cardGroup.position.copy(h.treeBase)}}for(let a=0;a<e;a++){let o=this.items[a],l=a/e*Math.PI*2+.4,c=6.8+a%3*1.5,h=2.2+a*.618%1*5;o.scatterBase.set(c*Math.cos(l),h,c*Math.sin(l))}}pickNearestToScreenPoint(e,t=0,n=0,i=null,r=1/0){if(!this.items.length)return null;let a=null,o=1/0;for(let l of this.items){if(this.items.length>1&&l.id===i||Number.isFinite(r)&&!l.cardGroup.visible||(l.cardGroup.getWorldPosition(this._worldPos),this._projVec.copy(this._worldPos).project(e),this._projVec.z<-1||this._projVec.z>1))continue;let c=Math.hypot(this._projVec.x-t,this._projVec.y-n);c<=r&&c<o&&(o=c,a=l.id)}return a||(Number.isFinite(r)?null:this.items[0].id)}focusFlipRemaining(e){let t=this.items.find(n=>n.id===e);return t?t.isFocused?Hr-t.flipTime:Hr:0}pickAtScreenPoint(e,t,n,i,r=0,a=1/0){if(!this.shouldRender()||Math.abs(t)>1||Math.abs(n)>1)return null;e.updateMatrixWorld(),this._raycaster.setFromCamera(this._pointer.set(t,n),e);let o=e.projectionMatrix.elements[5]*i*.5,l=null,c=1/0,h=null,u=!1;for(let f of this.items){if(!f.cardGroup.visible||f.currentOpacity<.16)continue;f.photoMesh.updateWorldMatrix(!0,!1);let d=f.photoMesh.matrixWorld,p=-this._worldPos.setFromMatrixPosition(d).applyMatrix4(e.matrixWorldInverse).z;if(p<=e.near||p>=e.far)continue;let b=this._localRay.copy(this._raycaster.ray).applyMatrix4(this._inverse.copy(d).invert());if(Math.abs(b.direction.z)<1e-5)continue;let g=-b.origin.z/b.direction.z;if(g<=0)continue;b.at(g,this._worldPos);let m=f.shapeKind==="roundedRect",x=m?Math.max(Math.abs(this._worldPos.x),Math.abs(this._worldPos.y)):Math.hypot(this._worldPos.x,this._worldPos.y),v=m?.42:this.photoRadius,y=this._worldPos.applyMatrix4(d).distanceTo(this._raycaster.ray.origin);if(Number.isFinite(a)&&-this._worldPos.applyMatrix4(e.matrixWorldInverse).z>a)continue;let w=f.cardGroup.scale.x;x<=v&&y<c?(l=f.id,c=y):r&&x>v&&x<=v+r*p/(o*w)&&(u||=h!==null,h=f.id)}return l||(u?null:h)}_spaceCards(e,t,n,i){let r=this._layoutList;r.length=0;let a=e.aspect,o=a<.9,l=1,c=o?1.22:1;for(let h of this.items){if(h.depth=-this._projVec.copy(h.targetPos).applyMatrix4(e.matrixWorldInverse).z,h.depth<=e.near)continue;let u=h.depth*i;if(this._projVec.copy(h.targetPos).project(e),h.screenPos.set(this._projVec.x*a,this._projVec.y),h.screenRadius=Math.min(.29,Math.hypot(h.cardW,h.cardH)*.5*n/u),o){let f=h.screenRadius+.025;l=Math.min(l,(a-f)/Math.max(.01,Math.abs(h.screenPos.x))),c=Math.min(c,(.84-f)/Math.max(.01,Math.abs(h.screenPos.y)))}else if(Math.abs(h.screenPos.x)>a||Math.abs(h.screenPos.y)>1)continue;h.baseScreenPos.copy(h.screenPos),r.push(h)}for(let h of r)h.screenPos.x*=Math.max(0,l),h.screenPos.y*=c;for(let h=0;h<6;h++)for(let u=0;u<r.length;u++){let f=r[u];for(let d=u+1;d<r.length;d++){let p=r[d],b=p.screenPos.x-f.screenPos.x,g=p.screenPos.y-f.screenPos.y,m=f.screenRadius+p.screenRadius+.018,x=Math.hypot(b,g);if(x>=m)continue;let v=(m-x)*.5,y=x>1e-6?b/x*v:v,w=x>1e-6?g/x*v:0;f.screenPos.x=Si(f.screenPos.x-y,-a+f.screenRadius,a-f.screenRadius),f.screenPos.y=Si(f.screenPos.y-w,-1+f.screenRadius,1-f.screenRadius),p.screenPos.x=Si(p.screenPos.x+y,-a+p.screenRadius,a-p.screenRadius),p.screenPos.y=Si(p.screenPos.y+w,-1+p.screenRadius,1-p.screenRadius)}}this._camRight.setFromMatrixColumn(e.matrixWorld,0),this._camUp.setFromMatrixColumn(e.matrixWorld,1);for(let h of r){let u=h.depth*i*t;h.targetPos.addScaledVector(this._camRight,(h.screenPos.x-h.baseScreenPos.x)*u),h.targetPos.addScaledVector(this._camUp,(h.screenPos.y-h.baseScreenPos.y)*u)}}update(e,t,n,i,r,a,o,l=null,c=!1){if(!this.hasVisiblePhotos()){this.anyOpacityVisible=!1,this.group.visible=!1,this._sortList.length=0;return}let h=Qa(.74,.98,o);if(h<=.001){for(let M of this.items)M.hasOrbitInit=!1;this.anyOpacityVisible=!1,this.group.visible=!1,this._lastIntroProgress=o;return}this.group.visible=!0;let u=Qa(0,1,a),f=.32+.68*Qa(.36,.92,o),d=Qa(.18,.72,a),p=t*.025,b=Math.cos(p),g=Math.sin(p);n.updateMatrixWorld(),n.getWorldDirection(this._camDir);let m=n.fov*Math.PI/180,x=Math.tan(m*.5),v=0;this._sortList.length=0;let y=n.aspect>=.9?1.85:1.38,w=(n.aspect>=.9?.94:.77)*h*Si(Math.sqrt(8/Math.max(1,this.items.length)),.76,1),A=(.05+y*d)*h*Math.min(1,.8+n.aspect*.2)*Si(Math.sqrt(14/this.items.length),.72,1);for(let M of this.items){let _=t*.65+M.phase,S=M.orbitAngle+t*Fm(M.orbitTier||0);Zu((M.orbitR||zr[0])*f,S,this._orbitPos);let P=this._orbitPos.x,E=this._orbitPos.y,R=this._orbitPos.z,I=M.scatterBase.x*b-M.scatterBase.z*g+Math.cos(_*.73)*.18,D=M.scatterBase.x*g+M.scatterBase.z*b,N=M.scatterBase.y+Math.sin(_)*.2;M.targetPos.set(P+(I-P)*u,E+(N-E)*u,R+(D-R)*u)}d>.01&&this._spaceCards(n,u,A,x);for(let M of this.items){let _=i==="FOCUS"&&M.id===r,S=(i==="SCATTER"||i==="TREE")&&M.id===l,P=_?1:w+(A-w)*u,E=-this._projVec.copy(M.targetPos).applyMatrix4(n.matrixWorldInverse).z,I=.74-.24*Si((E-14)/18,0,1),D=S?.96:I+(1-I)*u,N=c||!M.tex.image?0:_?1:(i==="FOCUS"?.16:D)*h,O=this._targetPos.copy(M.targetPos);if(_){let H=M.cardW*.5/(.82*x*n.aspect),W=M.cardH*.5/(.72*x),X=Math.max(H,W,1.2)+.022;if(O.copy(n.position).addScaledVector(this._camDir,X),!M.isFocused){if(!M.isDemo&&!M.tex.userData.large){let{tex:J,cardGroup:de,dataUrl:ue}=M;this.enqueuePrint({tex:J,cardGroup:de,dataUrl:ue},!0)}M.flipTime=0,M.flipStart=M.coin.rotation.y%$t}}if(M.isFocused=_,M.flipTime<Hr){M.flipTime=Math.min(Hr,M.flipTime+e);let H=M.flipTime/Hr,W=(2+Math.ceil(M.flipStart/$t))*$t;M.coin.rotation.y=fn.lerp(M.flipStart,W,Qa(0,1,H)),M.coin.rotation.z=.12*Math.sin(Math.PI*H)}this._lookDummy.position.copy(O),this._lookDummy.lookAt(n.position),!_&&u>.01&&this._lookDummy.rotateZ(.037*u*Math.sin(t*.65+M.phase)),!_&&!S&&u<.99&&(this._orbitDummy.position.copy(O),this._orbitLookAt.set(O.x*.25+n.position.x*.75,Ju*.25+n.position.y*.75,O.z*.25+n.position.z*.75),this._orbitDummy.lookAt(this._orbitLookAt),this._orbitDummy.quaternion.slerp(this._lookDummy.quaternion,u),this._lookDummy.quaternion.copy(this._orbitDummy.quaternion));let C=1-Math.exp(-e*(_?6.2:5.5));if(!M.hasOrbitInit)M.cardGroup.position.copy(O),M.cardGroup.quaternion.copy(this._lookDummy.quaternion),M.cardGroup.scale.setScalar(P),M.hasOrbitInit=!0;else if(i==="TREE"&&u<.002&&!_){M.cardGroup.position.distanceToSquared(O)<.16||o<.99||(this._lastIntroProgress??0)<.99?M.cardGroup.position.copy(O):M.cardGroup.position.lerp(O,1-Math.exp(-e*9)),M.cardGroup.quaternion.slerp(this._lookDummy.quaternion,C);let H=M.cardGroup.scale.x,W=H+(P-H)*C;M.cardGroup.scale.setScalar(W)}else{M.cardGroup.position.lerp(O,C),M.cardGroup.quaternion.slerp(this._lookDummy.quaternion,C);let H=M.cardGroup.scale.x,W=H+(P-H)*C;M.cardGroup.scale.setScalar(W)}let U=c?1-Math.exp(-e*18):1-Math.exp(-e*8);M.currentOpacity+=(N-M.currentOpacity)*U,N===0&&M.currentOpacity<.01&&(M.currentOpacity=0),c&&M.currentOpacity===0&&(M.hasOrbitInit=!1);let z=M.currentOpacity>.004;M.cardGroup.visible=z,z&&(M.photoMat.opacity=M.currentOpacity,M.metal.opacity=M.currentOpacity,M.frameMat.opacity+=(M.currentOpacity*(S?1:.88)-M.frameMat.opacity)*(1-Math.exp(-e*12)),M.sortDepth=_?-1:-this._projVec.copy(M.cardGroup.position).applyMatrix4(n.matrixWorldInverse).z,this._sortList.push(M),v=Math.max(v,M.currentOpacity))}if(this._sortList.length>0){this._sortList.sort((M,_)=>_.sortDepth-M.sortDepth);for(let M=0;M<this._sortList.length;M++){let _=this._sortList[M],S=M*4;_.rim.renderOrder=S,_.frameMesh.renderOrder=S+1,_.back.renderOrder=S+2,_.photoMesh.renderOrder=S+3}}this.anyOpacityVisible=v>.004,this.group.visible=this.anyOpacityVisible,this._lastIntroProgress=o}dispose(){this.clear(),this.sharedPhotoGeom.dispose(),this.sharedBackGeom.dispose(),this.sharedFrameGeom.dispose(),this.sharedFrameTex.dispose(),this.sharedRimGeom.dispose();for(let e of["heart","star","roundedRect"]){let t=this.shapeKits?.[e];t&&(t.photoGeom.dispose(),t.backGeom.dispose(),t.frameGeom.dispose(),t.frameTex.dispose(),t.rimGeom.dispose())}}};var tf=8,Bm=36,xM=2*tf*Math.tan(fn.degToRad(Bm/2)),Uc=4.55,Gr=.64,vM=1,zm=1.2,to=228,eo=10,Nm=136,_M=8,yM=8,MM=[.5,.5,.9,.82],SM={2:[[.46,.285,.84,.39],[.54,.715,.84,.39]],3:[[.49,.5,.84,.265],[.46,.2,.84,.265],[.54,.79,.84,.265]]},wM={2:[[.25,.5,.44,.8],[.75,.5,.44,.8]],3:[[.5,.5,.32,.78],[.165,.47,.3,.78],[.835,.53,.3,.78]]},TM=[.5,.5,.92,.9],EM={2:[[.49,.265,.9,.43],[.51,.735,.9,.43]],3:[[.5,.5,.9,.288],[.49,.182,.9,.288],[.51,.818,.9,.288]]},AM={2:[[.25,.5,.453,.89],[.75,.5,.453,.89]],3:[[.5,.5,.32,.89],[.164,.5,.302,.89],[.836,.5,.302,.89]]},RM=[[],[1],[2],[1,2],[1,2,1],[2,1,2]];function Qu(s,e,t,n,i=1,r=!1){let c=s/e<zm?r?EM:SM:r?AM:wM,h=r?TM:MM,[u,f,d,p]=i===1?h:c[i][n],b=Math.min(s*d,e*p*t)*(i===1?.78:.84);return{x:s*u,y:e*f,width:b,height:b/t}}function CM(s,e,t){let n=e*t,i=new Float32Array(3*n),r=new Float32Array(3*n),a=new Float32Array(n),o=0;for(let l=0;l<t;l++)for(let c=0;c<e;c++){let h=(l*e+c)*4,u=s[h+3]/255;if(u<.08)continue;let f=(c+.5)/e-.5,d=.5-(l+.5)/t,p=Math.sin((h+1)*12.9898)*43758.5453,b=3*o;i[b]=f,i[b+1]=d,i[b+2]=p-Math.floor(p),r[b]=s[h]/255,r[b+1]=s[h+1]/255,r[b+2]=s[h+2]/255,a[o++]=u}return{positions:i.subarray(0,3*o),colors:r.subarray(0,3*o),opacity:a.subarray(0,o),aspect:e/t,width:e,height:t}}async function PM(s,{mobile:e=!1}={}){let t=new Image;/^https?:\/\//i.test(s)&&(t.crossOrigin="anonymous"),t.src=await ASSETS.picture(s),await t.decode();let n=t.naturalWidth,i=t.naturalHeight,r=e?240:310,a=e?22e3:38e3,o=Math.min(r/Math.max(n,i),Math.sqrt(a/(n*i))),l=document.createElement("canvas");l.width=Math.max(1,Math.round(n*o)),l.height=Math.max(1,Math.round(i*o));let c=l.getContext("2d",{willReadFrequently:!0});c.drawImage(t,0,0,l.width,l.height);let{data:h}=c.getImageData(0,0,l.width,l.height),u=CM(h,l.width,l.height);return u.aspect=n/i,u.source=t,u}var IM=`
uniform float u_age;
uniform float u_size;
uniform float u_motion;
uniform float u_detail;
uniform vec2 u_extent;
attribute vec3 aColor;
attribute float aOpacity;
varying vec3 v_color;
varying float v_alpha;

void main() {
  float seed = position.z;
  float form = smoothstep(${Gr}, 1.72, u_age);
  float release = smoothstep(3.20 + seed * 0.22, ${Uc}, u_age);
  float burst = sin(form * 3.14159265);
  vec2 uv = position.xy;
  vec2 direction = normalize(uv + vec2(0.001));
  vec2 tremble = vec2(sin(seed * 73.0 + u_age * 3.0), cos(seed * 47.0 + u_age * 2.4));
  vec2 spread = uv * (mix(0.14, 1.0, form) + (0.28 * burst + 0.11 * release) * u_motion);
  spread += (direction * (seed - 0.35) * 0.12 * burst
    + tremble * (mix(0.003, 0.00045, u_detail) + 0.014 * release)) * u_motion;
  spread.y -= 0.06 * release * u_motion;
  float luma = dot(aColor, vec3(0.2126, 0.7152, 0.0722));
  float relief = (0.17 * luma + 0.045 * (seed - 0.5)) * mix(1.0, 0.10, u_detail)
    + 0.16 * burst * (seed - 0.5);
  vec3 p = vec3(spread * u_extent, relief * min(u_extent.x, u_extent.y));
  float turn = 0.15 * sin(u_age * 1.2) * u_motion * (1.0 - u_detail);
  p.xz = mat2(cos(turn), -sin(turn), sin(turn), cos(turn)) * p.xz;
  vec4 view = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * view;
  gl_PointSize = clamp(u_size * (${tf}.0 / -view.z) * (0.81 + 0.33 * seed), 1.0, 5.0);
  vec2 edgeUv = abs(uv);
  float edge = max(edgeUv.x, edgeUv.y) + 0.10 * min(edgeUv.x, edgeUv.y);
  v_alpha = aOpacity * smoothstep(${Gr}, 1.24, u_age) * (1.0 - release) * mix(1.0, 0.52, u_detail);
  v_alpha *= 1.0 - smoothstep(0.37, 0.51, edge + 0.045 * (seed - 0.5));
  vec3 litColor = clamp(aColor * (1.08 + 0.12 * seed) + vec3(0.035), 0.0, 1.0);
  v_color = mix(litColor, aColor, u_detail);
}
`,Um=`
uniform float u_age;
uniform float u_sparkSize;
uniform float u_motion;
uniform vec2 u_extent;
uniform vec2 u_sparkExtent;
uniform vec2 u_slot;
uniform float u_hue;
uniform vec3 u_accent;
varying vec3 v_color;
varying float v_alpha;

void main() {
  float i = position.x;
  float tail = position.y;
  float seed = fract(sin(i * 17.483 + 0.5) * 47531.33);
  float cooling = fract(sin(i * 41.231 + 2.17) * 46271.71);
  float angle = i * 2.399963;
  // Alternate the sides in the free space around this photo. If the image
  // fills a portrait slot horizontally the bursts move above and below it.
  if (position.z > 0.0) {
    float shell = position.z - 1.0;
    float side = mod(shell, 2.0) * 2.0 - 1.0;
    float pair = floor(shell * 0.5);
    float delay = 0.77 + pair * 0.88 + mod(shell, 2.0) * 0.21;
    float age = u_age - delay;
    if (age < 0.0 || age > 2.45) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      gl_PointSize = 0.0;
      return;
    }
    float t = max(0.0, age - tail * (pair == 2.0 ? 0.55 : 0.25));
    angle += 0.075 * seed;
    vec2 room = u_slot - u_extent;
    bool vertical = room.y > room.x;
    float span = vertical ? room.y : room.x;
    float offset = (vertical ? u_extent.y : u_extent.x) * 0.5 + span * 0.23;
    float crossPos = sin(pair * 2.4 + side * 0.55 - 1.1) * 0.27;
    vec2 center = vertical ? vec2(crossPos * u_slot.x, side * offset)
                           : vec2(side * offset, crossPos * u_slot.y);
    float radius = min(0.245 * min(u_slot.x, u_slot.y), span * 0.34);
    float speed = pair == 1.0 ? 0.86 + 0.15 * seed : sqrt(1.0 - cooling * cooling) * (0.75 + 0.3 * seed);
    bool inner = mod(i, 4.0) == 0.0;
    vec2 ray = vec2(cos(angle), sin(angle)) * speed * (inner ? 0.57 : 1.0);
    vec2 pt = center + radius * (ray * (1.0 - exp(-3.3 * t)) - vec2(0.0, (0.15 + 0.12 * cooling) * t * t));
    float hue = shell * 2.26 + u_hue;
    v_color = inner ? vec3(1.0, 0.86, 0.55) : 0.62 + 0.51 * cos(hue + vec3(0.0, 2.1, 4.2));
    float light = 1.0 - smoothstep(0.36, 1.08 + seed * 0.8, t);
    v_alpha = light * (1.0 - tail) * (0.78 + 0.22 * sin(i + 17.0 * age));
    vec2 edge = abs(pt) - u_extent * 0.5;
    v_alpha *= smoothstep(-0.035, 0.065, max(edge.x, edge.y)) * u_motion
      * (1.0 - smoothstep(3.96, ${Uc}, u_age));
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pt, 0.0, 1.0);
    gl_PointSize = clamp(u_sparkSize * (2.2 + 2.25 * seed) * (1.0 - 0.70 * tail), 1.0, 17.0);
    return;
  }
  float size = 1.0;
  vec3 p;
  if (u_age < ${Gr}) {
    float trail = max(0.0, u_age - i * 0.013);
    float t = clamp(trail / ${Gr}, 0.0, 1.0);
    p = vec3((1.0 - t) * 0.11 + sin(t * 5.0) * 0.024 * (1.0 - t),
      mix(-0.57, 0.0, 1.0 - pow(max(1e-4, 1.0 - t), 1.45)), (seed - 0.5) * 0.1);
    p.xy *= u_extent;
    v_alpha = (1.0 - i / 25.0) * step(i, 24.0) * step(tail, 0.0) * smoothstep(0.0, 0.08, trail);
    size = 2.0 - min(i, 25.0) * 0.032;
  } else {
    // \u5C3E\u8FF9\u6CBF\u540C\u4E00\u6761\u98DE\u884C\u8F68\u8FF9\u9519\u65F6\u91C7\u6837\u3002\u706B\u661F\u53D7\u963B\u51CF\u901F\uFF0C\u968F\u540E\u7565\u5411\u4E0B\u5760\u3002
    float t = u_age - ${Gr} - seed * 0.075 - tail * (0.22 + 0.15 * cooling);
    float flight = max(0.0, t);
    float radius = (1.0 - exp(-2.9 * flight)) * (0.57 + 0.39 * seed) * mix(0.70, 1.0, u_motion);
    float z = 1.0 - 2.0 * (i + 0.5) / ${to}.0;
    float planar = sqrt(max(0.0, 1.0 - z * z));
    p = vec3(vec2(cos(angle), sin(angle)) * planar, z * 0.26) * radius;
    p.y -= min(0.13, 0.026 * flight * flight) * u_motion;
    p.xy *= u_sparkExtent;

    float lifetime = 1.60 + 1.80 * cooling;
    float heat = 1.0 - smoothstep(0.23, lifetime, flight);
    vec2 photoDistance = abs(2.0 * p.xy / max(u_extent, vec2(0.001)));
    float outside = smoothstep(0.66, 1.02, max(photoDistance.x, photoDistance.y));
    float clearCenter = mix(1.0, mix(0.025, 1.0, outside), smoothstep(0.92, 1.84, u_age));
    v_alpha = smoothstep(0.0, 0.085, t) * heat * pow(max(1e-4, 1.0 - tail), 1.65) * clearCenter;
    v_alpha *= 0.86 + 0.14 * sin(i + u_age * 11.0);
    size = (0.65 + 0.74 * seed) * mix(1.0, 0.52, tail) * (0.53 + 0.47 * heat);
  }
  p.z *= min(u_sparkExtent.x, u_sparkExtent.y) * u_motion;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  gl_PointSize = clamp(size * u_sparkSize * 2.0, 1.0, 12.0);
  float heatTint = 1.0 - smoothstep(0.85, 2.8, u_age);
  vec3 ember = mix(u_accent, vec3(1.0, 0.52, 0.23), 0.46);
  v_color = mix(ember, vec3(1.0, 0.94, 0.78), heatTint * (0.55 + seed * 0.45));
  v_alpha *= mix(0.4, 1.0, u_motion);
}
`,DM=`
varying vec3 v_color;
varying float v_alpha;
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float alpha = v_alpha * (1.0 - smoothstep(0.25, 1.0, dot(p, p)));
  if (alpha < 0.008) discard;
  gl_FragColor = vec4(v_color, alpha);
}
`,LM=`
varying vec3 v_color;
varying float v_alpha;
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(p, p);
  float core = exp(-17.0 * r2);
  float glow = 0.30 * exp(-3.8 * r2);
  gl_FragColor = vec4(v_color + 0.72 * core, (core + glow) * v_alpha);
}
`,Om=`
varying vec2 v_uv;
void main() { v_uv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`,FM=`
uniform sampler2D u_image;
uniform float u_detail;
varying vec2 v_uv;

void main() {
  vec4 photo = texture2D(u_image, v_uv);
  vec2 p = abs(v_uv * 2.0 - 1.0);
  float edge = 1.0 - smoothstep(0.68, 0.995, max(p.x, p.y) + 0.08 * min(p.x, p.y));
  float grain = fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(0.06711056, 0.00583715))));
  gl_FragColor = vec4(photo.rgb, photo.a * u_detail * edge * (0.90 + 0.08 * grain));
}
`,ef=class{constructor(){this.shot=null,this.stage=new Dt,this.stage.visible=!1,this.uniforms={u_age:{value:0},u_extent:{value:new we},u_size:{value:2},u_sparkSize:{value:3},u_sparkExtent:{value:new we},u_slot:{value:new we},u_hue:{value:0},u_motion:{value:1},u_detail:{value:0},u_accent:{value:new Xe}};let e=i=>new ze({uniforms:this.uniforms,vertexShader:i,fragmentShader:i===Um?LM:DM,transparent:!0,depthTest:!1,depthWrite:!1});this.photo=new ht(new We,e(IM)),this.sparks=new ht(new We,e(Um)),this.sparks.material.blending=ut;let t=to+_M*Nm,n=new Float32Array(t*eo*3);for(let i=0;i<t;i++)for(let r=0;r<eo;r++){let a=(i*eo+r)*3;n[a]=i,n[a+1]=r/eo,i>=to&&(n[a+2]=1+Math.floor((i-to)/Nm))}this.sparks.geometry.setAttribute("position",new ve(n,3)),this.backdrop=new Ye(new Gt(1,1),new ze({uniforms:{u_age:this.uniforms.u_age},vertexShader:Om,fragmentShader:`
        uniform float u_age;
        varying vec2 v_uv;
        void main() {
          vec2 p = abs(v_uv * 2.0 - 1.0);
          float edge = 1.0 - smoothstep(0.56, 1.0, max(p.x, p.y) + 0.16 * min(p.x, p.y));
          float reveal = smoothstep(0.75, 1.5, u_age) * (1.0 - smoothstep(3.24, ${Uc}, u_age));
          gl_FragColor = vec4(0.009, 0.013, 0.023, edge * reveal * 0.78);
        }
      `,transparent:!0,depthTest:!1,depthWrite:!1})),this.detail=new Ye(new Gt(1,1),new ze({uniforms:{u_detail:this.uniforms.u_detail,u_image:{value:null}},vertexShader:Om,fragmentShader:FM,transparent:!0,depthTest:!1,depthWrite:!1})),this.detail.visible=!1,this.photo.frustumCulled=!1,this.sparks.frustumCulled=!1,this.detail.renderOrder=1,this.photo.renderOrder=2,this.sparks.renderOrder=3,this.stage.add(this.backdrop,this.detail,this.photo,this.sparks)}clear(){if(!this.shot)return;this.shot=null,this.stage.visible=!1,this.photo.geometry.dispose(),this.photo.geometry=new We;let e=this.detail.material.uniforms.u_image;e.value?.dispose(),e.value=null,this.detail.visible=!1}start(e,t){if(this.uniforms.u_motion.value=t?0:1,this.uniforms.u_hue.value=Math.random()*Math.PI*2,this.sparks.geometry.setDrawRange(0,t?to*eo:1/0),this.photo.geometry.setAttribute("position",new ve(e.positions,3)),this.photo.geometry.setAttribute("aColor",new ve(e.colors,3)),this.photo.geometry.setAttribute("aOpacity",new ve(e.opacity,1)),e.source){let n=new Ft(e.source);n.needsUpdate=!0,this.detail.material.uniforms.u_image.value=n}this.shot={age:0,aspect:e.aspect,cols:e.width,rows:e.height,launchSounded:!1,burstSounded:!1}}update(e,t,n,i,r,a,o){let l=this.shot;if(!l)return!1;if(l.age+=e,l.age>=Uc)return this.clear(),!1;let c=Qu(t,n,l.aspect,r,a,o),h=xM/n,u=t/n<zm,f=u?t/2:t/(2*a),d=u&&a>1?n/(2*a):n*.43;return this.stage.position.set((c.x-t*.5)*h,(n*.5-c.y)*h,0),this.uniforms.u_extent.value.set(c.width*h,c.height*h),this.uniforms.u_slot.value.set(Math.min(c.x,t-c.x,f)*h*2,Math.min(c.y,n-c.y,u?n/(2*a):n/2)*h*2),this.uniforms.u_sparkExtent.value.set(Math.min(c.x,t-c.x,f)*.94*h,Math.min(Math.min(c.y,n-c.y)*.94,d)*h),this.uniforms.u_sparkSize.value=fn.clamp(n/240,2.3,4.6),this.uniforms.u_age.value=l.age,this.uniforms.u_size.value=Math.max(1.15,Math.min(c.width/l.cols,c.height/l.rows)*1.58),this.uniforms.u_accent.value.set(i).convertLinearToSRGB(),this.backdrop.scale.set(1.08*c.width*h,1.08*c.height*h,1),this.uniforms.u_detail.value=fn.smoothstep(l.age,1.52,2.02)*(1-fn.smoothstep(l.age,3.1,3.62)),this.detail.scale.set(c.width*h,c.height*h,1),this.detail.visible=this.uniforms.u_detail.value>.001&&this.detail.material.uniforms.u_image.value!==null,this.stage.visible=!0,!0}dispose(){for(let e of[this.backdrop,this.detail,this.photo,this.sparks])e.geometry.dispose(),e.material.dispose()}},Oc=class{constructor(e=()=>{},t=PM,n=r=>r(),i=null){this.onChange=e,this.decode=t,this.playFinale=n,this.onSound=i,this.run=null,this.slots=[],this.cache=new Map,this.inflight=new Map,this.scene=new Pn,this.scene.visible=!1,this.camera=new Pt(Bm,1,.1,30),this.camera.position.z=tf}get playing(){return this.run!==null}get hasPhotos(){return!!this.run?.photos.length}get showingPhotos(){return this.hasPhotos&&!this.run.finaleStarted}reserve(e){for(;this.slots.length<e;){let t=new ef;this.slots.push(t),this.scene.add(t.stage)}}prepare(e){this.reserve(3),e.compile(this.scene,this.camera)}start(e,t=!1,n=!1,{skipEmptyFinale:i=!1}={}){if(this.playing)return!1;let r=n?[]:null;if(r){for(let l=e.length;l>=6;l-=6)r.push(1,2,3);r.push(...RM[e.length%6])}let a=r?Math.max(0,...r):Math.min(3,Math.ceil(e.length/6));this.reserve(a);let o={photos:[...e],slots:this.slots.slice(0,a),reducedMotion:t,mobile:!!n,index:0,shown:0,pending:[],groupSizes:r,group:null,loading:!1,launchDelay:0,finaleStarted:!1,skipEmptyFinale:!!i};return this.run=o,this.onChange(!0),a&&this._loadNext(o),!0}_decodeCached(e,t=!1){if(this.cache.has(e))return Promise.resolve(this.cache.get(e));if(this.inflight.has(e))return this.inflight.get(e);let n=new Promise(i=>i(this.decode(e,{mobile:t}))).then(i=>{if(i?.positions?.length){if(this.cache.size>=yM&&!this.cache.has(e)){let r=this.cache.keys().next().value;this.cache.delete(r)}this.cache.set(e,i)}return i}).finally(()=>{this.inflight.delete(e)});return this.inflight.set(e,n),n}preload(e=[],{limit:t=3,mobile:n=!1}={}){let i=[];for(let r of e)if(!(!r||i.includes(r))&&(i.push(r),i.length>=t))break;return Promise.allSettled(i.map(r=>this._decodeCached(r,n)))}stop(e="stopped"){if(!this.run)return;let{slots:t}=this.run,n=e==="completed"?{hadPhotos:this.hasPhotos}:void 0;this.run=null,this.scene.visible=!1;for(let i of t)i.clear();this.onChange(!1,e==="failed",n)}async _loadNext(e){e.loading=!0;let t=e.groupSizes?e.groupSizes.shift():1;if(t<=1)for(;this.run===e&&e.pending.length<t&&e.index<e.photos.length;){let n;try{n=await this._decodeCached(e.photos[e.index++],e.mobile)}catch{continue}this.run!==e||!n?.positions?.length||e.pending.push(n)}else for(;this.run===e&&e.pending.length<t&&e.index<e.photos.length;){let n=t-e.pending.length,i=e.photos.slice(e.index,e.index+n);e.index+=i.length;let r=await Promise.allSettled(i.map(a=>this._decodeCached(a,e.mobile)));if(this.run!==e)break;for(let a of r)a.status==="fulfilled"&&a.value?.positions?.length&&e.pending.push(a.value)}e.loading=!1,this.run===e&&!e.pending.length&&!e.group&&!this.scene.visible&&this._finishPhotos(e)}_finishPhotos(e){if(e.photos.length&&!e.shown)return this.stop("failed");if(this.hasPhotos)return this.stop(e.shown>0?"completed":"failed");if(e.skipEmptyFinale)return this.stop("completed");e.finaleStarted=!0,this.playFinale(()=>{this.run===e&&this.stop("completed")})}update(e,t,n,i,r="#ffcf87"){let a=this.run;if(!a||!t||a.finaleStarted)return;if(!this.hasPhotos)return this._finishPhotos(a);let o=!!a.groupSizes;o&&!a.group&&!a.loading&&a.pending.length&&(a.group={photos:a.pending,size:a.pending.length},a.pending=[]);let l=a.group?.size??a.slots.length,c=o?a.group?.photos:a.pending;if(a.launchDelay=Math.max(0,a.launchDelay-e),c?.length&&a.launchDelay===0){let u=a.slots.findIndex(f=>!f.shot);if(u!==-1){let f=a.slots[u];f.start(c.shift(),a.reducedMotion);let d=Qu(n,i,f.shot.aspect,u,l,o),p=Math.max(-.75,Math.min(.75,(d.x/Math.max(1,n)-.5)*1.5));f.shot.launchSounded=!0,this.onSound?.("launch",{pan:p,big:l===1}),a.launchDelay=l>1?vM:0,a.shown++}}let h=!1;for(let[u,f]of a.slots.entries()){let d=f.shot;if(f.update(e,n,i,r,u,l,o)&&(h=!0,d&&!d.burstSounded&&d.age>=Gr)){d.burstSounded=!0;let p=Qu(n,i,d.aspect,u,l,o),b=Math.max(-.75,Math.min(.75,(p.x/Math.max(1,n)-.5)*1.5));this.onSound?.("burst",{pan:b,big:l===1})}}!h&&a.group&&!a.group.photos.length&&(a.group=null),this.scene.visible=h,h&&this.camera.aspect!==n/i&&(this.camera.aspect=n/i,this.camera.updateProjectionMatrix()),!a.loading&&!a.pending.length&&(o||l>1||!h)&&(a.index<a.photos.length?this._loadNext(a):!h&&!a.group&&this._finishPhotos(a))}dispose(){this.stop(),this.cache.clear(),this.inflight.clear();for(let e of this.slots)e.dispose()}};var kM=Math.PI*2,Km=(s,e=0,t=1)=>Math.max(e,Math.min(t,s)),Vr=(s,e,t)=>{let n=Km((t-s)/Math.max(e-s,1e-6),0,1);return n*n*(3-2*n)},sf=class{constructor(e=202703){this.s=e|0||1}rand(){let e=this.s;return e^=e<<13,e^=e>>>17,e^=e<<5,this.s=e,(e>>>0)/4294967296}between(e,t){return e+(t-e)*this.rand()}},Hm=["\u4E07\u4E8B\u80DC\u610F","\u5C81\u5C81\u5E73\u5B89","\u6240\u6C42\u7686\u5982\u613F","\u6240\u884C\u5316\u5766\u9014","\u613F\u4E00\u5207\u7F8E\u597D\u90FD\u5982\u671F\u800C\u81F3","\u591A\u559C\u4E50 \u957F\u5B89\u5B81","\u65E5\u5BCC\u4E00\u65E5","\u5E74\u5BCC\u4E00\u5E74","\u66B4\u5BCC\u66B4\u7F8E","\u65B0\u7684\u4E00\u5E74 \u4E00\u8D77\u53D1\u8D22","\u81EA\u7531 \u70ED\u7231","\u98CE\u548C\u65E5\u6696","\u672A\u6765\u53EF\u671F","\u4E07\u4E8B\u987A\u9042","\u597D\u8FD0\u8FDE\u8FDE","\u661F\u6CB3\u957F\u660E","\u7E41\u82B1\u4F3C\u9526","\u5FC3\u60F3\u4E8B\u6210","\u5409\u7F8A\u8D74\u65B0","\u987A\u9042\u65E0\u865E","\u7686\u5F97\u6240\u613F","\u957F\u4E50\u672A\u592E","\u71A0\u71A0\u751F\u8F89","\u6EE1\u8F7D\u800C\u5F52","\u524D\u7A0B\u4F3C\u9526","\u559C\u4E50\u5B89\u5EB7","\u5C81\u5C81\u65E0\u5FE7","\u4EBA\u95F4\u70DF\u706B","\u5C71\u6D77\u7686\u53EF\u5E73","\u5954\u8D74\u5C71\u6D77","\u4E0D\u8D1F\u97F6\u534E","\u661F\u5149\u7480\u74A8","\u6E29\u67D4\u4EE5\u5F85","\u5982\u7EA6\u800C\u81F3","\u4E07\u8C61\u66F4\u65B0","\u5409\u661F\u9AD8\u7167","\u8D22\u6E90\u6EDA\u6EDA","\u82B1\u5F00\u5BCC\u8D35","\u5E73\u5B89\u987A\u9042","\u5FEB\u4E50\u5E38\u4F34","\u8BF8\u4E8B\u987A\u610F","\u68A6\u60F3\u6210\u771F","\u5411\u9633\u800C\u751F","\u70DF\u706B\u5411\u661F\u8FB0"],NM='"Ma Shan Zheng", "Long Cang", "STKaiti", "KaiTi", serif',UM='"Long Cang", "Kaiti SC", "STKaiti", "KaiTi", serif';function OM(s="2027",e=[]){let t=String(s??"").replace(/\D+/g,"").slice(0,4)||"2027",n=[];n.push({id:"hero-0",text:"\u65B0\u5E74\u5FEB\u4E50",tier:"hero",pos:[4.8,10,-1.6],scale:1.32,roll:-.025,phase:.2,orbitSpeed:0,bobAmp:.14},{id:"hero-1",text:t,tier:"hero",pos:[-4.9,9.6,-1.8],scale:1.5,roll:0,phase:1.4,orbitSpeed:0,bobAmp:.12},{id:"hero-2",text:"\u597D\u8FD0\u5E38\u5728",tier:"hero",pos:[4.5,-.15,-1.5],scale:1.26,roll:.022,phase:2.6,orbitSpeed:0,bobAmp:.14}),n.push({id:"feat-0",text:"\u5E73\u5B89\u559C\u4E50",tier:"featured",pos:[7.6,7.2,-.5],scale:1.02,roll:-.03,phase:.9,orbitSpeed:.022,bobAmp:.16},{id:"feat-1",text:"\u5949\u65E8\u53D1\u8D22",tier:"featured",pos:[-7.6,7.2,-.5],scale:1.02,roll:.03,phase:2.1,orbitSpeed:.022,bobAmp:.16},{id:"feat-2",text:"\u745E\u7F8A\u8FCE\u6625\u597D\u524D\u7A0B",tier:"featured",pos:[-4.8,.85,-1.3],scale:.94,roll:0,phase:3.3,orbitSpeed:0,bobAmp:.1},{id:"feat-3",text:"\u5C81\u5C81\u5E38\u6B22\u6109",tier:"featured",pos:[8.2,3.7,-.3],scale:.9,roll:-.022,phase:4.5,orbitSpeed:.024,bobAmp:.16},{id:"feat-4",text:"\u5E74\u5E74\u7686\u80DC\u610F",tier:"featured",pos:[-8.2,3.7,-.3],scale:.9,roll:.022,phase:5.4,orbitSpeed:.024,bobAmp:.16});let i=[...Hm],r=new Set([...n.map(h=>h.text),...i]),a=[];if(Array.isArray(e))for(let h of e){let u=String(h??"").trim().replace(/\s+/g," ");if(!(!u||u.length>10||r.has(u))&&(r.add(u),a.push(u),a.length>=4))break}let o=[...a,...i].slice(0,Hm.length),l=new sf(202703),c=o.length;for(let h=0;h<c;h++){let u=h*2.399963229728653+l.between(-.16,.16),f=l.between(7.8,17.2),p=-.4+h%7/6*11+l.between(-.45,.45),b=o[h].length>=8?1.04:o[h].length<=4?.86:.94;n.push({id:`drift-${h}`,text:o[h],tier:"drift",pos:[Math.cos(u)*f,Km(p,-.4,10.6),Math.sin(u)*f],scale:l.between(.62,.84)*b,roll:l.between(-.048,.048),phase:l.between(0,kM),orbitSpeed:l.between(.052,.105)*(h%2===0?1:-1),bobAmp:l.between(.14,.3)})}return n}var no=2048,io=1408,Gm=512,Vm=160,Wm=4,qm=384,Xm=120,jm=5,BM=320,zM=`
uniform vec4 u_uvRect;
varying vec2 vUv;
void main() {
  vUv = vec2(mix(u_uvRect.x, u_uvRect.z, uv.x), mix(u_uvRect.y, u_uvRect.w, uv.y));
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,HM=`
uniform sampler2D u_map;
uniform vec3 u_textColor;
uniform vec3 u_glowColor;
uniform float u_alpha;
uniform float u_time;
uniform float u_phase;
uniform float u_boost;
varying vec2 vUv;

void main() {
  if (u_alpha <= 0.004) discard;
  vec4 tex = texture2D(u_map, vUv);
  if (tex.a <= 0.008) discard;

  // White core strokes carry theme textColor; outer soft halo carries theme glowColor
  float core = smoothstep(0.45, 0.88, tex.a);
  float breath = 0.90 + 0.10 * sin(u_time * 1.45 + u_phase);
  vec3 col = mix(u_glowColor, u_textColor, core) * breath * u_boost;
  gl_FragColor = vec4(col, tex.a * u_alpha);
}
`;function nf(s,e,t,n,i){s.save(),s.translate(e,t),s.fillStyle=i,s.beginPath();let r=n*.22;for(let a=0;a<8;a++){let o=a*Math.PI/4,l=a%2===0?n:r,c=Math.cos(o)*l,h=Math.sin(o)*l;a===0?s.moveTo(c,h):s.lineTo(c,h)}s.closePath(),s.fill(),s.restore()}var Bc=class{constructor(e=null,t=null){this.group=new Dt,this.group.frustumCulled=!1,this._renderer=t,this._atlasCanvas=null,this.atlasTexture=null,this.year="2027",this.customLines=[],this.entries=[],this.currentAlpha=0,this.focusDim=1,this._disposed=!1,this._textColor=new Xe(e?.textColor||"#fdeef4"),this._glowColor=new Xe(e?.accent||"#f9b8cf"),this._targetTextColor=this._textColor.clone(),this._targetGlowColor=this._glowColor.clone(),this._sharedUniforms={u_map:{value:null},u_textColor:{value:this._textColor},u_glowColor:{value:this._glowColor},u_time:{value:0}},this._camPos=new F,this._camDir=new F,this._worldPos=new F,this._projVec=new F,this._targetPos=new F,this._targetQuat=new Ht,this._rollQuat=new Ht,this._zAxis=new F(0,0,1),this._raycaster=new ri,this._pointer=new we,this._localRay=new Hn,this._inverse=new Ze,this.sharedPlane=new Gt(1,1),this._rebuildEntries(),typeof document<"u"&&document.fonts?.ready&&document.fonts.ready.then(()=>{this._disposed||this._redrawTextures()}).catch(()=>{})}warmUp(e=null){e&&(this._renderer=e),this.atlasTexture&&typeof this._renderer?.initTexture=="function"&&this._renderer.initTexture(this.atlasTexture)}shouldRender(){return this.currentAlpha>.005}setTheme(e){e&&(e.textColor&&this._targetTextColor.set(e.textColor),e.accent&&this._targetGlowColor.set(e.accent))}setYear(e){let t=String(e??"").replace(/\D+/g,"").slice(0,4)||"2027";t!==this.year&&(this.year=t,this._rebuildEntries())}setCustomLines(e){let t=Array.isArray(e)?e.map(r=>String(r??"").trim()).filter(Boolean):[],n=this.customLines.join("|"),i=t.join("|");n!==i&&(this.customLines=t,this._rebuildEntries())}_computeAtlasCell(e,t,n){let i=e.tier==="hero"||e.tier==="featured",r=i?Gm:qm,a=i?Vm:Xm,o=i?t%Wm*Gm:n%jm*qm,l=i?Math.floor(t/Wm)*Vm:BM+Math.floor(n/jm)*Xm,c=new ct((o+1)/no,1-(l+a-1)/io,(o+r-1)/no,1-(l+1)/io);return{x:o,y:l,w:r,h:a,uvRect:c}}_ensureAtlasCanvas(){if(typeof document>"u"||typeof document.createElement!="function")return null;if(!this._atlasCanvas){let t=document.createElement("canvas");if(!t)return null;t.width=no,t.height=io,this._atlasCanvas=t}let e=this._atlasCanvas.getContext?.("2d");return!e||typeof e.fillText!="function"||typeof e.strokeText!="function"||typeof e.measureText!="function"?null:e}_drawPhraseCell(e,t,n){let{x:i,y:r,w:a,h:o}=n,l=t.tier==="hero",c=l||t.tier==="featured",h=/^\d{4}$/.test(t.text),u=l?NM:UM,f=o/(c?200:160),d=(l?h?132:108:t.tier==="featured"?t.text.length>=6?70:88:t.text.length>=8?50:68)*f;e.save(),e.beginPath(),e.rect(i,r,a,o),e.clip(),e.textAlign="center",e.textBaseline="middle",e.font=`400 ${d}px ${u}`;let p=a*.84,b=e.measureText(t.text)?.width||0;b>p&&b>0&&(d=Math.max(22,Math.floor(d*(p/b))),e.font=`400 ${d}px ${u}`),n.halfW=Math.min(.46,.5*e.measureText(t.text).width/a+.026),n.halfH=.54*d/o+.045;let g=i+a*.5,m=r+o*.52;if(e.save(),e.shadowColor="rgba(255, 255, 255, 0.92)",e.shadowBlur=l?16:11,e.lineWidth=l?5:3.2,e.strokeStyle="rgba(255, 255, 255, 0.48)",e.strokeText(t.text,g,m),e.fillStyle="rgba(255, 255, 255, 0.90)",e.fillText(t.text,g,m),e.restore(),e.save(),e.fillStyle="#ffffff",e.fillText(t.text,g,m),e.restore(),c){let x=Math.min(a*.43,Math.max(a*.22,(e.measureText(t.text)?.width||0)*.56));nf(e,g-x-10*f,m-d*.36,(l?14:10)*f,"rgba(255,255,255,0.95)"),nf(e,g+x+12*f,m+d*.3,(l?12:9)*f,"rgba(255,255,255,0.88)"),l&&nf(e,g+x-16*f,m-d*.42,7*f,"rgba(255,255,255,0.78)")}e.restore()}_uploadAtlas(){if(!this._atlasCanvas)return null;if(!this.atlasTexture){let e=new gi(this._atlasCanvas);e.colorSpace=Tt,e.minFilter=lt,e.magFilter=lt,e.wrapS=Yt,e.wrapT=Yt,this.atlasTexture=e,this._sharedUniforms.u_map.value=e}return this.atlasTexture.needsUpdate=!0,this.warmUp(),this.atlasTexture}_clearEntries(){for(let e of this.entries)this.group.remove(e.mesh),e.material.dispose();this.entries=[]}_rebuildEntries(){this._clearEntries();let e=OM(this.year,this.customLines),t=this._ensureAtlasCanvas();t&&t.clearRect(0,0,no,io);let n=0,i=0;for(let r of e){let a=r.tier==="hero"||r.tier==="featured",o=this._computeAtlasCell(r,n,i);a?n++:i++,t&&this._drawPhraseCell(t,r,o);let l=new ze({uniforms:{u_map:this._sharedUniforms.u_map,u_textColor:this._sharedUniforms.u_textColor,u_glowColor:this._sharedUniforms.u_glowColor,u_time:this._sharedUniforms.u_time,u_uvRect:{value:o.uvRect},u_alpha:{value:0},u_phase:{value:r.phase},u_boost:{value:1}},vertexShader:zM,fragmentShader:HM,transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1,blending:ii}),c=o.w/o.h,h=1.65*r.scale,u=new Ye(this.sharedPlane,l);u.scale.set(h*c,h,1),u.position.set(r.pos[0],r.pos[1],r.pos[2]),u.renderOrder=r.tier==="hero"?3:r.tier==="featured"?2:1,u.frustumCulled=!1;let f=Math.hypot(r.pos[0],r.pos[2]),d=Math.atan2(r.pos[2],r.pos[0]),p=1.65*r.scale;this.group.add(u),this.entries.push({meta:r,cell:o,mesh:u,material:l,baseRadius:f,baseAngle:d,baseY:r.pos[1],aspect:c,currentPos:new F(r.pos[0],r.pos[1],r.pos[2]),currentQuat:new Ht,currentScale:p,currentAlpha:0,currentBoost:1,sortDepth:0,isFocused:!1})}t&&this._uploadAtlas()}_redrawTextures(){let e=this._ensureAtlasCanvas();if(e){e.clearRect(0,0,no,io);for(let t of this.entries)this._drawPhraseCell(e,t.meta,t.cell);this._uploadAtlas()}}pickAtScreenPoint(e,t,n){if(!this.shouldRender()||!e||Math.abs(t)>1||Math.abs(n)>1)return null;e.updateMatrixWorld(),this._raycaster.setFromCamera(this._pointer.set(t,n),e);let i=null,r=1/0;for(let a of this.entries){if(!a.mesh.visible||a.currentAlpha<.25)continue;a.mesh.updateWorldMatrix(!0,!1);let o=a.mesh.matrixWorld,l=this._localRay.copy(this._raycaster.ray).applyMatrix4(this._inverse.copy(o).invert());if(Math.abs(l.direction.z)<1e-5)continue;let c=-l.origin.z/l.direction.z;if(c<=0||(l.at(c,this._worldPos),Math.abs(this._worldPos.x)>a.cell.halfW||Math.abs(this._worldPos.y)>a.cell.halfH))continue;let h=-this._worldPos.applyMatrix4(o).applyMatrix4(e.matrixWorldInverse).z;h<=e.near||h>=e.far||h<r&&(r=h,i=a.meta.id)}return i?{id:i,depth:r}:null}update(e,t,n,i,r,a,o=!1,l=null,c=null,h=[]){let u=Math.min(Math.max(e||0,0),.1),f=1-Math.exp(-u*4.5);this._textColor.lerp(this._targetTextColor,f),this._glowColor.lerp(this._targetGlowColor,f),this._sharedUniforms.u_time.value=t;let d=Vr(.2,.88,i)*Vr(.65,1,r),p=a==="FOCUS"&&!!l&&this.entries.some(R=>R.meta.id===l),b=a==="FOCUS"?p?.15:.2:1;if(this.focusDim+=(b-this.focusDim)*(1-Math.exp(-u*6)),this.currentAlpha=p?Math.max(d,this.focusDim):d*this.focusDim,!this.shouldRender()){this.group.visible=!1;for(let R of this.entries)R.mesh.visible=!1,R.currentAlpha=0,R.isFocused=!1;return}this.group.visible=!0,n?.position&&this._camPos.copy(n.position),n?.updateMatrixWorld&&n.updateMatrixWorld(),n?.getWorldDirection?n.getWorldDirection(this._camDir):this._camDir.set(0,0,1);let g=!!(n?.matrixWorldInverse&&n?.projectionMatrix),m=n?.near||.1,x=n?.far||180,v=(n?.fov||47)*Math.PI/180,y=Math.tan(v*.5),w=Math.max(.1,n?.aspect||16/9),A=o?.82:1,M=1-Math.exp(-u*6.4),_=1-Math.exp(-u*11),S=1-Math.exp(-u*7.2),P=this._occupied??=[],E=0;if(g)for(let R of h){if(R.sortDepth<=m||R.currentOpacity<.2)continue;let I=this._projVec.copy(R.cardGroup.position).project(n),D=R.cardGroup.scale.x/(2*R.sortDepth*y),N=P[E++]??={};N.x=I.x*w,N.y=I.y,N.w=D*R.cardW+.016,N.h=D*R.cardH+.016}for(let R of this.entries){let{meta:I,mesh:D,material:N,baseRadius:O,baseAngle:C,baseY:U,aspect:z}=R,H=a==="FOCUS"&&I.id===l,W=a==="SCATTER"&&I.id===c,X=C+t*I.orbitSpeed,J=Math.cos(X)*O,de=Math.sin(X)*O,ue=U+Math.sin(t*.62+I.phase)*I.bobAmp,q=1.65*I.scale*A,Z=0,Y=1;if(H){let K=q*z*.5/(.29*y*w),pe=q*.5/(.16*y),Oe=Math.max(K*.77,pe*.8,3.4);this._targetPos.copy(this._camPos).addScaledVector(this._camDir,Oe),n?.quaternion&&this._targetQuat.copy(n.quaternion),Z=1,Y=1.16}else{this._targetPos.set(J,ue,de),n?.quaternion&&(this._targetQuat.copy(n.quaternion),this._rollQuat.setFromAxisAngle(this._zAxis,I.roll+Math.sin(t*.45+I.phase)*.015),this._targetQuat.multiply(this._rollQuat));let K=1;if(I.tier==="drift"){this._worldPos.set(J,ue,de);let pe=this._camPos.distanceTo(this._worldPos);if(K=.28+.72*(1-Vr(16,38,pe)),!W&&g&&n?.position&&typeof n.position.length=="function"){this._worldPos.project(n);let Oe=Math.max(Vr(.26,.48,Math.abs(this._worldPos.x)),Vr(.44,.66,Math.abs(this._worldPos.y)));K*=.14+.86*Oe}}else I.tier==="featured"&&(K=.94);W?(q*=1.14,Z=Math.max(d,d*K*1.18),Y=1.24):a==="FOCUS"?Z=d*.15*K:Z=d*K*(I.tier==="drift"?.84:.96)}if(R.currentAlpha<=.004&&!R.isFocused)R.currentPos.copy(this._targetPos),R.currentQuat.copy(this._targetQuat),R.currentScale=q;else{let K=H||W||R.isFocused?M:_;R.currentPos.lerp(this._targetPos,H||R.isFocused?M:1-Math.exp(-u*9)),R.currentQuat.slerp(this._targetQuat,K),R.currentScale+=(q-R.currentScale)*(W?_:M)}if(!H&&g&&a!=="FOCUS"){let K=-this._projVec.copy(R.currentPos).applyMatrix4(n.matrixWorldInverse).z;if(K>m){let pe=this._projVec.copy(R.currentPos).project(n),Oe=pe.x*w,oe=pe.y,Me=R.currentScale/(K*y),me=Me*z*(R.cell.halfW||.4),be=Me*(R.cell.halfH||.3),Ie=Math.min(w-Math.abs(Oe)-me,.92-Math.abs(oe)-be);for(let ge=0;ge<E&&Ie>-.012;ge++){let Ee=P[ge];Ie=Math.min(Ie,Math.max(Math.abs(Oe-Ee.x)-me-Ee.w,Math.abs(oe-Ee.y)-be-Ee.h))}let B=Vr(-.012,.036,Ie);if(Z*=B,B>.55&&Z>.17){let ge=P[E++]??={};ge.x=Oe,ge.y=oe,ge.w=me,ge.h=be}}else Z=0}R.currentAlpha+=(Z-R.currentAlpha)*S,R.currentBoost+=(Y-R.currentBoost)*_,R.isFocused=H;let fe=H||R.currentAlpha>.004;if(fe&&!H&&g){let K=-this._projVec.copy(R.currentPos).applyMatrix4(n.matrixWorldInverse).z;this._worldPos.copy(R.currentPos).project(n),fe=K>m&&K<x&&Math.abs(this._worldPos.x)<=1.48&&Math.abs(this._worldPos.y)<=1.48,fe&&(R.sortDepth=K)}else fe&&(H?R.sortDepth=-2:n?.matrixWorldInverse?R.sortDepth=-this._projVec.copy(R.currentPos).applyMatrix4(n.matrixWorldInverse).z:R.sortDepth=this._camPos.distanceTo(R.currentPos));if(D.visible=fe,fe){D.position.copy(R.currentPos),D.quaternion.copy(R.currentQuat),D.scale.set(R.currentScale*z,R.currentScale,1);let K=N.uniforms;K.u_alpha.value=R.currentAlpha,K.u_boost.value=R.currentBoost}}}dispose(){this._disposed=!0,this._clearEntries(),this.atlasTexture&&(this.atlasTexture.dispose(),this.atlasTexture=null),this._atlasCanvas=null,this._sharedUniforms.u_map.value=null,this.sharedPlane.dispose()}};var GM="landscape-rotated";function rf(){return document.body.classList.contains(GM)}function Ym(s,e,t){let n=s.getBoundingClientRect();return rf()?[t-n.top,n.right-e]:[e-n.left,t-n.top]}var wi=(s,e,t)=>Math.max(e,Math.min(t,s)),Jm=3.46,af=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,VM=`
uniform sampler2D u_scene;
uniform float u_threshold;
varying vec2 vUv;

vec3 safeRgb(vec3 c, float limit) {
  float r = (c.r >= 0.0 && c.r < 1e4) ? min(c.r, limit) : 0.0;
  float g = (c.g >= 0.0 && c.g < 1e4) ? min(c.g, limit) : 0.0;
  float b = (c.b >= 0.0 && c.b < 1e4) ? min(c.b, limit) : 0.0;
  return vec3(r, g, b);
}

void main() {
  vec3 c = safeRgb(texture2D(u_scene, vUv).rgb, 24.0);
  gl_FragColor = vec4(max(c - vec3(u_threshold), vec3(0.0)), 1.0);
}
`,WM=`
uniform sampler2D u_tex;
uniform vec2 u_step;
varying vec2 vUv;

vec3 safeRgb(vec3 c, float limit) {
  float r = (c.r >= 0.0 && c.r < 1e4) ? min(c.r, limit) : 0.0;
  float g = (c.g >= 0.0 && c.g < 1e4) ? min(c.g, limit) : 0.0;
  float b = (c.b >= 0.0 && c.b < 1e4) ? min(c.b, limit) : 0.0;
  return vec3(r, g, b);
}

void main() {
  vec3 c = safeRgb(texture2D(u_tex, vUv).rgb, 24.0) * 0.2270270;
  c += safeRgb(texture2D(u_tex, vUv + u_step * 1.3846154).rgb, 24.0) * 0.3162162;
  c += safeRgb(texture2D(u_tex, vUv - u_step * 1.3846154).rgb, 24.0) * 0.3162162;
  c += safeRgb(texture2D(u_tex, vUv + u_step * 3.2307692).rgb, 24.0) * 0.0702703;
  c += safeRgb(texture2D(u_tex, vUv - u_step * 3.2307692).rgb, 24.0) * 0.0702703;
  gl_FragColor = vec4(safeRgb(c, 24.0), 1.0);
}
`,qM=`
uniform sampler2D u_scene;
uniform sampler2D u_bloom;
uniform float u_bloomStrength;
uniform float u_exposure;
uniform float u_aspect;
uniform vec3 u_skyBase;
uniform vec3 u_skyGlow;
uniform vec3 u_floorHaze;
uniform vec3 u_auroraA;
uniform vec3 u_auroraB;
uniform vec3 u_nebulaA;
uniform vec3 u_nebulaB;
uniform float u_scatter;
uniform float u_yaw;
uniform float u_intro;
uniform float u_openingGlow;
uniform float u_time;
varying vec2 vUv;

vec3 safeRgb(vec3 c, float limit) {
  float r = (c.r >= 0.0 && c.r < 1e4) ? min(c.r, limit) : 0.0;
  float g = (c.g >= 0.0 && c.g < 1e4) ? min(c.g, limit) : 0.0;
  float b = (c.b >= 0.0 && c.b < 1e4) ? min(c.b, limit) : 0.0;
  return vec3(r, g, b);
}

void main() {
  vec3 sceneCol = safeRgb(texture2D(u_scene, vUv).rgb, 32.0);
  vec3 bloomCol = safeRgb(texture2D(u_bloom, vUv).rgb, 32.0);
  vec3 hdr = sceneCol + bloomCol * u_bloomStrength;
  vec3 color = vec3(1.0) - exp(-max(hdr, vec3(0.0)) * u_exposure);
  color = pow(max(color, vec3(0.0001)), vec3(1.04));

  vec2 uv = (vUv - 0.5) * vec2(u_aspect, 1.0);
  vec3 sky = u_skyBase + u_skyGlow * 0.50 * exp(-dot(uv, uv) * 1.45);
  vec2 floorCloud = uv - vec2(0.0, -0.34);
  float haze = exp(-((floorCloud.x * floorCloud.x) / 0.21 + (floorCloud.y * floorCloud.y) / 0.045));
  sky += u_floorHaze * 0.30 * haze;

  sky = sky / (1.0 + sky * 0.35);
  if (u_openingGlow > 0.002) {
    // Deep emerald green-gold aurora curtains above warm jade & gold mist (opening only, softened glare).
    float x = vUv.x * 2.0 - 1.0;
    float y = uv.y;
    float t = u_time * 0.32;
    float fold = x + 0.04 * sin(9.0*x + t) + 0.022 * sin(19.0*x - t) + y * 0.08;
    float base = 0.01 + 0.065 * sin(5.0*fold - t) + 0.024 * cos(13.0*fold + t);
    float dy = y - base;
    float rays = 0.50 + 0.23 * sin(42.0*fold + t) + 0.17 * cos(95.0*fold) + 0.10 * sin(185.0*fold);
    float veil = smoothstep(-0.09, 0.045, dy) * exp(-max(dy, 0.0)*5.2);
    vec3 curtain = mix(vec3(0.04, 0.36, 0.20), vec3(0.44, 0.34, 0.08), smoothstep(0.06, 0.29, dy));
    float edges = smoothstep(0.05, 0.6, abs(x));
    float h = y + 0.21 + 0.085 * sin(3.4*x + 0.6) - 0.04 * cos(t + 6.0*x);
    vec3 hazeTint = mix(vec3(0.05, 0.28, 0.14), vec3(0.46, 0.30, 0.07), smoothstep(-0.3, 0.3, x));
    vec3 night = sky * 0.48 + curtain * veil * (0.18 + 0.72 * rays) * (0.24 + 0.76 * edges) * 0.72;
    night += hazeTint * exp(-45.0 * h * h) * (0.15 + 0.42 * edges) * 0.72;
    night += vec3(0.05, 0.20, 0.11) * exp(-9.0 * x * x - 34.0 * (y - 0.33) * (y - 0.33)) * 0.72;
    sky = mix(sky, night, u_openingGlow);
  }
  // Keep bright foreground subjects (hourglass, fireworks, countdown digits) rich & saturated instead of washed out by sky
  float sceneLum = dot(color, vec3(0.299, 0.587, 0.114));
  sky *= 1.0 - 0.68 * smoothstep(0.06, 0.52, sceneLum) * u_openingGlow;
  float vig = 1.0 - 0.28 * smoothstep(0.28, 1.32, length(uv));
  vec3 finalCol = (color + sky) * vig;
  float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy + fract(u_time * 13.7) * 64.0, vec2(0.06711056, 0.00583715))));
  finalCol += (ign - 0.5) * (1.35 / 255.0);
  gl_FragColor = vec4(max(finalCol, vec3(0.0)), 1.0);
}
`,zc=class{constructor(e,t={}){this.canvas=e,this.onStatus=t.onStatus||(()=>{}),this.onError=t.onError||(()=>{}),this.onSpark=t.onSpark||(()=>{}),this.onCanvasTap=t.onCanvasTap||(()=>{}),this.onIntroStart=t.onIntroStart||(()=>{}),this.onIntroReveal=t.onIntroReveal||(()=>{}),this.onIntroComplete=t.onIntroComplete||(()=>{}),this.onFocusChange=t.onFocusChange||(()=>{}),this.onReticleUpdate=t.onReticleUpdate||(()=>{}),this.onPhotoFireworksChange=t.onPhotoFireworksChange||(()=>{}),this.onOpeningImpact=t.onOpeningImpact||(()=>{}),this.onCrownBurst=t.onCrownBurst||(()=>{}),this.onFirstFrame=t.onFirstFrame||(()=>{}),this.onFireworkSound=t.onFireworkSound||(()=>{}),this.onCountdownTick=t.onCountdownTick||(()=>{}),this.playFireworkFinale=t.playFireworkFinale||(i=>i()),this.mobile=window.matchMedia("(pointer: coarse)").matches||Math.min(window.innerWidth,window.innerHeight)<650,this.quality="medium",this.themeId="auroraIce",this.targetTheme=Cc[this.themeId],this.lerpState={palette:this.targetTheme.palette.map(i=>new F(...i)),ageColor:new F(...this.targetTheme.ageColor||[3.45,.92,1.32]),starBody:new F(...this.targetTheme.starBody),starCore:new F(...this.targetTheme.starCore),skyBase:new F(...this.targetTheme.skyBase),skyGlow:new F(...this.targetTheme.skyGlow),floorHaze:new F(...this.targetTheme.floorHaze),auroraA:new F(...this.targetTheme.auroraA||[.06,.34,.32]),auroraB:new F(...this.targetTheme.auroraB||[.24,.14,.42]),nebulaA:new F(...this.targetTheme.nebulaA||[.42,.15,.32]),nebulaB:new F(...this.targetTheme.nebulaB||[.38,.25,.11]),ribbonColor:new F(...this.targetTheme.ribbonColor)},this.mode="TREE",this.modeBeforeFocus="TREE",this.focusedPhotoId=null,this.hoveredPhotoId=null,this.focusedBlessingId=null,this.hoveredBlessingId=null,this.photoFocusFromPinch=!1,this.photoReleaseAt=1/0,this.gesturePerformanceMode=!1,this._handAim=new we,this._reticleVisible=!1,this._handDetected=!1,this._handSmoothX=null,this._handSmoothY=null,this._handMovingX=!1,this._handMovingY=!1,this.scatterFactor=0,this.countdownElapsed=null,this._lastCountdownDigit=null,this.fireworkCountdown=!1,this.yearTransitionProgress=0,this.yearTransitionActive=!1,this.yearTransitionDuration=4.2,this.finaleActive=!1,this._finaleFrameToggle=!1,this.autoRotate=!0,this.introDuration=t.reducedMotion?.8:3.45,this.introElapsed=0,this.introProgress=0,this.introStarBurstDone=!1,this.introUiRevealed=!1,this.introCompleted=!1,this.waistLit=!1;let n=this._defaultDistance();this.yaw=-Math.PI*.85,this.pitch=.2,this.distance=n*1.22,this.targetYaw=-Math.PI/2,this.targetPitch=.36,this.targetDistance=n,this.lastPortrait=this._isPortraitPhone(),this.elapsed=0,this.lastTs=0,this._firstFrameEmitted=!1,this.active=!0,this.rafId=0,this.renderW=0,this.renderH=0,this.fpsFrames=0,this.fpsWindowStart=performance.now(),this.currentFps=0,this.dragging=new Map,this.lastPinchDist=0,this.pointerDownMeta=null,this._tmpVec=new F,this._crownVec=new F(0,9.05,0),this.waist=new F(0,Jt,0),this._raycaster=new ri,this._ndc=new we,this._hitPlane=new Bn,this._hitPoint=new F,this._camDir=new F,this._overlaySort=[],this._overlayPool=[],this._initRenderer(),this._initScene(),this._initPostprocessing(),this._bindEvents(),this.setQuality(this.quality),this._resize(),this._warmUpScatterAssets(),this.active=!1}prepareHourglass(){this._updateCamera(),this.camera.updateMatrixWorld();let e=this.renderH*.5/Math.tan(47*Math.PI/360);this.introProgress=1,this._updateTree(0,e),this._renderFrame(!1),this.introProgress=0,this._updateTree(0,e);let t=this.photoWall.shapeKits.roundedRect;this.renderer.initTexture(t.frameTex),this.preparePhotoPass(),this.renderer.clear()}preparePhotoPass(){let e=this.photoWall.items[0];if(!e||this.active)return;let{cardGroup:t,photoMat:n}=e,i=n.map,r=this.photoWall.group.visible;try{n.map=e.frameMat.map,this.photoWall.group.visible=t.visible=!0,t.position.copy(this.waist),t.scale.setScalar(1),t.quaternion.copy(this.camera.quaternion),this.renderer.clearDepth(),this.renderer.render(this.photoScene,this.camera)}finally{this.photoWall.group.visible=r,t.visible=!1,n.map=i,t.position.set(0,0,0),t.scale.setScalar(.001),t.quaternion.identity()}}_warmUpScatterAssets(){if(this.scatterBlessings?.warmUp(this.renderer),typeof this.renderer?.compile!="function")return;let e=this.scatterBlessings,t=e?.entries?.[0],n=this.treeParticles?.scatterOrnamentsPoints,i=e?.group?.visible,r=t?.mesh?.visible,a=n?.visible;try{e?.group&&(e.group.visible=!0),t?.mesh&&(t.mesh.visible=!0),n&&(n.visible=!0),this.renderer.compile(this.scene,this.camera),this.renderer.compile(this.photoScene,this.camera)}finally{e?.group&&(e.group.visible=i),t?.mesh&&(t.mesh.visible=r),n&&(n.visible=a)}}_isPortraitPhone(){return(this.mobile||this.canvas.clientWidth<650)&&this.canvas.clientHeight>this.canvas.clientWidth*1.1}_defaultDistance(){return this._isPortraitPhone()?28.5:23}_initRenderer(){this.renderer=new Ur({canvas:this.canvas,antialias:!1,alpha:!1,depth:!0,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1}),this.renderer.toneMapping=Ln,this.renderer.outputColorSpace=Tt,this.renderer.autoClear=!1;let e=this.renderer.getContext();this.starPointLimit=e.getParameter(e.ALIASED_POINT_SIZE_RANGE)[1]}_initScene(){this.scene=new Pn,this.photoScene=new Pn,this.camera=new Pt(47,1,.1,180),this.treeParticles=new Ic(this.targetTheme),this.ribbonMesh=new Lc(this.targetTheme),this.sparkBurst=new Fc,this.scatterBlessings=new Bc(this.targetTheme,this.renderer),this.shootingStars=[1.5,4,6.5].map(e=>new kc(e)),this.photoWall=new Nc(this.renderer),this.photoFireworks=new Oc((e,t,n)=>{n?(n.hadPhotos&&(this.scatterFactor=1),this.setMode("SCATTER")):!e&&this.fireworkCountdown&&this.cancelCountdown(),this.onPhotoFireworksChange(e,t)},void 0,this.playFireworkFinale,(e,t)=>this.onFireworkSound?.(e,t)),this.scene.add(this.treeParticles.group),this.scene.add(this.ribbonMesh.mesh),this.scene.add(this.sparkBurst.points),this.scene.add(...this.shootingStars.map(e=>e.mesh)),this.treeParticles.starDepthPoints.renderOrder=-10,this.photoScene.add(this.treeParticles.starDepthPoints),this.photoScene.add(this.treeParticles.hourglassDepthMesh),this.photoScene.add(this.scatterBlessings.group),this.photoScene.add(this.photoWall.group)}_initPostprocessing(){this.postScene=new Pn,this.postCamera=new qn(-1,1,1,-1,0,1),this.extractMat=new ze({uniforms:{u_scene:{value:null},u_threshold:{value:.56}},vertexShader:af,fragmentShader:VM,depthTest:!1,depthWrite:!1}),this.blurMat=new ze({uniforms:{u_tex:{value:null},u_step:{value:new we(.002,0)}},vertexShader:af,fragmentShader:WM,depthTest:!1,depthWrite:!1}),this.compositeMat=new ze({uniforms:{u_scene:{value:null},u_bloom:{value:null},u_bloomStrength:{value:.44},u_exposure:{value:.92},u_aspect:{value:1},u_skyBase:{value:new F(...this.targetTheme.skyBase)},u_skyGlow:{value:new F(...this.targetTheme.skyGlow)},u_floorHaze:{value:new F(...this.targetTheme.floorHaze)},u_auroraA:{value:new F(...this.targetTheme.auroraA||[.06,.34,.32])},u_auroraB:{value:new F(...this.targetTheme.auroraB||[.24,.14,.42])},u_nebulaA:{value:new F(...this.targetTheme.nebulaA||[.42,.15,.32])},u_nebulaB:{value:new F(...this.targetTheme.nebulaB||[.38,.25,.11])},u_scatter:{value:0},u_yaw:{value:0},u_intro:{value:0},u_openingGlow:{value:0},u_time:{value:0}},vertexShader:af,fragmentShader:qM,depthTest:!1,depthWrite:!1}),this.quadMesh=new Ye(new Gt(2,2),this.compositeMat),this.quadMesh.frustumCulled=!1,this.postScene.add(this.quadMesh),this.mainTarget=null,this.bloomA=null,this.bloomB=null,this.bloomReady=!1}_makeRenderTarget(e,t,n,i=!1){return new en(e,t,{type:n?Tn:un,minFilter:lt,magFilter:lt,wrapS:Yt,wrapT:Yt,depthBuffer:i,stencilBuffer:!1})}_rebuildTargets(e,t){this.mainTarget?.dispose(),this.bloomA?.dispose(),this.bloomB?.dispose();let n=this.renderer.getContext(),i=this.renderer.capabilities.isWebGL2&&!!(n.getExtension("EXT_color_buffer_float")||n.getExtension("EXT_color_buffer_half_float"));this.mainTarget=this._makeRenderTarget(e,t,i,!0),this.bloomA=this._makeRenderTarget(Math.max(1,e>>2),Math.max(1,t>>2),i,!1),this.bloomB=this._makeRenderTarget(Math.max(1,e>>2),Math.max(1,t>>2),i,!1),this.bloomReady=!0}_emitStatus(e){this.onStatus({count:this.treeParticles.particleCount,ms:e,mode:this.mode,theme:this.targetTheme.name,fps:this.currentFps})}setQuality(e){let t=$a[e]||$a.medium;this.quality=t.id;let n=this.mobile?t.scaleMobile:t.scaleDesktop,i=performance.now(),r=this.treeParticles.rebuild(n,t.sizeBoost),a=Math.round(performance.now()-i);this._resize(),this.onStatus({count:r,ms:a,mode:this.mode,theme:this.targetTheme.name,fps:this.currentFps})}setTheme(e){Cc[e]&&(this.themeId=e,this.targetTheme=Cc[e],this.photoWall.setThemeAccent(this.targetTheme.accent),this.scatterBlessings?.setTheme(this.targetTheme),this._emitStatus())}setAge(e){this.treeParticles.setAge(e),this.scatterBlessings?.setYear(e),this._emitStatus()}setScatterBlessingLines(e){this.scatterBlessings?.setCustomLines(e)}setMode(e){this.photoFireworks.stop(),this.cancelCountdown(),e!=="FOCUS"?(this.focusedPhotoId=null,this.hoveredPhotoId=null,this.focusedBlessingId=null,this.hoveredBlessingId=null,this.photoFocusFromPinch=!1,this.photoReleaseAt=1/0,this.mode=e==="SCATTER"?"SCATTER":"TREE",this.modeBeforeFocus=this.mode):this.mode="FOCUS",this.mode!=="SCATTER"&&(this.hoveredBlessingId=null,this.canvas?.style&&(this.canvas.style.cursor=""),this._reticleVisible=!1,this.onReticleUpdate({visible:!1})),this.onFocusChange(this.focusedPhotoId),this._emitStatus()}startCountdown(){this.mode==="TREE"&&(this.treeParticles.prepareCountdown(),this.countdownElapsed=0,this._lastCountdownDigit=3,this.countdownReducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches,this.onCountdownTick?.(3))}startYearTransition(e=4.2){this.yearTransitionDuration=Math.max(1.8,e),this.yearTransitionProgress=0,this.yearTransitionActive=!0}resetYearTransition(){this.yearTransitionProgress=0,this.yearTransitionActive=!1}completeYearTransition(){this.yearTransitionProgress=1,this.yearTransitionActive=!1}startPhotoFireworks(e){this.completeYearTransition(),this.introCompleted||(this.introElapsed=this.introDuration,this.introProgress=1,this.introCompleted=!0,this.introUiRevealed||(this.introUiRevealed=!0,this.onIntroReveal?.()));let t=this.fireworkPhotos??this.photoWall.items.map(i=>i.dataUrl).filter(Boolean);this.setMode("TREE");let n=window.matchMedia("(prefers-reduced-motion: reduce)").matches;return this.fireworkCountdown=e?this.photoFireworks.start(t,n,this.mobile,e):this.photoFireworks.start(t,n,this.mobile),this.fireworkCountdown}cancelCountdown(){this.countdownElapsed=null,this._lastCountdownDigit=null,this.fireworkCountdown=!1}_advanceCountdown(e,t){if(!this.fireworkCountdown)return;if(this.countdownElapsed===null){t&&this.startCountdown();return}if(this.countdownElapsed+=e,this.countdownElapsed<3){let i=3-Math.floor(Math.min(2.999,this.countdownElapsed));i!==this._lastCountdownDigit&&(this._lastCountdownDigit=i,this.onCountdownTick?.(i))}let n=this.photoFireworks.hasPhotos?3:Jm;this.countdownElapsed>=n&&this.cancelCountdown()}setFinaleActive(e){this.finaleActive=!!e,this._finaleFrameToggle=!1}_updateTree(e,t){let n=this.countdownElapsed??-1,i=this.fireworkCountdown?fn.smoothstep(n,3,Jm):0,r=Math.min(3,n);r>=0&&this.countdownReducedMotion&&(r=Math.min(3,Math.floor(r)+.75));let a=Math.max(this.scatterFactor,wi(r/.65,0,1)*(1-i));if(this.yearTransitionActive){let l=Math.floor(this.yearTransitionProgress*4);this.yearTransitionProgress=Math.min(1,this.yearTransitionProgress+e/this.yearTransitionDuration);let c=Math.floor(this.yearTransitionProgress*4);c!==l&&this.onCountdownTick(4-c),this.yearTransitionProgress>=1&&(this.yearTransitionActive=!1)}let o=this.elapsed;this.treeParticles.update(e,o,t,this.scatterFactor,this.introProgress,r,i,this.yearTransitionProgress,this.mode==="FOCUS"?1:0),this.ribbonMesh.update(o,a,this.lerpState.ribbonColor,this.introProgress,this.photoWall.getTrackCount())}resolvePhotoAtNDC(e,t,n=0){if(this.fireworkCountdown||this.countdownElapsed!=null||this.photoFireworks.playing||this.finaleActive)return null;let i=this.treeParticles.starBodyDepthAtNDC(this.camera,e,t,this.renderW,this.renderH,this.starPointLimit),r=this.treeParticles.hourglassDepthAtNDC?.(this.camera,e,t)??1/0;return this.photoWall.pickAtScreenPoint(this.camera,e,t,this.canvas.clientHeight,n,Math.min(i,r))}focusPhoto(e,t=!1){return!e||!this.photoWall.hasVisiblePhotos()||!this.photoWall.items.some(n=>n.id===e)?!1:(this.photoFireworks.stop(),this.mode!=="FOCUS"&&(this.modeBeforeFocus=this.mode),this.focusedPhotoId=e,this.focusedBlessingId=null,this.hoveredPhotoId=null,this.hoveredBlessingId=null,this.canvas?.style&&(this.canvas.style.cursor=""),this._reticleVisible=!1,this.photoFocusFromPinch=t,this.photoReleaseAt=1/0,this.mode="FOCUS",this.targetYaw=this.yaw,this.targetPitch=this.pitch,this.targetDistance=this.distance,this.onReticleUpdate({visible:!1}),this.onFocusChange(e),this._emitStatus(),!0)}focusBlessing(e){return!e||!this.scatterBlessings?.entries.some(t=>t.meta.id===e)?!1:(this.photoFireworks.stop(),this.mode!=="FOCUS"&&(this.modeBeforeFocus=this.mode),this.focusedPhotoId=null,this.focusedBlessingId=e,this.hoveredPhotoId=null,this.hoveredBlessingId=null,this.photoFocusFromPinch=!1,this.photoReleaseAt=1/0,this._reticleVisible=!1,this.mode="FOCUS",this.canvas?.style&&(this.canvas.style.cursor=""),this.targetYaw=this.yaw,this.targetPitch=this.pitch,this.targetDistance=this.distance,this.onReticleUpdate({visible:!1}),this.onFocusChange(null),this._emitStatus(),!0)}grabNearestPhoto(e=0,t=0,n=!1){if(!this.photoWall.hasVisiblePhotos())return!1;let i=null;if(n){if(this.mode!=="SCATTER")return!1;let r=this._reticleVisible?this._handAim:null;if(i=r&&this.hoveredPhotoId,!i)return this.triggerSparkAtNDC(r?r.x*2-1:e,r?1-r.y*2:t),!1}else i=this.photoWall.pickNearestToScreenPoint(this.camera,e,t,this.focusedPhotoId);return i?this.focusPhoto(i,n):!1}releasePinchedPhoto(){if(this.mode!=="FOCUS"||!this.photoFocusFromPinch)return;this.photoFocusFromPinch=!1;let e=this.photoWall.focusFlipRemaining(this.focusedPhotoId);e>0?this.photoReleaseAt=this.elapsed+e+.55:this.exitFocus()}exitFocus(e){if(this.mode!=="FOCUS"&&!this.focusedPhotoId&&!this.focusedBlessingId)return;let t=e||this.modeBeforeFocus||"TREE";this.focusedPhotoId=null,this.focusedBlessingId=null,this.photoFocusFromPinch=!1,this.photoReleaseAt=1/0,this.mode=t==="SCATTER"?"SCATTER":"TREE",this.onFocusChange(null),this._emitStatus()}setAutoRotate(e){this.autoRotate=!!e}resetView(){this.focusedPhotoId=null,this.focusedBlessingId=null,this.hoveredBlessingId=null,this.canvas?.style&&(this.canvas.style.cursor=""),this.targetYaw=-Math.PI/2,this.targetPitch=.36,this.targetDistance=this._defaultDistance(),this.setMode("TREE")}formHourglass(){this.focusedPhotoId=null,this.focusedBlessingId=null,this.hoveredBlessingId=null,this.canvas?.style&&(this.canvas.style.cursor=""),this.setMode("TREE"),this.introElapsed=0,this.introProgress=0,this.introStarBurstDone=!1,this.introUiRevealed=!1,this.introCompleted=!1,this.waistLit=!1,this.setTheme("auroraIce"),this._lerpTheme(24),this.setTheme("classicEmerald"),this.resetYearTransition();let e=this._defaultDistance();this.yaw=-Math.PI*.64,this.pitch=.16,this.distance=e*1.1,this.targetYaw=-Math.PI/2,this.targetPitch=.36,this.targetDistance=e,this._updateCamera(),this.onIntroStart()}triggerSparkAtClient(e,t){this._setPointerNDC(e,t),this.triggerSparkAtNDC(this._ndc.x,this._ndc.y)}_setPointerNDC(e,t){let[n,i]=Ym(this.canvas,e,t);this._ndc.x=n/Math.max(1,this.canvas.clientWidth)*2-1,this._ndc.y=1-i/Math.max(1,this.canvas.clientHeight)*2}triggerSparkAtNDC(e,t){this._ndc.set(wi(e,-.95,.95),wi(t,-.95,.95)),this._raycaster.setFromCamera(this._ndc,this.camera);let n=this._isPortraitPhone()?5.15:4.35;this._tmpVec.set(0,n,0),this.camera.getWorldDirection(this._camDir),this._hitPlane.setFromNormalAndCoplanarPoint(this._camDir.negate(),this._tmpVec),this._raycaster.ray.intersectPlane(this._hitPlane,this._hitPoint)?(this._hitPoint.x=wi(this._hitPoint.x,-8,8),this._hitPoint.y=wi(this._hitPoint.y,.3,10.6),this._hitPoint.z=wi(this._hitPoint.z,-8,8)):this._hitPoint.copy(this._tmpVec),this.sparkBurst.trigger(this._hitPoint,this.targetTheme.sparkColors),this.treeParticles.triggerPulse(this._hitPoint),this.onSpark(this._hitPoint,this._ndc.x)}_lerpTheme(e){let t=1-Math.exp(-e*(this.introCompleted?5.2:.88)),n=this.targetTheme,i=this._tmpVec;for(let a=0;a<5;a++)i.set(n.palette[a][0],n.palette[a][1],n.palette[a][2]),this.lerpState.palette[a].lerp(i,t);this.lerpState.ageColor.lerp(i.set(...n.ageColor||[3.45,.92,1.32]),t),this.lerpState.starBody.lerp(i.set(...n.starBody),t),this.lerpState.starCore.lerp(i.set(...n.starCore),t),this.lerpState.skyBase.lerp(i.set(...n.skyBase),t),this.lerpState.skyGlow.lerp(i.set(...n.skyGlow),t),this.lerpState.floorHaze.lerp(i.set(...n.floorHaze),t),this.lerpState.auroraA.lerp(i.set(...n.auroraA||[.06,.34,.32]),t),this.lerpState.auroraB.lerp(i.set(...n.auroraB||[.24,.14,.42]),t),this.lerpState.nebulaA.lerp(i.set(...n.nebulaA||[.42,.15,.32]),t),this.lerpState.nebulaB.lerp(i.set(...n.nebulaB||[.38,.25,.11]),t),this.lerpState.ribbonColor.lerp(i.set(...n.ribbonColor),t),this.treeParticles.setLerpedTheme(this.lerpState.palette,this.lerpState.starBody,this.lerpState.starCore,this.lerpState.skyGlow,this.lerpState.ageColor);let r=this.compositeMat.uniforms;r.u_skyBase.value.copy(this.lerpState.skyBase),r.u_skyGlow.value.copy(this.lerpState.skyGlow),r.u_floorHaze.value.copy(this.lerpState.floorHaze),r.u_auroraA.value.copy(this.lerpState.auroraA),r.u_auroraB.value.copy(this.lerpState.auroraB),r.u_nebulaA.value.copy(this.lerpState.nebulaA),r.u_nebulaB.value.copy(this.lerpState.nebulaB)}_updateCamera(e=!0,t=null){let n=Math.cos(this.pitch),i=Math.sin(this.pitch),r=Math.cos(this.yaw),a=Math.sin(this.yaw),o=t??(this._isPortraitPhone()?5.25:4.45),l=e&&!this.mobile&&window.innerWidth>820?wi((this.camera.aspect-1.1)/.45,0,1):0,c=this.distance/(1+.12*l*(1-this.scatterFactor));this.camera.position.set(c*n*r,o+c*i,c*n*a),this.camera.lookAt(0,o,0)}setGesturePerformanceMode(e){let t=!!e;this.gesturePerformanceMode!==t&&(this.gesturePerformanceMode=t,this._resize())}_resize(){let e=Math.max(1,this.canvas.clientWidth||window.innerWidth),t=Math.max(1,this.canvas.clientHeight||window.innerHeight),n=$a[this.quality]||$a.medium,i=Math.min(window.devicePixelRatio||1,this.mobile?Math.min(1.2,n.maxDpr):n.maxDpr),r=this.mobile?960:n.maxDim;this.gesturePerformanceMode&&(i=Math.min(i,this.mobile?.95:1.15),r=Math.min(r,this.mobile?760:1280));let a=Math.max(1,Math.round(e*i)),o=Math.max(1,Math.round(t*i)),l=Math.min(1,r/Math.max(a,o));a=Math.max(1,Math.round(a*l)),o=Math.max(1,Math.round(o*l));let c=this._isPortraitPhone();c!==this.lastPortrait&&(this.lastPortrait=c,this.targetDistance=this._defaultDistance()),!(a===this.renderW&&o===this.renderH)&&(this.renderW=a,this.renderH=o,this.renderer.setPixelRatio(1),this.renderer.setSize(a,o,!1),this._rebuildTargets(a,o),this.camera.aspect=a/o,this.camera.updateProjectionMatrix(),this.compositeMat.uniforms.u_aspect.value=a/o)}_renderFrame(e=!0){let t=e&&this.photoFireworks.showingPhotos&&!this.fireworkCountdown;this.treeParticles.setTreeVisible(!t),this.ribbonMesh.mesh.visible=!t&&(this.scatterFactor??0)<.85&&(this.photoWall.getTrackCount?.()??1)>0,this.renderer.setRenderTarget(this.mainTarget),this.renderer.setClearColor(0,1),this.renderer.clear(!0,!0,!1),this.renderer.render(this.scene,this.camera),this.bloomReady&&(this.extractMat.uniforms.u_scene.value=this.mainTarget.texture,this.quadMesh.material=this.extractMat,this.renderer.setRenderTarget(this.bloomA),this.renderer.clear(!0,!1,!1),this.renderer.render(this.postScene,this.postCamera),this.blurMat.uniforms.u_tex.value=this.bloomA.texture,this.blurMat.uniforms.u_step.value.set(1/this.bloomA.width,0),this.quadMesh.material=this.blurMat,this.renderer.setRenderTarget(this.bloomB),this.renderer.render(this.postScene,this.postCamera),this.blurMat.uniforms.u_tex.value=this.bloomB.texture,this.blurMat.uniforms.u_step.value.set(0,1/this.bloomB.height),this.renderer.setRenderTarget(this.bloomA),this.renderer.render(this.postScene,this.postCamera)),this.compositeMat.uniforms.u_scene.value=this.mainTarget.texture,this.compositeMat.uniforms.u_bloom.value=this.bloomReady?this.bloomA.texture:this.mainTarget.texture,this.quadMesh.material=this.compositeMat,this.renderer.setRenderTarget(null),this.renderer.render(this.postScene,this.postCamera);let n=!!(this.fireworkCountdown||this.countdownElapsed!=null||this.photoFireworks.playing||this.finaleActive);this.photoWall.group&&(this.photoWall.group.visible=!n&&this.photoWall.anyOpacityVisible),!t&&(!n&&this.photoWall.shouldRender()||this.scatterBlessings?.shouldRender())&&(this.renderer.clearDepth(),this.renderer.render(this.photoScene,this.camera)),e&&this.photoFireworks.scene.visible&&this.renderer.render(this.photoFireworks.scene,this.photoFireworks.camera)}_sortPhotoSceneOverlay(){let e=this._overlaySort;e.length=0;let t=this._overlayPool,n=0,i=(a,o,l,c)=>{let h=t[n];return h?(h.type=a,h.depth=o,h.item=l,h.entry=c):(h={type:a,depth:o,item:l,entry:c},t[n]=h),n++,h};if(this.photoWall.shouldRender())for(let a of this.photoWall._sortList)e.push(i("photo",a.sortDepth,a,null));if(this.scatterBlessings?.shouldRender())for(let a of this.scatterBlessings.entries)a.mesh.visible&&e.push(i("blessing",a.sortDepth,null,a));if(!e.length)return;e.sort((a,o)=>o.depth-a.depth);let r=10;for(let a=0;a<e.length;a++){let o=e[a];if(o.type==="photo"){let l=o.item;l.rim.renderOrder=r,l.frameMesh.renderOrder=r+1,l.back.renderOrder=r+2,l.photoMesh.renderOrder=r+3}else o.entry.mesh.renderOrder=r;r+=5}}_bindEvents(){this._onResize=()=>this._resize(),window.addEventListener("resize",this._onResize),this._onVisibility=()=>{this.lastTs=0},document.addEventListener("visibilitychange",this._onVisibility),this._onContextLost=e=>{e.preventDefault(),this.active=!1,this.onError("\u56FE\u5F62\u4E0A\u4E0B\u6587\u4E22\u5931\uFF0C\u8BF7\u5237\u65B0\u9875\u9762\u91CD\u65B0\u52A0\u8F7D\u661F\u6CB3\u3002")},this.canvas.addEventListener("webglcontextlost",this._onContextLost),this._onPointerDown=e=>{if(!(e.button!==0||this.photoFireworks.playing||this.finaleActive)){try{this.canvas.setPointerCapture(e.pointerId)}catch{}if(this.dragging.set(e.pointerId,[e.clientX,e.clientY]),this.dragging.size===1?this.pointerDownMeta={x:e.clientX,y:e.clientY,t:performance.now(),moved:!1}:this.pointerDownMeta=null,this.dragging.size===2){let t=[...this.dragging.values()];this.lastPinchDist=Math.hypot(t[0][0]-t[1][0],t[0][1]-t[1][1])}}},this._onPointerMove=e=>{if(!this.dragging.has(e.pointerId)){if(this.dragging.size===0&&(this.mode==="TREE"||this.mode==="SCATTER")&&this.introProgress>=.72&&(this.photoWall.shouldRender()||this.scatterBlessings?.shouldRender())){this._setPointerNDC(e.clientX,e.clientY);let r=this.photoWall.shouldRender()?this.resolvePhotoAtNDC(this._ndc.x,this._ndc.y,4):null,a=this.mode==="SCATTER"&&this.scatterBlessings?.shouldRender()?this.scatterBlessings.pickAtScreenPoint(this.camera,this._ndc.x,this._ndc.y):null,o=r?this.photoWall.items.find(l=>l.id===r)?.sortDepth??1/0:1/0;a&&(!r||a.depth<o)?(this.hoveredPhotoId=null,this.hoveredBlessingId=a.id):(this.hoveredBlessingId=null,this.hoveredPhotoId=r||null),this.canvas?.style&&(this.canvas.style.cursor=r||a?"pointer":"")}else(this.hoveredBlessingId||this.canvas?.style?.cursor)&&(this.hoveredBlessingId=null,this.canvas?.style&&(this.canvas.style.cursor=""));return}(this.hoveredBlessingId||this.canvas?.style?.cursor)&&(this.hoveredBlessingId=null,this.canvas?.style&&(this.canvas.style.cursor=""));let t=this.dragging.get(e.pointerId),n=e.clientX-t[0],i=e.clientY-t[1];if(this.dragging.set(e.pointerId,[e.clientX,e.clientY]),this.pointerDownMeta&&Math.hypot(e.clientX-this.pointerDownMeta.x,e.clientY-this.pointerDownMeta.y)>7&&(this.pointerDownMeta.moved=!0),this.dragging.size===1){let r=e.pointerType==="touch"||this.mobile?1:-1,a=rf();this.targetYaw+=(a?i:n)*.0065*r,this.targetPitch=wi(this.targetPitch+(a?-n:i)*.0048,-.08,1.12)}else if(this.dragging.size===2){let r=[...this.dragging.values()],a=Math.hypot(r[0][0]-r[1][0],r[0][1]-r[1][1]);this.lastPinchDist&&(this.targetDistance=wi(this.targetDistance+(this.lastPinchDist-a)*.045,12,36)),this.lastPinchDist=a}},this._onPointerUp=e=>{let t=this.pointerDownMeta;if(this.dragging.has(e.pointerId)&&this.dragging.size===1&&t&&!t.moved&&performance.now()-t.t<320){e.type==="pointerup"&&this.onCanvasTap();let n=!1;if((this.photoWall.shouldRender()||this.scatterBlessings?.shouldRender())&&(this.mode==="TREE"||this.mode==="SCATTER"||this.mode==="FOCUS")&&this.introProgress>=.72)if(this.mode==="FOCUS")this.exitFocus(),n=!0;else{this._setPointerNDC(e.clientX,e.clientY);let i=this.photoWall.shouldRender()?this.resolvePhotoAtNDC(this._ndc.x,this._ndc.y,4):null,r=this.mode==="SCATTER"&&this.scatterBlessings?.shouldRender()?this.scatterBlessings.pickAtScreenPoint(this.camera,this._ndc.x,this._ndc.y):null,a=i?this.photoWall.items.find(o=>o.id===i)?.sortDepth??1/0:1/0;i&&(!r||a<=r.depth)?n=this.focusPhoto(i):r&&(n=this.focusBlessing(r.id))}n||this.triggerSparkAtClient(e.clientX,e.clientY)}this.dragging.delete(e.pointerId),this.dragging.size<2&&(this.lastPinchDist=0),this.dragging.size===0&&(this.pointerDownMeta=null)},this._onWheel=e=>{e.preventDefault(),this.targetDistance=wi(this.targetDistance+e.deltaY*.013,12,36)},this.canvas.addEventListener("pointerleave",()=>{this.hoveredPhotoId=null,this.hoveredBlessingId=null}),this.canvas.addEventListener("pointerdown",this._onPointerDown),this.canvas.addEventListener("pointermove",this._onPointerMove),this.canvas.addEventListener("pointerup",this._onPointerUp),this.canvas.addEventListener("pointercancel",this._onPointerUp),this.canvas.addEventListener("lostpointercapture",this._onPointerUp),this.canvas.addEventListener("wheel",this._onWheel,{passive:!1})}suspend(){this.active=!1,this.lastTs=0,this.dragging.clear(),cancelAnimationFrame(this.rafId)}resume(){this.active||(this.active=!0,this.lastTs=0,this._resize(),this._startLoop())}_startLoop(){let e=t=>{if(!this.active)return;if(this.rafId=requestAnimationFrame(e),this.frozen||document.hidden||document.querySelector("dialog[open]")){this.lastTs=0;return}this.lastTs&&this.measure?.(t-this.lastTs);let n=this.lastTs?Math.min((t-this.lastTs)/1e3,.08):.016;this.lastTs=t,this.elapsed+=n,this.elapsed>=this.photoReleaseAt&&this.exitFocus();let i=this.renderH*.5/Math.tan(47*Math.PI/360);if(this.introProgress<1&&(this.introElapsed+=n,this.introProgress=Math.min(1,this.introElapsed/this.introDuration),!this.waistLit&&this.introProgress>=.235&&(this.waistLit=!0,this.treeParticles.triggerPulse(this.waist),this.onOpeningImpact()),!this.introStarBurstDone&&this.introProgress>=.82&&(this.introStarBurstDone=!0,this.sparkBurst.trigger(this._crownVec,this.targetTheme.sparkColors),this.treeParticles.triggerPulse(this._crownVec),this.onCrownBurst?.()),!this.introUiRevealed&&this.introProgress>=.8&&(this.introUiRevealed=!0,this.onIntroReveal()),this.introProgress>=1&&!this.introCompleted&&(this.introCompleted=!0,this.onIntroComplete())),!this.dragging.size&&!this._handDetected&&this.autoRotate&&this.mode!=="FOCUS"&&!this.hoveredPhotoId&&!this.hoveredBlessingId){let d=this.mode==="SCATTER"?.032:.035;this.targetYaw+=n*d}let r=1-Math.exp(-n*(this.introProgress<.9?1.8:this._handDetected?8.5:11));this.yaw+=(this.targetYaw-this.yaw)*r,this.pitch+=(this.targetPitch-this.pitch)*r,this.distance+=(this.targetDistance-this.distance)*r;let a=this.mode==="SCATTER"||this.mode==="FOCUS"&&this.modeBeforeFocus==="SCATTER"?1:0,o=a<this.scatterFactor?1.05:2.8;this.scatterFactor+=(a-this.scatterFactor)*(1-Math.exp(-n*o));let l=this.introCompleted&&this.scatterFactor<.03;this._advanceCountdown(n,l);let c=l&&!this.fireworkCountdown;this.photoFireworks.update(n,c,this.renderW,this.renderH,this.targetTheme.accent),this._lerpTheme(n),this._updateCamera();let h=this.compositeMat.uniforms;h.u_time.value=this.elapsed,h.u_scatter.value=this.scatterFactor,h.u_yaw.value=this.yaw,h.u_intro.value=this.introProgress,h.u_openingGlow.value=.34*(1-fn.smoothstep(this.introProgress,.2,.9)),this._updateTree(n,i),this.sparkBurst.update(n,i);for(let d of this.shootingStars)d.update(n,this.camera,this.introProgress,this.lerpState.ribbonColor);let u=!!(this.fireworkCountdown||this.countdownElapsed!=null||this.photoFireworks.playing||this.finaleActive);this.photoWall.update(n,this.elapsed,this.camera,this.mode,this.focusedPhotoId,this.scatterFactor,this.introProgress,this.hoveredPhotoId,u),this.scatterBlessings?.update(n,this.elapsed,this.camera,this.scatterFactor,this.introProgress,this.mode,this._isPortraitPhone(),this.focusedBlessingId,this.hoveredBlessingId,this.photoWall._sortList),this._sortPhotoSceneOverlay(),this._finaleFrameToggle=!this._finaleFrameToggle,(!this.finaleActive||this._finaleFrameToggle)&&this._renderFrame(),this._firstFrameEmitted||(this._firstFrameEmitted=!0,this.onFirstFrame()),this.fpsFrames++;let f=t-this.fpsWindowStart;f>=500&&(this.currentFps=Math.round(this.fpsFrames*1e3/f),this.fpsFrames=0,this.fpsWindowStart=t,this._emitStatus())};this.rafId=requestAnimationFrame(e)}dispose(){this.active=!1,cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this._onResize),document.removeEventListener("visibilitychange",this._onVisibility),this.canvas.removeEventListener("webglcontextlost",this._onContextLost),this.canvas.removeEventListener("pointerdown",this._onPointerDown),this.canvas.removeEventListener("pointermove",this._onPointerMove),this.canvas.removeEventListener("pointerup",this._onPointerUp),this.canvas.removeEventListener("pointercancel",this._onPointerUp),this.canvas.removeEventListener("lostpointercapture",this._onPointerUp),this.canvas.removeEventListener("wheel",this._onWheel),this.mainTarget?.dispose(),this.bloomA?.dispose(),this.bloomB?.dispose(),this.extractMat.dispose(),this.blurMat.dispose(),this.compositeMat.dispose(),this.quadMesh.geometry.dispose(),this.treeParticles.dispose(),this.ribbonMesh.dispose(),this.scatterBlessings?.dispose(),this.sparkBurst.dispose();for(let e of this.shootingStars)e.dispose();this.photoWall.dispose(),this.photoFireworks.dispose(),this.renderer.dispose()}};var an=Math.PI*2,oi=(1+Math.sqrt(5))/2,Xn=s=>Math.max(0,Math.min(1,s)),$m=(s,e)=>Array.from((s||"").trim().replace(/\s+/g," ")).slice(0,e).join(""),kt={kamuroGold:{core:"#fffef6",head:"#ffe6a6",tail:"#e8751a"},crimsonGold:{core:"#fff2ee",head:"#ff4a5e",tail:"#d97706"},sapphireCyan:{core:"#e8fffe",head:"#42eedc",tail:"#2563eb"},sakuraRose:{core:"#fff2f8",head:"#ff84bc",tail:"#e11d6e"},amethystGold:{core:"#faf2ff",head:"#c27dfc",tail:"#ee8e18"},emeraldGold:{core:"#ecfdf5",head:"#4ee896",tail:"#ee8e18"},emeraldJade:{core:"#f2fff8",head:"#3cf578",tail:"#12a84a"},royalViolet:{core:"#fff2ff",head:"#e45cff",tail:"#8b2cf5"},amberCopper:{core:"#fff4d6",head:"#ffa442",tail:"#c83d10"},titaniumWhite:{core:"#ffffff",head:"#fff6e2",tail:"#dc9440"}},Zm=Object.keys(kt),Wr=kt.kamuroGold.head,Gi=kt.titaniumWhite.head,of=[.55,.85,1.18],Qm=[.72,1,1.32],XM=[.55,.82,1],lf=new Map,cf=new Map,cs=[],so=[[],[],[]];function e0(s,e){let t=s.get(e);return t||(t=[[],[],[]],s.set(e,t)),t}function jM(s){let e=[],t=(o,l,c,h,u,f,d,p=!1)=>{let b=kt[f]||kt.kamuroGold,g=kt[d]||kt.titaniumWhite,m=!e.some(x=>x.start===o);e.push({start:o,x:l,y:c,size:s?h*.9:h,style:u,palette:f,pistil:d,color:b.head,core:g.head,audible:m,big:p})};t(.76,.28,.36,.37,"chrysanthemum","titaniumWhite","royalViolet"),t(.76,.74,.3,.34,"saturnRing","crimsonGold","titaniumWhite"),t(1.42,.5,.25,.36,"chrysanthemum","emeraldJade","kamuroGold");let n=["heartBurst","starburst","senrin","kamuroWillow","heartBurst"],i=["amethystGold","crimsonGold","kamuroGold","emeraldJade","sapphireCyan"];for(let o=0;o<5;o++)t(1.95+.2*o,.1+o*.2,.56-.14*Math.sin(o*Math.PI/4),.28,n[o],i[o],Zm[(o+3)%Zm.length]);t(3.22,.5,.33,.44,"kamuroWillow","kamuroGold","crimsonGold",!0),t(3.22,.16,.39,.33,"chrysanthemum","emeraldJade","sapphireCyan"),t(3.22,.84,.39,.33,"saturnRing","crimsonGold","kamuroGold"),t(4.02,.32,.24,.34,"senrin","sapphireCyan","titaniumWhite"),t(4.2,.68,.26,.34,"heartBurst","sakuraRose","kamuroGold");for(let o=0;o<2;o++){let l=4.92+o*.46,c=.5-o*.16;t(l,.18+o*.12,c,.3+o*.03,o===0?"crackle":"starburst",["crimsonGold","emeraldJade"][o],"kamuroGold"),t(l,.82-o*.12,c,.3+o*.03,o===0?"kamuroWillow":"chrysanthemum",["sapphireCyan","royalViolet"][o],"titaniumWhite")}t(5.84,.5,.22,.31,"crackle","amberCopper","titaniumWhite"),t(6.8,.5,.49,.76,"grandCorona","kamuroGold","royalViolet",!0);for(let o of[-1,1]){let l=o<0;t(6.8,.5+o*.36,.27,.36,l?"chrysanthemum":"senrin",l?"emeraldJade":"titaniumWhite",l?"kamuroGold":"royalViolet"),t(6.8,.5+o*.38,.65,.34,l?"saturnRing":"starburst",l?"crimsonGold":"sapphireCyan","titaniumWhite")}let r=s?4:5,a=["sakuraRose","kamuroGold","emeraldJade","royalViolet","sapphireCyan"];for(let o=0;o<r;o++)t(6.8,(o+.5)/r,.99,.35,"fan",a[o%a.length],"titaniumWhite");return e}function ro(s,e){let t=document.createElement("canvas");t.width=t.height=e;let n=t.getContext("2d"),i=e*.5,r=n.createRadialGradient(i,i,0,i,i,i);return r.addColorStop(0,"#ffffff"),r.addColorStop(.12,Gi),r.addColorStop(.26,s),r.addColorStop(.52,s+"44"),r.addColorStop(1,s+"00"),n.fillStyle=r,n.fillRect(0,0,e,e),t}function Hi(s,e,t,n,i){s.drawImage(e,t-i,n-i,i*2,i*2)}function ao(s,e,t,n,i,r){let a=Math.cos(n),o=Math.sin(n),l=e*a-t*o,c=e*o+t*a,h=Math.cos(i),u=Math.sin(i),f=s*h+c*u,d=-s*u+c*h,p=Math.cos(r),b=Math.sin(r);return[f*p-l*b,f*b+l*p,d]}function KM(s,e){let{style:t,size:n,start:i}=s,r=kt[s.palette]||kt.kamuroGold,a=kt[s.pistil]||kt.titaniumWhite,o=(e?.72:1)*.85,l=[],c=(h,u,f,d,p={})=>{let b=Math.random();l.push({vx:h,vy:u,vz:f,ox:p.ox||0,oy:p.oy||0,oz:p.oz||0,delay:p.delay||0,seed:b,headColor:d.head,tailColor:d.tail,coreColor:d.core,strobe:!!p.strobe,sizeMul:p.sizeMul??1,life:p.life??1.2+Math.random()*.62+(i===6.8?.42:0),split:p.split||0})};if(t==="fan"){let h=Math.round(58*o*(n/.35)),u=7;for(let f=0;f<h;f++){let d=f%u,p=-Math.PI/2+(d-3)*.28+(Math.random()-.5)*.08,b=.64+Math.random()*.62,g=(Math.random()-.5)*.42;c(Math.cos(p)*b,Math.sin(p)*b,g,f%4===0?a:r,{life:1.25+Math.random()*.58+(i===6.8?.35:0),strobe:f%5===0,sizeMul:.94})}}else if(t==="kamuroWillow"){let h=Math.round(125*o*Math.min(1.22,n/.38));for(let u=0;u<h;u++){let f=1-u/Math.max(1,h-1)*2,d=Math.sqrt(Math.max(0,1-f*f)),p=an*u/oi+(Math.random()-.5)*.14,b=u%4===0,g=b?.46+Math.random()*.16:.84+Math.random()*.22;c(Math.cos(p)*d*g,f*g,Math.sin(p)*d*g,b?a:r,{life:1.75+Math.random()*.6+(i===6.8?.45:0),strobe:u%3===0,sizeMul:b?.88:1.08})}}else if(t==="grandCorona"){let h=Math.round(132*o);for(let b=0;b<h;b++){let g=1-b/Math.max(1,h-1)*2,m=Math.sqrt(Math.max(0,1-g*g)),x=an*b/oi+(Math.random()-.5)*.08,v=.94+Math.random()*.2,y=b%3===0?kt.titaniumWhite:r;c(Math.cos(x)*m*v,g*v,Math.sin(x)*m*v,y,{life:2.45+Math.random()*.7,strobe:b%3===0,split:b%5===0?1.15+Math.random()*.4:0,sizeMul:1.18})}let u=[kt.emeraldJade,kt.sakuraRose,kt.sapphireCyan],f=Math.round(76*o);for(let b=0;b<f;b++){let g=1-b/Math.max(1,f-1)*2,m=Math.sqrt(Math.max(0,1-g*g)),x=an*b/oi,v=.68+Math.random()*.08;c(Math.cos(x)*m*v,g*v,Math.sin(x)*m*v,u[b%u.length],{life:2.1+Math.random()*.55,sizeMul:1.08})}let d=Math.round(48*o);for(let b=0;b<d;b++){let g=1-b/Math.max(1,d-1)*2,m=Math.sqrt(Math.max(0,1-g*g)),x=an*b/oi,v=.38+Math.random()*.08,y=b%2===0?a:kt.titaniumWhite;c(Math.cos(x)*m*v,g*v,Math.sin(x)*m*v,y,{life:1.95+Math.random()*.45,strobe:b%2===0,sizeMul:.96})}let p=Math.round(48*o);for(let b=0;b<p;b++){let g=b/Math.max(1,p)*an,m=.86,[x,v,y]=ao(Math.cos(g)*m,(Math.random()-.5)*.025,Math.sin(g)*m,.42,.25,-.32);c(x,v,y,b%2===0?kt.crimsonGold:r,{life:2.15+Math.random()*.45,sizeMul:1.1})}}else if(t==="chrysanthemum"){let h=Math.round(108*o*Math.min(1.22,n/.36));for(let f=0;f<h;f++){let d=1-f/Math.max(1,h-1)*2,p=Math.sqrt(Math.max(0,1-d*d)),b=an*f/oi+(Math.random()-.5)*.05,g=.95+Math.random()*.06;c(Math.cos(b)*p*g,d*g,Math.sin(b)*p*g,r,{life:1.38+Math.random()*.48+(i===6.8?.4:0),sizeMul:1.08})}let u=Math.round(52*o);for(let f=0;f<u;f++){let d=1-f/Math.max(1,u-1)*2,p=Math.sqrt(Math.max(0,1-d*d)),b=an*f/oi+(Math.random()-.5)*.12,g=.46+Math.random()*.08;c(Math.cos(b)*p*g,d*g,Math.sin(b)*p*g,a,{life:1.28+Math.random()*.42+(i===6.8?.35:0),strobe:f%3===0,sizeMul:.94})}}else if(t==="saturnRing"){let h=.44+(Math.random()-.5)*.55,u=(Math.random()-.5)*.9,f=(Math.random()-.5)*.85,d=Math.round(80*o);for(let b=0;b<d;b++){let g=b/Math.max(1,d)*an,m=.96+(Math.random()-.5)*.03,[x,v,y]=ao(Math.cos(g)*m,(Math.random()-.5)*.04,Math.sin(g)*m,h,u,f);c(x,v,y,r,{life:1.42+Math.random()*.42+(i===6.8?.4:0),sizeMul:1.06})}let p=Math.round(52*o);for(let b=0;b<p;b++){let g=1-b/Math.max(1,p-1)*2,m=Math.sqrt(Math.max(0,1-g*g)),x=an*b/oi,v=.44+Math.random()*.14;c(Math.cos(x)*m*v,g*v,Math.sin(x)*m*v,a,{life:1.38+Math.random()*.42+(i===6.8?.4:0),strobe:b%3===0,sizeMul:.94})}}else if(t==="heartBurst"){let h=(Math.random()-.5)*.48,u=(Math.random()-.5)*.25,f=Math.round(76*o);for(let p=0;p<f;p++){let b=p/Math.max(1,f)*an,g=16*Math.pow(Math.sin(b),3)/16.5,m=-(13*Math.cos(b)-5*Math.cos(2*b)-2*Math.cos(3*b)-Math.cos(4*b))/16.5,x=(Math.random()-.5)*.16,[v,y,w]=ao(g,m,x,0,h,u);c(v,y,w,r,{life:1.48+Math.random()*.42+(i===6.8?.4:0),strobe:p%4===0,sizeMul:1.08})}let d=Math.round(34*o);for(let p=0;p<d;p++){let b=Math.random()*an,g=.45+Math.random()*.34,m=16*Math.pow(Math.sin(b),3)/16.5*g,x=-(13*Math.cos(b)-5*Math.cos(2*b)-2*Math.cos(3*b)-Math.cos(4*b))/16.5*g,v=(Math.random()-.5)*.3*g,[y,w,A]=ao(m,x,v,0,h,u);c(y,w,A,a,{life:1.3+Math.random()*.4+(i===6.8?.35:0),strobe:!0,sizeMul:.88})}}else if(t==="senrin"){let h=[kt.crimsonGold,kt.sapphireCyan,kt.kamuroGold,kt.sakuraRose,kt.emeraldGold],u=e?4:5,f=Math.round(20*o);for(let d=0;d<u;d++){let p=1-d/Math.max(1,u-1)*2,b=Math.sqrt(Math.max(0,1-p*p)),g=an*d/oi+.3,m=.38+Math.random()*.28,x=Math.cos(g)*b*m,v=p*m*.72,y=Math.sin(g)*b*m,w=.08+d/u*.24,A=h[d%h.length];for(let M=0;M<f;M++){let _=1-M/Math.max(1,f-1)*2,S=Math.sqrt(Math.max(0,1-_*_)),P=an*M/oi,E=.34+Math.random()*.16;c(Math.cos(P)*S*E,_*E,Math.sin(P)*S*E,A,{ox:x,oy:v,oz:y,delay:w,strobe:M%3===0,life:1.2+Math.random()*.42+(i===6.8?.35:0),sizeMul:.94})}}}else if(t==="starburst"){let h=(Math.random()-.5)*.58,u=(Math.random()-.5)*.45,f=Math.round(72*o),d=[];for(let b=0;b<=10;b++){let g=-Math.PI/2+b*Math.PI/5,m=b%2===0?1:.46;d.push([Math.cos(g)*m,Math.sin(g)*m])}for(let b=0;b<f;b++){let g=b/f*10,m=Math.floor(g),x=g-m,v=d[m][0]+(d[m+1][0]-d[m][0])*x,y=d[m][1]+(d[m+1][1]-d[m][1])*x,[w,A,M]=ao(v,y,(Math.random()-.5)*.14,0,h,u);c(w,A,M,r,{life:1.42+Math.random()*.42+(i===6.8?.4:0),strobe:b%4===0,sizeMul:1.06})}let p=Math.round(36*o);for(let b=0;b<p;b++){let g=1-b/Math.max(1,p-1)*2,m=Math.sqrt(Math.max(0,1-g*g)),x=an*b/oi,v=.36+Math.random()*.14;c(Math.cos(x)*m*v,g*v,Math.sin(x)*m*v,a,{life:1.24+Math.random()*.38+(i===6.8?.35:0),strobe:!0,sizeMul:.88})}}else{let h=Math.round(92*o*Math.min(1.22,n/.35));for(let u=0;u<h;u++){let f=1-u/Math.max(1,h-1)*2,d=Math.sqrt(Math.max(0,1-f*f)),p=an*u/oi+(Math.random()-.5)*.1,b=u%4===0,g=b?.5+Math.random()*.12:.86+Math.random()*.22;c(Math.cos(p)*d*g,f*g,Math.sin(p)*d*g,b?a:r,{life:1.28+Math.random()*.52+(i===6.8?.4:0),split:u%3===0?.42+Math.random()*.4:0,strobe:u%5===0,sizeMul:1})}}return l}function YM(s,e,t,n,i,r,a,o){if(e.style==="fan")return;let l=Xn(1+t/.78),c=(.5-e.x)*r*.19;for(let h=0;h<12;h++){let u=l-h*.018;if(u<0)break;let f=n+c*(1-u)+Math.sin(16*u)*1.8,d=i+(a*1.02-i)*(1-u)**1.65;s.globalAlpha=(1-h/12)**1.5,Hi(s,o,f+Math.sin(h*13)*h*.09,d,h?3.2:10)}}function JM(s,e,t,n,i,r){let{style:a,color:o,stars:l,start:c}=e,h=n*e.x,u=i*e.y;if(t<0)return YM(s,e,t,h,u,n,i,r[o]);let f=a==="fan",d=a==="kamuroWillow",p=a==="senrin",b=a==="grandCorona",g=c===6.8,m=b?e.size*Math.max(i*.92,n*.64):e.size*Math.min(i,n*.8),x=Math.min(1.62,Math.max(.7,Math.min(n,i)/760)),v=b?1.62:f?1.82:d?1.72:2.75,y=m*(b?.14:f?.16:d?.19:.11),w=b?.68:d?.62:f?.44:.32,A=Xn((b?3.8:g?3.1:2.6)-t),M=Math.exp(-t*7),_=2.55;s.globalAlpha=(.09+.23*M)*A,Hi(s,r[o],h,u,m*1.42),s.globalAlpha=M*.9,Hi(s,r[Gi],h,u,m*.38);let S=b?1-.34*Xn((t-1.1)/1.65):e.big&&g?1-.52*Xn((t-.55)/.95):1;for(let E of lf.values())E[0].length=0,E[1].length=0,E[2].length=0;for(let E of cf.values())E[0].length=0,E[1].length=0,E[2].length=0;for(let E=0;E<l.length;E++){let R=l[E],I=t-R.delay;if(I<=0||I>=R.life)continue;let{vx:D,vy:N,vz:O,ox:C,oy:U,oz:z,seed:H,split:W,headColor:X,tailColor:J,coreColor:de,strobe:ue,sizeMul:q}=R,Z=.78+H*.44,Y=(H-.5)*m*.036,fe=I,K=Math.max(0,I-w*.45),pe=Math.max(0,I-w),Oe=m*(1-Math.exp(-v*fe)),oe=m*(1-Math.exp(-v*K)),Me=m*(1-Math.exp(-v*pe)),me=y*fe*fe*Z,be=y*K*K*Z,Ie=y*pe*pe*Z,B=1/Math.max(m,1),ge=_/Math.max(.75,_-(z+O*Oe*B)*1.25),Ee=_/Math.max(.75,_-(z+O*oe*B)*1.25),ke=_/Math.max(.75,_-(z+O*Me*B)*1.25),ye=h+(C*m+D*Oe+Y*fe)*ge,k=u+(U*m+N*Oe+me)*ge,T=h+(C*m+D*oe+Y*K)*Ee,V=u+(U*m+N*oe+be)*Ee,ie=h+(C*m+D*Me+Y*pe)*ke,te=u+(U*m+N*Me+Ie)*ke,G=ge<.9?0:ge<1.12?1:2,he=ue&&I>R.life*.44?.35+.65*Math.pow(Math.max(0,Math.sin(I*30+H*67)),4):.78+.22*Math.cos(I*16+H*57),ae=Xn((R.life-I)*1.95)*he*S*of[G];if(ae<=.015)continue;e0(cf,J)[G].push(T,V,ie,te),e0(lf,X)[G].push(ye,k,T,V),s.globalAlpha=ae;let Se=ue&&he>.86?de:X;if(Hi(s,r[Se],ye,k,x*ge*q*(3.2+3.6*H)),W&&I>W&&I<W+.4){let Re=(I-W)/.4;s.globalAlpha=(1-Re)*ae*.95;for(let le=0;le<4;le++){let ce=H*an+le*an/4;Hi(s,r[Gi],ye+Math.cos(ce)*Re*m*.16*ge,k+Math.sin(ce)*Re*m*.16*ge,x*ge*4)}}p&&I<.18&&H>.9&&(s.globalAlpha=Math.exp(-I*14)*.42*S,Hi(s,r[de],h+C*m*ge,u+U*m*ge,m*.22*ge))}let P=Xn(A*1.15)*S;for(let[E,R]of cf){s.strokeStyle=E;for(let I=0;I<3;I++){let D=R[I];if(D.length){s.lineWidth=x*(d||b?1.05:1.38)*Qm[I],s.globalAlpha=P*(d||b?.42:.52)*of[I],s.beginPath();for(let N=0;N<D.length;N+=4)s.moveTo(D[N],D[N+1]),s.lineTo(D[N+2],D[N+3]);s.stroke()}}}for(let[E,R]of lf){s.strokeStyle=E;for(let I=0;I<3;I++){let D=R[I];if(D.length){s.lineWidth=x*(d||b?1.55:2.15)*Qm[I],s.globalAlpha=P*(d||b?.68:.88)*of[I],s.beginPath();for(let N=0;N<D.length;N+=4)s.moveTo(D[N],D[N+1]),s.lineTo(D[N+2],D[N+3]);s.stroke()}}}}function $M(s,e,t,n){if(n(s)<=e*1.18)return[s];let i=Array.from(s),r=[s],a=1/0;for(let o=1;o<i.length;o++){let l=i.slice(0,o).join("").trim(),c=i.slice(o).join("").trim();if(!l||!c)continue;let h=/^[，、。！？；：,.!?;:]/.test(c)||/[a-z0-9]$/i.test(i[o-1])&&/^[a-z0-9]/i.test(i[o]),u=Math.max(n(l),n(c))+(h?t*1.35:0);u<a&&(a=u,r=[l,c])}return r}function t0(s,e,t){let n=e<t,i=e*(n?.86:.68),r=document.createElement("canvas"),a=r.getContext("2d",{willReadFrequently:!0}),o='400 100px "Ma Shan Zheng", "STKaiti", "Kaiti SC", "Long Cang", serif',l='600 100px "Cormorant Garamond", "Playfair Display", "Songti SC", Georgia, serif',c=M=>/^\d{4}$/.test(M);a.font=o;let h=M=>a.measureText(M).width,u=Math.min(t*.175,e*.15),f=s.flatMap(M=>c(M)?[M]:$M(M,i*100/u,100,h)),d=f.filter(M=>!c(M));a.font=o,"letterSpacing"in a&&(a.letterSpacing="0.12em");let p=d.length?Math.max(...d.map(M=>Math.max(1,a.measureText(M).width))):1,b=d.length?a.measureText(d[0]):null,g=b?Math.max(1,b.actualBoundingBoxAscent+b.actualBoundingBoxDescent):80,m=Math.min(t*.165,t*.54/Math.max(1,f.length*1.18)),x=Math.min(m/g,i/p),v=Math.min(t*.045,e*.048,m*.28),y=[],w=0;for(let M of f){let _=c(M),S=_?l:o;a.font=S,"letterSpacing"in a&&(a.letterSpacing=_?"0.08em":"0.12em");let P=a.measureText(M),E=P.actualBoundingBoxAscent+P.actualBoundingBoxDescent,R=_?Math.min(t*.25/Math.max(1,E),i/Math.max(1,P.width)):x,I=E*R;r.width=Math.ceil(P.width*R+36),r.height=Math.ceil(I+28),a.font=S.replace("100px",100*R+"px"),"letterSpacing"in a&&(a.letterSpacing=_?"0.08em":"0.12em"),a.lineJoin="round",a.lineWidth=Math.max(.8,R*(_?.7:1.1));let D=14+R*P.actualBoundingBoxAscent;a.fillText(M,18,D),a.strokeText(M,18,D);let N=null,O=28,C=r.width+O*2,U=r.height+O*2;if(typeof document<"u"){let X=document.createElement("canvas");X.width=C,X.height=U;let J=X.getContext?.("2d");if(J&&typeof J.createLinearGradient=="function"){J.font=S.replace("100px",100*R+"px"),"letterSpacing"in J&&(J.letterSpacing=_?"0.08em":"0.12em"),J.textBaseline="alphabetic";let de=O+18,ue=O+D;J.save(),J.shadowColor="rgba(0, 0, 0, 0.85)",J.shadowBlur=14,J.fillStyle="rgba(0, 0, 0, 0.72)",J.fillText(M,de,ue),J.restore();let q=J.createLinearGradient(0,O+8,0,O+I+20);_?(q.addColorStop(0,"#fffbe6"),q.addColorStop(.52,"#ffd56b"),q.addColorStop(1,"#e69528")):(q.addColorStop(0,"#ffffff"),q.addColorStop(.56,"#fff0c8"),q.addColorStop(1,"#f4c96b")),J.save(),J.shadowColor=_?"rgba(255, 200, 72, 0.92)":"rgba(255, 226, 152, 0.85)",J.shadowBlur=22,J.fillStyle=q,J.fillText(M,de,ue),J.strokeStyle=_?"rgba(255, 240, 190, 0.55)":"rgba(255, 248, 226, 0.45)",J.lineJoin="round",J.lineWidth=Math.max(1,R*(_?.9:1.3)),J.strokeText(M,de,ue),J.restore(),N=X}}let z=a.getImageData(0,0,r.width,r.height).data,H=[],W=Math.max(1,Math.sqrt(r.width*r.height/(n?1200:1900)));for(let X=0;X<r.height;X+=W)for(let J=0;J<r.width;J+=W)z[(Math.floor(X)*r.width+Math.floor(J))*4+3]>110&&H.push({x:J-r.width/2+(Math.random()-.5)*W,y:w+X-14+(Math.random()-.5)*W,seed:Math.random()});y.push({points:H,step:W,year:_,glowCanvas:N,glowW:C,glowH:U,centerY:w+I*.5}),w+=I+v}let A=(t-w+v)/2;for(let M of y){M.centerY+=A;for(let _ of M.points)_.y+=A}return y}function ZM(s,e,t,n,i,r,a,o){let l=r?0:Xn((i-4+.95)/.95),c=Xn((4-i)/.62),h=t*.5,u=n*.49,f=r?1:Xn((i-.3)/.45);if(f>.005){s.globalCompositeOperation="source-over",s.globalAlpha=f*c;let d=s.createRadialGradient(h,u,0,h,u,Math.min(n*.56,t*.52));d.addColorStop(0,"#05031358"),d.addColorStop(.6,"#0705172a"),d.addColorStop(1,"#09061a00"),s.fillStyle=d,s.fillRect(0,0,t,n)}if(s.globalCompositeOperation="lighter",!r&&i<.7){let d=Math.exp(-i*4.8);d>.01&&(s.globalAlpha=d*.58*c,Hi(s,a[Gi],h,u,Math.min(t,n)*(.22+i*.34)),s.globalAlpha=d*.32*c,Hi(s,a[Wr],h,u,Math.min(t,n)*(.36+i*.5)))}for(let[d,p]of e.entries()){let b=i-(r?0:.08*d);if(b<0)continue;if(p.glowCanvas){let y=1-(1-(r?1:Xn((b-.1)/.34)))**3,w=c*y*Math.max(0,1-l*1.08);if(w>.01){let A=.74+.26*y,M=p.glowW*A,_=p.glowH*A;s.globalCompositeOperation="source-over",s.globalAlpha=w,s.drawImage(p.glowCanvas,h-M*.5,p.centerY-_*.5,M,_),s.globalCompositeOperation="lighter",s.globalAlpha=w*.32,s.drawImage(p.glowCanvas,h-M*.5,p.centerY-_*.5,M,_)}}s.globalCompositeOperation="lighter";let g=p.year?Wr:Gi,m=o[g];s.fillStyle=p.year?"#ffd978":"#fff3d4",s.strokeStyle=p.year?"#ffd978":"#fff4da",s.lineWidth=.95;let x=!r&&b<.44;cs.length=0,so[0].length=0,so[1].length=0,so[2].length=0;for(let{x:v,y,seed:w}of p.points){let A=.24+w*.24,_=1-(1-(r?1:Xn(b/A)))**3,S=14*(1-_)+48*l**2,P=Math.cos(w*52)*S,E=Math.sin(w*52)*S+l**2*36,R=h+v*_+P,I=u+(y-u)*_+E,D=r?.95:.72+.28*Math.sin(b*7.5+w*59),N=D<.78?0:D<.91?1:2,O=1.6+w*1.2;if(so[N].push(R,I,O,w,D),x&&w>.76){let U=1-(1-Xn((b-.055)/A))**3,z=14*(1-U);cs.push(h+v*U+Math.cos(w*52)*z,u+(y-u)*U+Math.sin(w*52)*z,R,I)}}for(let v=0;v<3;v++){let y=so[v];if(y.length){s.globalAlpha=c*XM[v];for(let w=0;w<y.length;w+=5){let A=y[w],M=y[w+1],_=y[w+2],S=y[w+3],P=y[w+4];if(s.fillRect(A-_*.5,M-_*.5,_,_),S>.84&&Hi(s,m,A,M,_*(2.1+P*1.5)),S>.975){let E=_*3.4;s.fillRect(A-E,M,2*E,.85),s.fillRect(A,M-E,.85,2*E)}}}}if(cs.length){s.globalAlpha=c*(1-b/.44)*.62,s.beginPath();for(let v=0;v<cs.length;v+=4)s.moveTo(cs[v],cs[v+1]),s.lineTo(cs[v+2],cs[v+3]);s.stroke()}}}var Hc=class{constructor(e,t=()=>{},n=()=>{}){this.canvas=e,this.onSound=t,this.onActiveChange=n,this.frame=0,this._active=!1}cancel(){cancelAnimationFrame(this.frame),this.frame=0,this.canvas.hidden=!0,this._active&&(this._active=!1,this.onActiveChange(!1))}prepare(e){let t=window.innerWidth,n=window.innerHeight,i=JSON.stringify([t,n,...e]);if(i===this.prepared?.key)return this.prepared.labels;let r=t0(e,t,n);return this.prepared={key:i,labels:r},r}play(e,t,{afterPhotos:n=!1}={}){this.cancel();let i=this.canvas,r=i.getContext("2d");if(!r)return t();let a=window.matchMedia("(prefers-reduced-motion: reduce)").matches,o=(i.clientWidth||window.innerWidth)<=820,l=String(e.age||"").replace(/\D+/g,"").slice(0,4)||"2027",c=$m(e.fireworkText,24),h=$m(e.sender,16),u=c.replace(/[，, ]/g,""),d=!!(h||u&&u!==l+"\u65B0\u5E74\u5FEB\u4E50")?[h,c||"\u65B0\u5E74\u5FEB\u4E50"].filter(Boolean):[l,"\u65B0\u5E74\u5FEB\u4E50"];i.setAttribute("aria-label",d.join(" \xB7 ")),i.hidden=!1,this._active=!0,this.onActiveChange(!0);let p=!!n,b=a?[]:jM(o).filter(P=>!p||P.start===6.8),g={[Wr]:ro(Wr,24),[Gi]:ro(Gi,24)},m={[Wr]:ro(Wr,16),[Gi]:ro(Gi,16)};for(let P of Object.values(kt))for(let E of[P.core,P.head,P.tail])g[E]??=ro(E,24);for(let P of b)P.stars=KM(P,o);let x=a?0:6.8+.14,v=p&&!a?6.8-.78:0,y=0,w=0,A,M,_=!1,S=P=>{A!==void 0&&(v+=Math.min(.12,(P-A)/1e3)),A=P;let E=v-x;if(E>=4){this.cancel(),t();return}let R=i.clientWidth||window.innerWidth,I=i.clientHeight||window.innerHeight;if(y!==R||w!==I){y=R,w=I;let D=Math.min(window.devicePixelRatio||1,1,1280/Math.max(R,I));i.width=Math.round(R*D),i.height=Math.round(I*D),r.setTransform(D,0,0,D,0,0),M=R===window.innerWidth&&I===window.innerHeight?this.prepare(d):t0(d,R,I)}r.globalAlpha=1,r.clearRect(0,0,R,I),r.globalCompositeOperation="lighter";for(let D of b){let N=v-D.start;if(!(N<-.78||N>3.9)){if(D.audible){let O={pan:(D.x-.5)*1.5,big:D.big};D.launched||(this.onSound("launch",O),D.launched=!0),N>=0&&!D.burst&&(this.onSound("burst",O),D.burst=!0)}JM(r,D,N,R,I,g)}}E>=0&&(_||this.onSound("chime"),_=!0,ZM(r,M,R,I,E,a,g,m)),this.frame=requestAnimationFrame(S)};this.frame=requestAnimationFrame(S)}};var xn=s=>document.getElementById(s),QM=(s,e,t)=>{let n=Math.max(0,Math.min(1,(t-s)/(e-s)));return n*n*(3-2*n)};function n0({hero:s,horse:e,line:t,viewer:n,closePhoto:i,music:r,reduced:a,restore:o}){let l=document.body,c=xn("film"),h=xn("galaxy"),u=xn("journey"),f=xn("continue"),d=f.querySelector("span"),p=12,b=ASSETS.album,g=Math.max(1,Math.ceil(b.length/p));function m(){v.fireworkPhotos=b.map(Y=>Y.src),U(0),v.active||v.prepareHourglass()}let x=["\u661F\u6CB3\u65F6\u95F4\u6C99\u6F0F","\u661F\u4E91\u4E0E\u795D\u798F","\u70B9\u4EAE\u70DF\u82B1","\u56DE\u5230\u661F\u4E91"],v,y=0,w=0,A=!1,M=0,_=!1,S=!1,P=!1,E=!1,R=0,I=!1,D=-1e3,N=!1,O=new Hc(xn("pyro"),r.firework,Y=>{l.classList.toggle("celebrate",Y),v.setFinaleActive(Y)});function C(){let Y=v?.mode==="FOCUS";u.hidden=!S||A||E||P,xn("return").hidden=w===0,d.textContent=Y?"\u6536\u8D77":x[w],f.setAttribute("aria-label",d.textContent),xn("constellation").hidden=!_||P||Y||w===3||g<2,xn("constellation").querySelector("span").textContent=y+1+" / "+g,xn("authors").hidden=!_||P||Y||w===3}function U(Y){_&&!P&&y!==(Y+g)%g&&r.feedback("flip",{level:.72}),y=(Y+g)%g,v.hoveredPhotoId=null,v.photoWall.clear(),b.slice(y*p,(y+1)*p).forEach(({src:fe,w:K,h:pe},Oe)=>{v.photoWall.addPhoto({id:"shot-"+(y*p+Oe),dataUrl:fe,aspect:K/pe})}),C()}function z(){v||(v=new zc(h,{reducedMotion:a,onIntroComplete(){w===1&&(v.startYearTransition(4.2),P=!1,C(),I&&(I=!1,q()))},onOpeningImpact:()=>r.scene("waist"),onIntroReveal:()=>r.scene("sky"),onCountdownTick:Y=>r.sound("digit",{step:Y,level:Y===0?.64:.47}),onCrownBurst:()=>r.sound("spark",{level:.8}),onSpark:(Y,fe)=>r.feedback("spark",{pan:fe*.65}),onFocusChange(){let Y=v?.mode==="FOCUS";Y?r.feedback("flip"):N&&r.feedback("tap",{level:.85}),N=Y,C()},onPhotoFireworksChange(Y){!Y&&w===3&&(w=2,r.scene("sky"),C())},onFireworkSound:r.firework,onError:Y=>{console.error(Y),J()}}),v.setAge("2027"),v.setScatterBlessingLines(["\u65B0\u5E74\u5FEB\u4E50","\u613F\u4F60\u6240\u76FC\uFF0C\u7686\u6709\u56DE\u54CD","\u613F\u4F60\u5E38\u6709\u51FA\u53D1\u7684\u52C7\u6C14","\u4E5F\u6709\u6162\u4E0B\u6765\u7684\u95F2\u5FC3","\u613F\u597D\u670B\u53CB\u5E38\u5728\u8EAB\u8FB9","\u4E0B\u4E00\u7A0B\uFF0C\u53BB\u770B\u66F4\u8FDC\u7684\u98CE\u666F"]),v.setAutoRotate(!0),v.treeParticles.prepareCountdown(),m(),v.photoFireworks.prepare(v.renderer),O.prepare(["2027","\u65B0\u5E74\u5FEB\u4E50"]))}function H(){!S||E||t.held||A||(z(),A=!0,M=0,P=!0,w=1,l.classList.add("crossing"),xn("sky").inert=!0,c.style.transition="none",v.scatterFactor=0,v.formHourglass(),h.style.opacity="1",r.feedback("tap"),r.scene("crossing",a),C())}function W(Y,fe){if(fe){E||(E=!0,C());return}if(!S&&t.clock>=2.8&&(S=!0,C()),!A)return;let K=a?.55:2.15;M+=Y;let pe=Math.min(1,M/K);pe>=.22&&!v.active&&v.resume(),v.camera.updateMatrixWorld(),s.uniforms.uArrival.value.copy(v.waist).project(v.camera),a||(s.uniforms.uDepart.value=pe),!a&&pe>.08&&(e.mesh.visible=!1),c.style.opacity=String(1-QM(.36,.99,pe)),!(pe<1)&&(A=!1,_=!0,l.classList.remove("crossing"),l.classList.add("cosmos"),h.setAttribute("aria-hidden","false"),c.style.opacity="",C())}function X(){R++,O.cancel(),v.photoFireworks.stop(),v.cancelCountdown()}function J(){if(!v)return;let Y=_;w=0,r.scene("road"),r.feedback("tap"),P=I=A=_=!1,X(),v.suspend(),v.exitFocus(),v.setMode("TREE"),v.frozen=!1,l.classList.remove("cosmos","crossing"),xn("sky").inert=!1,h.style.opacity="",h.setAttribute("aria-hidden","true"),c.style.opacity="",c.style.transition="",s.uniforms.uDepart.value=0,e.mesh.visible=!0,C(),Y&&o()}function de(){w=3,r.scene("show"),r.feedback("tap"),C(),v.hoveredPhotoId=v.hoveredBlessingId=null;let Y=++R;(async()=>{for(let K of v.fireworkPhotos.slice(0,3)){if(await new Promise(pe=>requestAnimationFrame(pe)),Y!==R||w!==3||v.photoFireworks.playing)return;await v.photoFireworks.preload([K],{mobile:v.mobile})}})(),O.play({age:"2027",sender:"2027",fireworkText:"\u65B0\u5E74\u5FEB\u4E50"},()=>{Y!==R||w!==3||v.startPhotoFireworks({skipEmptyFinale:!0})})}function ue(){w=2,r.scene("sky"),r.feedback("explode"),X(),v.completeYearTransition(),v.setMode("SCATTER"),C()}function q(){if(n.open){i();return}if(!(!S||E||t.held)){if(P){I=!0;return}if(!(performance.now()-D<360)){if(D=performance.now(),w===0){H();return}if(v.frozen=!1,v.mode==="FOCUS"){v.exitFocus();return}w===1?ue():w===2?de():ue()}}}function Z(){if(w!==0){if(v.mode==="FOCUS"){v.exitFocus();return}v.frozen=!1,w===1?J():w===3?ue():(w=1,r.feedback("gather"),v.setMode("TREE"),C())}}return xn("prior").onclick=()=>U(y-1),xn("later").onclick=()=>U(y+1),xn("return").onclick=Z,f.onclick=q,addEventListener("contextmenu",Y=>{E||!S||Y.target.closest("a,nav")||(Y.preventDefault(),q())}),addEventListener("keydown",Y=>{if(Y.repeat||Y.altKey||Y.ctrlKey||Y.metaKey||E||!S||n.open)return;let fe=Y.key.toLowerCase();fe==="arrowright"?(Y.preventDefault(),q()):fe==="arrowleft"||fe==="escape"?Z():_&&!P&&(fe==="g"&&w!==3&&v.grabNearestPhoto(),fe==="r"&&w!==3&&(v.mode!=="FOCUS"&&w===2&&r.feedback("gather"),v.resetView(),w=1,C()),fe==="f"&&xn("screen").click(),fe===" "&&w!==3&&!Y.target.closest("button")&&(Y.preventDefault(),v.frozen=!v.frozen),(fe==="x"||fe==="2")&&w===1&&q(),(fe==="t"||fe==="1")&&w===2&&Z(),(fe==="pageup"||fe==="pagedown")&&w<3&&v.mode!=="FOCUS"&&U(y+(fe==="pageup"?-1:1)))}),{prepare:z,get inSky(){return _},get away(){return A||_},update:W,next:q}}function i0(s,e=()=>!1){let t,n,i,r=()=>{clearTimeout(t),t=setTimeout(()=>e()?r():s.classList.remove("on"),2500)};return{move(a,o){a===n&&o===i||(n=a,i=o,s.style.transform=`translate3d(${n}px,${i}px,0)`,s.classList.add("on"),r())},hide(){e()||(clearTimeout(t),s.classList.remove("on"))}}}var hf=6,eS="varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }";function s0(s){let e=d=>new en(2,2,{type:Tn,minFilter:lt,magFilter:lt,depthBuffer:d}),t=e(!0),n=Array.from({length:hf},()=>e(!1)),i=Array.from({length:hf-1},()=>e(!1)),r=new qn(-1,1,1,-1,0,1),a=new Pn,o=new Ye(new Gt(2,2));o.frustumCulled=!1,a.add(o);let l=(d,p)=>new ze({uniforms:d,vertexShader:eS,depthTest:!1,depthWrite:!1,fragmentShader:`varying vec2 vUv; uniform sampler2D uMap; uniform vec2 uTexel; ${p}`}),c=l({uMap:{value:null},uTexel:{value:new we}},`
    vec3 t(float x, float y) { return min(texture2D(uMap, vUv + uTexel * vec2(x, y)).rgb, vec3(12.)); }
    void main() {
      vec3 c = t(0., 0.) * .125 + (t(-2., -2.) + t(2., -2.) + t(-2., 2.) + t(2., 2.)) * .03125
        + (t(0., -2.) + t(-2., 0.) + t(2., 0.) + t(0., 2.)) * .0625 + (t(-1., -1.) + t(1., -1.) + t(-1., 1.) + t(1., 1.)) * .125;
      gl_FragColor = vec4(c, 1.);
    }`),h=l({uMap:{value:null},uTexel:{value:new we},uSame:{value:null}},`
    uniform sampler2D uSame;
    vec3 t(float x, float y) { return texture2D(uMap, vUv + uTexel * vec2(x, y)).rgb; }
    void main() {
      vec3 c = t(0., 0.) * .25 + (t(-1., 0.) + t(1., 0.) + t(0., -1.) + t(0., 1.)) * .125 + (t(-1., -1.) + t(1., -1.) + t(-1., 1.) + t(1., 1.)) * .0625;
      gl_FragColor = vec4(mix(texture2D(uSame, vUv).rgb, c, .62), 1.);
    }`),u=l({uMap:{value:t.texture},uTexel:{value:new we},uBloom:{value:i[0].texture},uTime:{value:0},uAspect:{value:1},uFade:{value:1},uGrain:{value:1}},`
    uniform sampler2D uBloom; uniform float uTime, uAspect, uFade, uGrain;
    float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
    void main() {
      vec3 c = texture2D(uMap, vUv).rgb + texture2D(uBloom, vUv).rgb * .42;
      vec2 q = (vUv - .5) * vec2(min(uAspect, 1.9) / 1.78, 1.);
      c *= mix(1., .52, smoothstep(.16, .62, dot(q, q) * 1.5));
      // Shoulder on the brightest channel, so highlights keep their hue before they turn white.
      c *= uFade;
      float peak = max(max(c.r, c.g), max(c.b, 1e-5)), mapped = 1. - exp(-peak * 1.6);
      c = mix(c * mapped / peak, vec3(mapped), smoothstep(.72, 1., mapped) * .45);
      c = mix(c * 12.92, 1.055 * pow(max(c, vec3(1e-6)), vec3(1. / 2.4)) - .055, step(.0031308, c));
      float grain = hash(gl_FragCoord.xy + fract(uTime) * 517.) + hash(gl_FragCoord.xy + fract(uTime) * 517. + 71.) - 1.;
      gl_FragColor = vec4(c + grain * (1. / 255. + .006 * (1. - c.g)) * uFade * uGrain, 1.);
    }`),f=(d,p)=>{o.material=d,s.setRenderTarget(p),s.render(a,r)};return{fade:u.uniforms.uFade,grain:u.uniforms.uGrain,get height(){return t.height},samples(d){t.samples!==d&&(t.samples=d,t.dispose())},resize(d,p){t.setSize(d,p),n.forEach((b,g)=>b.setSize(Math.max(1,d>>g+1),Math.max(1,p>>g+1))),i.forEach((b,g)=>b.setSize(Math.max(1,d>>g+1),Math.max(1,p>>g+1))),u.uniforms.uAspect.value=d/p},render(d,p,b){s.setRenderTarget(t),s.render(d,p);let g=t;for(let m of n)c.uniforms.uMap.value=g.texture,c.uniforms.uTexel.value.set(1/g.width,1/g.height),f(c,m),g=m;for(let m=hf-2;m>=0;m--)h.uniforms.uMap.value=g.texture,h.uniforms.uTexel.value.set(1/g.width,1/g.height),h.uniforms.uSame.value=n[m].texture,f(h,i[m]),g=i[m];u.uniforms.uTime.value=b,f(u,null)}}}function uf(s,e){if(e===Su)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Fr||e===ja){let t=s.getIndex();if(t===null){let a=[],o=s.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);s.setIndex(a),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Fr)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function r0(s){let e=new Map,t=new Map,n=s.clone();return a0(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,a=e.get(i),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function a0(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)a0(s.children[n],e.children[n],t)}var Gc=class extends vi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new xf(t)}),this.register(function(t){return new vf(t)}),this.register(function(t){return new Rf(t)}),this.register(function(t){return new Cf(t)}),this.register(function(t){return new Pf(t)}),this.register(function(t){return new yf(t)}),this.register(function(t){return new Mf(t)}),this.register(function(t){return new Sf(t)}),this.register(function(t){return new wf(t)}),this.register(function(t){return new bf(t)}),this.register(function(t){return new Tf(t)}),this.register(function(t){return new _f(t)}),this.register(function(t){return new Af(t)}),this.register(function(t){return new Ef(t)}),this.register(function(t){return new mf(t)}),this.register(function(t){return new Vc(t,at.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Vc(t,at.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new If(t)})}load(e,t,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=Oi.extractUrlBase(e);a=Oi.resolveURL(c,this.path)}else a=Oi.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Rr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===u0){try{a[at.KHR_BINARY_GLTF]=new Df(e)}catch(u){i&&i(u);return}r=JSON.parse(a[at.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Bf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case at.KHR_MATERIALS_UNLIT:a[u]=new gf;break;case at.KHR_DRACO_MESH_COMPRESSION:a[u]=new Lf(r,this.dracoLoader);break;case at.KHR_TEXTURE_TRANSFORM:a[u]=new Ff;break;case at.KHR_MESH_QUANTIZATION:a[u]=new kf;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function tS(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function Bt(s,e,t){let n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var at={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},mf=class{constructor(e){this.parser=e,this.name=at.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Xe(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Qt);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Oa(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ua(h),c.distance=u;break;case"spot":c=new Na(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Ti(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},gf=class{constructor(){this.name=at.KHR_MATERIALS_UNLIT}getMaterialType(){return Wt}extendParams(e,t,n){let i=[];e.color=new Xe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Qt),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Tt))}return Promise.all(i)}},bf=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},xf=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new we(r,r)}return Promise.all(i)}},vf=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},_f=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},yf=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SHEEN}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new Xe(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Qt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Tt)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},Mf=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},Sf=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_VOLUME}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Xe().setRGB(r[0],r[1],r[2],Qt),Promise.all(i)}},wf=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IOR}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5),Promise.resolve()}},Tf=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Xe().setRGB(r[0],r[1],r[2],Qt),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Tt)),Promise.all(i)}},Ef=class{constructor(e){this.parser=e,this.name=at.EXT_MATERIALS_BUMP}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},Af=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){let n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},Rf=class{constructor(e){this.parser=e,this.name=at.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Cf=class{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Pf=class{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Vc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}},If=class{constructor(e){this.name=at.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==jn.TRIANGLES&&c.mode!==jn.TRIANGLE_STRIP&&c.mode!==jn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let p of u){let b=new Ze,g=new F,m=new Ht,x=new F(1,1,1),v=new pa(p.geometry,p.material,f);for(let y=0;y<f;y++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,y),l.SCALE&&x.fromBufferAttribute(l.SCALE,y),v.setMatrixAt(y,b.compose(g,m,x));for(let y in l)if(y==="_COLOR_0"){let w=l[y];v.instanceColor=new Gn(w.array,w.itemSize,w.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&p.geometry.setAttribute(y,l[y]);At.prototype.copy.call(v,p),this.parser.assignFinalMaterial(v),d.push(v)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},u0="glTF",oo=12,o0={JSON:1313821514,BIN:5130562},Df=class{constructor(e){this.name=at.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,oo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==u0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-oo,r=new DataView(e,oo),a=0;for(;a<i;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===o0.JSON){let c=new Uint8Array(e,oo+a,o);this.content=n.decode(c)}else if(l===o0.BIN){let c=oo+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Lf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=at.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=Uf[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Uf[h]||h.toLowerCase();if(a[h]!==void 0){let f=n.accessors[e.attributes[h]],d=qr[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(let p in d.attributes){let b=d.attributes[p],g=l[p];g!==void 0&&(b.normalized=g)}u(d)},o,c,Qt,f)})})}},Ff=class{constructor(){this.name=at.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},kf=class{constructor(){this.name=at.KHR_MESH_QUANTIZATION}},Wc=class extends bi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=i-t,u=(n-t)/h,f=u*u,d=f*u,p=e*c,b=p-c,g=-2*d+3*f,m=d-f,x=1-g,v=m-f+u;for(let y=0;y!==o;y++){let w=a[b+y+o],A=a[b+y+l]*h,M=a[p+y+o],_=a[p+y]*h;r[y]=x*w+v*A+g*M+m*_}return r}},nS=new Ht,Nf=class extends Wc{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return nS.fromArray(r).normalize().toArray(r),r}},jn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},qr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},l0={9728:Lt,9729:lt,9984:Ll,9985:Ir,9986:Ds,9987:bn},c0={33071:Yt,33648:cr,10497:is},ff={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Uf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},hs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},iS={CUBICSPLINE:void 0,LINEAR:ws,STEP:Ss},df={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function sS(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Cs({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ni})),s.DefaultMaterial}function zs(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ti(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function rS(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;a.push(f)}if(i){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;o.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function aS(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function oS(s){let e,t=s.extensions&&s.extensions[at.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+pf(t.attributes):e=s.indices+":"+pf(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+pf(s.targets[n]);return e}function pf(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Of(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function lS(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var cS=new Ze,Bf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new tS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?this.textureLoader=new La(this.options.manager):this.textureLoader=new Ba(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Rr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return zs(r,o,i),Ti(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[at.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(Oi.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=ff[i.type],o=qr[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new ve(c,a,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=ff[i.type],c=qr[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,b,g;if(d&&d!==u){let m=Math.floor(f/d),x="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count,v=t.cache.get(x);v||(b=new c(o,m*d,i.count*d/h),v=new gr(b,d/h),t.cache.add(x,v)),g=new br(v,l,f%d/h,p)}else o===null?b=new c(i.count*l):b=new c(o,f,i.count*l),g=new ve(b,l,p);if(i.sparse!==void 0){let m=ff.SCALAR,x=qr[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,w=new x(a[1],v,i.sparse.count*m),A=new c(a[2],y,i.sparse.count*l);o!==null&&(g=new ve(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let M=0,_=w.length;M<_;M++){let S=w[M];if(g.setX(S,A[M*l]),l>=2&&g.setY(S,A[M*l+1]),l>=3&&g.setZ(S,A[M*l+2]),l>=4&&g.setW(S,A[M*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let i=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return h.magFilter=l0[f.magFilter]||lt,h.minFilter=l0[f.minFilter]||bn,h.wrapS=c0[f.wrapS]||is,h.wrapT=c0[f.wrapT]||is,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Lt&&h.minFilter!==lt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=i.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let p=f;t.isImageBitmapLoader===!0&&(p=function(b){let g=new Ft(b);g.needsUpdate=!0,f(g)}),t.load(Oi.resolveURL(u,r.path),p,void 0,d)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),Ti(u,a),u.userData.mimeType=a.mimeType||lS(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[at.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[at.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[at.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new yr,Mn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new _r,Mn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Cs}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[at.KHR_MATERIALS_UNLIT]){let u=i[at.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Xe(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],Qt),o.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Tt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Et);let h=r.alphaMode||df.OPAQUE;if(h===df.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===df.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Wt&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new we(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Wt&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Wt){let u=r.emissiveFactor;o.emissive=new Xe().setRGB(u[0],u[1],u[2],Qt)}return r.emissiveTexture!==void 0&&a!==Wt&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Tt)),Promise.all(c).then(function(){let u=new a(o);return r.name&&(u.name=r.name),Ti(u,r),t.associations.set(u,{materials:e}),r.extensions&&zs(i,u,r),u})}createUniqueName(e){let t=Mt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[at.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return h0(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=oS(c),u=i[h];if(u)a.push(u.promise);else{let f;c.extensions&&c.extensions[at.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=h0(new We,c,t),i[h]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?sS(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,p=h.length;d<p;d++){let b=h[d],g=a[d],m,x=c[d];if(g.mode===jn.TRIANGLES||g.mode===jn.TRIANGLE_STRIP||g.mode===jn.TRIANGLE_FAN||g.mode===void 0)m=r.isSkinnedMesh===!0?new fa(b,x):new Ye(b,x),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===jn.TRIANGLE_STRIP?m.geometry=uf(m.geometry,ja):g.mode===jn.TRIANGLE_FAN&&(m.geometry=uf(m.geometry,Fr));else if(g.mode===jn.LINES)m=new ma(b,x);else if(g.mode===jn.LINE_STRIP)m=new As(b,x);else if(g.mode===jn.LINE_LOOP)m=new ga(b,x);else if(g.mode===jn.POINTS)m=new ht(b,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&aS(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Ti(m,r),g.extensions&&zs(i,m,g),t.assignFinalMaterial(m),u.push(m)}for(let d=0,p=u.length;d<p;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&zs(i,u[0],r),u[0];let f=new Dt;r.extensions&&zs(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=u.length;d<p;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Pt(fn.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new qn(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ti(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let f=new Ze;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new da(o,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){let d=i.channels[u],p=i.samplers[d.sampler],b=d.target,g=b.node,m=i.parameters!==void 0?i.parameters[p.input]:p.input,x=i.parameters!==void 0?i.parameters[p.output]:p.output;b.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",x)),c.push(p),h.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],p=u[2],b=u[3],g=u[4],m=[];for(let v=0,y=f.length;v<y;v++){let w=f[v],A=d[v],M=p[v],_=b[v],S=g[v];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let P=n._createAnimationTracks(w,A,M,_,S);if(P)for(let E=0;E<P.length;E++)m.push(P[E])}let x=new Ui(r,void 0,m);return Ti(x,i),x})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,cS)});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);if(h.userData.pivot!==void 0&&u.length>0){let d=h.userData.pivot,p=u[0];h.pivot=new F().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new xr:c.length>1?h=new Dt:c.length===1?h=c[0]:h=new At,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Ti(h,r),r.extensions&&zs(n,h,r),r.matrix!==void 0){let u=new Ze;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Dt;n.name&&(r.name=i.createUniqueName(n.name)),Ti(r,n),n.extensions&&zs(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){let f=l[h];f.parent!==null?r.add(r0(f)):r.add(f)}let c=h=>{let u=new Map;for(let[f,d]of i.associations)(f instanceof Mn||f instanceof Ft)&&u.set(f,d);return h.traverse(f=>{let d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let a=[],o=e.name?e.name:e.uuid,l=[];hs[r.path]===hs.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(o);let c;switch(hs[r.path]){case hs.weights:c=xi;break;case hs.rotation:c=Vn;break;case hs.translation:case hs.scale:c=Wn;break;default:switch(n.itemSize){case 1:c=xi;break;case 2:case 3:default:c=Wn;break}break}let h=i.interpolation!==void 0?iS[i.interpolation]:ws,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let p=new c(l[f]+"."+hs[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),a.push(p)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Of(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Vn?Nf:Wc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function hS(s,e,t){let n=e.attributes,i=new In;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new F(l[0],l[1],l[2]),new F(c[0],c[1],c[2])),o.normalized){let h=Of(qr[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new F,l=new F;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let b=Of(qr[f.componentType]);l.multiplyScalar(b)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;let a=new yn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function h0(s,e,t){let n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){s.setAttribute(o,l)})}for(let a in n){let o=Uf[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return ot.workingColorSpace!==Qt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ot.workingColorSpace}" not supported.`),Ti(s,e),hS(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?rS(s,e.targets,t):s})}var f0=(function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuec:W:Odkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;lZkdbk;jYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbhodnawTmbaxa8Acd4fRbbhokaocFeGh5cbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q1jjbfcj1jjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bbarcwf9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfag9c8F1:NghcKtc8F91aicdfa8J9c8N1:Nfg8KRbbG86bbarcVfcba8KahcjeGcr4fghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fag9c8F1:NgicKtc8F91aha8J9c8N1:NfghRbbG86bbarc96fcbahaicjeGcr4fgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbb83bbarcwfaicwf8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbcbaocl49Rh8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E93aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:XseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbaxcefgOavaiaqaDcsGfRbbgscl49RcsGcdtfydbascz6gPEhDavaias9RcsGcdtfydbaOaPfgzascsGgOEhsaOThOdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiaPfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaOfhiazaOfhxxekaxcbalRbbgHEgAaDc;:eSgDfhzaHcsGhCaHcl4hXdndnaHcs0mbazcefhOxekazhOavaiaX9RcsGcdtfydbhzkdndnaCmbaOcefhxxekaOhxavaiaH9RcsGcdtfydbhOkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhAascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaAhDxekaDcefhDkasce4cbasceG9R7amfgmhAkdndnaXcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhzaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkazhsxekascefhskaPce4cbaPceG9R7amfgmhzkdndnaCcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhOaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkaOhlxekalcefhlkaPce4cbaPceG9R7amfgmhOkdndnadcd9hmbabarcetfgDaA87ebaDclfaO87ebaDcdfaz87ebxekabarcdtfgDaABdbaDcwfaOBdbaDclfazBdbkavc;abfaocitfgDazBdbaDaABdlavaicdtfaABdbavc;abfaocefcsGcitfgDaOBdbaDazBdlavaicefgicsGcdtfazBdbavc;abfaocdfcsGcitfgDaABdbaDaOBdlavaiaHcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnaecvfal9nmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk::ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxabaiarcefciGfcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGfgkcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkabaiarcufciGfcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkabakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K1jjbgeabcifc98GfgbBd:K1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;teeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiaeydlBdlaiaeydwBdwaiaeydxBdxaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk:3eedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdxaialBdwaialBdlaialBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk81dbcjwk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:Kwkl8WNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuec:q:6dkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:Ctklbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:183lYud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxavaialfgmar9Rgoad;8qbbcj;abad9Uc;WFbGcjdadca0EhPdndndnadTmbaoadfhscbhzinaeaz9nmdamax9RaD6miabazad2fhHaxaDfhOaPaeaz9RazaPfae6EgAcsfgocl4cifcd4hCavcj;cbfaoc9WGgXcetfhQavcj;cbfaXci2fhLavcj;cbfaXfhKcbhYaoc;ab6h8AincbhodnawTmbaxaYcd4fRbbhokaocFeGhEcbh3avcj;cbfh5indndndndnaEa3cet4ciGgoc9:fPdebdkamaO9RaX6mwavcj;cbfa3aX2faOaX;8qbbaOaAfhOxdkavcj;cbfa3aX2fcbaX;8kbxekamaO9RaC6moaoclVcbawEhraOaCfhocbhidna8Ambamao9Rc;Gb6mbcbhlina5alfhidndndndndndnaOalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaoclffahc:q:yjjbfRbbfhoxikaiaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaocwffahc:q:yjjbfRbbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaaaocdffahc:q:yjjbfRbbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaoclffahc:q:yjjbfRbbfhoxikaiczfaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaocwffahc:q:yjjbfRbbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaaaocdffahc:q:yjjbfRbbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaoclffahc:q:yjjbfRbbfhoxikaicafaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaocwffahc:q:yjjbfRbbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaaaocdffahc:q:yjjbfRbbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngicitc:q1jjbfpbibaic:q:yjjbfRbbgipsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaiaoclffaqc:q:yjjbfRbbfhoxikaic8Wfaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngicitc:q1jjbfpbibaic:q:yjjbfRbbgipsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaiaocwffaqc:q:yjjbfRbbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitc:q1jjbfpbibaic:q:yjjbfRbbgipsaoRbegqcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqc:q:yjjbfRbbfhokalc;abfhialcjefaX0meaihlamao9Rc;Fb0mbkkdnaiaX9pmbaici4hlinamao9RcK6mwa5aifhqdndndndndndnaOaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spkbbaaaoclffahc:q:yjjbfRbbfhoxikaqaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spkbbaaaocwffahc:q:yjjbfRbbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpkbbaaaocdffahc:q:yjjbfRbbfhokalcdfhlaiczfgiaX6mbkkaohOaoTmoka5aXfh5a3cefg3cl9hmbkdndndndnawTmbasaYcd4fRbbglciGPlbedwbkaXTmdavcjdfaYfhlavaYfpbdbhgcbhoinalavcj;cbfaofpblbg8JaKaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaQaofpblbg8MaLaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Ecep9Ta8Epxeeeeeeeeeeeeeeeeg8Fp9op9Hp9rg8Eagp9Uggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp9Uggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp9Uggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9Abbbaladfglaga8LaypmwDKYqk8AExm35Ps8E8Fg8Ecep9Ta8Ea8Fp9op9Hp9rg8Ep9Uggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp9Uggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp9Uggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9Abbbaladfglaga8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Ecep9Ta8Ea8Fp9op9Hp9rg8Ep9Uggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp9Uggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp9Uggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9Abbbaladfglaga8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Ecep9Ta8Ea8Fp9op9Hp9rg8Ep9Ug8Fp9Abbbaladfgla8Fa8Ea8Epmlvorlvorlvorlvorp9Ug8Fp9Abbbaladfgla8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9Ug8Fp9Abbbaladfgla8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9AbbbaladfhlaoczfgoaX6mbxikkaXTmeavcjdfaYfhlavaYfpbdbhgcbhoinalavcj;cbfaofpblbg8JaKaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaQaofpblbg8MaLaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Ecep:nea8Epxebebebebebebebebg8Fp9op:bep9rg8Eagp:oeggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp:oeggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp:oeggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9Abbbaladfglaga8LaypmwDKYqk8AExm35Ps8E8Fg8Ecep:nea8Ea8Fp9op:bep9rg8Ep:oeggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp:oeggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp:oeggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9Abbbaladfglaga8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Ecep:nea8Ea8Fp9op:bep9rg8Ep:oeggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp:oeggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp:oeggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9Abbbaladfglaga8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Ecep:nea8Ea8Fp9op:bep9rg8Ep:oeg8Fp9Abbbaladfgla8Fa8Ea8Epmlvorlvorlvorlvorp:oeg8Fp9Abbbaladfgla8Fa8Ea8EpmwDqkwDqkwDqkwDqkp:oeg8Fp9Abbbaladfgla8Fa8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9AbbbaladfhlaoczfgoaX6mbxdkkaXTmbcbhocbalcl4gl9Rc8FGhiavcjdfaYfhravaYfpbdbh8Finaravcj;cbfaofpblbggaKaofpblbg8JpmbzeHdOiAlCvXoQrLg8KaQaofpblbg8LaLaofpblbg8MpmbzeHdOiAlCvXoQrLg8NpmbezHdiOAlvCXorQLg8Eaip:Rea8Ealp:Sep9qg8Ea8Fp9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9Abbbaradfgra8Fa8Ka8NpmwDKYqk8AExm35Ps8E8Fg8Eaip:Rea8Ealp:Sep9qg8Ep9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9Abbbaradfgra8Faga8JpmwKDYq8AkEx3m5P8Es8Fgga8La8MpmwKDYq8AkEx3m5P8Es8Fg8JpmbezHdiOAlvCXorQLg8Eaip:Rea8Ealp:Sep9qg8Ep9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9Abbbaradfgra8Faga8JpmwDKYqk8AExm35Ps8E8Fg8Eaip:Rea8Ealp:Sep9qg8Ep9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9AbbbaradfhraoczfgoaX6mbkkaYclfgYad6mbkaHavcjdfaAad2;8qbbavavcjdfaAcufad2fad;8qbbaAazfhzc9:hoaOhxaOmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdaPaeao9RaoaPfae6Eaofgoae6mbkaial9Rhxkcbc99amax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbk:TseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbaxcefgOavaiaqaDcsGfRbbgscl49RcsGcdtfydbascz6gPEhDavaias9RcsGcdtfydbaOaPfgzascsGgOEhsaOThOdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiaPfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaOfhiazaOfhxxekaxcbalRbbgHEgAaDc;:eSgDfhzaHcsGhCaHcl4hXdndnaHcs0mbazcefhOxekazhOavaiaX9RcsGcdtfydbhzkdndnaCmbaOcefhxxekaOhxavaiaH9RcsGcdtfydbhOkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhAascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaAhDxekaDcefhDkasce4cbasceG9R7amfgmhAkdndnaXcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhzaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkazhsxekascefhskaPce4cbaPceG9R7amfgmhzkdndnaCcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhOaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkaOhlxekalcefhlkaPce4cbaPceG9R7amfgmhOkdndnadcd9hmbabarcetfgDaA87ebaDclfaO87ebaDcdfaz87ebxekabarcdtfgDaABdbaDcwfaOBdbaDclfazBdbkavc;abfaocitfgDazBdbaDaABdlavaicdtfaABdbavc;abfaocefcsGcitfgDaOBdbaDazBdlavaicefgicsGcdtfazBdbavc;abfaocdfcsGcitfgDaABdbaDaOBdlavaiaHcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnaecvfal9nmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:2Pliur97eue978Jjjjjbc8W9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskaipxFubbFubbFubbFubbgxpklbdnalTmbcbhvabhdinadczfgmampbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraipblbaDaopmlvorxmPsCXQL358E8Fp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgPp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;MeawaqawaPp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiczfpxbbbbbbbbbbbbbbbbgopklbaiaopklbaiabalcitfgdaeciGglcitgv;8qbbaiaxpkladnalTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraipblaaDaopmlvorxmPsCXQL358E8Fp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgPp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;MeawaqawaPp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkadaiav;8qbbkk:Iwllue97euo978Jjjjjbca9Rhidnaec98GglTmbcbhvabhoinaocKfpx:ji:1S:ji:1S:ji:1S:ji:1SaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkpxibbbibbbibbbibbbp9qgxp;6ep;Negmaxaxp:1ep;7egxaxp;KearaDpmbediwDqkzHOAKY8AEgxczp:Reczp:Sep;6egrarp;Meaxczp:Sep;6egDaDp;Meaqczp:Reczp:Sep;6egqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gxp;KepxFFbbFFbbFFbbFFbbgPp9oamaDp;Meaxp;Keczp:Rep9qgDamarp;Meaxp;KeaPp9oamaqp;Meaxp;Keczp:Rep9qgxpmwDKYqk8AExm35Ps8E8Fgrp5eakclp:RegmpEi:T:j83ibawarp5bampEd:T:j83ibaocwfaDaxpmbezHdiOAlvCXorQLgxp5eampEe:T:j83ibaoaxp5bampEb:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiczfpxbbbbbbbbbbbbbbbbgmpklbaiampklbaiabalcitfgoaeciGgvcitgw;8qbbdnavTmbaipx:ji:1S:ji:1S:ji:1S:ji:1SaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkpxibbbibbbibbbibbbp9qgxp;6ep;Negmaxaxp:1ep;7egxaxp;KearaDpmbediwDqkzHOAKY8AEgxczp:Reczp:Sep;6egrarp;Meaxczp:Sep;6egDaDp;Meaqczp:Reczp:Sep;6egqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gxp;KepxFFbbFFbbFFbbFFbbgPp9oamaDp;Meaxp;Keczp:Rep9qgDamarp;Meaxp;KeaPp9oamaqp;Meaxp;Keczp:Rep9qgxpmwDKYqk8AExm35Ps8E8Fgrp5eakclp:RegmpEi:T:j83iKaiarp5bampEd:T:j83izaiaDaxpmbezHdiOAlvCXorQLgxp5eampEe:T:j83iwaiaxp5bampEb:T:j83ibkaoaiaw;8qbbkk;uddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaic8WfpxbbbbbbbbbbbbbbbbgopklbaicafaopklbaiczfaopklbaiaopklbaiabavcdtfgdalciGgecdtgv;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkadaiav;8qbbkk:CPvdue97euw97eu8Jjjjjbc8W9Rhiaec98Ghldndnadcl9hmbaipxbbbbbbbbbbbbbbbbgvpklbdnalTmbcbhoabhdinadpbbbhradpxbbuJbbuJbbuJbbuJaipblbarcKp:Tep9qgwcep:Seawp9qgDcdp:SeaDp9qgDclp:SeaDp9qgqp;6ep;NegDarcwp:RecKp:SegkarpxFbbbFbbbFbbbFbbbgxp9ogmp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gPp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oaDamakp:Xearczp:RecKp:Segrp:Uep;6ep;MeaPp;Keaxp9op9qaDamakarp:Uep:Xep;6ep;MeaPp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qaDaqawcep:Rep9oawpxebbbebbbebbbebbbp9op9qp;6ep;MeaPp;KecKp:Rep9qpkbbadczfhdaoclfgoal6mbkkalaeSmeaiavpklaaicafabalcdtfgdaeciGglcdtgo;8qbbaiavpklbdnalTmbaipblahraipxbbuJbbuJbbuJbbuJaipblbarcKp:Tep9qgwcep:Seawp9qgDcdp:SeaDp9qgDclp:SeaDp9qgqp;6ep;NegDarcwp:RecKp:SegkarpxFbbbFbbbFbbbFbbbgxp9ogmp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gPp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oaDamakp:Xearczp:RecKp:Segrp:Uep;6ep;MeaPp;Keaxp9op9qaDamakarp:Uep:Xep;6ep;MeaPp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qaDaqawcep:Rep9oawpxebbbebbbebbbebbbp9op9qp;6ep;MeaPp;KecKp:Rep9qpklakadaicafao;8qbbskaipxbbbbbbbbbbbbbbbbgvpklbdnalTmbcbhoabhdinadczfgspxbFu9hbFu9hbFu9hbFu9hadpbbbgDaspbbbgPpmlvorxmPsCXQL358E8Fgmczp:Teaipblbp9qgrcep:Searp9qgwcdp:Seawp9qgwclp:Seawp9qgwcwp:Seawp9qgqp;6ep;NegwaDaPpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbgPp9ogkaDczp:Segxp:Ueamczp:Reczp:Segmp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gDp;KeaPp9oawakaxamp:Uep:Xep;6ep;MeaDp;Keczp:Rep9qgxawaqarcep:Rep9oarpxebbbebbbebbbebbbp9op9qp;6ep;MeaDp;Keczp:Reawamakp:Uep;6ep;MeaDp;KeaPp9op9qgrpmwDKYqk8AExm35Ps8E8FpkbbadaxarpmbezHdiOAlvCXorQLpkbbadcafhdaoclfgoal6mbkkalaeSmbaiczfpxbbbbbbbbbbbbbbbbgrpklbaiarpklbaiabalcitfgdaeciGglcitgo;8qbbaiavpkladnalTmbaipxbFu9hbFu9hbFu9hbFu9haipblbgDaipblzgPpmlvorxmPsCXQL358E8Fgmczp:Teaipblap9qgrcep:Searp9qgwcdp:Seawp9qgwclp:Seawp9qgwcwp:Seawp9qgqp;6ep;NegwaDaPpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbgPp9ogkaDczp:Segxp:Ueamczp:Reczp:Segmp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gDp;KeaPp9oawakaxamp:Uep:Xep;6ep;MeaDp;Keczp:Rep9qgxawaqarcep:Rep9oarpxebbbebbbebbbebbbp9op9qp;6ep;MeaDp;Keczp:Reawamakp:Uep;6ep;MeaDp;KeaPp9op9qgrpmwDKYqk8AExm35Ps8E8FpklzaiaxarpmbezHdiOAlvCXorQLpklbkadaiao;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?o(e):o(s),r,a=WebAssembly.instantiate(i,{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function o(m){for(var x=new Uint8Array(m.length),v=0;v<m.length;++v){var y=m.charCodeAt(v);x[v]=y>96?y-97:y>64?y-39:y+4}for(var w=0,v=0;v<m.length;++v)x[w++]=x[v]<60?n[x[v]]:(x[v]-60)*64+x[++v];return x.buffer.slice(0,w)}function l(m,x,v,y,w,A,M){var _=m.exports.sbrk,S=y+3&-4,P=_(S*w),E=_(A.length),R=new Uint8Array(m.exports.memory.buffer);R.set(A,E);var I=x(P,y,w,E,A.length);if(I==0&&M&&M(P,S,w),v.set(R.subarray(P,P+y*w)),_(P-_(0)),I!=0)throw new Error("Malformed buffer data: "+I)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],f=0;function d(m){var x={object:new Worker(m),pending:0,requests:{}};return x.object.onmessage=function(v){var y=v.data;x.pending-=y.count,x.requests[y.id][y.action](y.value),delete x.requests[y.id]},x}function p(m){for(var x="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+l.toString()+g.toString(),v=new Blob([x],{type:"text/javascript"}),y=URL.createObjectURL(v),w=u.length;w<m;++w)u[w]=d(y);for(var w=m;w<u.length;++w)u[w].object.postMessage({});u.length=m,URL.revokeObjectURL(y)}function b(m,x,v,y,w){for(var A=u[0],M=1;M<u.length;++M)u[M].pending<A.pending&&(A=u[M]);return new Promise(function(_,S){var P=new Uint8Array(v),E=++f;A.pending+=m,A.requests[E]={resolve:_,reject:S},A.object.postMessage({id:E,count:m,size:x,source:P,mode:y,filter:w},[P.buffer])})}function g(m){var x=m.data;if(!x.id)return self.close();self.ready.then(function(v){try{var y=new Uint8Array(x.count*x.size);l(v,v.exports[x.mode],y,x.count,x.size,x.source,v.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:y},[y.buffer])}catch(w){self.postMessage({id:x.id,count:x.count,action:"reject",value:w})}})}return{ready:a,supported:!0,useWorkers:function(m){p(m)},decodeVertexBuffer:function(m,x,v,y,w){l(r,r.exports.meshopt_decodeVertexBuffer,m,x,v,y,r.exports[c[w]])},decodeIndexBuffer:function(m,x,v,y){l(r,r.exports.meshopt_decodeIndexBuffer,m,x,v,y)},decodeIndexSequence:function(m,x,v,y){l(r,r.exports.meshopt_decodeIndexSequence,m,x,v,y)},decodeGltfBuffer:function(m,x,v,y,w,A){l(r,r.exports[h[w]],m,x,v,y,r.exports[c[A]])},decodeGltfBufferAsync:function(m,x,v,y,w){return u.length>0?b(m,x,v,h[y],c[w]):a.then(function(){var A=new Uint8Array(m*x);return l(r,r.exports[h[y]],A,m,x,v,r.exports[c[w]]),A})}}})();async function qc(s,e){for(let t=0;;t++)try{let n=await fetch(s);if(!n.ok)throw Object.assign(new Error(`${s}: ${n.status}`),{final:n.status===404});let i=+n.headers.get("content-length");if(!e||!i||!n.body)return new Uint8Array(await n.arrayBuffer());let r=[],a=n.body.getReader(),o=0;for(let h;!(h=await a.read()).done;)r.push(h.value),o+=h.value.length,e(Math.min(1,o/i));let l=new Uint8Array(o),c=0;for(let h of r)l.set(h,c),c+=h.length;return l}catch(n){if(t===2||n.final)throw n;await new Promise(i=>setTimeout(i,700+1800*t))}}function Rt(s){return()=>(s=1664525*s+1013904223>>>0,s/4294967296)}var{cos:Ct,sin:St,PI:jc,max:lo,min:Kc,exp:uS}=Math,d0=2*jc,Kn=(s,e,t)=>new F(s,e,t),co=(s,e,t)=>s+(e-s)*t,gt=(s,e,t)=>{let n=lo(0,Kc(1,(t-s)/(e-s)));return n*n*(3-2*n)},zf=[.83,.92,1],Hf=[.48,.66,.94],Xc=[1,.75,.5],Vi=(s,e,t)=>s.map((n,i)=>co(n,e[i],t));function p0(s,e,t){let n=Ct(28*t+2*St(17*e))*Ct(23*e-7*s),i=St(47*s+7*t)*St(40*e-17*t)*Ct(37*t+6*s),r=Ct(64*t+4*St(25*s))*Ct(59*e-18*s);return .015*n+.007*i+.003*r}function m0(s){let e=s.geometry,{position:t,color:n,skinIndex:i,skinWeight:r}=e.attributes,a=s.skeleton.bones.map(M=>M.name),o=[],l=[],c=[],h=[],u=[],f=new Int32Array(t.count).fill(-1),d=a.map(M=>/^(ear_|mane|forelock|tail)/.test(M));function p(M,_=1){let S=1-.045*_,P=M.x*S,E=(M.z-.465)*S,R=-.785*_;return M.x=P*Ct(R)+E*St(R)-.027*_,M.z=.465+E*Ct(R)-P*St(R)+.081*_,M.y=1.25+(M.y-1.25)*S-.012*_,M}let b=a.indexOf("hips"),g=a.indexOf("chest"),m=a.map(M=>/^hind[12]_/.test(M)?b:/^fore[12]_/.test(M)?g:-1),x=(M,_)=>uS(-((M/_)**2));for(let M=0;M<t.count;++M){if(d[i.getX(M)]||d[i.getY(M)]&&r.getY(M)>.001)continue;let _=t.getX(M),S=t.getY(M),P=t.getZ(M);if(P<-.472||S>1.447)continue;let E=gt(.91,1.175,S+.51*(P-.38))*gt(.17,.44,P),R=x(P+.28,.19),I=x(P-.257,.16),D=gt(.815,1.125,S)*gt(.055,.34,P)*(1-E),N=gt(.4,.67,S)*(1-gt(1.02,1.205,S))*(1-E),O=1-gt(.19,.595,S),C=P<0,z=Math.sign(_)*(.115+.006*gt(.39,.59,S)),H=C?-.416+.021*gt(.125,.41,S)+.205*gt(.41,.6,S):.266-.004*gt(.125,.384,S)-.027*gt(.384,.585,S),W=lo(0,P-.595),X=gt(.79,.98,S),J=Kn(co(_,z,O*.186)*(1+N*(.184+.044*I-.043*R)+D*.115+.09*E),S+N*(.145*(S-.765)+X*(.022+.028*x(P,.19)+.012*R+.013*I))+.021*D+.2*W,co(P,H,O*.154)+N*(.048*Math.tanh(3.4*P)+.006*I)+D*.022-.442*W),de=gt(-.365,-.156,P)*(1-gt(.025,.235,P))*gt(.514,.74,S),ue=.784+.024*P,q=Math.hypot(J.x/.253,(J.y-ue)/.264);if(de>0&&q>.5){let T=co(1,1/q,.88*de);J.x*=T,J.y=ue+(J.y-ue)*T}let Z=gt(.3,.515,J.y)*(1-gt(1.03,1.235,J.y))*(1-E);J.x*=1-.058*Z,J.y+=(.847-J.y)*.068*Z,J.y+=Z*(1-gt(.51,.78,J.y))*(.018*R+.022*I+.006),J.z-=.016*I*Z*(1-gt(.72,.94,J.y));let Y=(1-gt(.042,.145,Math.abs(_)))*gt(.365,.511,S),fe=.54+.023*R+.012*I;J.y+=Y*lo(0,fe-J.y)*.77;let K=p0(J.x,J.y,J.z)*(.77*N+.73*D),pe=Kn(_,S-.775-.17*D,P-Kc(.238,lo(-.234,P))-.094*D).normalize(),Oe=.007*N*Ct(32*P+3.8*_+2.1*St(14*S))*gt(.72,.95,S);J.addScaledVector(pe,K+Oe),p(J,E),f[M]=o.length/3,o.push(J.x,J.y,J.z);let oe=1-gt(.076,.118,S),Me=lo(0,Kc(1,.2+.41*X+.105*I+K*10)),me=Vi([.155,.26,.56],[.67,.83,1],Me),be=Vi([n.getX(M),n.getY(M),n.getZ(M)],Xc,.42*oe),Ie=Kc(1,N+D*.52),ge=n.getW(M)>.96&&S>.38&&S<1.01?.042:n.getW(M)*(1-.28*oe+Ie*(.05+.085*X));l.push(...Vi(be,me,Ie*.82),ge);let Ee=c.length,ke=co(gt(.393,.703,S)*.97,.97,Y),ye=-1,k=0;for(let T=0;T<4;++T){let V=i.getComponent(M,T),ie=r.getComponent(M,T),te=m[V]>=0?ie*ke:0;te>0&&(ye=m[V],k+=te),c.push(V),h.push(ie-te)}if(k>0){let T=Ee;for(let V=Ee;V<Ee+4;V++){if(c[V]===ye){T=V;break}h[V]<h[T]&&(T=V)}c[T]=ye,h[T]+=k}if(de>.001){let T=gt(.635,.924,S)*de,V=gt(.068,-.27,P),ie=gt(-.112,.233,P);for(let te=Ee;te<Ee+4;te++)h[te]*=1-T;for(let[te,G]of[[b,V],[g,ie],[a.indexOf("root"),1-V-ie]]){if(G<1e-4||T===0)continue;let he=Ee;for(let ae=Ee;ae<Ee+4;ae++){if(c[ae]===te){he=ae;break}h[ae]<h[he]&&(he=ae)}c[he]=te,h[he]+=G*T}}}let v=e.index.array;for(let M=0;M<v.length;M+=3){let _=f[v[M]],S=f[v[M+1]],P=f[v[M+2]];_>=0&&S>=0&&P>=0&&u.push(_,S,P)}function y(M,_,S,P){let E=o.length/3,R=a.indexOf(S);if(R<0)throw Error("Missing joint "+S);for(let D=0;D<=M;++D){let N=P(D/M);for(let O=0;O<_;++O){let[C,U,z]=N(O*d0/_);S==="head"&&p(C),o.push(C.x,C.y,C.z),l.push(...U,z),c.push(R,0,0,0),h.push(1,0,0,0)}}let I=D=>Kn().fromArray(o,3*D);for(let D=0;D<M;++D){let N=E+D*_;for(let O=0;O<_;++O){let C=N+O,U=N+(O+1)%_,z=C+_,H=U+_,W=I(C),X=I(U).sub(W).cross(I(z).sub(W)),J=W.sub(I(N+(O+_/2)%_));X.dot(J)>0?u.push(C,U,z,z,U,H):u.push(C,z,U,z,H,U)}}}for(let M of[-1,1]){let _=S=>{let P=.46+6.95*S,E=.207-.173*S;return Kn(M*(.103+.124*gt(0,.36,S)+.032*S),1.332+St(P)*E,.406+Ct(P)*E)};y(128,18,"head",S=>{let P=_(S+1e-4).sub(_(S-1e-4)).normalize(),E=P.clone().cross(Kn(M,0,0)).normalize(),R=E.clone().cross(P).normalize(),I=Ct(d0*(18*S+3*S*S)),D=(.05*(1-S)**.82+.003)*(.96+.052*I),N=_(S);return O=>{let C=R.clone().multiplyScalar(Ct(O)).addScaledVector(E,St(O)),U=.5+.5*Ct(3*O-.8*S),z=Vi([.98,.59,.25],zf,.05+.29*U+.16*S+.13*I);return[N.clone().addScaledVector(C,D),z,.54+.18*U+.04*I]}}),y(26,20,"head",S=>{let P=Kn(M*(.107+.218*S),1.251+.055*St(jc*S)-.085*S*S,.42-.322*S),E=.064*St(jc*(.025+.974*S))**.65;return R=>{let I=St(R),D=Ct(R),N=P.clone().add(Kn(M*.57,0,.82).multiplyScalar(E*(.26*D+.38*I*I)));return N.y+=I*E,[N,D>0?Vi([.85,.44,.36],zf,I*I):Hf,.4+.37*I**6]}})}y(32,54,"head",M=>{let _=(M-.5)*3.139;return S=>{let P=Ct(_),E=.157*P*Ct(S),R=.157*P*St(S),I=Kn(E,1.396+.108*St(_),.552+R),D=.013*Ct(7*S+.9*St(5*_))*P+p0(E,I.y,R)*.96;return I.addScaledVector(Kn(E,I.y-1.4,R).normalize(),D),[I,Vi(Hf,zf,.4+.27*St(7*S)*P),.55+.14*P*Ct(7*S+.9*St(5*_))]}}),y(24,36,"tail1",M=>{let _=St(jc*(.001+.998*M))**.53;return S=>{let P=_*(.071+.006*Ct(5*S+5*M)+.004*Ct(12*M));return[Kn(P*Ct(S),.92+.082*M+P*St(S),-.396-.269*M+.22*P*St(S)),Vi(Hf,Xc,.32*M*M),.6]}});function w(M,_,S,P,E){let R=P.map(I=>a.indexOf(I));for(let I=M;I<o.length/3;++I){let D=Math.floor((I-M)/S)/_*E,N=gt(0,.48,D),O=gt(.48,1,D);c[I*4+1]=R[1],c[I*4+2]=R[2],h[I*4]=1-N,h[I*4+1]=N-O,h[I*4+2]=O}}for(let M=0;M<2;++M){let _=[1,2,3].map(S=>"mane"+(M+3)+"_"+S);for(let S=0;S<11;++S){let P=o.length/3,E=2.4*S,R=.76+.22*St(21*S+M);y(20,6,_[0],I=>{let D=I*R,N=.0031*(1-.68*I),O=-.072-.044*Ct(E+D*2.7),C=1.157-.049*M-.024*D+.031*St(6.8*D+M*.7)+.021*Ct(E+D*2.3),U=.27-.035*M-D*(.36-.035*M),z=Vi([.53,.7,.98],Xc,.57*I*I);return H=>[Kn(O+N*St(H),C+N*Ct(H),U),z,.88-.6*I*I*I]}),w(P,20,6,_,R)}}for(let M=0;M<24;++M){let _=o.length/3,S=M*2.4,P=.71+.28*(.5+.5*St(15*M));y(23,6,"tail1",E=>{let R=E*P,I=.0039*(1-.77*E*E),D=.05*Ct(S+1.6*R),N=.961+.042*St(5.4*R)-.089*R*R+.065*St(S+1.4*R)+.012*St(7*R+S),O=-.485-.355*R,C=Vi([.53,.73,1],Xc,.76*E*E);return U=>[Kn(D+I*St(U),N+I*Ct(U),O),C,.89-.82*E*E]}),w(_,23,6,["tail1","tail2","tail3"],P)}let A=new We;A.setAttribute("position",new Ke(o,3)),A.setAttribute("color",new Ke(l,4)),A.setAttribute("skinIndex",new Es(c,4)),A.setAttribute("skinWeight",new Ke(h,4)),A.setIndex(u),A.computeVertexNormals(),s.geometry=A,e.dispose()}var{sin:kn,cos:Nn,atan2:Gf,hypot:Vf,acos:fS,PI:b0,min:dS,max:x0,sqrt:g0}=Math,Wf=2*b0,Xf=.6,jf=3.1,pS=jf*Xf,qf=s=>fS(x0(-1,dS(1,s)));function v0(s){let e=new Map(s.bones.map(h=>[h.name,h.position])),t=new Map,n=[];function i(h,...u){t.has(h)||t.set(h,[]),t.get(h).push(...u)}let r=(h,u)=>i(h+".quaternion",kn(.5*u),0,0,Nn(.5*u));function a(h,u){return{z:-h.y*Nn(u)+h.z*kn(u),y:h.y*kn(u)+h.z*Nn(u)}}let o=[];for(let h of[!0,!1])for(let u of["l","r"]){let f=[1,2,3,4].map(b=>(h?"fore":"hind")+b+"_"+u),d=f.slice(1).map(b=>e.get(b)),p=u==="r"?1:-1;o.push({names:f,fore:h,lead:p,centre:h?.529+.067*p:.064*p,contact:h?.206:.224,rest:d.map(b=>Gf(-b.y,-b.z)),lengths:d.map(b=>Vf(b.y,b.z))})}function l(h,u,f,d,p){let{names:b,fore:g,lead:m,centre:x,contact:v,rest:y,lengths:[w,A,M]}=h,_=(1+u-x+.5*v)%1,S=x0(0,(_-v)/(1-v)),P=16*S*S*(1-S)*(1-S),E=1-2*S,R=S*S*(3-2*S)+P*(.052*E-.105*E**7),I=g?S:1-S,D=54*P*I**7*(1-I),N=74*P*I*(1-I)**9,O=pS*(.5*v-_+R)+(g?.106:-.098)*D+m*(g?.05:.062)*P+(g?.043:-.055)*N,C=P*(1+(g?.15:.16)*kn(Wf*S)+.57*E*E),U=(g?.321:-.393)+m*.014+O,z=.125+(g?.223:.187)*C+(g?.088:.063)*D-m*(g?.026:.03)*P,H=a(e.get(g?"chest":"hips"),d),W=e.get(b[0]),X=(g?.19:.05)*O,J=a({y:W.y-X,z:W.z},p),de=f+H.y+J.y-z,ue=U-H.z-J.z,q=w+A+M-(g?.009:.017),Z=de-g0(q*q-ue*ue),Y=.5*(Z+Vf(Z,.022));i(b[0]+".position",W.x,W.y-X-Y*kn(p),W.z-Y*Nn(p));let fe=de-Y,K=Vf(fe,ue),pe=g?1:-1,Oe=g?.66+.97*C:1.29+.42*C,oe=qf(((K-M)**2-w*w-A*A)/(2*w*A)),Me=Oe/(1+(Oe/oe)**6)**(1/6),me=g0(w*w+A*A+2*w*A*Nn(Me)),be=Gf(ue,fe),B=be+pe*qf((me*me+K*K-M*M)/(2*me*K))-pe*Gf(A*kn(Me),w+A*Nn(Me)),ge=be-pe*qf((M*M+K*K-me*me)/(2*M*K)),Ee=P*((g?.38:.29)+(g?.72:.54)*kn(Wf*S))+(g?-.15:.19)*D,ke=[y[0]-B,y[1]-B-pe*Me,y[2]-ge,Ee];for(let ye=0;ye<4;ye++)r(b[ye],ke[ye]-(ye?ke[ye-1]:p))}let c=144;for(let h=0;h<=c;h++){let u=h/c,f=Wf*u;n.push(u*Xf);let d=.767-.032*Nn(2*f-.19)+.025*kn(f-.16),p=-.08*Nn(f-.3),b=-.132*Nn(f-.53),g=-.103*Nn(f+.15);i("root.position",0,d,0),r("root",p-b0/2),r("chest",b-p),r("hips",g-p);for(let v of o)l(v,u,d,p,v.fore?b:g);let m=.105+.046*Nn(f-1.32)+.038*kn(2*f-1.22),x=-.024-.064*Nn(f-.85)+.041*kn(2*f-1.29);r("neck1",.61*(m-b)),r("neck2",.39*(m-b)),r("head",x-m);for(let v=1;v<=3;v++)r("tail"+v,(v===1?.32:.041)+(.16*kn(2*f-.69*v)+.122*Nn(f-.52*v))/v),r("mane3_"+v,.047*kn(2*f-.61*v)),r("mane4_"+v,.04*kn(2*f-.61*v-.38))}return new Ui("lamb-bound",Xf,Array.from(t,([h,u])=>h.endsWith(".position")?new Wn(h,n,u):new Vn(h,n,u)))}var mS=0,gS=1,bS=2;async function _0(s,e){let t=await qc(s,e),n=await new Gc().setMeshoptDecoder(f0).parseAsync(t.buffer,""),i;n.scene.traverse(g=>{g.isSkinnedMesh&&(i??=g)}),m0(i),i.material=new Wt({colorWrite:!1,alphaHash:!0,opacity:0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:4}),i.frustumCulled=!1,i.renderOrder=-5,i.skeleton.computeBoneTexture();let r=new Dt;r.add(n.scene);let a=new za(n.scene),o=g=>a.clipAction(n.animations.find(m=>m.name===g)),l=a.clipAction(v0(i.skeleton)).play(),c=o("leap");c.setLoop(vc),c.clampWhenFinished=!0;let h=-1,u,f=g=>i.skeleton.bones.find(m=>m.name===g),d=["fore4_l","fore4_r","hind4_l","hind4_r"].map(f),p=i.skeleton.bones.filter(g=>/spine|chest|body|pelvis|hip|neck/i.test(g.name)),b=new F;return{group:r,mesh:i,tread(g){d.forEach((m,x)=>{b.setFromMatrixPosition(m.matrixWorld);let v=(b.y-r.position.y)/r.scale.y;g[x].set(b.x,b.y,b.z,Math.min(1,Math.max(0,(.34-v)/.2)))})},get clip(){return h>=0?"leap":"run"},get time(){return l.time},centre(g){g.set(0,0,0);for(let m of p)g.add(b.setFromMatrixPosition(m.matrixWorld));return g.divideScalar(p.length).sub(r.position)},follow(){r.updateMatrixWorld(!0),i.skeleton.update()},leap(g){h=0,u=g,c.reset().play()},update(g){if(h>=0){l.timeScale=u(),h+=g;let m=Math.min(1,Math.max(0,(h-1)/.5)),x=Math.min(1,h/.15),v=x*x*(3-2*x)*(1-m*m*(3-2*m));c.setEffectiveWeight(v),l.setEffectiveWeight(1-v),m===1&&(h=-1)}a.update(g),h<0&&u&&(l.timeScale=1,u=null),r.updateMatrixWorld(!0),i.skeleton.update()}}}function y0(s,e){let{position:t,normal:n,color:i,skinIndex:r,skinWeight:a}=s.geometry.attributes,o=s.geometry.index,l=s.skeleton.bones,c=Rt(118),h=o.count/3,u=new Float64Array(h),[f,d,p]=[new F,new F,new F],b=0;for(let x=0;x<h;x++){let v=[o.getX(x*3),o.getX(x*3+1),o.getX(x*3+2)];f.fromBufferAttribute(t,v[0]),d.fromBufferAttribute(t,v[1]),p.fromBufferAttribute(t,v[2]);let y=d.sub(f).cross(p.sub(f)).length()/2;u[x]=b+=y*(i.getW(v[0])+i.getW(v[1])+i.getW(v[2]))/3}let g={position:new Float32Array(e*3),normal:new Float32Array(e*3),color:new Float32Array(e*4),skinIndex:new Uint16Array(e*4),skinWeight:new Float32Array(e*4)},m=Uint32Array.from({length:e},(x,v)=>v);for(let x=e-1;x>0;x--){let v=Math.floor(c()*(x+1));[m[x],m[v]]=[m[v],m[x]]}for(let x=0;x<e;x++){let v=(m[x]+c())/e*b,y=0,w=h-1;for(;y<w;){let I=y+w>>1;u[I]<v?y=I+1:w=I}let A=c(),M=c();A+M>1&&(A=1-A,M=1-M);let _=[[o.getX(y*3),1-A-M],[o.getX(y*3+1),A],[o.getX(y*3+2),M]],S=new Map;for(let[I,D]of _){for(let[N,O]of[["position",t],["normal",n]])g[N][x*3]+=D*O.getX(I),g[N][x*3+1]+=D*O.getY(I),g[N][x*3+2]+=D*O.getZ(I);g.color[x*4]+=D*i.getX(I),g.color[x*4+1]+=D*i.getY(I),g.color[x*4+2]+=D*i.getZ(I),g.color[x*4+3]+=D*i.getW(I);for(let N=0;N<4;N++){let O=r.getComponent(I,N);S.set(O,(S.get(O)??0)+D*a.getComponent(I,N))}}let P=[...S].sort((I,D)=>D[1]-I[1]).slice(0,4),E=P.reduce((I,[,D])=>I+D,0);P.forEach(([I,D],N)=>{g.skinIndex[x*4+N]=I,g.skinWeight[x*4+N]=D/E});let R=/mane|tail|forelock|hair/i.test(l[P[0][0]].name);g.color[x*4+3]=R?bS:g.color[x*4+3]>.6?gS:mS}return g}function M0(s,e,t=0){s.quaternion.setFromAxisAngle(new F(0,1,0),Math.atan2(e.x,e.z)+t)}var vn=`
  uniform float uScale, uFocus, uAperture, uPixel;
  float lens(vec4 view, float world, inout float light) {
    float depth = max(.05, -view.z);
    float sharp = world * uScale / depth;
    float blur = uAperture * uScale * abs(1. / depth - 1. / uFocus);
    float size = sqrt(sharp * sharp + blur * blur);
    light *= sharp * sharp / max(size * size, 1e-6);
    // Below about a pixel and a half, dim instead of shrinking: no shimmer in the distance.
    float least = 1.5 * uPixel;
    if (size < least) { light *= size * size / (least * least); size = least; }
    light *= smoothstep(.25, 1.1, depth);
    return min(size, 90. * uPixel);
  }
`,Yn=`
  float disc() {
    float r = length(gl_PointCoord - .5) * 2.;
    return exp(-r * r * 2.6) * smoothstep(1., .7, r);
  }
`,Xr=`
  vec3 spectrum(float t) {
    // moon blue, teal, lavender, rose, apricot, champagne (linear)
    vec3 c[7] = vec3[7](vec3(.23,.43,.95), vec3(.14,.60,.62), vec3(.38,.29,.88),
      vec3(.80,.27,.50), vec3(.92,.40,.20), vec3(.90,.68,.38), vec3(.23,.43,.95));
    float x = fract(t) * 6.;
    int i = int(x);
    return mix(c[i], c[i + 1], smoothstep(0., 1., fract(x)));
  }
`;function ho(s,e=4){let{width:t,height:n}=s,i=s.getContext("2d",{willReadFrequently:!0}).getImageData(0,0,t,n).data,r=(l,c)=>i[(c*t+l)*4+3],a=[],o=[];for(let l=e;l<n-e;l++)for(let c=e;c<t-e;c++)r(c,l)<128||(Math.min(r(c-e,l),r(c+e,l),r(c,l-e),r(c,l+e))<128?a:o).push(c,l);return{edge:a,body:o}}function uo({edge:s,body:e},t,n=.42){let i=!e.length||s.length>0&&t()<n,r=i?s:e,a=Math.floor(t()*r.length/2)*2;return[r[a]+t(),r[a+1]+t(),i]}function Yc(s,e=400){let n=document.createElement("canvas");n.width=Math.ceil(260*(s.length+.5)),n.height=Math.ceil(260*1.4);let i=n.getContext("2d",{willReadFrequently:!0});i.font=`${e} 260px "Noto Serif SC"`,i.textBaseline="alphabetic";let r=(n.width-260*s.length)/2;[...s].forEach((o,l)=>i.fillText(o,r+l*260,260*1.08));let a=ho(n,3);return o=>{let[l,c,h]=uo(a,o);return[(l-n.width/2)/260,(260*.7-c)/260,h]}}function S0(s,e,t,n=.5){let i=(h,u)=>h<0||u<0||h>=e||u>=t?0:s[u*e+h],r=new Map,a=(h,u,f)=>((u+1)*(e+2)+h+1)*2+f,o=new Map,l=(h,u,f)=>{let d=a(h,u,f),p=i(h,u),b=f?i(h,u+1):i(h+1,u),g=(n-p)/(b-p);return o.has(d)||o.set(d,f?[h,u+g]:[h+g,u]),d};for(let h=-1;h<t;h++)for(let u=-1;u<e;u++){let f=i(u,h)>n|(i(u+1,h)>n)<<1|(i(u+1,h+1)>n)<<2|(i(u,h+1)>n)<<3;if(!f||f===15)continue;let d=()=>l(u,h,0),p=()=>l(u+1,h,1),b=()=>l(u,h+1,0),g=()=>l(u,h,1),m={1:[[g,d]],2:[[d,p]],3:[[g,p]],4:[[p,b]],5:[[g,d],[p,b]],6:[[d,b]],7:[[g,b]],8:[[b,g]],9:[[b,d]],10:[[d,p],[b,g]],11:[[b,p]],12:[[p,g]],13:[[p,d]],14:[[d,g]]}[f];for(let[x,v]of m)r.set(x(),v())}let c=[];for(;r.size;){let h=[],[u]=r.keys();for(let f=u;r.has(f);){h.push(o.get(f));let d=r.get(f);r.delete(f),f=d}h.length>8&&c.push(h)}return c}function w0(s,e){let t=(c,h)=>Math.hypot(c[0]-h[0],c[1]-h[1]),n=[...s,s[0]],i=n.slice(1).reduce((c,h,u)=>c+t(h,n[u]),0),r=Math.max(8,Math.round(i/e)),a=[],o=0,l=0;for(let c=0;c<r;c++){let h=c/r*i;for(;o<n.length-2&&l+t(n[o],n[o+1])<h;)l+=t(n[o],n[++o]);let u=Math.min(1,(h-l)/(t(n[o],n[o+1])||1));a.push([n[o][0]+(n[o+1][0]-n[o][0])*u,n[o][1]+(n[o+1][1]-n[o][1])*u])}return{points:a,long:i}}var Kf=5.2,xS=1.9;function vS(s){let{width:e,height:t,data:n}=s,i=e,r=t,a=0,o=0;for(let d=0;d<t;++d)for(let p=Math.floor(e*.5);p<e;++p){let b=4*(e*d+p);n[b]<128||n[b+3]<48||(i=Math.min(i,p),a=Math.max(a,p),r=Math.min(r,d),o=Math.max(o,d))}let l=a-i+1,c=o-r+1;if(l<10||c<10)return;let h=(d,p,b)=>{let g=Math.max(0,Math.min(1,(b-d)/(p-d)));return g*g*(3-2*g)},u=Math.round(.061*l),f=new Uint8Array(l*c);for(let d=0;d<c;d++)for(let p=0;p<l;p++){let b=4*((r+d)*e+i+p);n[b]>127&&(f[d*l+p]=n[b+3],n[b+3]=0)}for(let d=0;d<l;d++){let p=d/l,b=.095,g=.38,m=h(.245,g,p),x=Math.max(0,Math.min(1,(p-b)/(g-b))),v=.117*(1-x)**2.25+.005,y=.122-.048*(1-(1-x)**3)+.028*x*x,w=Math.round(d-.105*l*(1-h(.2,.68,p))),A=c,M=0;if(w>=0&&p<g){for(let P=0;P<.18*c;P++)if(f[P*l+w]>100)A=Math.min(P,A),M=P;else if(A<c)break}let _=v*c*(1-m)+A*m,S=y*c*(1-m)+M*m;for(let P=0;P<c;P++){let E=P/c,R=4*((r+P)*e+i+d-u)+3,I=f[P*l+d];if(E<.46&&p+.9*E<.71){if(p<b||E>.187)continue;I=p<g?Math.round(255*Math.max(0,Math.min(1,P-_+.5,S-P+.5))):f[P*l+w]}n[R]=Math.max(n[R],I)}}}async function _S(s,e,t=640,n=12,i=()=>{}){let r=await qc(e),a="";for(let v=0;v<r.length;v+=8192)a+=String.fromCharCode(...r.subarray(v,v+8192));let o=Math.ceil(t*(.75*s.length+.5)),l=Math.ceil(t*1.4),c=new Image;c.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${o}" height="${l}">
    <style>@font-face{font-family:Year;src:url(data:font/woff2;base64,${btoa(a)})}
    text{font:400 ${t}px Year;font-feature-settings:"lnum"}</style>
    <text x="${o/2}" y="${t}" text-anchor="middle">${s==="2027"?'202<tspan fill="white">7</tspan>':s}</text></svg>`),await c.decode();let h=document.createElement("canvas");h.width=o,h.height=l;let u=h.getContext("2d",{willReadFrequently:!0});u.drawImage(c,0,0),await new Promise(v=>setTimeout(v,60)),u.clearRect(0,0,o,l),u.drawImage(c,0,0);let f=u.getImageData(0,0,o,l);s==="2027"&&(vS(f),u.putImageData(f,0,0));let d=f.data,[p,b,g,m]=[o,0,l,0];await i();for(let v=0;v<l;v++){v&31||await i();for(let y=0;y<o;y++)d[(v*o+y)*4+3]>60&&(p=Math.min(p,y),b=Math.max(b,y),g=Math.min(g,v),m=v)}let x=document.createElement("canvas");return x.width=b-p+1+n*2,x.height=m-g+1+n*2,x.getContext("2d",{willReadFrequently:!0}).drawImage(h,n-p,n-g),x}async function T0(s,e,t){let n=await _S(s,t),{width:i,height:r}=n,a=Math.min(Kf/i,xS/r),o=ho(n),l=Rt(2026),c=new Float32Array(e*3);for(let m=0;m<e;m++){let[x,v,y]=uo(o,l);c[m*3]=(x-i/2)*a,c[m*3+1]=(r/2-v)*a,c[m*3+2]=(l()-.5)*(y?.3:.22)}let h=3,u=Math.floor(i/h),f=Math.floor(r/h),d=n.getContext("2d").getImageData(0,0,i,r).data,p=new Float32Array(u*f);for(let m=0;m<f;m++)for(let x=0;x<u;x++){let v=0;for(let y=0;y<9;y++)v+=d[((m*h+Math.floor(y/3))*i+x*h+y%3)*4+3];p[m*u+x]=v/2295}let b=h*a,g=S0(p,u,f).map(m=>w0(m.map(([x,v])=>[(x+.33-u/2)*b,(f/2-v-.33)*b]),.022));return{points:c,contour:g}}var Jf=2.5,yS=.8,jr=yS,Wi=jr+.85,$f=1,Zc=1.05,mn=Wi+$f+Zc,R0=mn+.3,Yf=1.1,li=1.8,Qc=1.6,MS=Jf+.05,us=.8,E0=1;function C0(s,e){let t=Rt(19),n=Math.max(1,s-1)*E0;return[...Array.from({length:s},(i,r)=>({event:r,time:r?r*E0+(t()-.5)*.3:0})),...Array.from({length:e},(i,r)=>({blank:r,time:(r+.5+(t()-.5)*.5)/e*n}))].sort((i,r)=>i.time-r.time)}var A0=.85;function P0(s,e){if(e>=A0)return s;let t=s.match(/\d/g).length,n=0;return s.replace(/\d/g,i=>{let r=n++;return e>=A0*(.35+.65*(r+1)/t)?i:String((Math.floor(e*24)*7+r*3+1)%10)})}var Jc=class{constructor(){this.clock=0,this.hurry=null}get stands(){return this.clock>=mn}finish(){!this.hurry&&mn-this.clock>Yf&&(this.hurry={from:this.clock,spent:0})}update(e){if(!this.hurry)return this.clock+=e;let{from:t}=this.hurry,n=this.hurry.spent+=e,i=Math.min(1,n/Yf);return this.clock=t+n+(mn-t-Yf)*i*i*(3-2*i)}},$c=class{constructor(e){this.times=e,this.clock=null,this.held=!1,this.shown=0}get started(){return this.clock!==null}start(){this.clock??=0}update(e){if(!this.started||this.held)return this.shown;for(this.clock+=e;this.shown<this.times.length&&this.clock>=MS+this.times[this.shown];)this.shown++;return this.shown}};var SS=new F(0,1.34,0),wS=27e3,TS=[new F(4.3,3.7,-1.8),new F(2.85,1.7,2.2),new F(.75,1,4.6),new F(-1.75,.75,2.4)],ES=`
  in vec4 skinWeight; in uvec4 aBone;
  uniform highp sampler2D uBones; uniform mat4 uBind;
  mat4 bone(uint i) {
    int width = textureSize(uBones, 0).x, at = int(i) * 4;
    ivec2 p = ivec2(at % width, at / width);
    return mat4(texelFetch(uBones, p, 0), texelFetch(uBones, p + ivec2(1, 0), 0),
      texelFetch(uBones, p + ivec2(2, 0), 0), texelFetch(uBones, p + ivec2(3, 0), 0));
  }
  mat4 skinned() {
    return (skinWeight.x * bone(aBone.x) + skinWeight.y * bone(aBone.y)
      + skinWeight.z * bone(aBone.z) + skinWeight.w * bone(aBone.w)) * uBind;
  }
`,AS=`
  in vec4 aColor, aSeed;
  in vec3 aYear; in vec4 aWord;                // aWord: its place in the words, and how bright it is there
  uniform float uShow, uCalm, uAsk, uTurn, uStood, uWords, uWordLight;
  uniform float uDepart;
  uniform vec3 uArrival;
  uniform vec3 uCentre, uArc[4], uBack;
  uniform float uTime, uSince, uPace, uDim, uYear, uLand, uDeep; uniform vec3 uLit, uPoint, uChest;
  out vec3 vColor;
  ${vn}${Xr}
  ${ES}
  vec3 drift(vec3 p, float t) {
    return vec3(sin(p.y * 1.7 + t) + sin(p.z * 2.3 - t * .7), sin(p.z * 1.9 + t * .8) + sin(p.x * 2.1 + t),
      sin(p.x * 1.6 - t * .9) + sin(p.y * 2.6 + t * .6)) * .5;
  }
  vec3 spline(vec3 a, vec3 b, vec3 c, vec3 d, float t) {
    return .5 * (2. * b + (c - a) * t + (2. * a - 5. * b + 4. * c - d) * t * t + (3. * b - a - 3. * c + d) * t * t * t);
  }
  void main() {
    mat4 skin = skinned();
    vec3 horse = (skin * vec4(position, 1.)).xyz;
    vec3 n = normalize(mat3(skin) * normal);
    float kind = aColor.a;

    // Out of the point of light: every particle goes straight to its own place, on a slightly bent way: across first, then up or down. The middle fills first.
    // Its place is in the words; without words (uAsk 0) it is in the year.
    vec3 figure = aYear * uYear, word = mix(figure, aWord.xyz, uAsk);
    float age = uShow - ${Wi.toFixed(2)} - ${$f.toFixed(2)} * (.42 * smoothstep(0., 1., length(word.xy) / (uYear * ${(Kf/2).toFixed(2)})) + .58 * aSeed.x), u = uCalm > .5 ? 1. : clamp(age / ${Zc.toFixed(2)}, 0., 1.);
    float home = 1. - pow(1. - u, 3.), born = uCalm > .5 ? smoothstep(${Wi.toFixed(2)}, ${(mn-.2).toFixed(2)}, uShow) : smoothstep(0., .25, age), fresh = uCalm > .5 ? 0. : step(1., u) * exp(-(age - ${Zc.toFixed(2)}) * 3.5) + smoothstep(.8, 1., u) * step(u, .9999);
    float loose = 1. - home;
    vec3 year = word * vec3(home, home * mix(home, 1., .35), home);
    // The words lie in one narrow band: on the way to them every particle keeps to an arc of its own, or they would all fly along the same few lines.
    float tiny = uAsk * step(aWord.w, .5);
    year.y += uAsk * sin(3.1416 * home) * (aSeed.y + fract(aSeed.x * 7.3) - 1.) * .42 * uYear * length(word.xy) / (.6 + length(word.xy)) * (1. - tiny);
    // The click: the words burst outwards a little, and the same particles gather as the year. figured: 0 in the words, 1 in the year.
    float turn_ = uAsk > .5 ? max(uTurn, 0.) : 99., late = .24 * aSeed.x, blow = 1. - exp(-max(turn_ - .4 * late, 0.) * 4.2), gather = clamp((turn_ - .20 - late) / ${(li-.44).toFixed(2)}, 0., 1.);
    float figured = gather * gather * gather * (gather * (gather * 6. - 15.) + 10.);
    // Outwards from the letter in every direction, most of them a little, a few far; the small line below joins the large one.
    vec3 any = vec3(aSeed.y, aSeed.z, fract(aSeed.x * 31.7)) + vec3(fract(aSeed.z * 23.1), fract(aSeed.x * 13.9), fract(aSeed.y * 41.3)) - 1.;
    vec3 out_ = vec3(word.x * .10, word.y * mix(.1, -.8, tiny), 0.) + any * vec3(1.0, 1.35, 1.6) * max(uYear, .8) * (.42 + 1.3 * pow(fract(aSeed.x * 17.3), 2.));
    if (uCalm > .5) {                                   // less motion: each changes its place in the dark, at a moment of its own
      float when = .25 + ${(li-.55).toFixed(2)} * aSeed.x; figured = step(when, turn_); born *= mix(1., smoothstep(0., .25, abs(turn_ - when)), uAsk * step(0., uTurn)); blow = 0.;
    }
    year = mix(year + out_ * blow, figure, figured);
    float flown = blow * (1. - figured);
    if (uAsk > .5 && uCalm < .5) fresh = mix(fresh * (1. - blow), exp(-max(turn_ - late - ${(li-.2).toFixed(2)}, 0.) * 3.) * smoothstep(.9, 1., figured), figured);
    year += uCentre + drift(year * 1.3 + aSeed.xyz * 6., uTime * .5) * .006 * home * mix(.35, 1., figured);
    // The pointer: where it is, the hologram gives way a little and brightens.
    vec2 off = year.xy - uPoint.xy; float touch = uPoint.z * exp(-dot(off, off) * 5.) * (1. - smoothstep(-.3, .3, uSince));
    year += vec3(off * .20, .30 * (aSeed.w - .3)) * touch;

    // Each particle leaves in its turn, so the arc is one long stream. The hooves arrive first, the ears last.
    float turnOf = clamp(.55 * aSeed.x + .45 * horse.y / 2.6, 0., 1.);
    float travel = clamp((uSince - .92 * turnOf) / ${(Jf-.92).toFixed(2)}, 0., 1.);
    float s = mix(travel, travel * travel * (3. - 2. * travel), .55);
    float leg = min(s * 5., 4.9999);
    int i = int(leg);
    // No two particles turn at quite the same place, so the bend has no edge.
    vec3 turn = uArc[0] + (aSeed.wzy - .5) * vec3(1.1, .9, 1.6);
    vec3 wide = aSeed.zxw - .5;
    vec3 k[6] = vec3[6](year, turn, uArc[1] + wide * .5, uArc[2] + wide * .5, mix(uArc[3], horse, .30) + wide * vec3(1.5, .9, 1.2), horse);
    vec3 before = i == 0 ? 2. * k[0] - k[1] : k[i - 1];
    vec3 after = i == 4 ? k[5] : k[min(i + 2, 5)];
    vec3 p = spline(before, k[i], k[i + 1], after, leg - float(i));
    float flying = smoothstep(0., .14, s) * smoothstep(1., .8, s);
    float around = aSeed.y * 6.2832 + s * 8.;
    float radius = (.06 + .50 * pow(aSeed.z, 2.6)) * flying;
    p += vec3(.35 * cos(around), sin(around), cos(around)) * radius + drift(p * .8, uTime) * .10 * flying;
    // First breath after the click: the figures loosen before they are carried away.
    float burst = smoothstep(0., .5, uSince) * (1. - smoothstep(0., .14, s));
    p += (normalize(aSeed.yzw - .5) * (.2 + .8 * aSeed.x) + drift(year * 1.4, uTime)) * .30 * burst;
    float settled = smoothstep(.86, 1., s);

    vec4 view = viewMatrix * vec4(p, 1.);
    float facing = dot(n, normalize(cameraPosition - horse));
    float rim = pow(1. - clamp(abs(facing), 0., 1.), 2.2);
    float twinkle = .75 + .25 * sin(uTime * (1. + 2.5 * aSeed.w) + aSeed.z * 40.);
    bool hair = kind > 1.5, detail = kind > .5 && !hair;

    float star = step(.97, aSeed.w);
    float bodyLight = (hair ? .62 : detail ? 1.15 : .42 + .9 * star) + 1.7 * pow(1. - clamp(abs(facing), 0., 1.), 3.);
    if (!hair) bodyLight *= smoothstep(-.35, .1, facing);
    float bodySize = hair ? .0112 : .0108 + .003 * rim + .010 * star;
    // Depth in the light: a soft lamp from above on our side models the round body, and what is nearer is brighter and drawn with larger grains than what is further away.
    float nearer = clamp((length(uChest - cameraPosition) - length(horse - cameraPosition)) / 1.3, -1., 1.) * uDeep;
    float lamp = max(0., dot(n, normalize(normalize(cameraPosition - horse) + vec3(-.55, .75, 0.))));
    if (!hair && !detail) bodyLight *= mix(1., .50 + 1.25 * lamp * lamp, uDeep);
    bodyLight *= nearer > 0. ? 1. + (hair ? .12 : .55) * nearer : 1. + .62 * nearer;
    bodySize *= 1. + .30 * nearer;
    float yearLight = .20 + 2.4 * pow(aSeed.w, 14.) * twinkle + .20 * smoothstep(-1., 1., aYear.y) * figured + -.03 * (1. - figured);
    // Fine lines across the figures, as in a projection; and brighter for a moment when it has arrived.
    yearLight *= mix(1., .80 + .34 * sin(aYear.y * 92. - uTime * 1.2), figured) * (1. + .9 * fresh) * (1. + 1.1 * touch);
    // A gleam passes over the words now and then while they wait, and once over the year. The light of the words breathes: it asks for the click.
    float wait = max(uShow - ${mn.toFixed(2)}, 0.), over = word.x / uYear + word.y * .35 - mod(wait, 7.) * 1.7 + 4.4, once = aYear.x + aYear.y * .35 - (uAsk > .5 ? uStood * 4.4 - 3.5 : mod(uStood, 9.) * 1.3 - 4.2);
    yearLight *= 1. + 1.2 * (1. - uCalm) * (uAsk * (1. - blow) * step(0., -uTurn) * exp(-over * over * 1.8) * step(.01, wait) + figured * exp(-once * once * 1.6) * (1. - smoothstep(-.6, 0., uSince)) * step(0., uStood));
    yearLight *= 1. + uAsk * (1. - figured) * .30 * (.5 - .5 * cos(wait * 1.35));
    vec3 yearColor = mix(vec3(.42, .62, 1.), vec3(1., .72, .52), smoothstep(-.8, .9, mix(word.x / uYear * .30 - word.y * .5, aYear.x * .22 - aYear.y * .5, figured) + (aSeed.z - .5) * .9));
    // The same grains on less room, on a narrow screen. The words need only the first of them; the others lie in the dark behind and light up as the words break.
    yearLight *= mix(uWordLight * aWord.w * mix(step(float(gl_VertexID), uWords), 1., smoothstep(.25, 1., flown)), pow(uYear, .9), max(figured, 1. - uAsk));
    yearLight *= 1. + .5 * flown;
    // On the way they carry the warm light of the point; where they crowd around it each gives less, so it stays a point.
    float near = length((year - uCentre) / uYear);
    yearColor = mix(yearColor, vec3(1., .74, .44), loose * .8 * (1. - .6 * aSeed.y));
    yearLight = mix(yearLight, (.030 + .75 * pow(aSeed.w, 9.)) * mix(.12, 1., smoothstep(.0, .9, near)), smoothstep(0., .16, loose)) * born;
    // Only every third one is seen on its way; the others light up as they come to their stroke, so the stream stays thin and the figures clear.
    yearLight *= mix(1., mix(.03, 1.25, step(aSeed.y, .34)), smoothstep(.02, .14, loose) * (1. - uCalm));
    yearLight *= mix(1., max(smoothstep(0., .3, blow), figured), tiny);      // the small line stands in clear ink (title.js); its grains, thicker than its strokes, only light up as it breaks
    vec3 arcColor = mix(spectrum(aSeed.z * .8 + s * .5), vec3(.8, .88, 1.), .25);

    vec3 color = mix(mix(yearColor * yearLight, arcColor * .36, smoothstep(.0, .2, s)), aColor.rgb * vec3(.66, .78, .92) * bodyLight * twinkle, settled);
    float world = mix(mix(mix(mix(.0068 + .0075 * pow(aSeed.w, 9.), .0115, max(figured, 1. - uAsk)), .0085 + .013 * pow(aSeed.w, 9.), loose), .015 + .028 * pow(aSeed.w, 9.), smoothstep(0., .2, s)), bodySize, settled);
    float light = 1.;
    // The stream is dense where it passes the lens and where it gathers; keep both from burning white.
    light *= 1. - .74 * smoothstep(.16, .40, s) * smoothstep(1., .90, s) * smoothstep(1.1, .25, aSeed.z);

    // Some hair particles leave the tips and trail behind; a few arc particles never land.
    if (aSeed.y < .16 && hair) {
      float age = fract(uTime * (.22 + .2 * aSeed.x) + aSeed.z);
      p += settled * (uBack * age * (.35 + 1.5 * uPace) * (.4 + aSeed.w) + drift(horse * 2. + aSeed.xyz, uTime) * .2 * age);
      light *= mix(1., (1. - age) * (1. - age), settled);
    }
    if (float(gl_VertexID) > uLand) light *= 1. - smoothstep(.5, .86, s);

    view = viewMatrix * vec4(p, 1.);
    // Keep surface particles just in front of the depth-only body.
    view.z += .05 * settled;
    gl_Position = projectionMatrix * view;
    // Release the very particles attached to this frame's skeleton. Carry
    // their screen positions into the projected centre of the second ram.
    if(uDepart > 0. && float(gl_VertexID) <= uLand) {
      float t = smoothstep(0., 1., clamp((uDepart-.25*(.64*aSeed.w+.36*aSeed.x))/.75,0.,1.));
      float fly = sin(3.14159265*t);
      float a = 6.2831853 * (floor(aSeed.y*5.)/5. + .85*t + .08*aSeed.x);
      float r = (.055+.18*aSeed.z*aSeed.z) * fly;
      vec2 start = gl_Position.xy / gl_Position.w;
      vec2 bend = vec2(.11*sin(t*6.28) + r*cos(a), .32 + r*sin(a));
      bend.x *= min(1.35, projectionMatrix[0][0]/projectionMatrix[1][1]);
      vec2 lane = mix(start,uArrival.xy,t) + bend*fly;
      lane += (.012+.055*aSeed.w)*fly*drift(horse*3.,uTime).xy;
      gl_Position.xy = lane * gl_Position.w;
      vec3 dust = mix(vec3(.32,.55,1.),vec3(1.,.66,.26),smoothstep(.05,.93,t+.16*(aSeed.y-.5)));
      color = mix(color, dust*(.14+.46*pow(aSeed.x,6.))*twinkle, smoothstep(0.,.25,t));
      world = mix(world,.012+.016*pow(aSeed.z,5.),smoothstep(0.,.25,t));
      light *= (1.-smoothstep(.74,1.,t))*(1.+.55*fly);
    }
    gl_PointSize = lens(view, world, light);
    // Reflections from the tunnel graze the silhouette, leaving cool moonlight on the body.
    float inTunnel = min(1., uLit.r) * settled;
    color *= mix(vec3(1.), vec3(1., .78, .18), inTunnel * sqrt(rim));
    vec3 reflection = uLit * (hair ? .08 + .18 * rim : 1.1 * rim);
    color += (reflection * settled + vec3(.055, .13, .34) * inTunnel * (1. - rim)) * (.6 + .4 * twinkle);
    vColor = color * light * 2.1 * mix(1., uDim, settled);
  }
`;function I0(s,e,t,n){let i=y0(s.mesh,t),r=Rt(77),a=new We,o=Float32Array.from({length:t*4},r);a.setAttribute("position",new ve(i.position,3)),a.setAttribute("normal",new ve(i.normal,3)),a.setAttribute("aColor",new ve(i.color,4));let l=new ve(i.skinIndex,4);l.gpuType=1013,a.setAttribute("aBone",l),a.setAttribute("skinWeight",new ve(i.skinWeight,4)),a.setAttribute("aYear",new ve(e,3));let c=new ve(new Float32Array(t*4),4);a.setAttribute("aWord",c),a.setAttribute("aSeed",new ve(o,4));let h={uDepart:{value:0},uArrival:{value:new F},...n,uBones:{value:s.mesh.skeleton.boneTexture},uBind:{value:s.mesh.bindMatrix},uCentre:{value:SS},uArc:{value:TS},uBack:{value:new F},uSince:{value:-1},uYear:{value:1},uLand:{value:wS},uPace:{value:1},uLit:{value:new F},uPoint:{value:new F(0,9,0)},uDeep:{value:1},uChest:{value:new F},uShow:{value:0},uCalm:{value:0},uAsk:{value:0},uTurn:{value:-1},uStood:{value:-9},uWords:{value:t},uWordLight:{value:1}},u=new ht(a,new ze({glslVersion:"300 es",uniforms:h,vertexShader:AS,fragmentShader:`in vec3 vColor; out vec4 color; ${Yn} void main() { color = vec4(vColor * disc(), 1.); }`,blending:ut,transparent:!0,depthWrite:!1}));u.frustumCulled=!1,u.renderOrder=3;let f=Uint32Array.from({length:t},(p,b)=>b).sort((p,b)=>e[p*3]-e[b*3]);function d(p,b,g){p.sort((m,x)=>m[0]-x[0]).forEach((m,x)=>c.array.set(m,f[x]*4)),c.needsUpdate=!0,h.uAsk.value=1,h.uWords.value=b,h.uWordLight.value=g}return{objects:[u],geometry:a,uniforms:h,count:t,write:d,thin:p=>a.setDrawRange(0,Math.floor(t*p))}}var D0=Math.PI*2,eh=`
  uniform float uScale, uPixel, uTime, uDim; uniform vec2 uWindow;
  out float vAcross;                         // pixels from the middle of the line
  // One edge of a ribbon through p, on its way to q (both in the world); \`wide\`: pixels from the middle to the edge.
  vec4 hair(vec3 p, vec3 q, float side, float wide) {
    vec4 a = projectionMatrix * viewMatrix * vec4(p, 1.), b = projectionMatrix * viewMatrix * vec4(q, 1.);
    vec2 way = (b.xy / b.w - a.xy / a.w) * uWindow; way = length(way) > 1e-5 ? normalize(way) : vec2(1., 0.);
    vAcross = side * wide;
    a.xy += vec2(-way.y, way.x) * vAcross * 2. / uWindow * a.w;
    return a;
  }
`,th="in float vAcross; uniform float uPixel; float line(float wide) { float x = vAcross / (wide * uPixel); return exp(-x * x); }",nh="vec3(.46, .70, 1.)",Qf="vec3(1., .72, .42)";function ih(s){let e=[],t=[],n=[],i=[],r=s[0].places[0].length;for(let{places:o}of s)o.forEach((l,c)=>{let h=c===o.length-1,u=h?o[c].map((d,p)=>2*d-o[c-1][p]):o[c+1],f=n.length;for(let d of[-1,1])e.push(...l),t.push(...u),n.push(d);h||i.push(f,f+1,f+3,f,f+3,f+2)});let a=new We;return a.setAttribute("position",new ve(new Float32Array(n.length*3),3)),a.setAttribute("aAt",new ve(new Float32Array(e),r)),a.setAttribute("aTo",new ve(new Float32Array(t),r)),a.setAttribute("aSide",new ve(new Float32Array(n),1)),a.setIndex(i),a}function sh(s,e,t,n,i){let r=new Ye(s,new ze({glslVersion:"300 es",uniforms:e,vertexShader:t,fragmentShader:n,transparent:!0,side:Et,depthWrite:!1,depthTest:!1,blending:ut}));return r.frustumCulled=!1,r.renderOrder=i,r}var rh=(s,e,t=0,n=1)=>Array.from({length:s+1},(i,r)=>[t+(n-t)*r/s,1,...e]),Zf=[[3.14,1.37,-.06,.012,.6],[2.94,1.4,.1,-.018,.4],[3.3,1.17,.03,.026,.26]];function RS(s,e){let t=[];Zf.forEach((a,o)=>t.push(...o===1?Array.from({length:9},(l,c)=>({places:rh(28,[o,0],c/9,c/9+.085)})):[{places:rh(220,[o,0])}]));for(let a=0;a<180;a++){let o=a%15?a%5?.012:.022:.046;t.push({places:[[a/180,1-o,0,1],[a/180,1,0,1]]})}for(let a=0;a<48;a++)t.push({places:[[a/48,1,2,1],[a/48,1.014,2,1]]});let n={...s},i=sh(ih(t),n,`
    in vec4 aAt, aTo; in float aSide; uniform vec3 uCentre; uniform float uYear, uSince, uCalm; uniform vec2 uLean;
    out float vLight; out float vGold; ${eh}
    const vec4 RING[3] = vec4[3](${Zf.map(a=>`vec4(${a.slice(0,4).map(o=>o.toFixed(3)).join(", ")})`).join(", ")});
    const float LIGHT[3] = float[3](${Zf.map(a=>a[4].toFixed(2)).join(", ")});
    vec3 place(vec4 a) {
      int i = int(a.z + .5); vec4 ring = RING[i]; float open = smoothstep(0., 1.1, uSince), turn = (a.x + ring.w * uTime * uCalm) * ${D0.toFixed(5)};
      // They widen, each at its own pace.
      vec2 r = ring.xy * a.y * (.62 + .38 * smoothstep(-.15, .45, uSince) + open * open * (.55 + .30 * a.z)), p = vec2(cos(turn), sin(turn)) * r;
      float roll = ring.z + uLean.x * (.10 + .05 * a.z) + open * (i == 1 ? -.5 : .4), c = cos(roll), s = sin(roll);
      float deep = sin(turn) * sqrt(max(ring.x * ring.x - ring.y * ring.y, 0.)) * (1. + uLean.y * .3);
      p.y *= 1. + uLean.y * .22 * (i == 1 ? -1. : 1.);
      return uCentre + vec3(c * p.x - s * p.y, s * p.x + c * p.y, -deep * .20) * uYear;
    }
    void main() {
      vec3 p = place(aAt); int i = int(aAt.z + .5);
      gl_Position = hair(p, place(aTo), aSide, 2.6 * uPixel);
      // A soft light runs along every ring and pulls a tail behind it.
      float tail = fract(-(aAt.x - uTime * uCalm * (i == 1 ? -.050 : .038 + .02 * aAt.z))), run = exp(-tail * 9.) * smoothstep(0., .004, tail);
      float gone = smoothstep(.0, .35, uSince) * exp(-uSince * 2.1) * smoothstep(1.5, .7, uSince);
      vGold = run * .55;
      vLight = LIGHT[i] * (aAt.w > .5 ? .62 : .52 + 1.5 * run) * gone * uDim;
    }`,`in float vLight, vGold; out vec4 color; ${th} void main() { color = vec4(mix(${nh}, ${Qf}, vGold) * vLight * line(.72), 1.); }`,2),r=sh(ih(e),n,`
    in vec4 aAt, aTo; in float aSide; uniform vec3 uCentre; uniform float uYear, uSince, uStood, uCalm; out vec2 vWay; out float vLight, vPx, vX; ${eh}
    void main() {
      vec3 p = uCentre + vec3(aAt.xy, 0.) * uYear, q = uCentre + vec3(aTo.xy, 0.) * uYear;
      gl_Position = hair(p, q, aSide, 5. * uPixel);
      vPx = uScale * uYear / gl_Position.w; vWay = aAt.zw; vX = aAt.x;
      // Drawn from the middle outwards as the last particles arrive.
      float drawn = uStood + .8 - abs(aAt.x) / 2.6 * .5;
      vLight = smoothstep(0., .5, drawn) * (uSince < 0. ? 1. : exp(-uSince * 7.));
    }`,`in vec2 vWay; in float vLight, vPx, vX; uniform float uTime, uCalm; out vec4 color; ${th}
    void main() {
      // vWay: metres along the loop, and its whole length. Two to five points on every loop.
      float count = max(1., floor(vWay.y / 1.9)), gap = vWay.y / count, s = mod(vWay.x - uTime * .42 * uCalm, gap), off = (s - gap * .5) * vPx / uPixel, x = vAcross / uPixel;
      float point = exp(-(off * off + x * x) / 5.) * 6. + exp(-x * x * 1.4) * exp(min(off, 0.) * .045) * step(off, 0.) * 1.3;
      vec3 c = mix(${nh}, ${Qf}, smoothstep(-1.4, 2.4, vX));
      color = vec4((c * .20 * line(.75) + mix(c, vec3(1.), .5) * point) * vLight, 1.);
    }`,4);return[i,r]}function CS(s,e,t){let n=[];for(let r=0;r<t;r++){n.push({places:rh(64,[r,0])},{places:rh(48,[r,1])});for(let a=0;a<24;a++)n.push({places:[[a/24,a%6?.945:.89,r,2],[a/24,1,r,2]]});for(let a=0;a<4;a++)n.push({places:[[a/4+.125,1,r,3],[a/4+.125,1.13,r,3]]})}let i=t;return sh(ih(n),{...s,uHome:e.uHome,uAge:e.uAge,uHover:e.uHover,uBlank:e.uBlank},`
    #define N ${i}
    in vec4 aAt, aTo; in float aSide; uniform vec3 uHome[N]; uniform float uAge[N], uHover[N], uBlank[N], uGone, uCalm;
    out float vLight, vTurn, vPx, vKind, vDot, vDrawn, vWarm; ${eh}
    vec3 place(vec4 a, vec3 home, float blank, float lock, float seed) {
      int kind = int(a.w + .5);
      float R = blank > .5 ? .088 : kind == 1 ? .175 : .268, spin = uTime * uCalm * (kind == 1 ? -.05 : .035) + seed;
      R *= 1. - (kind == 1 ? .48 : .44) * lock * (1. - blank);
      // At rest the rings lie at a slant, each at its own; pointed at, the outer one turns to face us and holds.
      float lean = (kind == 1 ? 1.28 : 1.20) + .10 * sin(uTime * uCalm * .4 + seed * 9.), roll = (seed - .5) * .9 + (kind == 1 ? 1.2 : 0.);
      lean *= 1. - lock; roll *= 1. - lock;
      if (kind != 1) { spin = mix(spin, floor(spin * 4. + .5) / 4., lock); }
      float turn = (a.x + spin) * ${D0.toFixed(5)}; vec2 p = vec2(cos(turn), sin(turn) * cos(lean)) * R * a.y;
      float c = cos(roll), s = sin(roll);
      return home + vec3(c * p.x - s * p.y, s * p.x + c * p.y, sin(turn) * sin(lean) * R * a.y);
    }
    void main() {
      int i = int(aAt.z + .5), kind = int(aAt.w + .5); float age = uAge[i], blank = min(1., uBlank[i]), lock = uHover[i], seed = fract(float(i) * .618 + .13);
      vec3 p = place(aAt, uHome[i], blank, lock, seed), q = place(aTo, uHome[i], blank, lock, seed);
      gl_Position = hair(p, q, aSide, (kind == 2 || kind == 3 ? 2.4 : 5.) * uPixel);
      float away = gl_Position.w; vPx = uScale / away * (blank > .5 ? .088 : .268);
      float opening = age - ${us} - .16 * float(kind == 1);
      vTurn = aAt.x; vKind = aAt.w; vDrawn = smoothstep(0., .74, opening);
      vDot = fract(uTime * uCalm * (kind == 1 ? -.13 : .09) * (.8 + .4 * seed) + seed);
      vWarm = 1. - blank;
      float size = smoothstep(9., 26., vPx / uPixel);      // too small for ticks: only the ring
      vLight = smoothstep(0., .4, opening) * uDim * (1. - uGone) * mix(1.1, .60, smoothstep(8., 36., away));
      vLight *= mix(.62, .34, blank) * (1. + .9 * lock) * (kind == 1 ? .62 * (1. - blank) : 1.);
      if (kind == 2) vLight *= size * (1. - blank) * (.55 + .45 * lock);
      if (kind == 3) vLight *= lock * (1. - blank);
      if (uBlank[i] > 1.5) vLight = 0.;
    }`,`in float vLight, vTurn, vPx, vKind, vDot, vDrawn, vWarm; out vec4 color; ${th}
    void main() {
      vec3 cool = ${nh}, c = mix(cool, ${Qf}, .72 * vWarm);
      float drawn = vKind > 1.5 ? smoothstep(.0, .05, vDrawn * 1.05 - vTurn) : smoothstep(0., .01, vDrawn * 1.01 - vTurn), light = line(.72);
      if (vKind < 1.5) {
        float off = abs(fract(vTurn - vDot + .5) - .5) * 6.2832 * vPx / uPixel, x = vAcross / uPixel;
        float joined = smoothstep(.72, 1., vDrawn);
        light *= 1. + exp(-abs(vDrawn - vTurn) * 40.) * (1. - joined);
        light += 2.6 * exp(-(off * off + x * x) / 3.2) * joined;
      }
      color = vec4(mix(c, vec3(1.), .15) * light * vLight * drawn, 1.);
    }`,4)}function PS(s,e,t){let i=ih(Array.from({length:t},(f,d)=>({places:Array.from({length:73},(p,b)=>[0,0,0,0,b/72,d])}))),r=i.attributes.aSide.count,a=new Float32Array(r*4),o=new Float32Array(r*3),l=new Float32Array(r*2),c=i.attributes.aAt.array;for(let f=0;f<r;f++)l.set([c[f*6+4],c[f*6+5]],f*2);i.setAttribute("aAt",new ve(a,4)),i.setAttribute("aTo",new ve(o,3)),i.setAttribute("aWay",new ve(l,2));let h={...s,uDrawn:{value:Array.from({length:Math.max(1,t)},()=>0)}};return{mesh:sh(i,h,`
    in vec4 aAt; in vec3 aTo; in vec2 aWay; in float aSide; uniform float uDrawn[${Math.max(1,t)}], uGone; out float vLight, vAlong, vShow; ${eh}
    void main() { gl_Position = hair(aAt.xyz, aTo, aSide, 4. * uPixel); vAlong = aWay.x; vShow = uDrawn[int(aWay.y + .5)]; vLight = aAt.w * uDim * (1. - uGone); }`,`
    in float vLight, vAlong, vShow; uniform float uTime, uCalm; out vec4 color; ${th}
    void main() {
      float drawn = smoothstep(0., .02, vShow * 1.02 - vAlong), tip = exp(-abs(vShow - vAlong) * 60.) * step(vShow, .999);
      float run = fract(vAlong * .5 - uTime * uCalm * .045), spark = exp(-run * 60.) * smoothstep(0., .003, run);
      color = vec4(${nh} * line(.52) * vLight * drawn * (.17 + .9 * tip + .5 * spark), 1.);
    }`,3),uniforms:h,pairs:[],set(f){this.pairs=f,a.fill(0),f.forEach(({line:d},p)=>{let b=g=>{let m=g*(d.length-1),x=Math.min(d.length-2,Math.floor(m));return d[x].clone().lerp(d[x+1],m-x)};for(let g=0;g<73;g++){let m=g/72,x=b(m),v=g<72?b((g+1)/72):x.clone().multiplyScalar(2).sub(b(1-1/72));for(let y of[0,1]){let w=(p*73+g)*2+y;a.set([...x,1],w*4),o.set([...v],w*3)}}}),i.attributes.aAt.needsUpdate=i.attributes.aTo.needsUpdate=!0}}}function L0({lens:s,hero:e,contour:t,lights:n,count:i,events:r,reduced:a}){let o={...s,uWindow:{value:{x:1,y:1}},uCentre:e.uCentre,uYear:e.uYear,uSince:e.uSince,uStood:e.uStood,uLean:{value:{x:0,y:0}},uCalm:{value:a?.25:1},uGone:{value:0}},l=t.map(({points:d,long:p})=>({places:[...d,d[0]].map(([b,g],m)=>[b,g,m/d.length*p,p])})),c=RS(o,l),h=CS(o,n,i),u=r>1?PS(o,n,r-1):null,f=6;return{objects:[...c,h,...u?[u.mesh]:[]],uniforms:o,chart:u,resize(d,p){Object.assign(o.uWindow.value,{x:d,y:p})},update(d,p,b,g){let m=p<1.6;c[0].visible=m&&(p>=0||f>0),c[1].visible=m,h.visible=(p>0||f-- >0)&&o.uGone.value<1,g&&(o.uGone.value=Math.min(1,o.uGone.value+d*4.5)),u&&(u.mesh.visible=h.visible,u.uniforms.uDrawn.value=u.uniforms.uDrawn.value.map((x,v)=>Math.min(1,Math.max(0,(Math.min(b[u.pairs[v]?.from]??-9,b[u.pairs[v]?.to]??-9)-1.5)/(a?.01:1.1)))))}}}var IS=1.95,DS=.4,LS=38,FS=5,F0=1.9,kS=.3,NS=.12,ah=8;function N0(s,e,t,n){let i=[],r=new F,a=new F,o=new Float64Array(161).fill(1/0),l=new Float64Array(161).fill(-1/0),c=[],h=m=>Math.round(m*160);for(let m=0;m<=1200;m++){s.curve.getPointAt(m/1200,r),s.curve.getTangentAt(m/1200,a);let x=e.position.z-r.z,v=r.clone();x<2||(m%3===0&&(r.project(e),i.push({x:(r.x+1)/2,y:(1-r.y)/2,depth:x})),[-1,-.5,0,.5,1].forEach((y,w)=>{let A=new F(v.x-a.z*F0*y,y<0?.16:0,v.z+a.x*F0*y);if(e.position.z-A.z<1){c[w]=null;return}A.project(e);let M=(A.x+1)/2,_=(1-A.y)/2*n,S=c[w]??[M,_],P=Math.max(1,Math.ceil(Math.abs(M-S[0])*320));for(let E=0;E<=P;E++){let R=h(S[0]+(M-S[0])*E/P),I=S[1]+(_-S[1])*E/P;R>=0&&R<=160&&(o[R]=Math.min(o[R],I),l[R]=Math.max(l[R],I))}c[w]=[M,_]}))}let u=m=>{let x=new F(0,1-2*m,.5).unproject(e).sub(e.position);return x.y<0?(IS-DS)/-x.y*-x.z:1/0},f=(m,x)=>(r.set(m,x,s.horse.z).project(e),[(r.x+1)/2*t,(1-r.y)/2*n]),[d,p]=f(s.horse.x-1.85,2.6),[b,g]=f(s.horse.x+1.2,-.2);return{width:t,height:n,floor:t<600?n-100:n*.915,row:u,scale:n*e.projectionMatrix.elements[5]/2,horse:{left:d,top:p,right:b,bottom:g},at:m=>i.reduce((x,v)=>Math.abs(v.x-m)<Math.abs(x.x-m)?v:x),edges(m,x){let v=1/0,y=-1/0;for(let w=Math.max(0,Math.floor(m/t*160));w<=Math.min(160,Math.ceil(x/t*160));w++)v=Math.min(v,o[w]),y=Math.max(y,l[w]);return[v,y]}}}var U0=12;function US(s,e,t=0,n=6){let i=Math.min(1,13/Math.max(1,t)),r=s<600?n>6?13:Math.min(16,13.4+20/e):Math.max(14,Math.min(n>6?21:25,11.2+100/e)*(.5*s/100+8.9)/16.1);return Math.max(U0,r*i)}var ed=(s,e,t)=>({left:s-t,right:s+t,top:e-t,bottom:e+t});function fo(s,e){let t=s.x*e.width,n=s.y*e.height;if(!s.size)return[ed(t,n,Math.max(9,NS*e.scale/s.depth))];let i=s.characters*s.size*1.05+4,r=t-i/2+(s.shift??0);return[ed(t,n,kS*e.scale/s.depth),{left:r,right:r+i,top:n+s.drop,bottom:n+s.drop+2.9*s.size}]}var OS=[[0,.475,.275],[0,.64,.115],[1,.66,.75],[0,.725,.285],[1,.88,.6],[0,.838,.135]],BS=[[0,.28,.275],[0,.72,.16],[1,.72,.715],[0,.28,.05],[1,.5,.835],[0,.72,.385]],zS=[[0,.525,.219,1.12],[0,.367,.047,.71],[1,.872,.609],[0,.591,.378,1.16],[1,.875,.777],[0,.907,.182,.72],[0,.731,.216,.83],[1,.632,.759],[0,.653,.052,1.11],[0,.127,.126,1.11]],HS=[[0,.253,.33,.8],[0,.727,.214,.8],[1,.735,.685],[0,.274,.127,.6],[1,.285,.809],[0,.251,.225,.5],[0,.271,.032,.9],[1,.748,.775],[0,.731,.105,1],[0,.706,.314,.6]];function O0([s,e,t,n=1],i){let r=s?i.row(t):i.at(e).depth*n;return{below:s,x:e,y:t,depth:Math.min(LS,Math.max(i.width<600?8:FS,r))}}var oh=(s,e,t)=>Math.min(s.right-e.left,e.right-s.left,s.bottom-e.top,e.bottom-s.top)+t;function B0(s,e,t){let{width:n,height:i}=t,r={left:n-200,right:n,top:0,bottom:72},a=0;for(let o of e){let[l,c]=t.edges(o.left,o.right);a+=Math.max(0,s.below?c+ah-o.top:o.bottom+ah-l),a+=Math.max(0,6-o.left)+Math.max(0,o.right-n+6)+Math.max(0,4-o.top)+Math.max(0,o.bottom-t.floor),a+=Math.max(0,oh(o,t.horse,ah))+Math.max(0,oh(o,r,0))}return a}var k0=({left:s,right:e,top:t,bottom:n})=>{let i=(e-s)*.2;return ed((s+e)/2,(t+n)/2,i)};function z0(s,e,t,n=2){let i=0;return s.forEach((r,a)=>e.forEach((o,l)=>{t&&a&&l||(i+=Math.max(0,t&&a!==l?oh(a?r:k0(r),l?o:k0(o),n):oh(r,o,n)))})),i}function H0(s,e){let t=s.length,n=e.width/e.height>=1.2,i=(t>6?n?zS:HS:n?OS:BS).slice(0,t),r,a=Math.min(e.width,e.height)>=600?[1,1,1,.92,.92,.84,.84]:t>6?[1,1]:[1,1,.9];for(let[o,l,c]of[...a.map((h,u)=>[u,h,!1]),...[0,1,2,3,4].map(h=>[h,1,!0])]){let h=(g,m)=>{let x=O0(g,e);x.characters=s[m],x.size=US(e.width,x.depth,s[m],t)*l,x.size=Math.max(U0,x.size),x.alone=c;let v=x.characters*x.size*.525+9,y=x.x*e.width;return c&&(x.shift=Math.max(0,v-y)+Math.min(0,e.width-v-y)),x.drop=Math.max(20,.15*e.scale/x.depth),{slot:g,point:x,rects:fo(x,e)}},u=(g,m,x)=>{let v=B0(g.point,g.rects,e),y=0;return x.forEach((w,A)=>{A!==m&&(v+=z0(g.rects,w.rects,c),Math.abs(m-A)===1&&(y+=80*Math.max(0,1.22-Math.max(g.point.depth/w.point.depth,w.point.depth/g.point.depth))))}),[v,y+30*Math.hypot(g.slot[1]-i[m][1],g.slot[2]-i[m][2])]},f=i.map(h),d=Rt(31+t+100*o),p=()=>f.reduce((g,m,x)=>g+u(m,x,f)[0],0),b=0;for(let g=0;g<9e3&&b<400;g++){let m=Math.floor(d()*t),[x,v]=u(f[m],m,f);if(!x&&v<8){b++;continue}let y=d()<.1?.5:.09,[w,A,M,_=1]=f[m].slot,S=x&&d()<.06,P=S?1-w:w,E=h([P,Math.min(.98,Math.max(.02,A+(d()-.5)*y)),Math.min(.9,Math.max(.01,(S?P?.75:.25:M)+(d()-.5)*y)),P?1:Math.min(1.25,Math.max(.4,_+(d()-.5)*.3))],m),[R,I]=u(E,m,f),D=14*Math.max(0,1-g/6e3);R+I<x+v+D*d()*d()&&(f[m]=E,b=0)}if(r=f.map(g=>g.point),!p())break}return r}function G0(s,e){let{width:t,height:n}=e,i=s.map(f=>fo(f,e)),r={left:t-200,right:t,top:0,bottom:72},a=(f,d,{left:p,right:b,top:g,bottom:m})=>Math.hypot(Math.max(p-f,0,f-b),Math.max(g-d,0,d-m)),o=(f,d)=>{let[p,b]=e.edges(f-10,f+10);return p>b?1/0:Math.max(p-d,d-b,0)},l=(f,d,p,b)=>{let g=(m,x,v)=>(x.x-m.x)*(v.y-m.y)-(x.y-m.y)*(v.x-m.x);return g(f,d,p)*g(f,d,b)<0&&g(p,b,f)*g(p,b,d)<0},c=(f,d)=>f.some((p,b)=>b&&d.some((g,m)=>m&&l(f[b-1],p,d[m-1],g))),h=[],u=f=>(i[f][0].right-i[f][0].left)/2+5;return s.forEach((f,d)=>{let p=s.findIndex((y,w)=>w>d&&s[w].below===s[d].below);if(p<0)return;let b=s[p],g=f.x*t,m=f.y*n,x=b.x*t,v=b.y*n;for(let y of[.12,-.12,.2,-.2,.3,-.3,.05,-.05,.4,-.4]){let w=(g+x)/2-(v-m)*y*2,A=(m+v)/2+(x-g)*y*2,M=[],_=!0;for(let S=0;S<=160&&_;S++){let P=S/160,E=g*(1-P)**2+2*w*P*(1-P)+x*P*P,R=m*(1-P)**2+2*A*P*(1-P)+v*P*P;Math.hypot(E-g,R-m)<u(d)||Math.hypot(E-x,R-v)<u(p)||(_=Math.min(...i.map(([,I])=>a(E,R,I)),...i.map(([I],D)=>D===d||D===p?1/0:a(E,R,I)),a(E,R,e.horse),a(E,R,r),E,R,t-E,e.floor-R,o(E,R))>=ah,M.push({x:E/t,y:R/n,depth:1/((1-P)/f.depth+P/b.depth)}))}if(!(!_||M.length<12||h.some(S=>c(M,S.line)))){h.push({from:d,to:p,line:M});return}}}),h}function V0(s,e,t){let n=Rt(2027),i=[],r=e.map(l=>fo(l,t)),{width:a,height:o}=t;for(let l=0;l<s;l++){let c,h=-1/0;for(let u=0;u<160;u++){let f=l%3===1,d=.03+.94*n(),p=O0([f,d,f?.5+.4*n():.03+.5*n(),.72+.5*n()],t),b=fo(p,t),g=B0(p,b,t)+r.reduce((v,y)=>v+z0(b,y),0),m=Math.min(...e.map(v=>Math.hypot((v.x-d)*a*.6,(v.y+.03-p.y)*o)),...i.map(v=>Math.hypot((v.x-d)*a,(v.y-p.y)*o)),a),x=g?-1e4-g:m;x>h&&(c=p,h=x)}h<=-1e4&&(c.hidden=!0),i.push(c),r.push(fo(c,t))}return i}var W0=s=>Math.min(1,Math.max(0,s)),nt=(s,e,t)=>{let n=W0((t-s)/(e-s));return n*n*(3-2*n)};var ft={gather:4.4,end:5.4,ask:5.9,turn:7.3,line:8.5,warm:8.9,gold:10.4,hush:8.1,leave:12.3,dark:13.6,act3:14.3},td=(s,e)=>e-.15-s*.16;function q0(s){let e=nt(3.8,6,s);return{close:e,roll:nt(3.15,6-.15,s),travel:s+1.55*e,helix:1-nt(3.1,6-.2,s)}}var X0=2.2*37/(6.75-1.6);function lh(s){let e=W0(s/6.75);return{along:e*e*(1-(X0*6.75/37-2)*(1-e)),pace:1+.85*nt(0,2.6,s)+.3*nt(6.75,9.35,s),treadmill:1-nt(1.6,6.75-1.2,s)}}var GS=5.2,VS=-1.05;function po(s,e=!1){let t=Math.max(0,s-6.75);return X0*t+(e?VS:GS/2.4)*t**(e?2:2.4)}var nd=(s,e)=>s<6.75?0:(po(s+.01,e)-po(s,e))/.01,j0=1.5,K0=(s,e)=>e*(1-nt(0,j0,s))**2,Y0=s=>s*j0*13/35;var _n=3.4,$0=3.5,mo=5.2,qS=2.6,ci=[4.4,17,1.5,12.5],Ut=s=>s.toFixed(3);function ch(s,e,t,n,i){let[r,a,o,l]=ci,c=Math.max(0,s);return n.set(-t.z,0,t.x).multiplyScalar(r*(1-Math.cos(c/a))).addScaledVector(t,s).add(e),n.y+=o*(1-Math.cos(c/l)),i.set(-t.z,0,t.x).multiplyScalar(r/a*Math.sin(c/a)).add(t),i.y+=o/l*Math.sin(c/l),i.normalize()}var XS=`
  uniform vec3 uMouth, uWay; uniform float uEnd;
  // Middle of the tube and the two directions across it.
  vec3 tubeAt(float d, out vec3 side, out vec3 up) {
    float x = max(d, 0.);
    side = vec3(-uWay.z, 0., uWay.x); up = vec3(0., 1., 0.);
    vec3 middle = uMouth + uWay * d + side * ${Ut(ci[0])} * (1. - cos(x / ${Ut(ci[1])})) + up * ${Ut(ci[2])} * (1. - cos(x / ${Ut(ci[3])}));
    side = normalize(side - uWay * ${Ut(ci[0]/ci[1])} * sin(x / ${Ut(ci[1])}));
    up = normalize(up - uWay * ${Ut(ci[2]/ci[3])} * sin(x / ${Ut(ci[3])}));
    return middle;
  }
  // At its far end the tube opens into the light.
  float open(float d) { float e = smoothstep(uEnd - 10., uEnd + 8., d); return e * e * 5.; }
  const float TWIST = .19;                 // radians per metre: how the ribbons wind
  // Linear colours before bloom. Keep blue out of the body of the gold and save it for glints.
  vec3 gild(float tone) {
    vec3 metal = mix(vec3(.94, .205, .003), vec3(1., .555, .012), smoothstep(0., .6, tone));
    metal = mix(metal, vec3(1., .72, .16), smoothstep(.6, .89, tone));
    return mix(metal, vec3(1., .91, .61), smoothstep(.89, 1., tone));
  }
`,Hs=`
  ${XS}
  uniform float uSpin, uCalm, uRim, uHelix;
  uniform vec3 uPitch;
  const float JOIN = ${Ut(.94)};
  // The first second accelerates from 7 to 39 metres per second along the
  // surface. Compress this distance along the axis to wind several turns.
  float front(float age) {
    float t = max(0., age - JOIN);
    return t * (7. + 16. * min(t, 1.)) + 16. * max(0., t - 1.);
  }
  float run(float w) { return .56 * w + 7. * (1. - exp(-.28 * w)); }
  vec3 coilAxis() {
    return normalize(uWay + vec3(-uWay.z, 0., uWay.x) * uPitch.x + vec3(0., uPitch.y, 0.));
  }
  float spread(float arm) {
    return .67 * (arm - 2.) + .27 * sin(arm * 2.1 + uSpin * .8);
  }
  float reachOf(float arm, float s) {
    float band = .83 * sin(arm * 2.57 + .21 * s + .5 * uSpin);
    return (3.2 + 3.1 * exp(-s * .075) + band * exp(-s * .045)) * uPitch.z;
  }
  vec3 coilAt(float s, float arm, float stray, float lift, float settle,
              float wallDepth, float radius, float angle) {
    // Less distance per revolution deeper in the funnel.
    float z = .46 * s + 13.5 * (1. - exp(-s * .052)) - 9.;
    vec3 axis = coilAxis();
    vec3 side = normalize(cross(axis, vec3(0., 1., 0.))), up = cross(side, axis);
    vec3 middle = uMouth + z * axis;
    vec3 endSide, endUp, end = tubeAt(wallDepth, endSide, endUp);
    middle = mix(middle, end, settle);
    side = normalize(mix(side, endSide, settle));
    up = normalize(mix(up, endUp, settle));
    // Enter on the outside flank, keeping the opening clear even for the
    // last lights. Fan out along the first turn as the streams pick up speed.
    float enter = mix(2.17, 3.42, smoothstep(.25, .5, uPitch.y));
    float fan = smoothstep(0., 10., s);
    float a = enter + mix(.41, 1., fan) * spread(arm) + (.54 + .0035 * s) * s
      + (.16 + .48 * fan) * (uSpin - 1.65) + stray * .22;
    float r = reachOf(arm, s);
    a = mix(a, angle + 6.2832, settle);
    r = mix(r, radius, settle);
    return middle + (side * cos(a) + up * sin(a)) * r * lift;
  }
  vec3 orbit(vec3 from, float arm, float age, float offset, float lift) {
    float pull = smoothstep(0., JOIN, age);
    float s = run(front(age));
    float turn = (age - JOIN) * (1.3 + .15 * arm);
    vec3 tip = coilAt(s, arm, offset + min(0., turn) / .22, lift, 0., 0., 0., 0.);
    vec3 p = mix(from, tip, pull);
    // The tangent at the moving tip separates the incoming stream from the
    // opening. Follow that tangent at the grain's own depth, even from the side.
    if (uRim > 0. && pull < 1.) {
      vec3 axis = coilAxis(), centreAtRim = uMouth - 9. * axis;
      vec3 radial = normalize(tip - centreAtRim);
      vec3 ray = centreAtRim - cameraPosition;
      float depth = dot(p - cameraPosition, axis) / max(1., dot(ray, axis));
      vec3 centre = cameraPosition + ray * depth;
      float gap = (reachOf(arm, 0.) + 3. * (1. - pull)) * depth - dot(p - centre, radial);
      p += radial * max(0., gap) * uRim * smoothstep(0., .45, age);
    }
    return p;
  }
`,J0=`
  ${Hs}
  uniform float uEye, uFlow;
  vec3 wall(float w, float at, float lift, out float d, out float rim) {
    float t = clamp(w / ${Ut(mo)}, 0., 1.);
    rim = (1. - t) * (1. - t);
    d = ${Ut(qS)} * t * t + max(0., w - ${Ut(mo)});
    float r = ${Ut(_n)} + ${Ut($0)} * rim;
    float a = at - 2.6 * log(r / ${Ut(_n)}) + TWIST * d + uSpin;
    vec3 side, up, middle = tubeAt(d, side, up);
    r = (r + open(d)) * lift;
    return middle + (side * cos(a) + up * sin(a)) * r;
  }
  // Each ribbon carries its own stream of particles. A broad highlight runs back towards the mouth.
  float flow(float place) {
    return uFlow * (.48 + 1.06 * fract(.38 * floor(place * 5.) + .12));
  }
  float shimmer(float w, float place) {
    float phase = .21 * w + .35 * flow(place) + floor(place * 5.) * 2.4 + fract(place * 5.) * .84;
    return pow(.5 + .5 * cos(phase), 5.);
  }
  // Five ribbons, woven from threads, with dark between them.
  float ribbon(float place, float thread, float w, float rim) {
    float arm = floor(place * 5.), stray = fract(place * 5.) - .5;
    float width = .53 + .58 * fract(.60 * arm + .22) + .11 * sin(.32 * w + 2. * arm);
    if (thread < .72) stray = (floor((stray + .5) * 7.) + .5) / 7. - .5 + (thread / .72 - .5) * .019 + .028 * sin(w * .45 + stray * 40.);
    return arm / 5. * 6.2832 + stray * (.42 + 1.12 * abs(stray)) * width * mix(.94, 1.83, sqrt(rim));
  }
  vec3 paint(float w, float place) {
    float arm = floor(place * 5.), lane = floor(fract(place * 5.) * 7.);
    // Colour stays with each woven thread, with a little variation over the length of the tube.
    float tone = fract(.34 + lane * .39 + arm * .57);
    return gild(.04 + .91 * tone + .09 * sin(w * .28 + arm * 2. + lane));
  }
`;function Z0(s,e,t,n){let i=Rt(505),r=new We;r.setAttribute("position",new ve(new Float32Array(s*3),3)),r.setAttribute("aSeed",new ve(Float32Array.from({length:s*4},i),4)),r.setAttribute("aKind",new ve(Float32Array.from({length:s},i),1));let a={...e,...t,uSources:{value:n},uTravel:{value:0},uClose:{value:0},uFlow:{value:0},uEye:{value:-40},uSpeed:{value:0},uAspect:{value:1},uGlow:{value:0},uGlowAt:{value:new F},uSwell:{value:1}},o={glslVersion:"300 es",uniforms:a,blending:ut,transparent:!0,depthWrite:!1},l=new ht(r,new ze({...o,vertexShader:`
      in vec4 aSeed; in float aKind; uniform float uTime, uDim; out vec3 vColor;
      uniform vec4 uSources[${n.length}]; uniform float uTravel, uClose;
      ${vn}${J0}
      void main() {
        // The mouth, the walls around us, the walls further on, and loose dust: each a stretch that moves along with
        // the camera while its particles stay where they are in the tube.
        bool lip = aKind < .30, near = aKind < .66, dust = aKind > .88;
        float span = lip ? 8. : near ? 25. : dust ? 40. : 62.;
        float start = lip ? 0. : max(0., uEye - 3.);
        float inside = mod(aSeed.x * span + flow(aSeed.y) - start, span), w = start + inside, more = fract(aSeed.w * 71.3);
        float light = smoothstep(0., .10 * span, inside) * smoothstep(span, span * .70, inside);
        if (!lip && start < .01) light = smoothstep(0., 1.2, inside) * smoothstep(span, span * .70, inside);
        // Each grain leaves one of the lights assigned to its ribbon. At first it trails
        // that light, then travels around the lip and down the wall to its own depth.
        float lane = floor(aSeed.y * 5.), age = 10., flying = 0., lag = 0.;
        vec4 source;
        if (uClose < 1.) {
          source = uSources[int(lane) + 5 * int(fract(aSeed.z * 91.7) * ${Ut(n.length/5)})];
          lag = fract(aSeed.w * 43.7) * 1.15 * (1. - uClose);
          age = uTravel - source.w - lag;
          if (age <= 0.) { gl_Position = vec4(2.,2.,2.,1.); gl_PointSize = 1.; vColor = vec3(0.); return; }
          float reach = front(age);
          flying = smoothstep(-1., 0., w - reach);
          w = min(w, reach);
        }
        float t = clamp(w / ${Ut(mo)}, 0., 1.), rim = (1. - t) * (1. - t), d;
        bool arm = aSeed.w < .86 && !dust;
        float at = arm ? ribbon(aSeed.y, aSeed.z, w, rim) : aSeed.y * 6.2832;
        float lift = 1. + (more - .5) * mix(.07, .12, rim);
        if (dust) lift = mix(.24 + 1.52 * sqrt(more), .85 + .46 * more, uHelix);
        // Keep the advancing tips narrow as each new coil is wound. Only the
        // particles deposited behind them fan out into the full width of the wall.
        float coil = flying * smoothstep(1., 5., w);
        float gather = smoothstep(JOIN, JOIN + .62, age) * (1. - .86 * coil);
        at = mix(lane * 1.25664 - lag * mix(.95, .35, uCalm), at, gather);
        lift = mix(1., lift, gather);
        vec3 p = wall(w, at, lift, d, rim);
        float s = run(w);
        if (age < JOIN) {
          p = orbit(source.xyz, lane, age, at - lane * 1.25664, lift);
          p += (aSeed.zxw - .5) * (.028 + .49 * pow(more, 5.)) * smoothstep(0., .5, age) * (1. - smoothstep(.7, JOIN, age));
        } else if (uHelix > 0.) {
          float radius = ${Ut(_n)} + ${Ut($0)} * rim;
          float angle = at - 2.6 * log(radius / ${Ut(_n)}) + TWIST * d + uSpin;
          float thread = at - lane * 1.25664;
          if (dust || !arm) thread += 9. * (aSeed.z - .5) * gather;
          float fine = arm ? mix(lift, 1., .58 * uHelix) : lift;
          fine += uHelix * gather * (more - .5) * (.013 + .23 * pow(aSeed.z, 5.));
          p = coilAt(s, lane, thread, fine, 1. - uHelix, d, radius + open(d), angle);
        }
        float spark = step(.984, fract(aSeed.w * 317.7));
        light *= arm ? (aSeed.z < .72 ? .84 : .33) : dust ? .41 : .12;
        if (arm) light *= .81 + .76 * shimmer(w, aSeed.y);
        light *= .72 + .28 * sin(uTime * 1.7 + aSeed.z * 60.) + spark * 1.9;
        light *= smoothstep(uEnd + 14., uEnd - 8., d);
        vec4 view = viewMatrix * vec4(p, 1.);
        // From outside the throat is dark and deep; inside, distance alone dims the walls.
        light *= mix(mix(1., .34, smoothstep(.5, 9., d)), exp(min(0., view.z + 5.) * .030), smoothstep(-9., 2., uEye));
        float tail = smoothstep(0., .18, age) * (.06 + .94 * smoothstep(.1, 1.6, age));
        tail *= mix(1., smoothstep(.74, 1.04, age), uRim);
        float head = 1. - smoothstep(.02, .19, lag);
        light *= mix(1., tail * (.25 + 1.1 * smoothstep(1.1, 0., lag) + head * 3.) * (.34 + 1.9 * step(.88, more)), flying);
        float depth = smoothstep(3., 11., w) * (1. - uClose);
        light *= 1. + depth * (1.6 + 3.5 * coil) * (1. - uHelix);
        float nearTurn = uHelix * smoothstep(15., 0., s) * smoothstep(.45, JOIN, age);
        float laying = smoothstep(.79, 1.38, age);
        float intensity = .67 + 1.95 * smoothstep(12., 21., s);
        float fade = .18 + .82 * smoothstep(0., 7., s + 2.5 * sin(lane * 2.5 + uSpin));
        light *= mix(1., intensity * fade * (arm ? 1. : 7.8), uHelix * laying);
        if (dust) light *= .6 + .4 * uClose;
        gl_Position = projectionMatrix * view;
        // The lens softens a few larger grains close to us. Keep the rest fine and unobtrusive.
        float grain = dust ? .013 + .021 * pow(aSeed.z, 12.) : .019;
        gl_PointSize = lens(view, grain + .026 * spark + nearTurn * .011, light);
        vec3 tint = mix(vec3(1., .82, .55), paint(w, aSeed.y), smoothstep(.85, 2.35, age));
        tint = mix(tint, gild(.8), .45 * coil);
        tint = mix(tint, gild(.17 + .15 * lane + .12 * sin(s + uSpin)), .68 * laying * uHelix);
        vColor = mix(tint, gild(.99), spark) * light * 1.85 * uDim;
      }`,fragmentShader:`in vec3 vColor; out vec4 color; ${Yn} void main() { color = vec4(vColor * disc(), 1.); }`})),c=new Ps,h=Math.round(s/14);c.setAttribute("position",new ve(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),c.setIndex([0,1,2,0,2,3]),c.setAttribute("aSeed",new Gn(Float32Array.from({length:h*4},i),4)),c.instanceCount=h;let u=new Ye(c,new ze({...o,side:2,vertexShader:`
      in vec4 aSeed; uniform float uDim, uSpeed, uAspect; out vec3 vColor; out vec2 vAt;
      ${vn}${J0}
      void main() {
        float span = 34., start = max(0., uEye - 1.), inside = mod(aSeed.x * span + flow(aSeed.y) - start, span), w = start + inside;
        float long_ = uSpeed * (.012 + .034 * aSeed.w * aSeed.w), d, rim, e;
        float at = ribbon(aSeed.y, aSeed.z, w, 0.), lift = 1. - .10 * fract(aSeed.w * 91.7);
        vec3 head = wall(w, at, lift, d, rim), tail = wall(w + long_, at, lift, e, rim);
        vec4 near = viewMatrix * vec4(head, 1.), far = viewMatrix * vec4(tail, 1.);
        float cut = clamp((-.6 - near.z) / min(-1e-4, far.z - near.z), 0., 1.);      // never through the lens
        near = mix(near, far, near.z > -.6 ? cut : 0.);
        vec4 a = projectionMatrix * near, b = projectionMatrix * far, here = position.x < 0. ? a : b;
        vec2 way = (a.xy / a.w - b.xy / b.w) * vec2(uAspect, 1.);
        way = length(way) > 1e-5 ? normalize(way) : vec2(1., 0.);
        float depth = max(.6, -(position.x < 0. ? near.z : far.z)), sharp = .015 * uScale / depth, wide = clamp(sharp, 1.3 * uPixel, 6. * uPixel);
        here.xy += vec2(-way.y / uAspect, way.x) * position.y * wide / uScale * projectionMatrix[1][1] * here.w;
        gl_Position = far.z > -.6 ? vec4(2., 2., 2., 1.) : here;
        float light = min(1., sharp / wide) * smoothstep(0., 3., inside) * smoothstep(span, span - 12., inside) * smoothstep(.7, 2.6, depth);
        light *= smoothstep(3., 24., uSpeed) * (.30 + 1.1 * pow(aSeed.w, 4.)) * smoothstep(uEnd + 8., uEnd - 10., d) * smoothstep(${Ut(mo)}, ${Ut(mo+4)}, w) * exp(-depth * .035);
        vColor = paint(w, aSeed.y) * light * (.89 + .98 * shimmer(w, aSeed.y)) * uDim;
        vAt = position.xy;
      }`,fragmentShader:`in vec3 vColor; in vec2 vAt; out vec4 color;
      void main() { color = vec4(vColor * exp(-vAt.y * vAt.y * 3.) * (1. - vAt.x * vAt.x), 1.); }`})),f=new We;f.setAttribute("position",new ve(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),f.setIndex([0,1,2,0,2,3]);let p=[new Ye(f,new ze({...o,side:2,vertexShader:`out vec2 vAt; uniform float uSwell; uniform vec3 uGlowAt;
      void main() { vec4 view = viewMatrix * vec4(uGlowAt, 1.); vAt = position.xy; view.xy += position.xy * 11. * uSwell; gl_Position = projectionMatrix * view; }`,fragmentShader:`in vec2 vAt; out vec4 color; uniform float uGlow, uDim;
      void main() {
        float rr = dot(vAt, vAt), r = sqrt(rr);
        vec2 p = abs(vAt);
        float rays = exp(-p.y * 145. - p.x * 6.) + .7 * exp(-p.x * 165. - p.y * 8.)
          + .48 * exp(-abs(p.x - p.y) * 91. - r * 9.);
        vec3 core = vec3(1., .95, .81) * (2.8 * exp(-rr * 390.) + .91 * rays);
        vec3 fringe = vec3(1., .65, .11) * (.68 * exp(-rr * 83.) + .23 * exp(-r * 8.));
        vec3 halo = vec3(.022, .037, .085) * exp(-rr * 8.);
        color = vec4((core + fringe + halo) * (1. - smoothstep(.62, 1., r)) * uGlow * uDim, 1.);
      }`})),l,u];for(let b of p)b.frustumCulled=!1,b.renderOrder=2,b.visible=!1;return{objects:p,uniforms:a,thin(b){r.setDrawRange(0,Math.floor(s*b)),c.instanceCount=Math.floor(h*b)}}}var id=150;function Q0(s,e,t){let n=s.length*id,i=Rt(612),r=Float32Array.from({length:n*4},i),a=new Float32Array(n*2);for(let u=0;u<n;u++)a.set([Math.floor(u/id),u%id],u*2);let o=new We;o.setAttribute("position",new ve(new Float32Array(n*3),3)),o.setAttribute("aSeed",new ve(r,4)),o.setAttribute("aWhich",new ve(a,2));let l=s.map(()=>new F),c={...e,...t,uLeft:{value:s.map(()=>-1)},uHome:{value:l.map(u=>u.clone())},uAge:{value:s.map(()=>-1)},uHover:{value:s.map(()=>0)},uBlank:{value:s.map(u=>u.blank?1:0)}},h=new ht(o,new ze({glslVersion:"300 es",uniforms:c,blending:ut,transparent:!0,depthWrite:!1,vertexShader:`
      #define N ${s.length}
      in vec4 aSeed; in vec2 aWhich;
      uniform vec3 uHome[N];
      uniform float uAge[N], uHover[N], uBlank[N], uLeft[N], uTime;
      out vec3 vColor; out float vCore;
      ${vn}${Hs}
      float gone(int i, float late) { return clamp((uLeft[i] - late) / ${1.9}, 0., 1.); }
      vec3 leave(int i, vec3 p, float late) {
        float age = uLeft[i] - late;
        return age > 0. ? orbit(p, mod(float(i), 5.), age, -late * mix(.95, .35, uCalm), 1.) : p;
      }
      void main() {
        int i = int(aWhich.x);
        float age = uAge[i], blank = min(1., uBlank[i]), light = 0., world = .01;
        float lit = smoothstep(0., ${us}, age), hover = uHover[i], breathe = .92 + .08 * sin(uTime * 1.1 + float(i) * 1.7);
        vec3 p = leave(i, uHome[i], 0.), color = mix(vec3(1., .74, .44), vec3(.58, .74, 1.), blank);
        vCore = 0.;
        if (aWhich.y < .5) {               // the light itself
          vCore = 1.;
          // Ease up to one soft crest, then settle into the ordinary breathing rhythm.
          float glow = lit * (1. - smoothstep(${us}, 1.35, age)) * (1. - uCalm);
          world = mix(.92, .24, blank) * (.38 + .62 * lit + .05 * glow) * (1. + .25 * hover) * breathe;
          light = (lit * lit + .14 * glow) * mix(1., .55, blank) * smoothstep(1., .8, gone(i, 0.));
        } else if (aSeed.w < .45) {        // reserved for the flight into the vortex
          if (uLeft[i] <= 0.) { gl_Position = vec4(2., 2., 2., 1.); return; }
          float behind = .5 * aSeed.x;
          p = leave(i, uHome[i], behind) + (aSeed.yzx - .5) * .5 * aSeed.x;
          light = 1.1 * (1. - aSeed.x) * smoothstep(0., .1, gone(i, behind)) * smoothstep(1., .85, gone(i, behind));
          world = .022;
        } else {                           // a thin shell of dust that stays
          float a = aSeed.x * 6.2832 + uTime * (.12 + .25 * aSeed.z), h = (aSeed.y - .5) * 2.;
          float r = mix(.135, .042, blank) * (1. + 1.1 * aSeed.z * aSeed.z) * (1. + .5 * hover);
          p += r * vec3(cos(a) * sqrt(1. - h * h), h, sin(a) * sqrt(1. - h * h));
          light = lit * lit * (.45 + .4 * hover) * (.6 + .4 * sin(uTime * 2. + aSeed.z * 50.));
          world = mix(.0105, .005, blank);
          light *= smoothstep(1., .8, gone(i, 0.));
        }
        if (uLeft[i] > 0.) {
          color = mix(color, gild(.87), smoothstep(.25, 1.75, uLeft[i]));
          if (vCore > .5) {
            float fly = smoothstep(0., .85, uLeft[i]);
            world = mix(world, mix(1.65, 1.05, blank), fly);
            light *= 1. + 1.8 * fly;
          } else if (aSeed.w < .45) {
            light *= mix(1., smoothstep(.68, 1.32, uLeft[i] - .5 * aSeed.x), uRim);
          }
        }
        if (uBlank[i] > 1.5) light = 0.;   // no room for it in this window
        vec4 view = viewMatrix * vec4(p, 1.);
        gl_Position = projectionMatrix * view;
        // The core keeps its shape; only its dust follows the lens.
        if (vCore > .5) gl_PointSize = clamp(world * uScale / -view.z, 9. * uPixel, 260. * uPixel);
        else gl_PointSize = lens(view, world, light);
        vColor = color * light * mix(1.15, .62, smoothstep(8., 36., -view.z));
      }`,fragmentShader:`in vec3 vColor; in float vCore; out vec4 color; ${Yn}
      void main() {
        if (vCore < .5) { color = vec4(vColor * disc() * 1.6, 1.); return; }
        float r = length(gl_PointCoord - .5) * 2.;
        float heart = exp(-r * r * 210.) * 5., body = exp(-r * r * 58.) * .55, halo = exp(-r * 5.6) * .075;
        color = vec4((mix(vColor, vec3(1.) * max(vColor.r, vColor.b), .55) * heart + vColor * (body + halo)) * smoothstep(1., .55, r), 1.);
      }`}));return h.frustumCulled=!1,h.renderOrder=4,{objects:[h],uniforms:c,homes:l}}var jS=[{name:"high",hero:66e3,road:19e4,pixels:39e5},{name:"medium",hero:42e3,road:9e4,pixels:22e5},{name:"low",hero:24e3,road:34e3,pixels:12e5}];function eg({mobile:s,cores:e=8,memory:t=8}){return s?e>=8?1:2:e>=8&&t>=8?0:1}var tg=s=>jS[s],hh=class{constructor(){this.scale=1,this.reset()}reset(){this.sum=this.frames=0}frame(e){if(e>250)return this.reset();if(this.sum+=e,this.frames++,this.sum<2e3)return!1;let t=this.sum/this.frames;return this.reset(),t<19||this.scale<=.3?!1:(this.scale=Math.max(.3,this.scale*.8),!0)}};var Ei=(...s)=>new F(...s),KS={horse:Ei(-2.1,0,-.95),turn:5*Math.PI/180,points:[Ei(-7.4,0,4.6),Ei(-4.8,0,1.8),Ei(-2.6,0,-.4),Ei(-1.1,0,-2.2),Ei(1.1,0,-5.6),Ei(4.5,0,-12),Ei(10.9,0,-25.2),Ei(21.4,0,-47.3),Ei(28,0,-61.2)]};function ng(){let s=KS,e=new Tr(s.points,!1,"centripetal");e.arcLengthDivisions=1200;let t=e.getLength(),n=0,i=1/0;for(let r=0;r<=1200;r++){let a=e.getPointAt(r/1200).distanceTo(s.horse);a<i&&(i=a,n=r/1200)}return{...s,curve:e,length:t,at:n,tangent:e.getTangentAt(n).setY(0).normalize()}}var YS=`
  in vec4 aSeed;
  in float aKind;
  uniform highp sampler2D uPath;
  uniform float uTime, uLength, uTravel, uGrow, uHorse, uDim, uPace, uSinkAt, uPull, uArrow, uArrowAt, uArrowLong, uArrowGap, uArrowOver, uFar;
  uniform float uArrowLeft, uArrowArm; uniform vec3 uArrowHome;
  uniform vec4 uHoof[4], uBody; uniform float uDeep;      // where the hooves are and how near to the ground; the middle of the horse and its direction
  out vec3 vColor;
  ${vn}${Xr}${Hs}
  float hash(float x) { return fract(sin(x * 78.233) * 43758.5453); }
  void main() {
    // Half of the particles only travel the stretch close to us, where the eye sees detail.
    bool closeUp = aSeed.w < .55;
    float span = closeUp ? 17. : uLength;
    float start = closeUp ? clamp(uHorse * uLength - 8. + 3. * uFar, 0., uLength - span + 200. * uFar) : 0.;
    // The ground runs against the horse, which always heads from left to right.
    float inside = mod(aSeed.x * span - uTravel - start, span);
    float s = start + inside;
    float m = s + uTravel;                       // fixed to the moving ground
    float edge = closeUp ? smoothstep(0., 3., inside) * smoothstep(span, span - 5., inside) : 1.;
    edge *= smoothstep(0., 1.2, s) * (closeUp && uFar > 0. ? 1. : smoothstep(uLength, uLength - 16., s));

    float d = s - uSinkAt, roll = uPull * smoothstep(-13., 7., d);
    float lane, lift, light, world, hue;
    if (aKind < .5) {
      // Woven strands: neighbouring lines of light that cross and part again.
      float strand = floor(aSeed.y * 30.);
      float r = (strand + .5) / 15. - 1.;
      float family = mod(strand, 3.);
      lane = r * 1.05 + .085 * (1. - .8 * roll) * sin(m * (.55 + .13 * family) + strand * .7 + uTime * .2);
      lift = .015 + (.02 + .06 * r * r) * (1. + sin(m * (.8 + .1 * family) + strand * 1.9));
      lane += (aSeed.z - .5) * .018;
      hue = r * .36 + .30 + .045 * sin(m * .35);
      light = .42 + .58 * smoothstep(.1, 1., sin(m * .9 + strand * 2.4) * .5 + .5);
      world = .0125;
    } else {
      // Dust: dense on the ground, thinning to the sides and upwards.
      float g = (aSeed.y + aSeed.z + hash(aSeed.x + 3.)) * 2. / 3. - 1.;
      lane = g * 2.5;
      float up = hash(aSeed.y * 9. + aSeed.z);
      lift = .012 + .9 * pow(up, 11.) + .05 * sin(m * 1.3 + g * 9.) * up;
      hue = g * .5 + .30 + .045 * sin(m * .35);
      float spark = hash(aSeed.z * 7. + aSeed.x);
      light = .16 + .16 * up + (spark > .985 ? 1.3 * (.5 + .5 * sin(uTime * 3. + spark * 900.)) : 0.);
      world = .0095 + (spark > .985 ? .012 : 0.);
    }

    // The arrow: the road's own particles slide together into chevrons that run towards the far end.
    // Sample both the near and full-length stretches. In landscape the arrow is
    // beyond the reach of most of the near particles.
    bool leaves = closeUp ? aSeed.w < .32 : aSeed.w > .66;
    float mark = 0.;
    if (uArrow > 0.) {
      float ahead = s - uArrowAt, off = fract((ahead + abs(lane) * uArrowGap * .62) / uArrowGap - uTime * .42) - .5;
      float inside = smoothstep(0., uArrowGap * .5, ahead) * smoothstep(uArrowLong, uArrowLong - uArrowGap * .4, ahead) * smoothstep(1.22, 1.1, abs(lane)) * uArrow;
      if (!leaves) inside *= 1. - smoothstep(0., .43, uArrowLeft);
      float drawn = smoothstep(.5, .36, abs(off)) * step(hash(aSeed.x * 5.1 + aSeed.z), .74);
      s -= off * uArrowGap * .66 * drawn * inside;
      mark = inside * drawn;
      lift = mix(lift, .02, inside);
      light = mix(light, (.75 + 1.1 * hash(aSeed.z * 11.)) * (1. + .35 * uArrowOver) * (.88 + .12 * sin(uTime * 2.6)), mark) * (1. - .35 * inside * (1. - drawn));
      world = mix(world, .021, mark);
    }

    float x = s / uLength * 511.;
    int cell = int(min(x, 510.));
    vec4 a = texelFetch(uPath, ivec2(cell, 0), 0), b = texelFetch(uPath, ivec2(cell + 1, 0), 0);
    vec3 p = mix(a.xyz, b.xyz, x - float(cell));
    vec3 middle = p;
    vec2 along = normalize(b.xz - a.xz);
    vec3 side = vec3(-along.y, 0., along.x);
    // Wide where it passes us, a thread at the far end: a little more than perspective alone gives.
    float fromNear = min(1., s / uLength), breadth = mix(1.4, .95, smoothstep(.1, .8, fromNear));

    // Hoof beats: a soft pulse runs through the ground under the horse.
    float beat = exp(-abs(s - uHorse * uLength) * 1.1);
    light *= 1. + beat * (.35 + .35 * sin(uTime * 20.94) * uPace);
    lift += beat * uPace * .22 * pow(hash(aSeed.z * 3.3 + aSeed.w), 9.) * (1. + sin(uTime * 7. + aSeed.x * 60.));

    if (roll <= 0.) {
      p += side * lane * breadth;
      p.y += lift * min(1., breadth);
    } else {
      // Towards the tunnel the road curls up at its edges, a gutter, a half pipe, and then its strands are the walls.
      vec3 up = vec3(0., 1., 0.);
      if (d > 0.) { p = tubeAt(d, side, up) - up * ${_n.toFixed(2)}; }
      float share = aKind < .5 ? 1. / 1.12 : 1. / 2.5, most = 3.1416 * roll, round_ = mix(breadth / share, ${(Math.PI*_n).toFixed(3)}, roll) / most;
      float turn = lane * share * most, wind = smoothstep(0., 18., d) * uPull;
      vec2 off = round_ * vec2(sin(turn), 1. - cos(turn)) + lift * vec2(-sin(turn), cos(turn));
      off.y -= ${_n.toFixed(2)};
      float a = wind * TWIST * d, c = cos(a), z = sin(a);
      off = vec2(c * off.x - z * off.y, z * off.x + c * off.y) * (1. + open(d) / ${_n.toFixed(2)});
      p += side * off.x + up * (off.y + ${_n.toFixed(2)});
      light *= mix(1., 1.35, roll) * (1. - .85 * smoothstep(.9, 2., abs(turn)) * smoothstep(-12., -4., d) * smoothstep(12., 3., d)) * smoothstep(uEnd + 12., uEnd, d);
      hue += .012 * max(d, 0.);
    }
    float airborne = 0.;
    if (uArrowLeft > 0. && mark > 0. && leaves) {
      // Peel the tips off first. The road refills behind them as the arrow joins its trail.
      float lag = .37 * (1. - (s - uArrowAt) / uArrowLong) + .04 * aSeed.z;
      float age = max(0., uArrowLeft - lag);
      airborne = smoothstep(.02, .30, age) * smoothstep(0., .12, mark);
      vec3 from = mix(p, uArrowHome, .87 * smoothstep(.06, .62, age));
      vec3 tip = orbit(from, uArrowArm, age, -lag * mix(.95, .35, uCalm), 1.);
      p = mix(p, tip, smoothstep(0., .36, mark));
      light *= 1. - smoothstep(.18, .85, age) * smoothstep(0., .09, mark);
    }
    light *= edge * smoothstep(0., .12, uGrow * 1.12 - fromNear);
    // The horse stands on this road: it is darker under its belly, and glows softly where a hoof touches it.
    float tread = 0.;
    if (beat > .02 && uDeep > 0.) {
      vec2 o = p.xz - uBody.xy, q = vec2(dot(o, uBody.zw), dot(o, vec2(-uBody.w, uBody.z)));
      light *= 1. - .62 * uDeep * exp(-q.x * q.x * 1.3 - q.y * q.y * 6.);
      for (int i = 0; i < 4; i++) { vec2 h = p.xz - uHoof[i].xz; tread += uHoof[i].w * exp(-dot(h, h) * 14.); }
      tread *= uDeep;
      light *= 1. + 2.6 * tread;
    }
    vec4 view = viewMatrix * vec4(p, 1.);
    light *= exp(min(0., view.z + 6.) * .034);   // night air swallows the far road
    gl_Position = projectionMatrix * view;
    gl_PointSize = lens(view, world, light);
    vec3 road = mix(mix(spectrum(hue), vec3(.75, .84, 1.), .12), vec3(1., .70, .34), .42 * mark);
    road = mix(road, gild(.92), airborne);
    road = mix(road, vec3(1., .80, .56), min(.75, tread));
    if (roll > 0.) {
      // The outer strands rise and catch gold first. Two thin rainbow seams carry on around the bend.
      float strand = floor(aSeed.y * 30.);
      bool seam = aKind < .5 && (strand == 6. || strand == 22.);
      float rise = smoothstep(.19, .85, roll * (1. + .3 * abs(lane)));
      float tone = .17 + .68 * fract(.382 * strand) + .09 * sin(.41 * d + strand);
      if (!seam) road = mix(road, gild(tone), rise);
      light *= 1. - rise * (seam ? .2 : .44);
    }
    vColor = road * light * 1.5 * uDim;
  }
`;function ig(s,e,t,n){let i=new Float32Array(2048);for(let h=0;h<512;h++)s.curve.getPointAt(h/511).toArray(i,h*4);let r=new mi(i,512,1,sn,nn);r.minFilter=r.magFilter=Lt,r.needsUpdate=!0;let a=Rt(913),o=new We;o.setAttribute("position",new ve(new Float32Array(e*3),3)),o.setAttribute("aSeed",new ve(Float32Array.from({length:e*4},a),4)),o.setAttribute("aKind",new ve(Float32Array.from({length:e},()=>a()<.56?0:1),1));let l={...t,...n,uSinkAt:{value:0},uPull:{value:0},uFar:{value:0},uArrow:{value:0},uArrowAt:{value:0},uArrowLong:{value:10},uArrowGap:{value:3},uArrowOver:{value:0},uArrowLeft:{value:-1},uArrowArm:{value:0},uArrowHome:{value:new F},uPath:{value:r},uLength:{value:s.length},uTravel:{value:0},uGrow:{value:0},uHorse:{value:s.at},uPace:{value:1},uHoof:{value:Array.from({length:4},()=>new ct)},uBody:{value:new ct(0,0,1,0)},uDeep:{value:1}},c=new ht(o,new ze({glslVersion:"300 es",uniforms:l,vertexShader:YS,fragmentShader:`in vec3 vColor; out vec4 color; ${Yn} void main() { color = vec4(vColor * disc(), 1.); }`,blending:ut,transparent:!0,depthWrite:!1}));return c.frustumCulled=!1,c.renderOrder=2,{objects:[c],uniforms:l,thin:h=>o.setDrawRange(0,Math.floor(e*h))}}var JS=`
  const vec3 POLE = vec3(.565, .821, .082);
`,sg=`
  uniform vec3 uPoint; uniform vec2 uWake;
  float wake(vec3 way) { return uWake.y * smoothstep(0., 1., (uWake.x - distance(normalize(way), uPoint)) / .75); }
`,rg=[{count:3e4,band:.72,far:140,drift:.001,shift:.004,size:[1.15,.7],light:[.24,.55]},{count:5200,band:.35,far:100,drift:.0022,shift:.012,size:[1.7,1.2],light:[.26,.6]},{count:620,band:.15,far:70,drift:.004,shift:.028,size:[2.8,3],light:[.55,1.1]}],$S=420;function ag(s,e){let t={value:new we},n={value:0},i={value:1},r={value:new we(9,1)},a={value:new F(0,0,-1)},o=new Ye(new Pa(150,48,32),new ze({side:tn,depthWrite:!1,depthTest:!1,uniforms:{uTime:s.uTime,uDim:s.uDim,uShift:t,uNight:i,uWake:r,uPoint:a},vertexShader:"varying vec3 vAt; void main() { vAt = position; gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.); }",fragmentShader:`
      varying vec3 vAt; uniform float uTime, uDim, uNight; uniform vec2 uShift;
      ${JS}${sg}
      float hash(vec3 p) { p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
      float noise(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
        return mix(mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x), mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y),
          mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x), mix(hash(i + vec3(0, 1, 1)), hash(i + 1.), f.x), f.y), f.z); }
      float layers(vec3 p) { return .5 * noise(p) + .25 * noise(p * 2.1 + 7.) + .13 * noise(p * 4.3 + 3.) + .07 * noise(p * 8.7) + .04 * noise(p * 17.); }
      void main() {
        vec3 d = normalize(vAt + vec3(uShift * -.6, 0.));
        float cloud = layers(d * 2.3 + uTime * .002);
        vec3 c = mix(vec3(.0007, .0011, .0038), vec3(.0014, .0025, .0082), smoothstep(.25, .75, cloud));
        // The Milky Way: a soft glow, torn open by dark lanes along its middle.
        float off = dot(d, POLE) + .10 * (layers(d * 3.1 + 5.) - .5), glow = exp(-off * off * 42.), heart = exp(-off * off * 150.);
        float lanes = smoothstep(.34, .60, layers(d * vec3(10., 15., 10.) + 11.));
        c += (vec3(.0024, .0044, .0118) * glow + vec3(.0050, .0062, .0118) * heart) * mix(.40, 1., lanes);
        c += vec3(.0024, .0014, .0036) * glow * smoothstep(.52, .80, layers(d * 4.1 + 21.));
        // The dark gaps in the tunnel take on the colour of the night behind the gold.
        gl_FragColor = vec4((c * uNight + vec3(.001, .0035, .019) * (1. - uNight)) * uDim * wake(vAt), 1.);
      }`}));o.renderOrder=-10,o.frustumCulled=!1;let l=Rt(41),c=rg.reduce((m,x)=>m+x.count,$S),h=new Float32Array(c*3),u=new Float32Array(c*2),f=new Float32Array(c*4),d=[.565,.821,.082],p=0;for(let m of rg)for(let x=0;x<m.count;x++,p++){let v=l()*2-1,y=l()*Math.PI*2,w=Math.sqrt(1-v*v),A=[w*Math.cos(y),v,w*Math.sin(y)];if(l()<m.band){let _=A[0]*d[0]+A[1]*d[1]+A[2]*d[2],S=(l()+l()+l()-1.5)*(l()<.5?.14:.36);A=A.map((E,R)=>E-(_-S)*d[R]);let P=Math.hypot(...A);A=A.map(E=>E/P)}let M=l()**5;h.set(A.map(_=>_*m.far),p*3),u.set([l(),0],p*2),f.set([m.size[0]+m.size[1]*M,m.light[0]+m.light[1]*M,m.drift,m.shift],p*4)}for(;p<c;p++)h.set([(l()-.5)*13,l()*8-3,l()*13-7],p*3),u.set([l(),1],p*2);let b=new We;b.setAttribute("position",new ve(h,3)),b.setAttribute("aSeed",new ve(u,2)),b.setAttribute("aKind",new ve(f,4));let g=new ht(b,new ze({glslVersion:"300 es",uniforms:{...s,...e,uPulled:n,uShift:t,uNight:i,uWake:r,uPoint:a},blending:ut,transparent:!0,depthWrite:!1,vertexShader:`in vec2 aSeed; in vec4 aKind; uniform float uTime, uDim, uPulled, uNight; uniform vec2 uShift; out vec3 vColor; ${vn}${Hs}${sg}
      void main() {
        vec3 p = position; float light, size = 0.; bool star = aSeed.y < .5;
        if (star) {
          // Nearer layers turn a little faster and follow the pointer further: slow parallax.
          float turn = uTime * aKind.z + uShift.x * aKind.w * 2., c = cos(turn), s = sin(turn);
          p = vec3(c * p.x + s * p.z, p.y - uShift.y * aKind.w * 2. * 100., c * p.z - s * p.x);
          size = aKind.x;
          light = aKind.y * (.82 + .18 * sin(uTime * (.4 + aSeed.x) + aSeed.x * 900.));
        } else { p += .35 * vec3(sin(uTime * .13 + aSeed.x * 60.), sin(uTime * .1 + aSeed.x * 91.), cos(uTime * .11 + aSeed.x * 40.)); light = .5; }
        float loose = fract(aSeed.x * 53.), l = clamp((uPulled - .6 - 3.2 * loose) / 2.6, 0., 1.) * step(loose, .62);
        if (l > 0.) {
          float arm = floor(fract(aSeed.x * 73.) * 5.);
          p = orbit(p, arm, ${1.9} * l * l, aSeed.x - .5, 1.);
          light *= (1. + 1.5 * l) * smoothstep(1., .8, l);
        }
        vec4 view = viewMatrix * modelMatrix * vec4(p, 1.);
        gl_Position = projectionMatrix * view;
        gl_PointSize = star ? size * uPixel * 1.25 : lens(view, .010 + .012 * aSeed.x, light);
        float tint = fract(aSeed.x * 37.);
        vColor = mix(mix(vec3(.60, .75, 1.), vec3(.90, .94, 1.), fract(aSeed.x * 91.)), vec3(1., .80, .62), step(.82, tint)) * light * uDim * uNight;
        vColor *= wake(star ? p : p - cameraPosition);
        if (l > 0.) vColor = mix(vColor, gild(.82) * light * uDim * uNight, smoothstep(.5, .88, l));
      }`,fragmentShader:`in vec3 vColor; out vec4 color; ${Yn} void main() { color = vec4(vColor * disc(), 1.); }`}));return g.frustumCulled=!1,g.renderOrder=-4,{objects:[o,g],uPulled:n,uShift:t,uNight:i,uWake:r,uPoint:a}}function uh(s){let[e,t,n]=s.split("-").map(Number);return`${e}\u5E74${t}\u6708${n}\u65E5`}var fh=2,ZS=.13,og=.05,Gs=s=>s.toFixed(3),QS=.8,dh=s=>(/^[\u0020-\u00ff\u0131\u0152\u0153\u2010-\u2026\u3000-\u303f\u3400-\u9fff\uf900-\ufaff\uff00-\uffef]*$/.test(s)?"Cormorant, ":"")+'"Noto Serif SC", serif',ad=600,od='Cormorant, "Noto Serif SC", serif',ew=/[\u3000-\u303f\u3400-\u9fff\uf900-\ufaff\uff00-\uffef]/;function tw(s,e){let t=dh(s).startsWith("Cormorant"),n=[],i=0,r=0;for(let a of s){if(a===" "){r=Math.max(r,.4);continue}let o=ew.test(a),l=o?.94:t?1.24:1;n.length&&(i+=r),n.push({letter:a,x:i,size:l,rise:o?.035:0}),i+=e(a)*l,r=o?.13:.045}return{letters:n,wide:i}}function lg(s,e){let t=[],n=0,i=0,r=0,a=0,o=0;for(let l of s){let c=e(l);l!==" "&&(t.length||(i=n-c.left),r=n+c.right,a=Math.max(a,c.up),o=Math.max(o,c.low),t.push({letter:l,x:n})),n+=c.width+(l===" "?0:ZS)}return{letters:t,left:i,wide:r-i,up:a,low:o}}var nw=/^[了吗呢吧啊呀嘛的地得着过们，。！？、；：…”’）》」』,.!?;:)]|^[好完到]$/,iw=/[的地得和与及在把被这那“‘（《「『(]$/;function sw(s){let e=typeof Intl<"u"&&Intl.Segmenter?[...new Intl.Segmenter("zh",{granularity:"word"}).segment(s)].map(n=>n.segment):s.match(/[!-ÿ]+|\s+|[^!-ÿ\s]/g)??[],t=[];for(let n of e)t.length&&(/^\s/.test(n)||nw.test(n)||iw.test(t.at(-1)))?t[t.length-1]+=n:t.push(n);return t}function rw(s,e,t=n=>[...n].length){let n=sw(s);if(e===1||n.length<e)return e===1?[s]:null;let i=null,r=1/0,a=(o,l,c)=>{if(l===1){let h=[...c,n.slice(o).join("").trim()],u=Math.max(...h.map(t))+h.slice(0,-1).filter(f=>!/[，。！？；：、,.!?;:]$/.test(f)).length*1.2;u<r&&(r=u,i=h);return}for(let h=o+1;h<=n.length-l+1;h++)a(h,l-1,[...c,n.slice(o,h).join("").trim()])};return a(0,e,[]),i}var rd=1.42;function aw(s,e,t,n){if(!t)return{size:0,lines:[],bottom:e/2};let i=s<e,r=i?Math.min(s*.125,e*.12):Math.min(s*.066,e*.17),a=s-2*Math.max(16,s*(i?.07:.08)),o=[1,2,3,4].map(b=>rw(t,b,g=>lg(g,n).wide)).filter(Boolean).map(b=>{let g=b.map(v=>lg(v,n)),m=Math.max(.5,...g.map(v=>v.wide)),x=i?a/m:Math.max(s*.6/m,Math.min(s*.044,a/m));return{lines:g,size:Math.min(r,x,e*.5/(rd*b.length))}}),l=o[0];if(i)for(let b of o)b.size>l.size*1.12&&(l=b);else l=o.find(b=>b.size>=s*.036)??o.reduce((b,g)=>g.size>b.size?g:b);!i&&l.lines.length>1&&(l.size=Math.min(l.size,s*.05));let{lines:c,size:h}=l,u=c[0],f=c.at(-1),d=(u.up+f.low+rd*(c.length-1))*h,p=(e-d)/2;return{size:h,top:p,bottom:p+d,lines:c.map((b,g)=>({...b,x:s/2-(b.left+b.wide/2)*h,row:p+(u.up+rd*g)*h}))}}function ow(s,e,t,n,i){let r=Math.max(13,Math.min(e*.019,n?n*.36:e)),a=Math.min(r*1.08,n?Math.max(14,n*.6):1/0,(s-2*Math.max(16,s*.07))/Math.max(1,i));return{size:a,x:(s-i*a)/2,row:Math.min(t+Math.max(30,n*.62,e*.034)+r,e*.92)}}function cg({question:s,credit:e},t,n,i,r){let a=document.createElement("canvas"),o=new gi(a),l="400 100px "+dh(e),c=`${ad} 100px ${od}`;o.generateMipmaps=!1,o.minFilter=lt;let h=0;for(let{points:m}of t)for(let[,x]of m)h=Math.min(h,x);let u={...n,uCentre:i.uniforms.uCentre,uShow:i.uniforms.uShow,uGo:{value:-1},uCalm:{value:r?1:0},uMap:{value:o},uBox:{value:new F(1,1,0)},uAt:{value:new F}},f=(m,x)=>new ze({glslVersion:"300 es",uniforms:u,vertexShader:m,fragmentShader:x,transparent:!0,side:Et,depthTest:!1,depthWrite:!1,blending:ut}),d=new Ye(new Gt(1,1),f(`
    uniform vec3 uCentre, uAt, uBox; out vec2 vAt, vHere;
    void main() { vAt = uv; vHere = position.xy * uBox.xy; gl_Position = projectionMatrix * viewMatrix * vec4(uCentre + uAt + vec3(vHere, 0.), 1.); }`,`
    in vec2 vAt, vHere; uniform sampler2D uMap; uniform float uShow, uGo; uniform vec3 uBox; out vec4 color;
    float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
    float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + 1.), f.x), f.y); }
    void main() {
      float asks = step(uBox.z, vAt.y), breath = .5 - .5 * cos(max(uShow - ${Gs(mn)}, 0.) * 1.35);
      float left = uGo < 0. ? 1. : 1. - smoothstep(-.15, .15, uGo * mix(3.2, 6., asks) - noise(vHere * 22.));
      vec3 ink = mix(vec3(1., .80, .58) * .58, mix(vec3(.46, .66, 1.), vec3(1., .74, .52), smoothstep(.1, .9, vAt.x)) * .17 * (1. + .3 * breath), asks);
      color = vec4(ink * texture(uMap, vAt).a * smoothstep(${Gs(mn-.9)}, ${Gs(mn)}, uShow) * left, 1.);
    }`)),p=new We;p.setAttribute("position",new ve(new Float32Array(3),3));let b=new ht(p,f(`
    uniform vec3 uCentre; uniform float uShow, uCalm; out vec3 vColor; ${vn}
    void main() {
      float t = uShow - ${Gs(jr)}, span = ${Gs(Wi-jr)}, light = smoothstep(0., .5, t) * (.42 + .20 * smoothstep(.3, span, t) + .30 * pow(sin(3.14159 * clamp((t - .15) / (span - .15), 0., 1.)), 2.));
      light = (light + .75 * smoothstep(span - .15, span + .5, t)) * (1. - smoothstep(${Gs(Wi+.6-jr)}, ${Gs(mn-.5-jr)}, t));
      vec4 view = viewMatrix * vec4(uCentre, 1.); gl_Position = projectionMatrix * view;
      float same = 1.; gl_PointSize = lens(view, .30, same); vColor = vec3(1., .85, .62) * light;
    }`,"in vec3 vColor; out vec4 color; void main() { float r = length(gl_PointCoord - .5) * 2.; color = vec4(vColor * (3.6 * exp(-r * r * 380.) + .42 * exp(-r * r * 40.) + .05 * exp(-r * r * 7.) * smoothstep(1., .5, r)), 1.); }")),g=s||e?[d,b]:[b];for(let m of g)m.frustumCulled=!1,m.renderOrder=6;return{objects:g,uniforms:u,resize(m,x,v,y){let w=y.position.distanceTo(u.uCentre.value)*2*Math.tan(y.fov*Math.PI/360)/x,A=a.getContext("2d",{willReadFrequently:!0}),M=K=>{A.font=c;let pe=A.measureText(K);return{width:pe.width/100,left:pe.actualBoundingBoxLeft/100,right:pe.actualBoundingBoxRight/100,up:pe.actualBoundingBoxAscent/100,low:pe.actualBoundingBoxDescent/100}};A.textBaseline="alphabetic";let _=aw(m,x,s,M);A.font=l;let S=tw(e,K=>A.measureText(K).width/100),P=ow(m,x,s?_.bottom:x/2-h*i.uniforms.uYear.value/w,_.size,S.wide);if(!s&&!e)return{ask:_,sign:null};let E=[..._.lines.map(K=>[K.x+K.left*_.size,K.x+(K.left+K.wide)*_.size]),...e?[[P.x,P.x+S.wide*P.size]]:[]],R=12,I=Math.min(...E.map(K=>K[0]))-R,D=Math.max(...E.map(K=>K[1]))+R,N=(s?_.top:P.row-P.size*1.3)-R,O=(e?P.row+P.size*.6:_.bottom)+R,C=Math.min(4,v*fh),U=s?e?(_.bottom+P.row-P.size*1.1)/2:O:N;a.width=Math.ceil((D-I)*C),a.height=Math.ceil((O-N)*C),A.fillStyle="#fff",A.textBaseline="alphabetic",A.font=c.replace("100px",_.size*C+"px");for(let K of _.lines)for(let{letter:pe,x:Oe}of K.letters)A.fillText(pe,(K.x+Oe*_.size-I)*C,(K.row-N)*C);for(let{letter:K,x:pe,size:Oe,rise:oe}of S.letters)A.font=l.replace("100px",P.size*C*Oe+"px"),A.fillText(K,(P.x+pe*P.size-I)*C,(P.row-N-oe*P.size)*C);if(o.dispose(),o.needsUpdate=!0,u.uBox.value.set(a.width/C*w,a.height/C*w,1-(U-N)/(O-N)),u.uAt.value.set((I+a.width/C/2-m/2)*w,(x/2-N-a.height/C/2)*w,0),!s)return{ask:_,sign:P};let z=Rt(927),H=ho(a,2),W=(U-N)*C,X=K=>{let pe=Oe=>{let oe=[];for(let Me=0;Me<Oe.length;Me+=2)Oe[Me+1]>W===K&&oe.push(Oe[Me],Oe[Me+1]);return oe};return{edge:pe(H.edge),body:pe(H.body)}},J=X(!1),de=X(!0),ue=K=>K.edge.length+K.body.length,q=[];if(!ue(J))return{ask:_,sign:P};for(let K=0;K<i.count;K++){let pe=ue(de)&&z()<og,Oe=pe?de:J,[oe,Me]=uo(Oe,z,Math.min(.9,1.12*Oe.edge.length/ue(Oe)));q.push([(oe/C+I-m/2)*w,(x/2-Me/C-N)*w,(z()-.5)*.05,pe?.12:1])}let Z=ue(J)/2/(fh*fh)*Math.min(1,(v*fh/C)**2),Y=Z*QS/(1-og),fe=Math.min(i.count,Y);return i.write(q,fe,Math.min(2,Y/fe)),{ask:_,sign:P}},dispose(){o.dispose(),a.width=a.height=1}}}var hg={flip:[[1046.5,1318.5],.07,.27,.065],explode:[[659.3,783.99,1046.5,1318.5,2093],.055,.42,.078],gather:[[1568,1318.5,1046.5,659.3],.06,.38,.077],chime:[[784,1046.5,1318.5,1568],.055,.35,.075]},ld=[0,783.99,659.25,523.25,440,392],ug=[1046.5,1174.66,1318.51,1567.98,1760];function fg(s,e,t){let n=0,i={launch:-2,burst:-2,spark:-2,flip:-2,tap:-2},r=(h,u)=>{if(!u||!s.createStereoPanner){h.connect(e);return}let f=s.createStereoPanner();f.pan.value=Math.max(-.85,Math.min(.85,u)),h.connect(f).connect(e)};function a(h,u,f,d=0,p=0){let b=s.currentTime+d,g=s.createGain();g.gain.setValueAtTime(1e-4,b),g.gain.linearRampToValueAtTime(f,b+.008),g.gain.exponentialRampToValueAtTime(1e-4,b+u),r(g,p);for(let m of[1,2]){let x=s.createOscillator();if(x.type=m===1?"sine":"triangle",x.frequency.setValueAtTime(h*m,b),m===1)x.connect(g);else{let v=s.createGain();v.gain.value=.24,x.connect(v).connect(g)}x.start(b),x.stop(b+u+.02)}}function o(h){let u=s.currentTime,f=s.createOscillator(),d=s.createGain();f.type="sine",f.frequency.setValueAtTime(165,u),f.frequency.exponentialRampToValueAtTime(42,u+.55),d.gain.setValueAtTime(1e-4,u),d.gain.linearRampToValueAtTime(.168*h,u+.02),d.gain.exponentialRampToValueAtTime(1e-4,u+.62),f.connect(d).connect(e),f.start(u),f.stop(u+.66),[523.25,659.25,783.99,987.77,1174.66].forEach((b,g)=>a(b,.85,.077*h,g*.045,(g-2)*.22))}function l(h,u,f,d,p,b=0){let g=t.get(h);if(!g)return;let m=s.createBufferSource(),x=s.createGain();m.buffer=g,m.playbackRate.value=d+Math.random()*(p-d),x.gain.value=f,m.connect(x),r(x,u),m.start(s.currentTime+b)}function c(h,u,f,d){if(h==="launch"){l("lift"+(1+Math.floor(Math.random()*3)),u,(f?.12:.09)*d,.9,1.12);return}l((f?"burst":"burst-sm-")+(Math.random()<.5?1:2),u,(f?.17:.12)*d,.88,1.1),(f||Math.random()<.65)&&l(f?"crackle1":"crackle-sm-1",u+(Math.random()-.5)*.35,(f?.083:.055)*d,.92,1.08,.14+Math.random()*.12)}return(h,{pan:u=0,big:f=!1,step:d=0,level:p=1,delay:b=0}={})=>{let g=s.currentTime;if(Object.hasOwn(i,h)){if(g-i[h]<(h==="launch"?.18:h==="burst"?.12:.08))return;i[h]=g}if(h==="tap")a(783.99,.22,.065*p,b,u);else if(h==="impact")o(p);else if(h==="spark")a(ug[n++%ug.length],.28,.065*p,0,u);else if(h==="digit"&&ld[d])a(ld[d],.45,.12*p),a(ld[d]*2,.3,.052*p,.02);else if(h==="digit"&&d===0)[523.25,659.25,1046.5].forEach((m,x)=>a(m,.95,.085*p,x*.04,(x-1)*.25));else if(Object.hasOwn(hg,h)){let[m,x,v,y]=hg[h];m.forEach((w,A)=>a(w,h==="flip"?.24+A*.06:v,y*p,A*x,u))}else(h==="launch"||h==="burst")&&c(h,u,f,p)}}var En=s=>10**(s/20),dg=En(-3),Vs={road:.255,sky:.194*dg,show:.146*dg,effects:.275,effectsOutput:En(8),fireworksOutput:En(5),master:.78},lw={spark:En(2),flip:En(2),explode:En(1.5),gather:En(1.5),impact:En(2.75),chime:En(2.75),launch:En(1.5),burst:En(1.5)},pg={road:En(1.5),sky:En(3)},mg=En(-3),cw={tap:.18,spark:.22,flip:.28,explode:.4,gather:.36};function gg(s,e){let t,n,i,r,a,o,l,c,h=0,u=!1,f=!1,d=!1,p="road",b=new Map,g=Object.entries(e);function m(){let D=u?"\u6253\u5F00\u97F3\u4E50\u4E0E\u97F3\u6548":"\u5173\u95ED\u97F3\u4E50\u4E0E\u97F3\u6548";s.setAttribute("aria-pressed",String(u)),s.setAttribute("aria-label",D),s.title=D+" \xB7 \u53CB\u8C0A\u5730\u4E45\u5929\u957F (M)"}function x(D,N,O){let C=D.gain,U=t.currentTime;if(C.cancelAndHoldAtTime)C.cancelAndHoldAtTime(U);else{let z=C.value;C.cancelScheduledValues(U),C.setValueAtTime(z,U)}C.linearRampToValueAtTime(N,U+O)}function v(){t&&x(n,!f||u||document.hidden||d?0:Vs.master,.09)}function y(D="tap",N){if(!w())return;let O=t.currentTime;h=Math.max(h,O+(N?.delay??0)+(cw[D]??.2)),x(i,mg,.018),i.gain.setValueAtTime(mg,h),i.gain.linearRampToValueAtTime(1,h+.52),A(D,N)}function w(){return t&&f&&!u&&!document.hidden&&!d&&p!=="crossing"}function A(D,N){if(!w())return;let O=D==="burst"||D==="launch"||D==="chime";if(p==="road"&&O)return;let C=O?l:o,U=D==="digit"?p==="road"?pg.road:pg.sky:lw[D];U?C(D,{...N,level:(N?.level??1)*U}):C(D,N)}function M(D){c&&(x(a,0,D),c.stop(t.currentTime+D+.01),c=null)}function _(){let D=b.get("Auld-Lang-Syne");if(!f||!D||c||d||!["sky","show","road"].includes(p))return;a=t.createGain(),a.gain.value=0,a.connect(i);let N=p==="road",O=t.createBiquadFilter();O.type="lowpass",O.Q.value=-3,O.frequency.value=N?9200:5200,O.connect(a),c=t.createBufferSource(),c.buffer=D,c.loop=!0,c.connect(O),c.start(t.currentTime,N?0:D.duration/2),x(a,Vs[p],N?2.5:2.15)}function S(D,N=!1){if(!(p===D||d)&&(p=D,!!t))if(D==="crossing"){let O=N?.2:.88;x(r,0,O),M(O)}else D==="waist"?A("impact"):D==="road"?(x(r,.014,1.1),c&&M(.4),_()):(D==="sky"||D==="show")&&(x(r,0,.35),c?x(a,Vs[D],.8):_())}function P(){t=new AudioContext;let D=(z,H)=>{let W=t.createGain();return W.gain.value=z,W.connect(H),W};n=D(0,t.destination),i=D(1,n);function N(z){let H=t.createDynamicsCompressor();return H.threshold.value=-18,H.knee.value=10,H.ratio.value=5,H.attack.value=.004,H.release.value=.2,H.connect(D(z,n)),fg(t,D(Vs.effects,H),b)}o=N(Vs.effectsOutput),l=N(Vs.fireworksOutput);let O=t.createBufferSource(),C=t.createBiquadFilter();O.buffer=t.createBuffer(1,t.sampleRate*5,t.sampleRate);let U=O.buffer.getChannelData(0);for(let z=0;z<U.length;z++)U[z]=Math.random()*2-1;O.loop=!0,C.type="lowpass",C.frequency.value=560,r=D(0,i),O.connect(C).connect(r),O.start();for(let[z,H]of g)H.then(W=>t.decodeAudioData(W)).then(W=>{b.set(z,W),z==="Auld-Lang-Syne"&&_()}).catch(W=>console.warn("\u97F3\u9891\u89E3\u7801\u5931\u8D25",z,W.name));g.length=0}function E(){if(!(t||!window.AudioContext))try{P()}catch(D){console.warn("\u65E0\u6CD5\u9884\u52A0\u8F7D\u97F3\u9891",D.name)}}function R(){if(f=!0,!(u||d||!window.AudioContext))try{t||P(),t.resume().catch(()=>{}),p==="road"&&x(r,.014,1.7),_(),v()}catch(D){console.warn("\u65E0\u6CD5\u542F\u52A8\u97F3\u9891",D.name)}}function I(){u=!u,m(),!u&&f?(R(),A("tap",{delay:.065})):v()}return m(),s.onclick=I,document.addEventListener("visibilitychange",v),addEventListener("keydown",D=>{D.key.toLowerCase()==="m"&&!D.repeat&&!D.ctrlKey&&!D.metaKey&&!D.altKey&&I()}),{prepare:E,start:R,scene:S,sound:A,feedback:y,firework:A,swell(D,N){!t||p!=="road"||!c||(x(a,Vs.road*Math.min(1.18,D),N),x(r,.014*D,.2))},fadeOut(D){d=!0,t&&x(n,0,D)}}}var Vt=s=>s.toFixed(3),bg=1.65,xg=`
  in vec4 aSeed;
  uniform vec3 uCore;
  uniform float uT, uBlaze, uCalm, uFlow;
  ${vn}${Xr}
  vec3 target() {
    float a = aSeed.y * 6.2832 * 7. + .05 * uT;
    return vec3(vec2(cos(a), sin(a)) * (7. * sqrt(aSeed.z)), 1.5 - mod(48. * aSeed.x - uFlow, 48.));
  }
  float age() {
    float delay = fract(aSeed.w * 41.7);
    return max(0., uT - .74 * delay * delay);
  }
  vec3 flyTo(vec3 to, float t) {
    float k = mix(1.85 + 3.6 * fract(aSeed.z * 57.), 1.55, uCalm);
    float travel = 1. - exp(-k * max(0., t));
    return mix(uCore, to, mix(travel, 1., smoothstep(1.6, 2.8, uT)));
  }
  vec3 spark() {
    float hue = fract(aSeed.w * 17.3 + aSeed.x * 67.);
    if (hue < .12) return vec3(.91, .96, 1.);
    if (hue < .34) return vec3(1., .52, .105);
    vec3 c = spectrum((hue - .34) / .66);
    return pow(c / max(c.r, max(c.g, c.b)), vec3(1.75));
  }
`,hw=`
  ${xg}
  out vec3 vColor;
  out vec2 vAt;
  void main() {
    vec3 to = target();
    float t = age(), hot = pow(aSeed.w, 5.);
    float shutter = (.035 + .22 * pow(fract(aSeed.x * 69.), 1.6)) * mix(1., .26, uCalm);
    vec3 head = flyTo(to, t), tail = flyTo(to, t - shutter);
    // Cut at the near plane before projecting. A tip passing the lens leaves its tail in view.
    if (tail.z >= -.6) { gl_Position = vec4(2., 2., 2., 1.); return; }
    if (head.z > -.6) head = mix(tail, head, (-.6 - tail.z) / (head.z - tail.z));
    vec2 along = head.xy / -head.z - tail.xy / -tail.z;
    vec2 normal = vec2(-along.y, along.x) / max(length(along), 1e-6);
    vec3 p = position.x > 0. ? head : tail;
    float depth = -p.z, sharp = (.009 + .018 * hot) * uScale / depth;
    float width = clamp(sharp, 1.35 * uPixel, 9. * uPixel);
    p.xy += normal * position.y * width * depth / uScale;
    gl_Position = projectionMatrix * vec4(p, 1.);
    float light = smoothstep(.015, .14, t) * (1. - smoothstep(.82, ${Vt(bg)}, uT));
    light *= smoothstep(.6, 2., depth) * min(1., sharp / width) * (.42 + 1.8 * hot);
    vColor = spark() * light * uBlaze;
    vAt = position.xy;
  }
`,uw=`
  ${xg}
  in vec3 aEnd, aLine;
  uniform float uTime, uEnd, uLine;
  out vec3 vColor;
  out float vGlint;
  float ease(float a, float b, float x) { return smoothstep(0., 1., clamp((x - a) / (b - a), 0., 1.)); }
  vec3 sway(vec3 p, float t) { return vec3(sin(p.y * 1.3 + t) + sin(p.z * .9 - t * .6), .5 * sin(p.x * 1.1 + t * .8), sin(p.x * .8 - t * .7)) * .5; }
  void main() {
    float t = age(), calm = ease(1.0, 3.2, uT);
    vec3 field = target();
    // Reveal depth as the tails shorten. Return to the original field before the letters gather.
    float falling = ease(.88, 1.55, uT) * (1. - ease(3.05, ${Vt(ft.gather)}, uT));
    float closeUp = 1. - ease(3., 7.5, -field.z), distant = ease(12., 26., -field.z);
    float middle = (1. - closeUp) * (1. - distant);
    // Ease into a constant fall without reversing before the drift begins.
    float fall = uT < 2.75 ? pow(max(0., uT - 1.25), 2.) / 3. : uT - 2.;
    field.y -= (.30 + .22 * aSeed.w) * fall;
    float breeze = falling * (1. - .8 * uCalm) * closeUp;
    field.x += .14 * breeze * sin(uT * 1.5 + aSeed.x * 70.);
    field.y -= .15 * breeze * fall;
    float edge = 1. - smoothstep(4.6, 5.5, abs(field.y));
    if (uT > 2.) field.y = mod(field.y + 5.5, 11.) - 5.5;
    edge = mix(edge, 1. - smoothstep(4.6, 5.5, abs(field.y)), ease(2., 2.6, uT));
    field += sway(field, uTime * .5) * .35 * calm;
    vec3 p = flyTo(field, t);
    float twinkle = .75 + .25 * sin(uTime * (1. + 2. * aSeed.w) + aSeed.z * 40.);
    vec3 moon = mix(vec3(.40, .60, 1.), vec3(.78, .86, 1.), aSeed.w), gold = vec3(1., .50, .16);
    vec3 dust = mix(moon, spectrum(aSeed.y * .7), .12);
    float settle = ease(2.1, 4.4, uT);
    vec3 color = mix(spark(), dust, settle);
    float far = exp(min(0., p.z + 8.) * .05) * smoothstep(-46., -26., p.z);
    float light = (.34 + .5 * pow(aSeed.w, 6.)) * far * twinkle;
    light *= ease(.02, .24, t) * mix(1., edge, ease(.7, 1.85, uT));
    light *= mix(2.2 * uBlaze, 1., settle) * (1. - .35 * ease(3.6, 5., uT));
    light *= mix(1., smoothstep(-5.2, -7.4, p.z), ease(3.8, 5., uT));
    float world = .014 + .024 * pow(aSeed.w, 8.);
    // Large, softly focused foreground sparks among the pinpricks.
    float soft = step(.985, fract(aSeed.z * 83.)) * (1. - settle);
    world += .092 * soft;
    light *= 1. - .56 * soft;

    // Distant sparks recede into blue. Small bright drops of gold stay in focus, while
    // a few much closer, out-of-focus flecks pass across them at the speed of the breeze.
    float fleck = fract(aSeed.w * 73.2 + aSeed.z * 19.);
    vec3 amber = mix(vec3(1., .37, .025), vec3(1., .78, .27), aSeed.w);
    vec3 tint = mix(color, moon, .16 + .55 * distant);
    if (fleck < .27) tint = amber;
    color = mix(color, tint, falling);
    vec2 screen = p.xy * vec2(projectionMatrix[0][0], projectionMatrix[1][1]) / max(.1, -p.z);
    float shade = 1. - .78 * smoothstep(.42, 1.32, length(screen));
    light *= mix(1., shade * (1. + middle * (.52 * aSeed.w - .36) - .78 * distant), falling);
    float blur = closeUp * smoothstep(.94, .99, fract(aSeed.x * 241. + aSeed.y * 53.));
    world += falling * (.18 * blur + .009 * middle * pow(aSeed.w, 5.) - .075 * distant * soft);
    light *= 1. - .78 * blur * falling;

    // The words. aEnd.z is 1 for the two characters, 2 for the question mark, 0 for dust that keeps falling.
    float inEnd = 0., inLine = 0., late = aSeed.x;
    if (aEnd.z > .5) inEnd = aEnd.z < 1.5 ? ease(${Vt(ft.gather)} + .22 * late, ${Vt(ft.end)} - .16 + .16 * late, uT)
      : ease(${Vt(ft.end)} + .12 + .08 * late, ${Vt(ft.ask)} - .08 + .08 * late, uT);
    float across = clamp(aLine.x / 9. + .5, 0., 1.);
    if (aLine.z > .5) inLine = ease(${Vt(ft.turn)} + .30 * across + .12 * late, ${Vt(ft.line)} - .42 + .30 * across + .12 * late, uT);
    if (aLine.z < .5 && aEnd.z > .5) inEnd *= 1. - ease(${Vt(ft.turn)} + .1 * late, ${Vt(ft.turn)} + .9 + .2 * late, uT);
    float slide = -.36 * ease(${Vt(ft.end)}, ${Vt(ft.ask)}, uT);
    vec3 end = vec3((aEnd.xy + vec2(slide, 0.)) * uEnd, -8. + (aSeed.z - .5) * .16);
    vec3 line = vec3(aLine.xy * uLine, -8. + (aSeed.z - .5) * .12);
    float loose = 4. * (inEnd * (1. - inEnd) * (1. - inLine) + inLine * (1. - inLine));
    p = mix(mix(p, end, inEnd), line, inLine);
    p += (sway(p * 1.2 + aSeed.xyz * 2., uTime) * .55 + (aSeed.wzy - .5) * vec3(.5, .9, 1.4)) * loose;
    float word = max(inEnd, inLine);
    p += sway(p * 2.2 + aSeed.xyz * 6., uTime * .9) * .010 * word;
    // Silver-blue first; then the warmth walks through the line from left to right.
    float warm = ease(${Vt(ft.warm)}, ${Vt(ft.gold)}, uT + (.5 - across) * 1.1 + (late - .5) * .3) * ease(${Vt(ft.warm)} - .4, ${Vt(ft.warm)} + .2, uT);
    float front = warm * (1. - warm) * 4.;
    vec3 letters = mix(mix(vec3(.26, .48, 1.), vec3(.62, .78, 1.), aSeed.w), mix(gold, vec3(1., .74, .42), aSeed.w), warm * inLine);
    float glint = .30 + 1.9 * pow(aSeed.w, 14.) * twinkle;
    color = mix(color, letters, word);
    light = mix(light * (1. - .45 * ease(${Vt(ft.gather)}, ${Vt(ft.end)}, uT)), glint * (1. + .55 * front * inLine), word);
    world = mix(world, .0112, word);

    // Outwards in every direction, into the dark.
    float go = clamp((uT - ${Vt(ft.leave)} - .22 * aSeed.y) / ${Vt(ft.dark-ft.leave-.24)}, 0., 1.);
    vec3 fly = normalize(vec3(p.xy * vec2(.35, .9) + (aSeed.xz - .5) * 2.4, (aSeed.w - .35) * 3.));
    p += fly * go * go * (3. + 7. * aSeed.z) + sway(p + aSeed.xyz, uTime) * .5 * go;
    light *= (1. - go) * (1. - go);

    vec4 view = vec4(p, 1.);
    gl_Position = projectionMatrix * view;
    gl_PointSize = lens(view, world, light);
    vGlint = step(.997, fract(aSeed.y * 91. + aSeed.w)) * middle * falling * twinkle;
    gl_PointSize += 26. * uPixel * vGlint;
    vColor = color * light * 2.1;
  }
`;async function vg(s,e,t,n,i,r){let[a,o,l]=t,c=Rt(1231),h=s.geometry;await document.fonts.load('400 200px "Noto Serif SC"',o+l);let u=Yc(a),f=Yc(o.slice(a.length)),d=Yc(l),p=new Float32Array(e*3),b=new Float32Array(e*3);for(let E=0;E<e;E++){let R=c();if(R<.6){let[I,D]=u(c);p.set([I,D,1],E*3)}else if(R<.68){let[I,D]=f(c);p.set([I+a.length/2+.5,D,2],E*3)}if(c()<.8){let[I,D]=d(c);b.set([I,D,1],E*3)}}h.setAttribute("aEnd",new ve(p,3)),h.setAttribute("aLine",new ve(b,3));let g={...n,uFocus:{value:8},uCore:{value:new F},uT:{value:0},uBlaze:{value:1},uCalm:{value:i?1:0},uFlow:{value:r},uEnd:{value:1},uLine:{value:1}},m={glslVersion:"300 es",uniforms:g,blending:ut,transparent:!0,depthWrite:!1,depthTest:!1},x=new ht(h,new ze({...m,vertexShader:uw,fragmentShader:`in vec3 vColor; in float vGlint; out vec4 color; ${Yn}
      void main() {
        float light = disc();
        if (vGlint > 0.) {
          vec2 p = abs(gl_PointCoord - .5) * 2.;
          float rays = exp(-min(p.x, p.y) * 24. - length(p) * 3.);
          light = exp(-dot(p, p) * (2.6 + 44. * vGlint)) + rays * vGlint;
        }
        color = vec4(vColor * light, 1.);
      }`})),v=new Gt(2,2),y=new Ps;y.setAttribute("position",v.attributes.position),y.setIndex(v.index);let w=h.attributes.aSeed.array,A=[];for(let E=0;E<e;E+=3)(48*w[E*4]-r+48)%48<17&&A.push(...w.subarray(E*4,E*4+4));let M=A.length/4;y.setAttribute("aSeed",new Gn(new Float32Array(A),4)),y.instanceCount=M;let _=new Ye(y,new ze({...m,side:Et,vertexShader:hw,fragmentShader:`in vec3 vColor; in vec2 vAt; out vec4 color;
      void main() {
        float s = .5 + .5 * vAt.x, r = vAt.y * vAt.y;
        float light = s * s * (1. - smoothstep(.89, 1., s));
        color = vec4(vColor * light * (exp(-r * 7.) + .16 * exp(-r * 2.)), 1.);
      }`})),S=new Ye(v,new ze({...m,vertexShader:`uniform vec3 uCore; out vec2 vAt;
      void main() { vAt = position.xy; gl_Position = projectionMatrix * vec4(uCore + position * 14., 1.); }`,fragmentShader:`uniform float uT; in vec2 vAt; out vec4 color;
      void main() {
        float d = dot(vAt, vAt);
        vec3 haze = vec3(.0014, .003, .013) * exp(-4. * d) + vec3(.003, .008, .032) * exp(-30. * d);
        // Keep a little blue light in the distance, with darkness around the sides.
        vec2 axis = vec2(vAt.x - .52 * vAt.y, vAt.y);
        haze *= mix(1., .24 + .32 * exp(-dot(axis, axis) * 68.), smoothstep(.95, 1.58, uT));
        float pin = (.92 * exp(-d * 3200.) + .22 * exp(-d * 290.)) * (1. - smoothstep(.06, .43, uT));
        color = vec4((haze + pin * vec3(.76, .84, 1.)) * smoothstep(0., .10, uT) * (1. - smoothstep(1.8, 4.2, uT)), 1.);
      }`})),P=[x,_,S];for(let E of P)E.frustumCulled=!1,E.renderOrder=8,E.visible=!1;return{objects:P,uniforms:g,thin(E){y.instanceCount=Math.floor(M*E)},update(E){g.uT.value=E,_.visible=E<bg,S.visible=E<4.2},fit(E){g.uEnd.value=Math.min(1.75,E*.86/3.2),g.uLine.value=Math.min(.8,E*.88/l.length)}}}var dw=8,go=.14,Ws=.38,yg=s=>{let e=Math.min(.97,s.at+37/s.length),t=s.curve.getTangentAt(e).setY(0).normalize(),n=s.curve.getPointAt(e).setY(_n),i={uMouth:{value:n},uWay:{value:t},uEnd:{value:60},uSpin:{value:0},uCalm:{value:0},uRim:{value:0},uHelix:{value:0},uPitch:{value:new F}};return{at:e,mouth:n,way:t,tube:i,uniforms:i}};async function Mg({scene:s,lens:e,path:t,sink:n,horse:i,hero:r,road:a,lights:o,sky:l,camera:c,still:h,budget:u,reduced:f,ending:d,film:p,music:b}){let g=Array.from({length:5*Math.ceil((o.homes.length+1)/5)},()=>new ct);a.uniforms.uArrowArm.value=o.homes.length%5;let m=Z0(u.road,e,n.tube,g);n.tube.uCalm.value=f?1:0;let x=po(9.35,f),v=nd(9.35,f),y=await vg(r,u.hero,d,e,f,.5*Y0(v)),w=[i.group,...r.objects,...a.objects,...o.objects,...m.objects];for(let me of[m,y])s.add(...me.objects);a.uniforms.uSinkAt.value=n.at*t.length;let A=i.group.getWorldDirection(new F),M=Math.atan2(A.x,A.z),_=Math.atan2(n.way.x,n.way.z),S=t.horse.clone().sub(t.curve.getPointAt(t.at)),P=new F,E=new F,R=new F,I=new F,D=new F,N=new F,O=new F,C=new F,U={floor:new F,way:new F},z={floor:new F,way:new F},H={floor:new F,way:new F},W=(n.at-t.at)*t.length;n.tube.uEnd.value=x+9;let X=null,J=0,de=!1,ue=!1,q=!1,Z=0,Y=0,fe="",K=!1,pe=!1;function Oe(me,be){if(me<0){let Ie=Math.max(0,n.at+me/t.length);be.floor.copy(t.curve.getPointAt(Ie)),be.way.copy(t.curve.getTangentAt(Ie)).setY(0).normalize()}else ch(me,n.mouth,n.way,be.floor,be.way),be.floor.y-=_n;return be}function oe(){de=!0,c.updateMatrixWorld(),r.uniforms.uDim={value:1},y.uniforms.uCore.value.copy(m.uniforms.uGlowAt.value).applyMatrix4(c.matrixWorldInverse);for(let me of y.objects)me.visible=!0}function Me(me){me!==fe&&(fe=me,document.getElementById("ending").textContent=me)}return{tunnel:m,burst:y,x:0,y:0,area:{},get arrow(){return X===null?J:0},get clock(){return X},get after(){return X===null?-1:X-9.35},get started(){return X!==null},get touched(){return de},get over(){return q},get dash(){return lh(X??0)},start(){X??=0},thin(me){m.thin(me),y.thin(me)},resize(me,be){K=me/be<1,m.uniforms.uAspect.value=me/be;let Ie=a.uniforms,B=1/t.length,ge=me/be>=1.2,Ee=ge?13:5.6,ke=.97,ye=ae=>{R.copy(t.curve.getPointAt(Math.min(1,ae)));let Se=R.distanceTo(h.position);return R.project(h),Se};for(;ke>t.at+(Ee+1.5)*B&&!(ye(ke)<30&&R.x<(ge?.62:.86));ke-=.003);Ie.uArrowLong.value=Ee,Ie.uArrowGap.value=Ee/2.9,Ie.uArrowAt.value=ke*t.length-Ee;let k=t.curve.getPointAt(ke-Ee*B*.5,Ie.uArrowHome.value);g.forEach((ae,Se)=>{let Re=o.homes[Se]&&o.uniforms.uBlank.value[Se]<2,le=Re?o.homes[Se]:k;ae.set(le.x,le.y,le.z,Re?-td(Se,0):.48)});let T=1/0,V=-1/0,ie=1/0,te=-1/0;for(let ae=0;ae<=8;ae++){ye(ke-Ee*B*ae/8);let Se=(R.x+1)/2*me,Re=(1-R.y)/2*be;T=Math.min(T,Se),V=Math.max(V,Se),ie=Math.min(ie,Re),te=Math.max(te,Re)}this.x=(T+V)/2,this.y=(ie+te)/2;let G=Math.max(140,V-T+60),he=Math.max(96,te-ie+70);this.area={left:this.x-G/2+"px",top:this.y-he/2+"px",width:G+"px",height:he+"px"},y.uniforms.uBlaze.value=(K?.75:1)*(f?.55:1),y.fit(2*dw*Math.tan(h.fov*Math.PI/360)*h.aspect)},point(me,be,Ie){let B=a.uniforms,ge=be?1:0;return X!==null?(B.uArrowLeft.value=X-.48,B.uArrow.value=J*J*(3-2*J)*(1-nt(.55,1.05,B.uArrowLeft.value)),0):(J+=Math.sign(ge-J)*Math.min(me/(be?1.4:.5),Math.abs(ge-J)),B.uArrow.value=J*J*(3-2*J),B.uArrowOver.value+=((Ie?1:0)-B.uArrowOver.value)*(1-Math.exp(-me*8)),J)},update(me,be){if(q)return;if(X===null){R.subVectors(c.position,h.position),me>0&&E.subVectors(R,P).multiplyScalar(1/me),P.copy(R);return}X+=me;let{along:Ie,pace:B}=lh(X),ge=X-9.35,Ee=nt(6-.8,6.75+.7,X),ke=X<6.75?(Ie-1)*W:po(Math.min(X,9.35),f),ye=ge<0?nd(X,f):K0(ge,v);if(ge>0&&(Y+=ye*Math.min(me,ge)),ge<go){de&&i.update(me*B),o.uniforms.uLeft.value.forEach((_e,xe,Ce)=>{Ce[xe]=td(xe,X)}),Oe(ke+Y,U),U.floor.addScaledVector(S,1-nt(0,2.8,X)),i.group.position.copy(U.floor),r.uniforms.uDeep.value=a.uniforms.uDeep.value=1-nt(0,2.4,X);let ce=nt(0,6-.5,X),Pe=U.way;Math.abs(ke)<=4&&(Pe=ch((ke+4)**2/16,n.mouth,n.way,R,I));let Te=ke<-4?M+(_-M)*ce:Math.atan2(Pe.x,Pe.z),Ae=(f?-.012:-.044)*4*ce*(1-ce);i.group.rotation.set(-Math.asin(Pe.y),Te,Ae,"YXZ"),i.follow(),r.uniforms.uBack.value.copy(U.way).negate().setY(.12);let Je=nt(6.75+.9,9.35,X),j=nt(6.75-.55,6.75+.35,X);r.uniforms.uLit.value.set(1.3,.66,.045).multiplyScalar(j).lerp(R.set(2.4,1.55,.42),Je),a.uniforms.uHorse.value=n.at+ke/t.length,!ue&&X>=6&&(ue=!0,i.leap(()=>lh(X).pace))}Z+=me*(f?.4:1)*(.55+1.9*nt(1,6,X)*(1-.84*nt(6-.6,6.75+.6,X)));let{close:k,travel:T,roll:V,helix:ie}=q0(X),te=m.uniforms;for(let ce of m.objects)ce.visible=ge<Ws;te.uClose.value=k,te.uTravel.value=T,te.uSpin.value=Z,te.uRim.value=nt(.96,1.78,X),te.uHelix.value=ie;let G=nt(1.1,4.5,X)*(f?.45:1);te.uPitch.value.set(K?.09:.64-.17*G,K?.55-.09*G:.23,K?.87:1),te.uFlow.value+=me*(f?.85:2.6)*nt(.1,4.6,X),te.uSpeed.value=ye*nt(6.75,6.75+.42,X);let he=nt(-.92,0,ge);ch(x+9-7.9*he+Y,n.mouth,n.way,te.uGlowAt.value,R),te.uGlowAt.value.y-=(_n-2.12)*he,te.uSwell.value=(1-.61*he)*(1-.62*nt(-.08,.08,ge)),te.uGlow.value=(.3+.6*nt(6.75,9.35,X))*nt(6+.5,6.75+.7,X)*(1-nt(-.025,.095,ge))*(K?.74:1)*(f?.78:1),a.uniforms.uPull.value=V,a.uniforms.uFar.value=nt(6.75-1.2,6.75-.2,X),l.uPulled.value=ge<Ws?X:0,l.uNight.value=ge<Ws?1-.75*nt(6.75-.2,6.75+.8,X):1;let ae=Math.min(1,X/(K?3.7:5.2)),Se=1-(1-ae)**3*(1+3*ae),Re=K?.62:1;if(ge<Ws){let ce=5.4+(K?2.2:1.5)*Ee,Pe=(4.7+(1.75-4.7)*Ee)*Re,Te=ke+Y;Oe(Te-ce,z),Te-ce<5&&X>4.3&&(Oe(Te-ce-2,H),R.copy(H.floor),Oe(Te-ce+2,H),z.way.lerp(R.subVectors(H.floor,R).normalize(),1-nt(2,5,Te-ce)).normalize()),Oe(Te,H),I.set(-z.way.z,0,z.way.x).normalize(),D.copy(z.floor).addScaledVector(I,Pe),D.y+=2+1.15*nt(3.4,6.75,X),te.uEye.value=Te-ce,N.copy(H.floor).setY(H.floor.y+1.5-.3*Ee),Oe(Te+11,H),N.lerp(C.copy(H.floor).setY(H.floor.y+_n*.82),.3-.04*Ee);let Ae=1-nt(4.3,6.75,X);Ae>0&&(R.subVectors(n.mouth,U.floor).setY(0).normalize(),I.set(-R.z,0,R.x),C.copy(U.floor).addScaledVector(R,K?-11:-7.7).addScaledVector(I,K?1:4.55),C.y=K?5.5:2.65,D.lerp(C,Ae),C.copy(U.floor).addScaledVector(I,K?.65:2.1),C.y=K?3.4:2.12,N.lerp(C,Ae)),O.copy(be),Se<1&&(R.subVectors(U.floor,t.horse),c.position.copy(h.position).add(P).addScaledVector(E,.5*(1-Math.exp(-2*X))).add(R),O.add(R)),c.position.lerp(D,Se),c.lookAt(O.lerp(N,Se))}!de&&ge>=0&&oe();let le=f?0:9*nt(6.75-.6,9.35,X)*(1-nt(.5,3,ge));if(c.fov=h.fov+le,c.updateProjectionMatrix(),c.updateMatrixWorld(),e.uScale.value=p.height*c.projectionMatrix.elements[5]/2,b&&!pe&&X>=6&&(pe=!0,b.swell(1.3,9.35-6)),ge<go&&(e.uFocus.value=c.position.distanceTo(i.group.position)),!!de){y.update(ge),i.mesh.visible=ge<go,i.mesh.material.opacity=1-nt(.02,go,ge),r.uniforms.uDim.value=i.mesh.material.opacity;for(let ce of r.objects)ce.visible=ge<go;if(ge>=Ws)for(let ce of w)ce.visible=!1;if(e.uDim.value=ge<Ws?(1-nt(0,Ws,ge))**2:.8*nt(1.8,4.2,ge),p.fade.value=1-nt(ft.leave+.5,ft.dark,ge),Me(ge<ft.end-.3?"":ge<ft.ask-.1?d[0]:ge<ft.turn?d[1]:ge<ft.dark?d[2]:""),ge>=ft.hush&&b&&(b.fadeOut(ft.dark-ft.hush),b=null),document.body.classList.toggle("dark",ge>=ft.leave+.4),ge>=ft.act3){q=!0;for(let ce of y.objects)ce.visible=!1;document.body.dataset.act="3",document.dispatchEvent(new CustomEvent("act3"))}}},warm(me){let be=[i.mesh,...m.objects,...y.objects],Ie=be.map(B=>B.visible);for(let B of be)B.visible=!0;me(),be.forEach((B,ge)=>{B.visible=Ie[ge]})}}}var Xi=(s,e,t)=>s*(1-t)+e*t,pw=(s,e,t)=>({x:Xi(s.x,e.x,t),y:Xi(s.y,e.y,t),scale:Xi(s.scale,e.scale,t),tilt:Xi(s.tilt,e.tilt,t),opacity:Xi(s.opacity,e.opacity,t)}),ph=class{constructor(e=!1){this.reduced=e,this.phase="closed",this.amount=0}open(e,t){this.origin={...e},this.start=t,this.amount=0,this.phase="opening"}close(e){this.phase!=="open"&&this.phase!=="opening"||(this.start=e,this.departure=this.amount,this.phase="closing")}sample(e,t){let n=this.origin;if(this.phase==="opening"){let i=this.progress(e,850);this.amount=i,i===1&&(this.phase="open")}else if(this.phase==="closing"){let i=this.progress(e,612*this.departure),r=i*i*(3-2*i);n=this.departure===1?t:pw(this.origin,t,r),this.amount=this.departure*(1-i),i===1&&(this.phase="closed")}return{orb:n,amount:this.amount}}progress(e,t){return this.reduced||!t?1:Math.min(1,Math.max(0,(e-this.start)/t))}};function Sg(s,e,t){let n=s/e>1.3,i=Math.min(e*.44,Math.max(s<720?142:132,Math.min(186,s*.067))),r=Math.min(e*.71,Math.max(1,e-i-30),(n?s*.56:s-44)/t);return{width:r*t,height:r,x:s*(n?.645:.5),y:Math.min(e*.46,e-i-r/2)}}function wg({orb:s,amount:e},t){let n=Math.min(1,e/.28),i=1-(1-n)**3,r=Math.max(0,(e-.28)/(1-.28)),a=r+Math.sin(r*Math.PI*2)*-.06;return{frame:i,scan:a,x:Xi(s.x,t.x,i),y:Xi(s.y,t.y,i),width:Xi(40*s.scale,t.width,i),height:Xi(40*s.scale,t.height,i)}}var mw=340,bo=48,xo=64;function Tg(s,e){let t=new ph(e),n=M=>s.querySelector(M),i=n("figure"),r=n(".crop"),a=n(".shade"),o=n(".caption"),l=n("img"),c=document.createElement("div"),h=document.createElement("canvas"),u=h.getContext("2d"),f=Rt(5);c.className="marks",c.innerHTML="<i></i><i></i><i></i><i></i>",h.className="air",s.append(c,h);let d=Array.from({length:mw},()=>[f(),f(),f(),f()]),p,b,g=null,m={x:0,y:0};function x(){b=Sg(innerWidth,innerHeight,l.naturalWidth/l.naturalHeight),i.style.width=b.width+"px",i.style.height=b.height+"px",i.style.left=b.x-b.width/2+"px",i.style.top=b.y-b.height/2+"px",o.style.left=b.x+"px",o.style.top=b.y+b.height/2+22+"px";let M=Math.min(1.5,devicePixelRatio);h.width=innerWidth*M,h.height=innerHeight*M,u.setTransform(M,0,0,M,0,0)}function v(){let M=document.createElement("canvas"),_=M.getContext("2d",{willReadFrequently:!0});M.width=xo,M.height=bo,_.drawImage(l,0,0,xo,bo),g=_.getImageData(0,0,xo,bo).data}function y(){let M=`perspective(1400px) rotateX(${(-m.y*2.6).toFixed(3)}deg) rotateY(${(m.x*3.4).toFixed(3)}deg)`;return i.style.transform=M,M}function w(M){let _=wg(M,b),{scan:S,frame:P}=_,E=M.amount>0&&M.amount<1;c.style.width=_.width+14+"px",c.style.height=_.height+14+"px",c.style.transform=`translate3d(${_.x-_.width/2-7+m.x*9}px,${_.y-_.height/2-7+m.y*7}px,0) ${y()}`,c.style.opacity=Math.min(1,P*3),r.style.clipPath=S<1?`inset(0 0 ${(100-S*100).toFixed(2)}% 0)`:"",a.style.opacity=Math.min(1,M.amount*1.6),u.clearRect(0,0,innerWidth,innerHeight),h.hidden=!E,E&&A(M,_)}function A({orb:M,amount:_},{x:S,y:P,width:E,height:R,frame:I,scan:D}){let N=S-E/2,O=P-R/2,C=O+R*D,U=I*(1-D)**.7;u.globalCompositeOperation="lighter",u.lineWidth=1;for(let[X,J]of[[N,C],[N+E,C],[N+E*.5,C]]){let de=u.createLinearGradient(M.x,M.y,X,J);de.addColorStop(0,`rgba(190,215,255,${.55*U})`),de.addColorStop(1,`rgba(150,195,255,${.1*U})`),u.strokeStyle=de,u.beginPath(),u.moveTo(M.x,M.y),u.lineTo(X,J),u.stroke()}if(D<=0||D>=1)return;let z=Math.min(1,D*12,(1-D)*12),H=u.createLinearGradient(0,C-40,0,C+5);H.addColorStop(0,"rgba(120,175,255,0)"),H.addColorStop(.88,`rgba(150,200,255,${.2*z})`),H.addColorStop(1,"rgba(150,200,255,0)"),u.fillStyle=H,u.fillRect(N,C-40,E,45),u.fillStyle=`rgba(225,238,255,${.9*z})`,u.fillRect(N-5,C-.6,E+10,1.2);let W=Math.min(bo-1,Math.floor(D*bo));d.forEach(([X,J,de,ue],q)=>{let Z=(_*(3+2*ue)+J)%1,Y=N+E*X,fe=C+(1-Z)**1.6*R*(.05+.22*de)+1,K=(W*xo+Math.floor(X*xo))*4,pe=.7+1.5*ue*ue;u.fillStyle=`rgba(${g[K]*.6+100},${g[K+1]*.6+102},${g[K+2]*.6+104},${(.15+.85*Z)*z})`,u.beginPath(),u.arc(Y+Math.sin(q+Z*5)*6*(1-Z),fe,pe,0,7),u.fill()})}return{get open(){return!s.hidden},get centre(){return b.x},get busy(){return t.phase==="opening"||t.phase==="closing"},async show(M,_,S){l.src=_;let P;await Promise.race([l.decode(),new Promise((R,I)=>{P=setTimeout(I,3e4)})]).finally(()=>clearTimeout(P)),l.alt=M.note,n("time").textContent=uh(M.date),n("p").textContent=M.note,n("small").textContent=M.detail||"",p=S,s.hidden=!1,x(),e||v();let E=performance.now();t.open(p(),E),w(t.sample(E,p())),s.dataset.flight=t.phase},close(){t.close(performance.now()),s.dataset.flight=t.phase},look(M,_){!s.hidden&&!e&&(Math.abs(M-m.x)>.001||Math.abs(_-m.y)>.001)&&(m={x:M,y:_},t.phase==="open"&&w({orb:p(),amount:1}))},frame(M){if(s.hidden||t.phase==="open")return!1;let _=t.sample(M,p());return s.dataset.flight=t.phase,w(_),t.phase!=="closed"?!1:(s.hidden=!0,!0)},resize(){s.hidden||(x(),t.phase==="open"&&w({orb:p(),amount:1}))}}}var Eg=1.36,gw=jf*Eg,pt=s=>document.getElementById(s),bw=new URLSearchParams(location.search);async function xw(){window.opening?.(.4),document.body.classList.add("dawn");let s=ASSETS.story,e=ng(),t=navigator.userAgentData?.mobile??/Android|iPhone|iPad/i.test(navigator.userAgent),n=tg(eg({mobile:t,cores:navigator.hardwareConcurrency,memory:navigator.deviceMemory})),i=matchMedia("(prefers-reduced-motion: reduce)").matches,r=new Ur({canvas:pt("film"),antialias:!1,alpha:!1,powerPreference:"high-performance"});r.autoClear=!0;let[a,o]=await Promise.all([_0(ASSETS.horse,G=>window.opening?.(.45+.5*G)),T0(s.year,n.hero,ASSETS.numbers)]);a.group.scale.setScalar(Eg),a.group.position.copy(e.horse),M0(a.group,e.tangent,e.turn),a.update(0);let l={uTime:{value:0},uDim:{value:1},uScale:{value:1},uPixel:{value:1},uFocus:{value:8},uAperture:{value:.042}},c=new Pn,h=new Pt(34,1,.1,400),u=h.clone(),f=C0(s.events.length,s.blankLights),d=yg(e),p=I0(a,o.points,n.hero,l),b=ig(e,n.road,l,d.tube),g=Q0(f.map(G=>({blank:G.event===void 0})),l,d.uniforms),m=ag(l,d.uniforms),x=L0({lens:l,hero:p.uniforms,contour:o.contour,lights:g.uniforms,count:f.length,events:s.events.length,reduced:i}),v=cg(s,o.contour,l,p,i),y=h.clone();p.uniforms.uCalm.value=i?1:0,c.add(a.group);for(let G of[m,p,b,g,x,v])c.add(...G.objects);p.uniforms.uBack.value.copy(e.tangent).negate().setY(.12);let w=s0(r),A=new $c(f.map(G=>G.time)),M=new Jc,_=new hh,S=Tg(pt("viewer"),i),P=gg(pt("sound"),ASSETS.audio);P.prepare(),pt("credit").textContent=s.track,pt("credit").title="\u53CB\u8C0A\u5730\u4E45\u5929\u957F \xB7 \u97F3\u4E50\u76D2\u6F14\u594F\uFF0C\u4F9D\u636E J. Elouis 1806 \u5E74\u7248";let E=await Mg({scene:c,lens:l,path:e,sink:d,horse:a,hero:p,road:b,lights:g,sky:m,camera:h,still:u,budget:n,reduced:i,ending:s.ending,film:w,music:P}),R={x:.5,y:.5,sx:0,sy:0},I=new Set,D=0,N=null,O=0,C=f.map((G,he)=>{if(G.event===void 0)return{item:G,i:he};let ae=s.events[G.event],Se=document.createElement("button");Se.className="memory",Se.disabled=!0;let Re=document.createElement("span"),le=document.createElement("time");le.textContent=uh(ae.date).slice(5),Re.append(le,ae.note),Se.append(Re),pt("sky").append(Se);let ce={item:G,i:he,event:ae,button:Se,date:le,day:le.textContent,x:0,y:0,near:1};return Se.setAttribute("aria-label",`${ce.day} ${ae.note}`),Se.onclick=()=>Ie(ce),ce}),U=C.filter(G=>G.button),z=new F,H=new F,W=new F,X=0;function J(){X=devicePixelRatio;let G=innerWidth,he=innerHeight,ae=G/he,Se=ae>=1.2,Re=Math.min(devicePixelRatio,2,Math.sqrt(n.pixels/(G*he)));r.setPixelRatio(Re),r.setSize(G,he,!1);let[le,ce]=[r.domElement.width,r.domElement.height];w.resize(le,ce),h.fov=u.fov=Se?34:46,h.aspect=u.aspect=ae,z.set(Se?0:-1.5,1.34,0),H.set(z.x,1.95,Se?8.2*Math.max(1,1.62/ae):9.4),u.position.copy(H),u.lookAt(z),u.updateProjectionMatrix(),u.updateMatrixWorld(),h.updateProjectionMatrix(),l.uScale.value=ce*h.projectionMatrix.elements[5]/2,l.uPixel.value=Math.max(.75,ce/1080);let Pe=2*H.z*Math.tan(h.fov*Math.PI/360)*ae;p.uniforms.uCentre.value.set(z.x,z.y,0),p.uniforms.uYear.value=Math.min(1,Pe*.88/5.4),N===null&&(y.copy(u),y.position.z-=i?0:.55,y.lookAt(z),y.updateMatrixWorld(),v.resize(G,he,Re,y));let Te=N0(e,u,G,he),Ae=H0(U.map(({event:_e})=>[..._e.note].length),Te),Je=V0(s.blankLights,Ae,Te);document.body.classList.toggle("taking-turns",Ae.some(_e=>_e.alone));let j=u.getWorldDirection(new F);for(let{item:_e,i:xe}of C){let Ce=_e.event===void 0?Je[_e.blank]:Ae[_e.event];_e.event!==void 0?(C[xe].button.style.fontSize=Ce.size+"px",C[xe].button.style.setProperty("--drop",Ce.drop+"px"),C[xe].button.style.setProperty("--shift",(Ce.shift??0)+"px")):g.uniforms.uBlank.value[xe]=Ce.hidden?2:1,W.set(Ce.x*2-1,1-Ce.y*2,.5).unproject(u).sub(u.position).normalize(),g.homes[xe].copy(u.position).addScaledVector(W,Ce.depth/W.dot(j))}x.resize(le,ce),x.chart?.set(G0(Ae,Te).map(({from:_e,to:xe,line:Ce})=>({from:_e,to:xe,line:Ce.map(({x:ne,y:re,depth:Ne})=>(W.set(ne*2-1,1-re*2,.5).unproject(u).sub(u.position).normalize(),u.position.clone().addScaledVector(W,Ne/W.dot(j))))}))),E.resize(G,he),S.resize()}let de=null,ue,q=null,Z=null,Y=pt("cursor"),fe=i0(Y);function K(G,he){clearTimeout(ue),pt("hint").classList.toggle("on",!!G),G&&(pt("hint").textContent=G),pt("hint").classList.toggle("opening",!A.started),he&&(ue=setTimeout(()=>pt("hint").classList.remove("on"),he*1e3))}function pe(){let G=U.filter(({button:Re})=>Re.classList.contains("lit")),he=Re=>Math.hypot(Re.x-Z.x,Re.y-Z.y),Se=G.find(({button:Re})=>Re===document.activeElement)??(Z&&G.length?G.reduce((Re,le)=>he(le)<he(Re)?le:Re):q);q?.button.classList.toggle("near",q===Se),Se?.button.classList.add("near"),q=Se}function Oe(G,he){Math.hypot(G-Z?.x,he-Z?.y)>3&&(O=0),Z={x:G,y:he},ke||(R.x=G/innerWidth,R.y=he/innerHeight),fe.move(G,he);let ae=document.elementFromPoint(G,he)?.closest("button")??null;ae!==de&&(de?.classList.remove("targeted"),ae?.classList.add("targeted"),de=ae,Y.classList.toggle("over",!!ae&&ae.id!=="begin"))}function oe(){Y.classList.add("click"),setTimeout(()=>Y.classList.remove("click"),160)}addEventListener("pointermove",G=>{Ee.inSky||Oe(G.clientX,G.clientY),G.pointerType==="touch"&&Y.classList.remove("on")}),addEventListener("pointerdown",G=>{Z={x:G.clientX,y:G.clientY},oe()}),document.documentElement.addEventListener("pointerleave",()=>Y.classList.remove("on"));let Me=!1;document.querySelector("nav").inert=!0;function me(){Me||(Me=!0,document.body.classList.remove("dawn"),document.querySelector("nav").inert=!1)}function be(){if(N===null){if(!M.stands)return M.finish();N=D,k=0,s.question||A.start(),me(),P.start(),P.feedback("tap",{delay:.065}),K(""),pt("begin").hidden=!0}}document.addEventListener("act3",()=>location.reload(),{once:!0});async function Ie(G){if(S.open||A.held||E.started||Ee.away)return;A.held=!0,document.body.classList.add("viewing"),G.button.classList.remove("targeted");let he=setTimeout(()=>K(s.texts.photoLoading),700);try{P.feedback("spark",{level:.85,pan:(G.x/innerWidth-.5)*.8}),await S.show(G.event,await ASSETS.picture(G.event.photo),()=>({x:G.x,y:G.y,scale:.16*G.near,tilt:0,opacity:0})),clearTimeout(he),document.querySelector("main").inert=!0,S.from=G,pt("close").focus({preventScroll:!0,focusVisible:!1}),K(""),I.add(G)}catch{clearTimeout(he),A.held=!1,document.body.classList.remove("viewing"),K(s.texts.photoFailed,6)}}function B(){S.open&&(pt("viewer").dataset.flight!=="closing"&&P.feedback("tap",{level:.85}),S.close(),K(""))}function ge(){if(!(E.started||A.held||pt("arrow").disabled)){P.feedback("tap"),E.start(),fe.hide(),K(""),pt("arrow").disabled=!0;for(let{button:G}of U)G.disabled=!0;document.body.classList.add("leaving")}}let Ee=n0({hero:p,horse:a,line:A,viewer:S,closePhoto:B,music:P,reduced:i,restore:()=>{V=void 0,requestAnimationFrame(te)}});pt("arrow").onclick=G=>G.shiftKey?ge():Ee.next(),pt("arrow").setAttribute("aria-label",s.texts.next),pt("begin").onclick=be,pt("viewer").onclick=B,addEventListener("keydown",G=>{G.key==="Escape"&&B(),(G.key==="Enter"||G.key===" ")&&N===null&&!G.repeat&&!document.activeElement?.closest("button")&&(G.preventDefault(),be())}),pt("begin").setAttribute("aria-label",s.question||s.year),document.title="\u65B0\u5E74\u5FEB\u4E50",pt("close").setAttribute("aria-label",s.texts.close),pt("screen").setAttribute("aria-label",s.texts.fullscreen),pt("screen").onclick=()=>(P.feedback("tap"),document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.());let ke=!1;pt("hand").setAttribute("aria-label","\u56FA\u5B9A\u89C6\u89D2"),pt("hand").onclick=()=>{P.feedback("tap"),ke=!ke,pt("hand").setAttribute("aria-pressed",String(ke)),pt("hand").setAttribute("aria-label",ke?"\u6062\u590D\u9F20\u6807\u89C6\u5DEE":"\u56FA\u5B9A\u89C6\u89D2"),ke&&(R.x=R.y=.5)};let ye=0,k=-1;function T(G,he){D+=G,l.uTime.value=D;let ae=p.uniforms.uShow.value=M.update(G);if(ae>=R0&&me(),k>=0){let ne=k;k+=G,ne<li&&k>=li&&P.sound("digit",{step:3,level:.55}),ne<li+Qc&&k>=li+Qc&&P.sound("spark",{level:.65})}k>=li+Qc&&A.start();let Se=A.shown,Re=A.update(G),le=A.clock??-1,ce=E.started?E.dash:null,Pe=ce?ce.pace:1;for(let ne=Se;ne<Re;ne++)g.uniforms.uAge.value[ne]=0;if(ye+=G*gw*Pe*(ce?ce.treadmill:1),E.touched||a.update(G*(a.clip==="run"?Pe:1)),p.uniforms.uSince.value=le,p.uniforms.uTurn.value=k,p.uniforms.uStood.value=s.question?k<0?-9:k-li:ae-mn,v.uniforms.uGo.value=s.question?k:le,p.uniforms.uPace.value=b.uniforms.uPace.value=Pe,b.uniforms.uTravel.value=ye,b.uniforms.uGrow.value=nt(.9,3.2,le),a.mesh.material.opacity=nt(1.9,2.5,le),a.mesh.visible=le>1.9&&!E.touched,le>1.6&&v.objects[0].visible){for(let ne of v.objects)ne.visible=!1;v.dispose()}le<0?l.uDim.value=.5:E.touched||(l.uDim.value+=((A.held?.72:1)-l.uDim.value)*(1-Math.exp(-G*4))),R.sx+=(R.x-.5-R.sx)*(1-Math.exp(-G*2)),R.sy+=(R.y-.5-R.sy)*(1-Math.exp(-G*2));let Te=i?0:1,Ae=1-nt(0,3,le);if(h.position.set(H.x+Te*(R.sx*.42+.07*Math.sin(D*.21)),H.y+Te*(-R.sy*.16+.04*Math.sin(D*.17)),H.z-.55*Ae*Te+.08*Math.sin(D*.13)*Te),h.lookAt(z),h.updateMatrixWorld(),ae<mn+1||le<0){let ne=nt(Wi-.1,mn+.3,ae);m.uPoint.value.copy(p.uniforms.uCentre.value).sub(h.position).normalize(),m.uWake.value.set(i||ne===1?9:1.9*ne,i?ne:Math.min(1,ne*1.6)),w.grain.value=ne}l.uFocus.value=h.position.distanceTo(e.horse),m.uShift.value.set(R.sx*Te,R.sy*Te),Object.assign(x.uniforms.uLean.value,{x:R.sx*Te,y:R.sy*Te}),le<.5&&(W.set(R.sx*2,-R.sy*2,.5).unproject(h).sub(h.position),W.multiplyScalar(-h.position.z/W.z).add(h.position),p.uniforms.uPoint.value.set(W.x,W.y,Te*Math.min(1,Math.hypot(R.sx,R.sy)*12))),x.update(G,le,U.map(({i:ne})=>g.uniforms.uAge.value[ne]),E.started);let Je=A.shown===f.length&&g.uniforms.uAge.value.every(ne=>ne>2.2),j=Je&&!A.held&&!E.started;O=A.held||E.started?0:O+G;let _e=O>3.5?.5-.5*Math.cos((O-3.5)*2.1):0,xe=U.find(ne=>!I.has(ne)&&ne.button.classList.contains("lit")),Ce=E.point(G,j,de===pt("arrow")||document.activeElement===pt("arrow")||_e>.5);if(Object.assign(pt("arrow").style,E.area),pt("arrow").disabled=!j||Ce<.6,E.update(G,z),b.uniforms.uDeep.value>0){let ne=a.group.getWorldDirection(W),re=a.group.position;a.tread(b.uniforms.uHoof.value),b.uniforms.uBody.value.set(re.x,re.z,ne.x,ne.z),a.centre(p.uniforms.uChest.value).add(re)}for(let ne of C){let re=g.uniforms.uAge.value;if(re[ne.i]<0)continue;re[ne.i]+=G;let Ne=g.uniforms.uHome.value[ne.i].copy(g.homes[ne.i]);if(Ne.y+=.05*Math.sin(D*.5+ne.i*2.1),!ne.button)continue;let $e=g.uniforms.uHover.value,vt=ne.button===de||ne.button===document.activeElement||ne===q&&document.body.classList.contains("taking-turns")?1:ne===xe?.75*_e:0;$e[ne.i]+=(vt-$e[ne.i])*(1-Math.exp(-G*9)),W.copy(Ne);let mt=W.distanceTo(h.position);if(W.project(h),ne.x=(W.x+1)/2*innerWidth,ne.y=(1-W.y)/2*innerHeight,ne.near=Math.min(1.25,Math.max(.45,9/mt)),ne.button.style.transform=`translate3d(${ne.x}px,${ne.y}px,0)`,!(re[ne.i]<us)){if(!i){let Un=P0(ne.day,re[ne.i]-us);ne.date.textContent!==Un&&(ne.date.textContent=Un)}ne.button.classList.contains("lit")||(ne.button.disabled=!1,ne.button.classList.add("lit"),q?.button.classList.remove("near"),q=ne,Z=null)}}pe(),S.look(R.sx*Te,R.sy*Te),S.frame(he)&&(A.held=!1,document.body.classList.remove("viewing"),document.querySelector("main").inert=!1,S.from.button.focus({preventScroll:!0,focusVisible:!1}),S.from.button.blur())}let V,ie=()=>w.render(c,h,D);function te(G){if(Ee.inSky)return;let he=G-(V??G);V=G,devicePixelRatio!==X&&J();let ae=Math.min(he,50)/1e3;T(ae,G),Ee.update(ae,E.started),!Ee.inSky&&(requestAnimationFrame(te),ie(),!bw.has("fixed")&&_.frame(he)&&(b.thin(_.scale),E.thin(_.scale),p.thin(Math.max(.5,_.scale))))}await Promise.all([document.fonts.load("400 20px "+dh(s.credit),s.credit),document.fonts.load(`${ad} 20px ${od}`,s.question)]).catch(()=>{}),addEventListener("resize",J),J(),E.warm(ie),await new Promise(requestAnimationFrame),Ee.prepare(),await new Promise(G=>setTimeout(G,40)),await window.openingDone?.(),document.body.classList.add("ready"),requestAnimationFrame(te);for(let{event:G}of U)try{let he=new Image;he.src=await ASSETS.picture(G.photo),await he.decode()}catch{}}xw().catch(vw);function vw(s){console.error(s),window.openingFailed?.(/webgl/i.test(s)?"old":"net")}
