(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const La="180",Ci={ROTATE:0,DOLLY:1,PAN:2},Ti={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},wc=0,lo=1,Cc=2,Pl=1,Dl=2,xn=3,Hn=0,Lt=1,Bt=2,Bn=0,Ri=1,co=2,uo=3,ho=4,Rc=5,Jn=100,Pc=101,Dc=102,Ic=103,Lc=104,Uc=200,Nc=201,Fc=202,Oc=203,ks=204,Ws=205,zc=206,Bc=207,Vc=208,Hc=209,Gc=210,kc=211,Wc=212,Xc=213,jc=214,Xs=0,js=1,Ys=2,Li=3,qs=4,$s=5,Zs=6,Ks=7,Il=0,Yc=1,qc=2,Vn=0,$c=1,Zc=2,Kc=3,Jc=4,Qc=5,ed=6,td=7,Ll=300,Ui=301,Ni=302,Js=303,Qs=304,Kr=306,er=1e3,ti=1001,ea=1002,Vt=1003,nd=1004,mr=1005,Yt=1006,os=1007,yn=1008,dn=1009,Ul=1010,Nl=1011,tr=1012,Ua=1013,ri=1014,an=1015,cr=1016,Na=1017,Fa=1018,nr=1020,Fl=35902,Ol=35899,zl=1021,Bl=1022,tn=1023,ir=1026,rr=1027,Jr=1028,Oa=1029,Vl=1030,za=1031,Ba=1033,Vr=33776,Hr=33777,Gr=33778,kr=33779,ta=35840,na=35841,ia=35842,ra=35843,sa=36196,aa=37492,oa=37496,la=37808,ca=37809,da=37810,ua=37811,ha=37812,fa=37813,pa=37814,ma=37815,_a=37816,ga=37817,va=37818,xa=37819,Ma=37820,ya=37821,ba=36492,Ea=36494,Sa=36495,Aa=36283,Ta=36284,wa=36285,Ca=36286,id=3200,rd=3201,Hl=0,sd=1,Fn="",Pt="srgb",Fi="srgb-linear",jr="linear",et="srgb",di=7680,fo=519,ad=512,od=513,ld=514,Gl=515,cd=516,dd=517,ud=518,hd=519,po=35044,mo="300 es",on=2e3,Yr=2001;class ai{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let _o=1234567;const Ki=Math.PI/180,sr=180/Math.PI;function Bi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yt[i&255]+yt[i>>8&255]+yt[i>>16&255]+yt[i>>24&255]+"-"+yt[e&255]+yt[e>>8&255]+"-"+yt[e>>16&15|64]+yt[e>>24&255]+"-"+yt[t&63|128]+yt[t>>8&255]+"-"+yt[t>>16&255]+yt[t>>24&255]+yt[n&255]+yt[n>>8&255]+yt[n>>16&255]+yt[n>>24&255]).toLowerCase()}function Xe(i,e,t){return Math.max(e,Math.min(t,i))}function Va(i,e){return(i%e+e)%e}function fd(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function pd(i,e,t){return i!==e?(t-i)/(e-i):0}function Ji(i,e,t){return(1-t)*i+t*e}function md(i,e,t,n){return Ji(i,e,1-Math.exp(-t*n))}function _d(i,e=1){return e-Math.abs(Va(i,e*2)-e)}function gd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function vd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function xd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Md(i,e){return i+Math.random()*(e-i)}function yd(i){return i*(.5-Math.random())}function bd(i){i!==void 0&&(_o=i);let e=_o+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ed(i){return i*Ki}function Sd(i){return i*sr}function Ad(i){return(i&i-1)===0&&i!==0}function Td(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function wd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Cd(i,e,t,n,r){const s=Math.cos,a=Math.sin,o=s(t/2),c=a(t/2),l=s((e+n)/2),d=a((e+n)/2),h=s((e-n)/2),u=a((e-n)/2),p=s((n-e)/2),_=a((n-e)/2);switch(r){case"XYX":i.set(o*d,c*h,c*u,o*l);break;case"YZY":i.set(c*u,o*d,c*h,o*l);break;case"ZXZ":i.set(c*h,c*u,o*d,o*l);break;case"XZX":i.set(o*d,c*_,c*p,o*l);break;case"YXY":i.set(c*p,o*d,c*_,o*l);break;case"ZYZ":i.set(c*_,c*p,o*d,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Ai(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function At(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Qi={DEG2RAD:Ki,RAD2DEG:sr,generateUUID:Bi,clamp:Xe,euclideanModulo:Va,mapLinear:fd,inverseLerp:pd,lerp:Ji,damp:md,pingpong:_d,smoothstep:gd,smootherstep:vd,randInt:xd,randFloat:Md,randFloatSpread:yd,seededRandom:bd,degToRad:Ed,radToDeg:Sd,isPowerOfTwo:Ad,ceilPowerOfTwo:Td,floorPowerOfTwo:wd,setQuaternionFromProperEuler:Cd,normalize:At,denormalize:Ai};class Fe{constructor(e=0,t=0){Fe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class un{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let c=n[r+0],l=n[r+1],d=n[r+2],h=n[r+3];const u=s[a+0],p=s[a+1],_=s[a+2],g=s[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=d,e[t+3]=h;return}if(o===1){e[t+0]=u,e[t+1]=p,e[t+2]=_,e[t+3]=g;return}if(h!==g||c!==u||l!==p||d!==_){let m=1-o;const f=c*u+l*p+d*_+h*g,v=f>=0?1:-1,M=1-f*f;if(M>Number.EPSILON){const A=Math.sqrt(M),C=Math.atan2(A,f*v);m=Math.sin(m*C)/A,o=Math.sin(o*C)/A}const x=o*v;if(c=c*m+u*x,l=l*m+p*x,d=d*m+_*x,h=h*m+g*x,m===1-o){const A=1/Math.sqrt(c*c+l*l+d*d+h*h);c*=A,l*=A,d*=A,h*=A}}e[t]=c,e[t+1]=l,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,a){const o=n[r],c=n[r+1],l=n[r+2],d=n[r+3],h=s[a],u=s[a+1],p=s[a+2],_=s[a+3];return e[t]=o*_+d*h+c*p-l*u,e[t+1]=c*_+d*u+l*h-o*p,e[t+2]=l*_+d*p+o*u-c*h,e[t+3]=d*_-o*h-c*u-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),d=o(r/2),h=o(s/2),u=c(n/2),p=c(r/2),_=c(s/2);switch(a){case"XYZ":this._x=u*d*h+l*p*_,this._y=l*p*h-u*d*_,this._z=l*d*_+u*p*h,this._w=l*d*h-u*p*_;break;case"YXZ":this._x=u*d*h+l*p*_,this._y=l*p*h-u*d*_,this._z=l*d*_-u*p*h,this._w=l*d*h+u*p*_;break;case"ZXY":this._x=u*d*h-l*p*_,this._y=l*p*h+u*d*_,this._z=l*d*_+u*p*h,this._w=l*d*h-u*p*_;break;case"ZYX":this._x=u*d*h-l*p*_,this._y=l*p*h+u*d*_,this._z=l*d*_-u*p*h,this._w=l*d*h+u*p*_;break;case"YZX":this._x=u*d*h+l*p*_,this._y=l*p*h+u*d*_,this._z=l*d*_-u*p*h,this._w=l*d*h-u*p*_;break;case"XZY":this._x=u*d*h-l*p*_,this._y=l*p*h-u*d*_,this._z=l*d*_+u*p*h,this._w=l*d*h+u*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],d=t[6],h=t[10],u=n+o+h;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(d-c)*p,this._y=(s-l)*p,this._z=(a-r)*p}else if(n>o&&n>h){const p=2*Math.sqrt(1+n-o-h);this._w=(d-c)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+l)/p}else if(o>h){const p=2*Math.sqrt(1+o-n-h);this._w=(s-l)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(c+d)/p}else{const p=2*Math.sqrt(1+h-n-o);this._w=(a-r)/p,this._x=(s+l)/p,this._y=(c+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xe(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,d=t._w;return this._x=n*d+a*o+r*l-s*c,this._y=r*d+a*c+s*o-n*l,this._z=s*d+a*l+n*c-r*o,this._w=a*d-n*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,r=this._y,s=this._z,a=this._w;let o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;const c=1-o*o;if(c<=Number.EPSILON){const p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}const l=Math.sqrt(c),d=Math.atan2(l,o),h=Math.sin((1-t)*d)/l,u=Math.sin(t*d)/l;return this._w=a*h+this._w*u,this._x=n*h+this._x*u,this._y=r*h+this._y*u,this._z=s*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(e=0,t=0,n=0){L.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(go.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(go.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*n),d=2*(o*t-s*r),h=2*(s*n-a*t);return this.x=t+c*l+a*h-o*d,this.y=n+c*d+o*l-s*h,this.z=r+c*h+s*d-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-n*c,this.z=n*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ls.copy(this).projectOnVector(e),this.sub(ls)}reflect(e){return this.sub(ls.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ls=new L,go=new un;class Ge{constructor(e,t,n,r,s,a,o,c,l){Ge.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l)}set(e,t,n,r,s,a,o,c,l){const d=this.elements;return d[0]=e,d[1]=r,d[2]=o,d[3]=t,d[4]=s,d[5]=c,d[6]=n,d[7]=a,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],d=n[4],h=n[7],u=n[2],p=n[5],_=n[8],g=r[0],m=r[3],f=r[6],v=r[1],M=r[4],x=r[7],A=r[2],C=r[5],T=r[8];return s[0]=a*g+o*v+c*A,s[3]=a*m+o*M+c*C,s[6]=a*f+o*x+c*T,s[1]=l*g+d*v+h*A,s[4]=l*m+d*M+h*C,s[7]=l*f+d*x+h*T,s[2]=u*g+p*v+_*A,s[5]=u*m+p*M+_*C,s[8]=u*f+p*x+_*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8];return t*a*d-t*o*l-n*s*d+n*o*c+r*s*l-r*a*c}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],h=d*a-o*l,u=o*c-d*s,p=l*s-a*c,_=t*h+n*u+r*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/_;return e[0]=h*g,e[1]=(r*l-d*n)*g,e[2]=(o*n-r*a)*g,e[3]=u*g,e[4]=(d*t-r*c)*g,e[5]=(r*s-o*t)*g,e[6]=p*g,e[7]=(n*c-l*t)*g,e[8]=(a*t-n*s)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(cs.makeScale(e,t)),this}rotate(e){return this.premultiply(cs.makeRotation(-e)),this}translate(e,t){return this.premultiply(cs.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const cs=new Ge;function kl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function qr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Rd(){const i=qr("canvas");return i.style.display="block",i}const vo={};function ar(i){i in vo||(vo[i]=!0,console.warn(i))}function Pd(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const xo=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mo=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dd(){const i={enabled:!0,workingColorSpace:Fi,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===et&&(r.r=En(r.r),r.g=En(r.g),r.b=En(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===et&&(r.r=Pi(r.r),r.g=Pi(r.g),r.b=Pi(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Fn?jr:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return ar("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return ar("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Fi]:{primaries:e,whitePoint:n,transfer:jr,toXYZ:xo,fromXYZ:Mo,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Pt},outputColorSpaceConfig:{drawingBufferColorSpace:Pt}},[Pt]:{primaries:e,whitePoint:n,transfer:et,toXYZ:xo,fromXYZ:Mo,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Pt}}}),i}const $e=Dd();function En(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Pi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ui;class Id{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ui===void 0&&(ui=qr("canvas")),ui.width=e.width,ui.height=e.height;const r=ui.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=ui}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=qr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=En(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(En(t[n]/255)*255):t[n]=En(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Ld=0;class Ha{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=Bi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(ds(r[a].image)):s.push(ds(r[a]))}else s=ds(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function ds(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Id.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ud=0;const us=new L;class Et extends ai{constructor(e=Et.DEFAULT_IMAGE,t=Et.DEFAULT_MAPPING,n=ti,r=ti,s=Yt,a=yn,o=tn,c=dn,l=Et.DEFAULT_ANISOTROPY,d=Fn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=Bi(),this.name="",this.source=new Ha(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(us).x}get height(){return this.source.getSize(us).y}get depth(){return this.source.getSize(us).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ll)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case er:e.x=e.x-Math.floor(e.x);break;case ti:e.x=e.x<0?0:1;break;case ea:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case er:e.y=e.y-Math.floor(e.y);break;case ti:e.y=e.y<0?0:1;break;case ea:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Et.DEFAULT_IMAGE=null;Et.DEFAULT_MAPPING=Ll;Et.DEFAULT_ANISOTROPY=1;class nt{constructor(e=0,t=0,n=0,r=1){nt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const c=e.elements,l=c[0],d=c[4],h=c[8],u=c[1],p=c[5],_=c[9],g=c[2],m=c[6],f=c[10];if(Math.abs(d-u)<.01&&Math.abs(h-g)<.01&&Math.abs(_-m)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+g)<.1&&Math.abs(_+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(l+1)/2,x=(p+1)/2,A=(f+1)/2,C=(d+u)/4,T=(h+g)/4,P=(_+m)/4;return M>x&&M>A?M<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(M),r=C/n,s=T/n):x>A?x<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),n=C/r,s=P/r):A<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),n=T/s,r=P/s),this.set(n,r,s,t),this}let v=Math.sqrt((m-_)*(m-_)+(h-g)*(h-g)+(u-d)*(u-d));return Math.abs(v)<.001&&(v=1),this.x=(m-_)/v,this.y=(h-g)/v,this.z=(u-d)/v,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this.w=Xe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this.w=Xe(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Nd extends ai{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new nt(0,0,e,t),this.scissorTest=!1,this.viewport=new nt(0,0,e,t);const r={width:e,height:t,depth:n.depth},s=new Et(r);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Yt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ha(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class si extends Nd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Wl extends Et{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Fd extends Et{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Tn{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Zt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Zt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Zt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Zt):Zt.fromBufferAttribute(s,a),Zt.applyMatrix4(e.matrixWorld),this.expandByPoint(Zt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_r.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_r.copy(n.boundingBox)),_r.applyMatrix4(e.matrixWorld),this.union(_r)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zt),Zt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Gi),gr.subVectors(this.max,Gi),hi.subVectors(e.a,Gi),fi.subVectors(e.b,Gi),pi.subVectors(e.c,Gi),wn.subVectors(fi,hi),Cn.subVectors(pi,fi),Xn.subVectors(hi,pi);let t=[0,-wn.z,wn.y,0,-Cn.z,Cn.y,0,-Xn.z,Xn.y,wn.z,0,-wn.x,Cn.z,0,-Cn.x,Xn.z,0,-Xn.x,-wn.y,wn.x,0,-Cn.y,Cn.x,0,-Xn.y,Xn.x,0];return!hs(t,hi,fi,pi,gr)||(t=[1,0,0,0,1,0,0,0,1],!hs(t,hi,fi,pi,gr))?!1:(vr.crossVectors(wn,Cn),t=[vr.x,vr.y,vr.z],hs(t,hi,fi,pi,gr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const pn=[new L,new L,new L,new L,new L,new L,new L,new L],Zt=new L,_r=new Tn,hi=new L,fi=new L,pi=new L,wn=new L,Cn=new L,Xn=new L,Gi=new L,gr=new L,vr=new L,jn=new L;function hs(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){jn.fromArray(i,s);const o=r.x*Math.abs(jn.x)+r.y*Math.abs(jn.y)+r.z*Math.abs(jn.z),c=e.dot(jn),l=t.dot(jn),d=n.dot(jn);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>o)return!1}return!0}const Od=new Tn,ki=new L,fs=new L;class dr{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Od.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ki.subVectors(e,this.center);const t=ki.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(ki,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ki.copy(e.center).add(fs)),this.expandByPoint(ki.copy(e.center).sub(fs))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const mn=new L,ps=new L,xr=new L,Rn=new L,ms=new L,Mr=new L,_s=new L;class Ga{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=mn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mn.copy(this.origin).addScaledVector(this.direction,t),mn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ps.copy(e).add(t).multiplyScalar(.5),xr.copy(t).sub(e).normalize(),Rn.copy(this.origin).sub(ps);const s=e.distanceTo(t)*.5,a=-this.direction.dot(xr),o=Rn.dot(this.direction),c=-Rn.dot(xr),l=Rn.lengthSq(),d=Math.abs(1-a*a);let h,u,p,_;if(d>0)if(h=a*c-o,u=a*o-c,_=s*d,h>=0)if(u>=-_)if(u<=_){const g=1/d;h*=g,u*=g,p=h*(h+a*u+2*o)+u*(a*h+u+2*c)+l}else u=s,h=Math.max(0,-(a*u+o)),p=-h*h+u*(u+2*c)+l;else u=-s,h=Math.max(0,-(a*u+o)),p=-h*h+u*(u+2*c)+l;else u<=-_?(h=Math.max(0,-(-a*s+o)),u=h>0?-s:Math.min(Math.max(-s,-c),s),p=-h*h+u*(u+2*c)+l):u<=_?(h=0,u=Math.min(Math.max(-s,-c),s),p=u*(u+2*c)+l):(h=Math.max(0,-(a*s+o)),u=h>0?s:Math.min(Math.max(-s,-c),s),p=-h*h+u*(u+2*c)+l);else u=a>0?-s:s,h=Math.max(0,-(a*u+o)),p=-h*h+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(ps).addScaledVector(xr,u),p}intersectSphere(e,t){mn.subVectors(e.center,this.origin);const n=mn.dot(this.direction),r=mn.dot(mn)-n*n,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,c;const l=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,r=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,r=(e.min.x-u.x)*l),d>=0?(s=(e.min.y-u.y)*d,a=(e.max.y-u.y)*d):(s=(e.max.y-u.y)*d,a=(e.min.y-u.y)*d),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-u.z)*h,c=(e.max.z-u.z)*h):(o=(e.max.z-u.z)*h,c=(e.min.z-u.z)*h),n>c||o>r)||((o>n||n!==n)&&(n=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,mn)!==null}intersectTriangle(e,t,n,r,s){ms.subVectors(t,e),Mr.subVectors(n,e),_s.crossVectors(ms,Mr);let a=this.direction.dot(_s),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Rn.subVectors(this.origin,e);const c=o*this.direction.dot(Mr.crossVectors(Rn,Mr));if(c<0)return null;const l=o*this.direction.dot(ms.cross(Rn));if(l<0||c+l>a)return null;const d=-o*Rn.dot(_s);return d<0?null:this.at(d/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class rt{constructor(e,t,n,r,s,a,o,c,l,d,h,u,p,_,g,m){rt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l,d,h,u,p,_,g,m)}set(e,t,n,r,s,a,o,c,l,d,h,u,p,_,g,m){const f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=r,f[1]=s,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=d,f[10]=h,f[14]=u,f[3]=p,f[7]=_,f[11]=g,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new rt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,r=1/mi.setFromMatrixColumn(e,0).length(),s=1/mi.setFromMatrixColumn(e,1).length(),a=1/mi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(r),l=Math.sin(r),d=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const u=a*d,p=a*h,_=o*d,g=o*h;t[0]=c*d,t[4]=-c*h,t[8]=l,t[1]=p+_*l,t[5]=u-g*l,t[9]=-o*c,t[2]=g-u*l,t[6]=_+p*l,t[10]=a*c}else if(e.order==="YXZ"){const u=c*d,p=c*h,_=l*d,g=l*h;t[0]=u+g*o,t[4]=_*o-p,t[8]=a*l,t[1]=a*h,t[5]=a*d,t[9]=-o,t[2]=p*o-_,t[6]=g+u*o,t[10]=a*c}else if(e.order==="ZXY"){const u=c*d,p=c*h,_=l*d,g=l*h;t[0]=u-g*o,t[4]=-a*h,t[8]=_+p*o,t[1]=p+_*o,t[5]=a*d,t[9]=g-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const u=a*d,p=a*h,_=o*d,g=o*h;t[0]=c*d,t[4]=_*l-p,t[8]=u*l+g,t[1]=c*h,t[5]=g*l+u,t[9]=p*l-_,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const u=a*c,p=a*l,_=o*c,g=o*l;t[0]=c*d,t[4]=g-u*h,t[8]=_*h+p,t[1]=h,t[5]=a*d,t[9]=-o*d,t[2]=-l*d,t[6]=p*h+_,t[10]=u-g*h}else if(e.order==="XZY"){const u=a*c,p=a*l,_=o*c,g=o*l;t[0]=c*d,t[4]=-h,t[8]=l*d,t[1]=u*h+g,t[5]=a*d,t[9]=p*h-_,t[2]=_*h-p,t[6]=o*d,t[10]=g*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zd,e,Bd)}lookAt(e,t,n){const r=this.elements;return Ft.subVectors(e,t),Ft.lengthSq()===0&&(Ft.z=1),Ft.normalize(),Pn.crossVectors(n,Ft),Pn.lengthSq()===0&&(Math.abs(n.z)===1?Ft.x+=1e-4:Ft.z+=1e-4,Ft.normalize(),Pn.crossVectors(n,Ft)),Pn.normalize(),yr.crossVectors(Ft,Pn),r[0]=Pn.x,r[4]=yr.x,r[8]=Ft.x,r[1]=Pn.y,r[5]=yr.y,r[9]=Ft.y,r[2]=Pn.z,r[6]=yr.z,r[10]=Ft.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],d=n[1],h=n[5],u=n[9],p=n[13],_=n[2],g=n[6],m=n[10],f=n[14],v=n[3],M=n[7],x=n[11],A=n[15],C=r[0],T=r[4],P=r[8],y=r[12],b=r[1],R=r[5],D=r[9],U=r[13],H=r[2],F=r[6],O=r[10],Y=r[14],k=r[3],ee=r[7],se=r[11],G=r[15];return s[0]=a*C+o*b+c*H+l*k,s[4]=a*T+o*R+c*F+l*ee,s[8]=a*P+o*D+c*O+l*se,s[12]=a*y+o*U+c*Y+l*G,s[1]=d*C+h*b+u*H+p*k,s[5]=d*T+h*R+u*F+p*ee,s[9]=d*P+h*D+u*O+p*se,s[13]=d*y+h*U+u*Y+p*G,s[2]=_*C+g*b+m*H+f*k,s[6]=_*T+g*R+m*F+f*ee,s[10]=_*P+g*D+m*O+f*se,s[14]=_*y+g*U+m*Y+f*G,s[3]=v*C+M*b+x*H+A*k,s[7]=v*T+M*R+x*F+A*ee,s[11]=v*P+M*D+x*O+A*se,s[15]=v*y+M*U+x*Y+A*G,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],d=e[2],h=e[6],u=e[10],p=e[14],_=e[3],g=e[7],m=e[11],f=e[15];return _*(+s*c*h-r*l*h-s*o*u+n*l*u+r*o*p-n*c*p)+g*(+t*c*p-t*l*u+s*a*u-r*a*p+r*l*d-s*c*d)+m*(+t*l*h-t*o*p-s*a*h+n*a*p+s*o*d-n*l*d)+f*(-r*o*d-t*c*h+t*o*u+r*a*h-n*a*u+n*c*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],h=e[9],u=e[10],p=e[11],_=e[12],g=e[13],m=e[14],f=e[15],v=h*m*l-g*u*l+g*c*p-o*m*p-h*c*f+o*u*f,M=_*u*l-d*m*l-_*c*p+a*m*p+d*c*f-a*u*f,x=d*g*l-_*h*l+_*o*p-a*g*p-d*o*f+a*h*f,A=_*h*c-d*g*c-_*o*u+a*g*u+d*o*m-a*h*m,C=t*v+n*M+r*x+s*A;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/C;return e[0]=v*T,e[1]=(g*u*s-h*m*s-g*r*p+n*m*p+h*r*f-n*u*f)*T,e[2]=(o*m*s-g*c*s+g*r*l-n*m*l-o*r*f+n*c*f)*T,e[3]=(h*c*s-o*u*s-h*r*l+n*u*l+o*r*p-n*c*p)*T,e[4]=M*T,e[5]=(d*m*s-_*u*s+_*r*p-t*m*p-d*r*f+t*u*f)*T,e[6]=(_*c*s-a*m*s-_*r*l+t*m*l+a*r*f-t*c*f)*T,e[7]=(a*u*s-d*c*s+d*r*l-t*u*l-a*r*p+t*c*p)*T,e[8]=x*T,e[9]=(_*h*s-d*g*s-_*n*p+t*g*p+d*n*f-t*h*f)*T,e[10]=(a*g*s-_*o*s+_*n*l-t*g*l-a*n*f+t*o*f)*T,e[11]=(d*o*s-a*h*s-d*n*l+t*h*l+a*n*p-t*o*p)*T,e[12]=A*T,e[13]=(d*g*r-_*h*r+_*n*u-t*g*u-d*n*m+t*h*m)*T,e[14]=(_*o*r-a*g*r-_*n*c+t*g*c+a*n*m-t*o*m)*T,e[15]=(a*h*r-d*o*r+d*n*c-t*h*c-a*n*u+t*o*u)*T,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,l=s*a,d=s*o;return this.set(l*a+n,l*o-r*c,l*c+r*o,0,l*o+r*c,d*o+n,d*c-r*a,0,l*c-r*o,d*c+r*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,d=a+a,h=o+o,u=s*l,p=s*d,_=s*h,g=a*d,m=a*h,f=o*h,v=c*l,M=c*d,x=c*h,A=n.x,C=n.y,T=n.z;return r[0]=(1-(g+f))*A,r[1]=(p+x)*A,r[2]=(_-M)*A,r[3]=0,r[4]=(p-x)*C,r[5]=(1-(u+f))*C,r[6]=(m+v)*C,r[7]=0,r[8]=(_+M)*T,r[9]=(m-v)*T,r[10]=(1-(u+g))*T,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;let s=mi.set(r[0],r[1],r[2]).length();const a=mi.set(r[4],r[5],r[6]).length(),o=mi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Kt.copy(this);const l=1/s,d=1/a,h=1/o;return Kt.elements[0]*=l,Kt.elements[1]*=l,Kt.elements[2]*=l,Kt.elements[4]*=d,Kt.elements[5]*=d,Kt.elements[6]*=d,Kt.elements[8]*=h,Kt.elements[9]*=h,Kt.elements[10]*=h,t.setFromRotationMatrix(Kt),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=on,c=!1){const l=this.elements,d=2*s/(t-e),h=2*s/(n-r),u=(t+e)/(t-e),p=(n+r)/(n-r);let _,g;if(c)_=s/(a-s),g=a*s/(a-s);else if(o===on)_=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===Yr)_=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=on,c=!1){const l=this.elements,d=2/(t-e),h=2/(n-r),u=-(t+e)/(t-e),p=-(n+r)/(n-r);let _,g;if(c)_=1/(a-s),g=a/(a-s);else if(o===on)_=-2/(a-s),g=-(a+s)/(a-s);else if(o===Yr)_=-1/(a-s),g=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=_,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const mi=new L,Kt=new rt,zd=new L(0,0,0),Bd=new L(1,1,1),Pn=new L,yr=new L,Ft=new L,yo=new rt,bo=new un;class hn{constructor(e=0,t=0,n=0,r=hn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],d=r[9],h=r[2],u=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Xe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Xe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-d,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return yo.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yo,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bo.setFromEuler(this),this.setFromQuaternion(bo,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}hn.DEFAULT_ORDER="XYZ";class ka{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Vd=0;const Eo=new L,_i=new un,_n=new rt,br=new L,Wi=new L,Hd=new L,Gd=new un,So=new L(1,0,0),Ao=new L(0,1,0),To=new L(0,0,1),wo={type:"added"},kd={type:"removed"},gi={type:"childadded",child:null},gs={type:"childremoved",child:null};class Mt extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=Bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Mt.DEFAULT_UP.clone();const e=new L,t=new hn,n=new un,r=new L(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new rt},normalMatrix:{value:new Ge}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=Mt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ka,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _i.setFromAxisAngle(e,t),this.quaternion.multiply(_i),this}rotateOnWorldAxis(e,t){return _i.setFromAxisAngle(e,t),this.quaternion.premultiply(_i),this}rotateX(e){return this.rotateOnAxis(So,e)}rotateY(e){return this.rotateOnAxis(Ao,e)}rotateZ(e){return this.rotateOnAxis(To,e)}translateOnAxis(e,t){return Eo.copy(e).applyQuaternion(this.quaternion),this.position.add(Eo.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(So,e)}translateY(e){return this.translateOnAxis(Ao,e)}translateZ(e){return this.translateOnAxis(To,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_n.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?br.copy(e):br.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Wi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_n.lookAt(Wi,br,this.up):_n.lookAt(br,Wi,this.up),this.quaternion.setFromRotationMatrix(_n),r&&(_n.extractRotation(r.matrixWorld),_i.setFromRotationMatrix(_n),this.quaternion.premultiply(_i.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wo),gi.child=e,this.dispatchEvent(gi),gi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(kd),gs.child=e,this.dispatchEvent(gs),gs.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_n.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_n.multiply(e.parent.matrixWorld)),e.applyMatrix4(_n),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wo),gi.child=e,this.dispatchEvent(gi),gi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wi,e,Hd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wi,Gd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const h=c[l];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),d=a(e.images),h=a(e.shapes),u=a(e.skeletons),p=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=r,n;function a(o){const c=[];for(const l in o){const d=o[l];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}Mt.DEFAULT_UP=new L(0,1,0);Mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Jt=new L,gn=new L,vs=new L,vn=new L,vi=new L,xi=new L,Co=new L,xs=new L,Ms=new L,ys=new L,bs=new nt,Es=new nt,Ss=new nt;class en{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Jt.subVectors(e,t),r.cross(Jt);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Jt.subVectors(r,t),gn.subVectors(n,t),vs.subVectors(e,t);const a=Jt.dot(Jt),o=Jt.dot(gn),c=Jt.dot(vs),l=gn.dot(gn),d=gn.dot(vs),h=a*l-o*o;if(h===0)return s.set(0,0,0),null;const u=1/h,p=(l*c-o*d)*u,_=(a*d-o*c)*u;return s.set(1-p-_,_,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,vn)===null?!1:vn.x>=0&&vn.y>=0&&vn.x+vn.y<=1}static getInterpolation(e,t,n,r,s,a,o,c){return this.getBarycoord(e,t,n,r,vn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,vn.x),c.addScaledVector(a,vn.y),c.addScaledVector(o,vn.z),c)}static getInterpolatedAttribute(e,t,n,r,s,a){return bs.setScalar(0),Es.setScalar(0),Ss.setScalar(0),bs.fromBufferAttribute(e,t),Es.fromBufferAttribute(e,n),Ss.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(bs,s.x),a.addScaledVector(Es,s.y),a.addScaledVector(Ss,s.z),a}static isFrontFacing(e,t,n,r){return Jt.subVectors(n,t),gn.subVectors(e,t),Jt.cross(gn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jt.subVectors(this.c,this.b),gn.subVectors(this.a,this.b),Jt.cross(gn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return en.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return en.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return en.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return en.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return en.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let a,o;vi.subVectors(r,n),xi.subVectors(s,n),xs.subVectors(e,n);const c=vi.dot(xs),l=xi.dot(xs);if(c<=0&&l<=0)return t.copy(n);Ms.subVectors(e,r);const d=vi.dot(Ms),h=xi.dot(Ms);if(d>=0&&h<=d)return t.copy(r);const u=c*h-d*l;if(u<=0&&c>=0&&d<=0)return a=c/(c-d),t.copy(n).addScaledVector(vi,a);ys.subVectors(e,s);const p=vi.dot(ys),_=xi.dot(ys);if(_>=0&&p<=_)return t.copy(s);const g=p*l-c*_;if(g<=0&&l>=0&&_<=0)return o=l/(l-_),t.copy(n).addScaledVector(xi,o);const m=d*_-p*h;if(m<=0&&h-d>=0&&p-_>=0)return Co.subVectors(s,r),o=(h-d)/(h-d+(p-_)),t.copy(r).addScaledVector(Co,o);const f=1/(m+g+u);return a=g*f,o=u*f,t.copy(n).addScaledVector(vi,a).addScaledVector(xi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Xl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dn={h:0,s:0,l:0},Er={h:0,s:0,l:0};function As(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class We{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=$e.workingColorSpace){return this.r=e,this.g=t,this.b=n,$e.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=$e.workingColorSpace){if(e=Va(e,1),t=Xe(t,0,1),n=Xe(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=As(a,s,e+1/3),this.g=As(a,s,e),this.b=As(a,s,e-1/3)}return $e.colorSpaceToWorking(this,r),this}setStyle(e,t=Pt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pt){const n=Xl[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=En(e.r),this.g=En(e.g),this.b=En(e.b),this}copyLinearToSRGB(e){return this.r=Pi(e.r),this.g=Pi(e.g),this.b=Pi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pt){return $e.workingToColorSpace(bt.copy(this),e),Math.round(Xe(bt.r*255,0,255))*65536+Math.round(Xe(bt.g*255,0,255))*256+Math.round(Xe(bt.b*255,0,255))}getHexString(e=Pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.workingToColorSpace(bt.copy(this),t);const n=bt.r,r=bt.g,s=bt.b,a=Math.max(n,r,s),o=Math.min(n,r,s);let c,l;const d=(o+a)/2;if(o===a)c=0,l=0;else{const h=a-o;switch(l=d<=.5?h/(a+o):h/(2-a-o),a){case n:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-n)/h+2;break;case s:c=(n-r)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=d,e}getRGB(e,t=$e.workingColorSpace){return $e.workingToColorSpace(bt.copy(this),t),e.r=bt.r,e.g=bt.g,e.b=bt.b,e}getStyle(e=Pt){$e.workingToColorSpace(bt.copy(this),e);const t=bt.r,n=bt.g,r=bt.b;return e!==Pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Dn),this.setHSL(Dn.h+e,Dn.s+t,Dn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Dn),e.getHSL(Er);const n=Ji(Dn.h,Er.h,t),r=Ji(Dn.s,Er.s,t),s=Ji(Dn.l,Er.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const bt=new We;We.NAMES=Xl;let Wd=0;class ur extends ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=Bi(),this.name="",this.type="Material",this.blending=Ri,this.side=Hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ks,this.blendDst=Ws,this.blendEquation=Jn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=Li,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=di,this.stencilZFail=di,this.stencilZPass=di,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ri&&(n.blending=this.blending),this.side!==Hn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ks&&(n.blendSrc=this.blendSrc),this.blendDst!==Ws&&(n.blendDst=this.blendDst),this.blendEquation!==Jn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Li&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==fo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==di&&(n.stencilFail=this.stencilFail),this.stencilZFail!==di&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==di&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const o in s){const c=s[o];delete c.metadata,a.push(c)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Wa extends ur{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=Il,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ut=new L,Sr=new Fe;let Xd=0;class nn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=po,this.updateRanges=[],this.gpuType=an,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Sr.fromBufferAttribute(this,t),Sr.applyMatrix3(e),this.setXY(t,Sr.x,Sr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ut.fromBufferAttribute(this,t),ut.applyMatrix3(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ut.fromBufferAttribute(this,t),ut.applyMatrix4(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ut.fromBufferAttribute(this,t),ut.applyNormalMatrix(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ut.fromBufferAttribute(this,t),ut.transformDirection(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ai(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=At(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ai(t,this.array)),t}setX(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ai(t,this.array)),t}setY(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ai(t,this.array)),t}setZ(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ai(t,this.array)),t}setW(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),n=At(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),n=At(n,this.array),r=At(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),n=At(n,this.array),r=At(r,this.array),s=At(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==po&&(e.usage=this.usage),e}}class jl extends nn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Yl extends nn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ft extends nn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let jd=0;const kt=new rt,Ts=new Mt,Mi=new L,Ot=new Tn,Xi=new Tn,vt=new L;class $t extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=Bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(kl(e)?Yl:jl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Ge().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return kt.makeRotationFromQuaternion(e),this.applyMatrix4(kt),this}rotateX(e){return kt.makeRotationX(e),this.applyMatrix4(kt),this}rotateY(e){return kt.makeRotationY(e),this.applyMatrix4(kt),this}rotateZ(e){return kt.makeRotationZ(e),this.applyMatrix4(kt),this}translate(e,t,n){return kt.makeTranslation(e,t,n),this.applyMatrix4(kt),this}scale(e,t,n){return kt.makeScale(e,t,n),this.applyMatrix4(kt),this}lookAt(e){return Ts.lookAt(e),Ts.updateMatrix(),this.applyMatrix4(Ts.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mi).negate(),this.translate(Mi.x,Mi.y,Mi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ft(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];Ot.setFromBufferAttribute(s),this.morphTargetsRelative?(vt.addVectors(this.boundingBox.min,Ot.min),this.boundingBox.expandByPoint(vt),vt.addVectors(this.boundingBox.max,Ot.max),this.boundingBox.expandByPoint(vt)):(this.boundingBox.expandByPoint(Ot.min),this.boundingBox.expandByPoint(Ot.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new dr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){const n=this.boundingSphere.center;if(Ot.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];Xi.setFromBufferAttribute(o),this.morphTargetsRelative?(vt.addVectors(Ot.min,Xi.min),Ot.expandByPoint(vt),vt.addVectors(Ot.max,Xi.max),Ot.expandByPoint(vt)):(Ot.expandByPoint(Xi.min),Ot.expandByPoint(Xi.max))}Ot.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)vt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(vt));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],c=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)vt.fromBufferAttribute(o,l),c&&(Mi.fromBufferAttribute(e,l),vt.add(Mi)),r=Math.max(r,n.distanceToSquared(vt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new nn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let P=0;P<n.count;P++)o[P]=new L,c[P]=new L;const l=new L,d=new L,h=new L,u=new Fe,p=new Fe,_=new Fe,g=new L,m=new L;function f(P,y,b){l.fromBufferAttribute(n,P),d.fromBufferAttribute(n,y),h.fromBufferAttribute(n,b),u.fromBufferAttribute(s,P),p.fromBufferAttribute(s,y),_.fromBufferAttribute(s,b),d.sub(l),h.sub(l),p.sub(u),_.sub(u);const R=1/(p.x*_.y-_.x*p.y);isFinite(R)&&(g.copy(d).multiplyScalar(_.y).addScaledVector(h,-p.y).multiplyScalar(R),m.copy(h).multiplyScalar(p.x).addScaledVector(d,-_.x).multiplyScalar(R),o[P].add(g),o[y].add(g),o[b].add(g),c[P].add(m),c[y].add(m),c[b].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let P=0,y=v.length;P<y;++P){const b=v[P],R=b.start,D=b.count;for(let U=R,H=R+D;U<H;U+=3)f(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const M=new L,x=new L,A=new L,C=new L;function T(P){A.fromBufferAttribute(r,P),C.copy(A);const y=o[P];M.copy(y),M.sub(A.multiplyScalar(A.dot(y))).normalize(),x.crossVectors(C,y);const R=x.dot(c[P])<0?-1:1;a.setXYZW(P,M.x,M.y,M.z,R)}for(let P=0,y=v.length;P<y;++P){const b=v[P],R=b.start,D=b.count;for(let U=R,H=R+D;U<H;U+=3)T(e.getX(U+0)),T(e.getX(U+1)),T(e.getX(U+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new nn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);const r=new L,s=new L,a=new L,o=new L,c=new L,l=new L,d=new L,h=new L;if(e)for(let u=0,p=e.count;u<p;u+=3){const _=e.getX(u+0),g=e.getX(u+1),m=e.getX(u+2);r.fromBufferAttribute(t,_),s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,m),d.subVectors(a,s),h.subVectors(r,s),d.cross(h),o.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),o.add(d),c.add(d),l.add(d),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,p=t.count;u<p;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),d.subVectors(a,s),h.subVectors(r,s),d.cross(h),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vt.fromBufferAttribute(e,t),vt.normalize(),e.setXYZ(t,vt.x,vt.y,vt.z)}toNonIndexed(){function e(o,c){const l=o.array,d=o.itemSize,h=o.normalized,u=new l.constructor(c.length*d);let p=0,_=0;for(let g=0,m=c.length;g<m;g++){o.isInterleavedBufferAttribute?p=c[g]*o.data.stride+o.offset:p=c[g]*d;for(let f=0;f<d;f++)u[_++]=l[p++]}return new nn(u,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new $t,n=this.index.array,r=this.attributes;for(const o in r){const c=r[o],l=e(c,n);t.setAttribute(o,l)}const s=this.morphAttributes;for(const o in s){const c=[],l=s[o];for(let d=0,h=l.length;d<h;d++){const u=l[d],p=e(u,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let h=0,u=l.length;h<u;h++){const p=l[h];d.push(p.toJSON(e.data))}d.length>0&&(r[c]=d,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const l in r){const d=r[l];this.setAttribute(l,d.clone(t))}const s=e.morphAttributes;for(const l in s){const d=[],h=s[l];for(let u=0,p=h.length;u<p;u++)d.push(h[u].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,d=a.length;l<d;l++){const h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ro=new rt,Yn=new Ga,Ar=new dr,Po=new L,Tr=new L,wr=new L,Cr=new L,ws=new L,Rr=new L,Do=new L,Pr=new L;class It extends Mt{constructor(e=new $t,t=new Wa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Rr.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const d=o[c],h=s[c];d!==0&&(ws.fromBufferAttribute(h,e),a?Rr.addScaledVector(ws,d):Rr.addScaledVector(ws.sub(t),d))}t.add(Rr)}return t}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ar.copy(n.boundingSphere),Ar.applyMatrix4(s),Yn.copy(e.ray).recast(e.near),!(Ar.containsPoint(Yn.origin)===!1&&(Yn.intersectSphere(Ar,Po)===null||Yn.origin.distanceToSquared(Po)>(e.far-e.near)**2))&&(Ro.copy(s).invert(),Yn.copy(e.ray).applyMatrix4(Ro),!(n.boundingBox!==null&&Yn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Yn)))}_computeIntersections(e,t,n){let r;const s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,d=s.attributes.uv1,h=s.attributes.normal,u=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,g=u.length;_<g;_++){const m=u[_],f=a[m.materialIndex],v=Math.max(m.start,p.start),M=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let x=v,A=M;x<A;x+=3){const C=o.getX(x),T=o.getX(x+1),P=o.getX(x+2);r=Dr(this,f,e,n,l,d,h,C,T,P),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const _=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);for(let m=_,f=g;m<f;m+=3){const v=o.getX(m),M=o.getX(m+1),x=o.getX(m+2);r=Dr(this,a,e,n,l,d,h,v,M,x),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let _=0,g=u.length;_<g;_++){const m=u[_],f=a[m.materialIndex],v=Math.max(m.start,p.start),M=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let x=v,A=M;x<A;x+=3){const C=x,T=x+1,P=x+2;r=Dr(this,f,e,n,l,d,h,C,T,P),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const _=Math.max(0,p.start),g=Math.min(c.count,p.start+p.count);for(let m=_,f=g;m<f;m+=3){const v=m,M=m+1,x=m+2;r=Dr(this,a,e,n,l,d,h,v,M,x),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function Yd(i,e,t,n,r,s,a,o){let c;if(e.side===Lt?c=n.intersectTriangle(a,s,r,!0,o):c=n.intersectTriangle(r,s,a,e.side===Hn,o),c===null)return null;Pr.copy(o),Pr.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Pr);return l<t.near||l>t.far?null:{distance:l,point:Pr.clone(),object:i}}function Dr(i,e,t,n,r,s,a,o,c,l){i.getVertexPosition(o,Tr),i.getVertexPosition(c,wr),i.getVertexPosition(l,Cr);const d=Yd(i,e,t,n,Tr,wr,Cr,Do);if(d){const h=new L;en.getBarycoord(Do,Tr,wr,Cr,h),r&&(d.uv=en.getInterpolatedAttribute(r,o,c,l,h,new Fe)),s&&(d.uv1=en.getInterpolatedAttribute(s,o,c,l,h,new Fe)),a&&(d.normal=en.getInterpolatedAttribute(a,o,c,l,h,new L),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const u={a:o,b:c,c:l,normal:new L,materialIndex:0};en.getNormal(Tr,wr,Cr,u.normal),d.face=u,d.barycoord=h}return d}class oi extends $t{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const c=[],l=[],d=[],h=[];let u=0,p=0;_("z","y","x",-1,-1,n,t,e,a,s,0),_("z","y","x",1,-1,n,t,-e,a,s,1),_("x","z","y",1,1,e,n,t,r,a,2),_("x","z","y",1,-1,e,n,-t,r,a,3),_("x","y","z",1,-1,e,t,n,r,s,4),_("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new ft(l,3)),this.setAttribute("normal",new ft(d,3)),this.setAttribute("uv",new ft(h,2));function _(g,m,f,v,M,x,A,C,T,P,y){const b=x/T,R=A/P,D=x/2,U=A/2,H=C/2,F=T+1,O=P+1;let Y=0,k=0;const ee=new L;for(let se=0;se<O;se++){const G=se*R-U;for(let q=0;q<F;q++){const ce=q*b-D;ee[g]=ce*v,ee[m]=G*M,ee[f]=H,l.push(ee.x,ee.y,ee.z),ee[g]=0,ee[m]=0,ee[f]=C>0?1:-1,d.push(ee.x,ee.y,ee.z),h.push(q/T),h.push(1-se/P),Y+=1}}for(let se=0;se<P;se++)for(let G=0;G<T;G++){const q=u+G+F*se,ce=u+G+F*(se+1),pe=u+(G+1)+F*(se+1),ge=u+(G+1)+F*se;c.push(q,ce,ge),c.push(ce,pe,ge),k+=6}o.addGroup(p,k,y),p+=k,u+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new oi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Oi(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Tt(i){const e={};for(let t=0;t<i.length;t++){const n=Oi(i[t]);for(const r in n)e[r]=n[r]}return e}function qd(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ql(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:$e.workingColorSpace}const $d={clone:Oi,merge:Tt};var Zd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class An extends ur{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zd,this.fragmentShader=Kd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Oi(e.uniforms),this.uniformsGroups=qd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class $l extends Mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=on,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const In=new L,Io=new Fe,Lo=new Fe;class zt extends $l{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=sr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ki*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return sr*2*Math.atan(Math.tan(Ki*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){In.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(In.x,In.y).multiplyScalar(-e/In.z),In.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(In.x,In.y).multiplyScalar(-e/In.z)}getViewSize(e,t){return this.getViewBounds(e,Io,Lo),t.subVectors(Lo,Io)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ki*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*n/l,r*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const yi=-90,bi=1;class Jd extends Mt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new zt(yi,bi,e,t);r.layers=this.layers,this.add(r);const s=new zt(yi,bi,e,t);s.layers=this.layers,this.add(s);const a=new zt(yi,bi,e,t);a.layers=this.layers,this.add(a);const o=new zt(yi,bi,e,t);o.layers=this.layers,this.add(o);const c=new zt(yi,bi,e,t);c.layers=this.layers,this.add(c);const l=new zt(yi,bi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,c]=t;for(const l of t)this.remove(l);if(e===on)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Yr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,c,l,d]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,r),e.render(t,d),e.setRenderTarget(h,u,p),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class Zl extends Et{constructor(e=[],t=Ui,n,r,s,a,o,c,l,d){super(e,t,n,r,s,a,o,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Qd extends si{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Zl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new oi(5,5,5),s=new An({name:"CubemapFromEquirect",uniforms:Oi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Lt,blending:Bn});s.uniforms.tEquirect.value=t;const a=new It(r,s),o=t.minFilter;return t.minFilter===yn&&(t.minFilter=Yt),new Jd(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}}class ni extends Mt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const eu={type:"move"};class Cs{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ni,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ni,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ni,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const g of e.hand.values()){const m=t.getJointPose(g,n),f=this._getHandJoint(l,g);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const d=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=d.position.distanceTo(h.position),p=.02,_=.005;l.inputState.pinching&&u>p+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=p-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(eu)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new ni;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Xa{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new We(e),this.near=t,this.far=n}clone(){return new Xa(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class tu extends Mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class ja extends Et{constructor(e=null,t=1,n=1,r,s,a,o,c,l=Vt,d=Vt,h,u){super(null,a,o,c,l,d,r,s,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Uo extends nn{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ei=new rt,No=new rt,Ir=[],Fo=new Tn,nu=new rt,ji=new It,Yi=new dr;class iu extends It{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Uo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,nu)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Tn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ei),Fo.copy(e.boundingBox).applyMatrix4(Ei),this.boundingBox.union(Fo)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new dr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ei),Yi.copy(e.boundingSphere).applyMatrix4(Ei),this.boundingSphere.union(Yi)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){const n=this.matrixWorld,r=this.count;if(ji.geometry=this.geometry,ji.material=this.material,ji.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yi.copy(this.boundingSphere),Yi.applyMatrix4(n),e.ray.intersectsSphere(Yi)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ei),No.multiplyMatrices(n,Ei),ji.matrixWorld=No,ji.raycast(e,Ir);for(let a=0,o=Ir.length;a<o;a++){const c=Ir[a];c.instanceId=s,c.object=this,t.push(c)}Ir.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Uo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ja(new Float32Array(r*this.count),r,this.count,Jr,an));const s=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=r*e;s[c]=o,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Rs=new L,ru=new L,su=new Ge;class Nn{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=Rs.subVectors(n,t).cross(ru.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Rs),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||su.getNormalMatrix(e),r=this.coplanarPoint(Rs).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const qn=new dr,au=new Fe(.5,.5),Lr=new L;class Ya{constructor(e=new Nn,t=new Nn,n=new Nn,r=new Nn,s=new Nn,a=new Nn){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=on,n=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],d=s[4],h=s[5],u=s[6],p=s[7],_=s[8],g=s[9],m=s[10],f=s[11],v=s[12],M=s[13],x=s[14],A=s[15];if(r[0].setComponents(l-a,p-d,f-_,A-v).normalize(),r[1].setComponents(l+a,p+d,f+_,A+v).normalize(),r[2].setComponents(l+o,p+h,f+g,A+M).normalize(),r[3].setComponents(l-o,p-h,f-g,A-M).normalize(),n)r[4].setComponents(c,u,m,x).normalize(),r[5].setComponents(l-c,p-u,f-m,A-x).normalize();else if(r[4].setComponents(l-c,p-u,f-m,A-x).normalize(),t===on)r[5].setComponents(l+c,p+u,f+m,A+x).normalize();else if(t===Yr)r[5].setComponents(c,u,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qn)}intersectsSprite(e){qn.center.set(0,0,0);const t=au.distanceTo(e.center);return qn.radius=.7071067811865476+t,qn.applyMatrix4(e.matrixWorld),this.intersectsSphere(qn)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(Lr.x=r.normal.x>0?e.max.x:e.min.x,Lr.y=r.normal.y>0?e.max.y:e.min.y,Lr.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Lr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ou extends Et{constructor(e,t,n,r,s,a,o,c,l){super(e,t,n,r,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Kl extends Et{constructor(e,t,n=ri,r,s,a,o=Vt,c=Vt,l,d=ir,h=1){if(d!==ir&&d!==rr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:h};super(u,r,s,a,o,c,d,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ha(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Jl extends Et{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Qr extends $t{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const d=[],h=[],u=[],p=[];let _=0;const g=[],m=n/2;let f=0;v(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(d),this.setAttribute("position",new ft(h,3)),this.setAttribute("normal",new ft(u,3)),this.setAttribute("uv",new ft(p,2));function v(){const x=new L,A=new L;let C=0;const T=(t-e)/n;for(let P=0;P<=s;P++){const y=[],b=P/s,R=b*(t-e)+e;for(let D=0;D<=r;D++){const U=D/r,H=U*c+o,F=Math.sin(H),O=Math.cos(H);A.x=R*F,A.y=-b*n+m,A.z=R*O,h.push(A.x,A.y,A.z),x.set(F,T,O).normalize(),u.push(x.x,x.y,x.z),p.push(U,1-b),y.push(_++)}g.push(y)}for(let P=0;P<r;P++)for(let y=0;y<s;y++){const b=g[y][P],R=g[y+1][P],D=g[y+1][P+1],U=g[y][P+1];(e>0||y!==0)&&(d.push(b,R,U),C+=3),(t>0||y!==s-1)&&(d.push(R,D,U),C+=3)}l.addGroup(f,C,0),f+=C}function M(x){const A=_,C=new Fe,T=new L;let P=0;const y=x===!0?e:t,b=x===!0?1:-1;for(let D=1;D<=r;D++)h.push(0,m*b,0),u.push(0,b,0),p.push(.5,.5),_++;const R=_;for(let D=0;D<=r;D++){const H=D/r*c+o,F=Math.cos(H),O=Math.sin(H);T.x=y*O,T.y=m*b,T.z=y*F,h.push(T.x,T.y,T.z),u.push(0,b,0),C.x=F*.5+.5,C.y=O*.5*b+.5,p.push(C.x,C.y),_++}for(let D=0;D<r;D++){const U=A+D,H=R+D;x===!0?d.push(H,H+1,U):d.push(H+1,H,U),P+=3}l.addGroup(f,P,x===!0?1:2),f+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qr(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class qa extends $t{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};const s=[],a=[];o(r),l(n),d(),this.setAttribute("position",new ft(s,3)),this.setAttribute("normal",new ft(s.slice(),3)),this.setAttribute("uv",new ft(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const M=new L,x=new L,A=new L;for(let C=0;C<t.length;C+=3)p(t[C+0],M),p(t[C+1],x),p(t[C+2],A),c(M,x,A,v)}function c(v,M,x,A){const C=A+1,T=[];for(let P=0;P<=C;P++){T[P]=[];const y=v.clone().lerp(x,P/C),b=M.clone().lerp(x,P/C),R=C-P;for(let D=0;D<=R;D++)D===0&&P===C?T[P][D]=y:T[P][D]=y.clone().lerp(b,D/R)}for(let P=0;P<C;P++)for(let y=0;y<2*(C-P)-1;y++){const b=Math.floor(y/2);y%2===0?(u(T[P][b+1]),u(T[P+1][b]),u(T[P][b])):(u(T[P][b+1]),u(T[P+1][b+1]),u(T[P+1][b]))}}function l(v){const M=new L;for(let x=0;x<s.length;x+=3)M.x=s[x+0],M.y=s[x+1],M.z=s[x+2],M.normalize().multiplyScalar(v),s[x+0]=M.x,s[x+1]=M.y,s[x+2]=M.z}function d(){const v=new L;for(let M=0;M<s.length;M+=3){v.x=s[M+0],v.y=s[M+1],v.z=s[M+2];const x=m(v)/2/Math.PI+.5,A=f(v)/Math.PI+.5;a.push(x,1-A)}_(),h()}function h(){for(let v=0;v<a.length;v+=6){const M=a[v+0],x=a[v+2],A=a[v+4],C=Math.max(M,x,A),T=Math.min(M,x,A);C>.9&&T<.1&&(M<.2&&(a[v+0]+=1),x<.2&&(a[v+2]+=1),A<.2&&(a[v+4]+=1))}}function u(v){s.push(v.x,v.y,v.z)}function p(v,M){const x=v*3;M.x=e[x+0],M.y=e[x+1],M.z=e[x+2]}function _(){const v=new L,M=new L,x=new L,A=new L,C=new Fe,T=new Fe,P=new Fe;for(let y=0,b=0;y<s.length;y+=9,b+=6){v.set(s[y+0],s[y+1],s[y+2]),M.set(s[y+3],s[y+4],s[y+5]),x.set(s[y+6],s[y+7],s[y+8]),C.set(a[b+0],a[b+1]),T.set(a[b+2],a[b+3]),P.set(a[b+4],a[b+5]),A.copy(v).add(M).add(x).divideScalar(3);const R=m(A);g(C,b+0,v,R),g(T,b+2,M,R),g(P,b+4,x,R)}}function g(v,M,x,A){A<0&&v.x===1&&(a[M]=v.x-1),x.x===0&&x.z===0&&(a[M]=A/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function f(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qa(e.vertices,e.indices,e.radius,e.details)}}class $r extends qa{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new $r(e.radius,e.detail)}}class es extends $t{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(n),c=Math.floor(r),l=o+1,d=c+1,h=e/o,u=t/c,p=[],_=[],g=[],m=[];for(let f=0;f<d;f++){const v=f*u-a;for(let M=0;M<l;M++){const x=M*h-s;_.push(x,-v,0),g.push(0,0,1),m.push(M/o),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let v=0;v<o;v++){const M=v+l*f,x=v+l*(f+1),A=v+1+l*(f+1),C=v+1+l*f;p.push(M,x,C),p.push(x,A,C)}this.setIndex(p),this.setAttribute("position",new ft(_,3)),this.setAttribute("normal",new ft(g,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new es(e.width,e.height,e.widthSegments,e.heightSegments)}}class ts extends $t{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const d=[],h=new L,u=new L,p=[],_=[],g=[],m=[];for(let f=0;f<=n;f++){const v=[],M=f/n;let x=0;f===0&&a===0?x=.5/t:f===n&&c===Math.PI&&(x=-.5/t);for(let A=0;A<=t;A++){const C=A/t;h.x=-e*Math.cos(r+C*s)*Math.sin(a+M*o),h.y=e*Math.cos(a+M*o),h.z=e*Math.sin(r+C*s)*Math.sin(a+M*o),_.push(h.x,h.y,h.z),u.copy(h).normalize(),g.push(u.x,u.y,u.z),m.push(C+x,1-M),v.push(l++)}d.push(v)}for(let f=0;f<n;f++)for(let v=0;v<t;v++){const M=d[f][v+1],x=d[f][v],A=d[f+1][v],C=d[f+1][v+1];(f!==0||a>0)&&p.push(M,x,C),(f!==n-1||c<Math.PI)&&p.push(x,A,C)}this.setIndex(p),this.setAttribute("position",new ft(_,3)),this.setAttribute("normal",new ft(g,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ts(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class hr extends ur{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hl,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class lu extends hr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Fe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Xe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new We(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new We(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new We(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class cu extends ur{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=id,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class du extends ur{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class $a extends Mt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class uu extends $a{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Ps=new rt,Oo=new L,zo=new L;class Ql{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Fe(512,512),this.mapType=dn,this.map=null,this.mapPass=null,this.matrix=new rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ya,this._frameExtents=new Fe(1,1),this._viewportCount=1,this._viewports=[new nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Oo.setFromMatrixPosition(e.matrixWorld),t.position.copy(Oo),zo.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zo),t.updateMatrixWorld(),Ps.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ps,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ps)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Bo=new rt,qi=new L,Ds=new L;class hu extends Ql{constructor(){super(new zt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Fe(4,2),this._viewportCount=6,this._viewports=[new nt(2,1,1,1),new nt(0,1,1,1),new nt(3,1,1,1),new nt(1,1,1,1),new nt(3,0,1,1),new nt(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),qi.setFromMatrixPosition(e.matrixWorld),n.position.copy(qi),Ds.copy(n.position),Ds.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ds),n.updateMatrixWorld(),r.makeTranslation(-qi.x,-qi.y,-qi.z),Bo.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bo,n.coordinateSystem,n.reversedDepth)}}class fu extends $a{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new hu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class ec extends $l{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,a=n+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class pu extends Ql{constructor(){super(new ec(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class mu extends $a{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.shadow=new pu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class _u extends zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Vo=new rt;class gu{constructor(e,t,n=0,r=1/0){this.ray=new Ga(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new ka,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Vo.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vo),this}intersectObject(e,t=!0,n=[]){return Ra(e,this,n,t),n.sort(Ho),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Ra(e[r],this,n,t);return n.sort(Ho),n}}function Ho(i,e){return i.distance-e.distance}function Ra(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){const s=i.children;for(let a=0,o=s.length;a<o;a++)Ra(s[a],e,t,!0)}}class Go{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Xe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Xe(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class vu extends ai{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function ko(i,e,t,n){const r=xu(n);switch(t){case zl:return i*e;case Jr:return i*e/r.components*r.byteLength;case Oa:return i*e/r.components*r.byteLength;case Vl:return i*e*2/r.components*r.byteLength;case za:return i*e*2/r.components*r.byteLength;case Bl:return i*e*3/r.components*r.byteLength;case tn:return i*e*4/r.components*r.byteLength;case Ba:return i*e*4/r.components*r.byteLength;case Vr:case Hr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Gr:case kr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case na:case ra:return Math.max(i,16)*Math.max(e,8)/4;case ta:case ia:return Math.max(i,8)*Math.max(e,8)/2;case sa:case aa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case oa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case la:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ca:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case da:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ua:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ha:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case fa:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case pa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ma:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case _a:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ga:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case va:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case xa:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ma:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ya:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ba:case Ea:case Sa:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Aa:case Ta:return Math.ceil(i/4)*Math.ceil(e/4)*8;case wa:case Ca:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function xu(i){switch(i){case dn:case Ul:return{byteLength:1,components:1};case tr:case Nl:case cr:return{byteLength:2,components:1};case Na:case Fa:return{byteLength:2,components:4};case ri:case Ua:case an:return{byteLength:4,components:1};case Fl:case Ol:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:La}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=La);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function tc(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Mu(i){const e=new WeakMap;function t(o,c){const l=o.array,d=o.usage,h=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,d),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,l){const d=c.array,h=c.updateRanges;if(i.bindBuffer(l,o),h.length===0)i.bufferSubData(l,0,d);else{h.sort((p,_)=>p.start-_.start);let u=0;for(let p=1;p<h.length;p++){const _=h[u],g=h[p];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++u,h[u]=g)}h.length=u+1;for(let p=0,_=h.length;p<_;p++){const g=h[p];i.bufferSubData(l,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}var yu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bu=`#ifdef USE_ALPHAHASH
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
#endif`,Eu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Su=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Au=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wu=`#ifdef USE_AOMAP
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
#endif`,Cu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ru=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Pu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Du=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Iu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Uu=`#ifdef USE_IRIDESCENCE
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
#endif`,Nu=`#ifdef USE_BUMPMAP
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
#endif`,Fu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ou=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Hu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Gu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ku=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Wu=`#define PI 3.141592653589793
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
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Xu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ju=`vec3 transformedNormal = objectNormal;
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
#endif`,Yu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$u=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ku="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ju=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qu=`#ifdef USE_ENVMAP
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
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,eh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,th=`#ifdef USE_ENVMAP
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
#endif`,nh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ih=`#ifdef USE_ENVMAP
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
#endif`,rh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ah=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,oh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lh=`#ifdef USE_GRADIENTMAP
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
}`,ch=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,uh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hh=`uniform bool receiveShadow;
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
#endif`,fh=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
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
#endif`,ph=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_h=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vh=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,xh=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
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
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Mh=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif`,yh=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,bh=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Eh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ah=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Th=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ch=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ph=`#if defined( USE_POINTS_UV )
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
#endif`,Dh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ih=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lh=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Uh=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Nh=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fh=`#ifdef USE_MORPHTARGETS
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
#endif`,Oh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bh=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gh=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,kh=`#ifdef USE_NORMALMAP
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
#endif`,Wh=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xh=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jh=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yh=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$h=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Zh=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kh=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jh=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qh=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ef=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nf=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,rf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,af=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,of=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lf=`#ifdef USE_SKINNING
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
#endif`,cf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,df=`#ifdef USE_SKINNING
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
#endif`,uf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ff=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mf=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,_f=`#ifdef USE_TRANSMISSION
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
#endif`,gf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const yf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bf=`uniform sampler2D t2D;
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
}`,Ef=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Af=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wf=`#include <common>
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
}`,Cf=`#if DEPTH_PACKING == 3200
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
}`,Rf=`#define DISTANCE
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
}`,Pf=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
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
	gl_FragColor = packDepthToRGBA( dist );
}`,Df=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,If=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lf=`uniform float scale;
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
}`,Uf=`uniform vec3 diffuse;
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
}`,Nf=`#include <common>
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
}`,Ff=`uniform vec3 diffuse;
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
}`,Of=`#define LAMBERT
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
}`,zf=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Bf=`#define MATCAP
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
}`,Vf=`#define MATCAP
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
}`,Hf=`#define NORMAL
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
}`,Gf=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,kf=`#define PHONG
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
}`,Wf=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Xf=`#define STANDARD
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
}`,jf=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Yf=`#define TOON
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
}`,qf=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,$f=`uniform float size;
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
}`,Zf=`uniform vec3 diffuse;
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
}`,Kf=`#include <common>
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
}`,Jf=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Qf=`uniform float rotation;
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
}`,ep=`uniform vec3 diffuse;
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
}`,ke={alphahash_fragment:yu,alphahash_pars_fragment:bu,alphamap_fragment:Eu,alphamap_pars_fragment:Su,alphatest_fragment:Au,alphatest_pars_fragment:Tu,aomap_fragment:wu,aomap_pars_fragment:Cu,batching_pars_vertex:Ru,batching_vertex:Pu,begin_vertex:Du,beginnormal_vertex:Iu,bsdfs:Lu,iridescence_fragment:Uu,bumpmap_pars_fragment:Nu,clipping_planes_fragment:Fu,clipping_planes_pars_fragment:Ou,clipping_planes_pars_vertex:zu,clipping_planes_vertex:Bu,color_fragment:Vu,color_pars_fragment:Hu,color_pars_vertex:Gu,color_vertex:ku,common:Wu,cube_uv_reflection_fragment:Xu,defaultnormal_vertex:ju,displacementmap_pars_vertex:Yu,displacementmap_vertex:qu,emissivemap_fragment:$u,emissivemap_pars_fragment:Zu,colorspace_fragment:Ku,colorspace_pars_fragment:Ju,envmap_fragment:Qu,envmap_common_pars_fragment:eh,envmap_pars_fragment:th,envmap_pars_vertex:nh,envmap_physical_pars_fragment:fh,envmap_vertex:ih,fog_vertex:rh,fog_pars_vertex:sh,fog_fragment:ah,fog_pars_fragment:oh,gradientmap_pars_fragment:lh,lightmap_pars_fragment:ch,lights_lambert_fragment:dh,lights_lambert_pars_fragment:uh,lights_pars_begin:hh,lights_toon_fragment:ph,lights_toon_pars_fragment:mh,lights_phong_fragment:_h,lights_phong_pars_fragment:gh,lights_physical_fragment:vh,lights_physical_pars_fragment:xh,lights_fragment_begin:Mh,lights_fragment_maps:yh,lights_fragment_end:bh,logdepthbuf_fragment:Eh,logdepthbuf_pars_fragment:Sh,logdepthbuf_pars_vertex:Ah,logdepthbuf_vertex:Th,map_fragment:wh,map_pars_fragment:Ch,map_particle_fragment:Rh,map_particle_pars_fragment:Ph,metalnessmap_fragment:Dh,metalnessmap_pars_fragment:Ih,morphinstance_vertex:Lh,morphcolor_vertex:Uh,morphnormal_vertex:Nh,morphtarget_pars_vertex:Fh,morphtarget_vertex:Oh,normal_fragment_begin:zh,normal_fragment_maps:Bh,normal_pars_fragment:Vh,normal_pars_vertex:Hh,normal_vertex:Gh,normalmap_pars_fragment:kh,clearcoat_normal_fragment_begin:Wh,clearcoat_normal_fragment_maps:Xh,clearcoat_pars_fragment:jh,iridescence_pars_fragment:Yh,opaque_fragment:qh,packing:$h,premultiplied_alpha_fragment:Zh,project_vertex:Kh,dithering_fragment:Jh,dithering_pars_fragment:Qh,roughnessmap_fragment:ef,roughnessmap_pars_fragment:tf,shadowmap_pars_fragment:nf,shadowmap_pars_vertex:rf,shadowmap_vertex:sf,shadowmask_pars_fragment:af,skinbase_vertex:of,skinning_pars_vertex:lf,skinning_vertex:cf,skinnormal_vertex:df,specularmap_fragment:uf,specularmap_pars_fragment:hf,tonemapping_fragment:ff,tonemapping_pars_fragment:pf,transmission_fragment:mf,transmission_pars_fragment:_f,uv_pars_fragment:gf,uv_pars_vertex:vf,uv_vertex:xf,worldpos_vertex:Mf,background_vert:yf,background_frag:bf,backgroundCube_vert:Ef,backgroundCube_frag:Sf,cube_vert:Af,cube_frag:Tf,depth_vert:wf,depth_frag:Cf,distanceRGBA_vert:Rf,distanceRGBA_frag:Pf,equirect_vert:Df,equirect_frag:If,linedashed_vert:Lf,linedashed_frag:Uf,meshbasic_vert:Nf,meshbasic_frag:Ff,meshlambert_vert:Of,meshlambert_frag:zf,meshmatcap_vert:Bf,meshmatcap_frag:Vf,meshnormal_vert:Hf,meshnormal_frag:Gf,meshphong_vert:kf,meshphong_frag:Wf,meshphysical_vert:Xf,meshphysical_frag:jf,meshtoon_vert:Yf,meshtoon_frag:qf,points_vert:$f,points_frag:Zf,shadow_vert:Kf,shadow_frag:Jf,sprite_vert:Qf,sprite_frag:ep},de={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},sn={basic:{uniforms:Tt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:ke.meshbasic_vert,fragmentShader:ke.meshbasic_frag},lambert:{uniforms:Tt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new We(0)}}]),vertexShader:ke.meshlambert_vert,fragmentShader:ke.meshlambert_frag},phong:{uniforms:Tt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30}}]),vertexShader:ke.meshphong_vert,fragmentShader:ke.meshphong_frag},standard:{uniforms:Tt([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag},toon:{uniforms:Tt([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new We(0)}}]),vertexShader:ke.meshtoon_vert,fragmentShader:ke.meshtoon_frag},matcap:{uniforms:Tt([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:ke.meshmatcap_vert,fragmentShader:ke.meshmatcap_frag},points:{uniforms:Tt([de.points,de.fog]),vertexShader:ke.points_vert,fragmentShader:ke.points_frag},dashed:{uniforms:Tt([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ke.linedashed_vert,fragmentShader:ke.linedashed_frag},depth:{uniforms:Tt([de.common,de.displacementmap]),vertexShader:ke.depth_vert,fragmentShader:ke.depth_frag},normal:{uniforms:Tt([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:ke.meshnormal_vert,fragmentShader:ke.meshnormal_frag},sprite:{uniforms:Tt([de.sprite,de.fog]),vertexShader:ke.sprite_vert,fragmentShader:ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ke.background_vert,fragmentShader:ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:ke.backgroundCube_vert,fragmentShader:ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ke.cube_vert,fragmentShader:ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ke.equirect_vert,fragmentShader:ke.equirect_frag},distanceRGBA:{uniforms:Tt([de.common,de.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ke.distanceRGBA_vert,fragmentShader:ke.distanceRGBA_frag},shadow:{uniforms:Tt([de.lights,de.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:ke.shadow_vert,fragmentShader:ke.shadow_frag}};sn.physical={uniforms:Tt([sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag};const Ur={r:0,b:0,g:0},$n=new hn,tp=new rt;function np(i,e,t,n,r,s,a){const o=new We(0);let c=s===!0?0:1,l,d,h=null,u=0,p=null;function _(M){let x=M.isScene===!0?M.background:null;return x&&x.isTexture&&(x=(M.backgroundBlurriness>0?t:e).get(x)),x}function g(M){let x=!1;const A=_(M);A===null?f(o,c):A&&A.isColor&&(f(A,1),x=!0);const C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,x){const A=_(x);A&&(A.isCubeTexture||A.mapping===Kr)?(d===void 0&&(d=new It(new oi(1,1,1),new An({name:"BackgroundCubeMaterial",uniforms:Oi(sn.backgroundCube.uniforms),vertexShader:sn.backgroundCube.vertexShader,fragmentShader:sn.backgroundCube.fragmentShader,side:Lt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(C,T,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(d)),$n.copy(x.backgroundRotation),$n.x*=-1,$n.y*=-1,$n.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&($n.y*=-1,$n.z*=-1),d.material.uniforms.envMap.value=A,d.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(tp.makeRotationFromEuler($n)),d.material.toneMapped=$e.getTransfer(A.colorSpace)!==et,(h!==A||u!==A.version||p!==i.toneMapping)&&(d.material.needsUpdate=!0,h=A,u=A.version,p=i.toneMapping),d.layers.enableAll(),M.unshift(d,d.geometry,d.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new It(new es(2,2),new An({name:"BackgroundMaterial",uniforms:Oi(sn.background.uniforms),vertexShader:sn.background.vertexShader,fragmentShader:sn.background.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=$e.getTransfer(A.colorSpace)!==et,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(h!==A||u!==A.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,h=A,u=A.version,p=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function f(M,x){M.getRGB(Ur,ql(i)),n.buffers.color.setClear(Ur.r,Ur.g,Ur.b,x,a)}function v(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,x=1){o.set(M),c=x,f(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,f(o,c)},render:g,addToRenderList:m,dispose:v}}function ip(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=u(null);let s=r,a=!1;function o(b,R,D,U,H){let F=!1;const O=h(U,D,R);s!==O&&(s=O,l(s.object)),F=p(b,U,D,H),F&&_(b,U,D,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,x(b,R,D,U),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function d(b){return i.deleteVertexArray(b)}function h(b,R,D){const U=D.wireframe===!0;let H=n[b.id];H===void 0&&(H={},n[b.id]=H);let F=H[R.id];F===void 0&&(F={},H[R.id]=F);let O=F[U];return O===void 0&&(O=u(c()),F[U]=O),O}function u(b){const R=[],D=[],U=[];for(let H=0;H<t;H++)R[H]=0,D[H]=0,U[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:U,object:b,attributes:{},index:null}}function p(b,R,D,U){const H=s.attributes,F=R.attributes;let O=0;const Y=D.getAttributes();for(const k in Y)if(Y[k].location>=0){const se=H[k];let G=F[k];if(G===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(G=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(G=b.instanceColor)),se===void 0||se.attribute!==G||G&&se.data!==G.data)return!0;O++}return s.attributesNum!==O||s.index!==U}function _(b,R,D,U){const H={},F=R.attributes;let O=0;const Y=D.getAttributes();for(const k in Y)if(Y[k].location>=0){let se=F[k];se===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(se=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(se=b.instanceColor));const G={};G.attribute=se,se&&se.data&&(G.data=se.data),H[k]=G,O++}s.attributes=H,s.attributesNum=O,s.index=U}function g(){const b=s.newAttributes;for(let R=0,D=b.length;R<D;R++)b[R]=0}function m(b){f(b,0)}function f(b,R){const D=s.newAttributes,U=s.enabledAttributes,H=s.attributeDivisors;D[b]=1,U[b]===0&&(i.enableVertexAttribArray(b),U[b]=1),H[b]!==R&&(i.vertexAttribDivisor(b,R),H[b]=R)}function v(){const b=s.newAttributes,R=s.enabledAttributes;for(let D=0,U=R.length;D<U;D++)R[D]!==b[D]&&(i.disableVertexAttribArray(D),R[D]=0)}function M(b,R,D,U,H,F,O){O===!0?i.vertexAttribIPointer(b,R,D,H,F):i.vertexAttribPointer(b,R,D,U,H,F)}function x(b,R,D,U){g();const H=U.attributes,F=D.getAttributes(),O=R.defaultAttributeValues;for(const Y in F){const k=F[Y];if(k.location>=0){let ee=H[Y];if(ee===void 0&&(Y==="instanceMatrix"&&b.instanceMatrix&&(ee=b.instanceMatrix),Y==="instanceColor"&&b.instanceColor&&(ee=b.instanceColor)),ee!==void 0){const se=ee.normalized,G=ee.itemSize,q=e.get(ee);if(q===void 0)continue;const ce=q.buffer,pe=q.type,ge=q.bytesPerElement,W=pe===i.INT||pe===i.UNSIGNED_INT||ee.gpuType===Ua;if(ee.isInterleavedBufferAttribute){const $=ee.data,ae=$.stride,Pe=ee.offset;if($.isInstancedInterleavedBuffer){for(let ye=0;ye<k.locationSize;ye++)f(k.location+ye,$.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ye=0;ye<k.locationSize;ye++)m(k.location+ye);i.bindBuffer(i.ARRAY_BUFFER,ce);for(let ye=0;ye<k.locationSize;ye++)M(k.location+ye,G/k.locationSize,pe,se,ae*ge,(Pe+G/k.locationSize*ye)*ge,W)}else{if(ee.isInstancedBufferAttribute){for(let $=0;$<k.locationSize;$++)f(k.location+$,ee.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let $=0;$<k.locationSize;$++)m(k.location+$);i.bindBuffer(i.ARRAY_BUFFER,ce);for(let $=0;$<k.locationSize;$++)M(k.location+$,G/k.locationSize,pe,se,G*ge,G/k.locationSize*$*ge,W)}}else if(O!==void 0){const se=O[Y];if(se!==void 0)switch(se.length){case 2:i.vertexAttrib2fv(k.location,se);break;case 3:i.vertexAttrib3fv(k.location,se);break;case 4:i.vertexAttrib4fv(k.location,se);break;default:i.vertexAttrib1fv(k.location,se)}}}}v()}function A(){P();for(const b in n){const R=n[b];for(const D in R){const U=R[D];for(const H in U)d(U[H].object),delete U[H];delete R[D]}delete n[b]}}function C(b){if(n[b.id]===void 0)return;const R=n[b.id];for(const D in R){const U=R[D];for(const H in U)d(U[H].object),delete U[H];delete R[D]}delete n[b.id]}function T(b){for(const R in n){const D=n[R];if(D[b.id]===void 0)continue;const U=D[b.id];for(const H in U)d(U[H].object),delete U[H];delete D[b.id]}}function P(){y(),a=!0,s!==r&&(s=r,l(s.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:P,resetDefaultState:y,dispose:A,releaseStatesOfGeometry:C,releaseStatesOfProgram:T,initAttributes:g,enableAttribute:m,disableUnusedAttributes:v}}function rp(i,e,t){let n;function r(l){n=l}function s(l,d){i.drawArrays(n,l,d),t.update(d,n,1)}function a(l,d,h){h!==0&&(i.drawArraysInstanced(n,l,d,h),t.update(d,n,h))}function o(l,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,d,0,h);let p=0;for(let _=0;_<h;_++)p+=d[_];t.update(p,n,1)}function c(l,d,h,u){if(h===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<l.length;_++)a(l[_],d[_],u[_]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,d,0,u,0,h);let _=0;for(let g=0;g<h;g++)_+=d[g]*u[g];t.update(_,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function sp(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(T){return!(T!==tn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const P=T===cr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==dn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==an&&!P)}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const d=c(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const h=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=_>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:A,maxSamples:C}}function ap(i){const e=this;let t=null,n=0,r=!1,s=!1;const a=new Nn,o=new Ge,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const p=h.length!==0||u||n!==0||r;return r=u,n=h.length,p},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=d(h,u,0)},this.setState=function(h,u,p){const _=h.clippingPlanes,g=h.clipIntersection,m=h.clipShadows,f=i.get(h);if(!r||_===null||_.length===0||s&&!m)s?d(null):l();else{const v=s?0:n,M=v*4;let x=f.clippingState||null;c.value=x,x=d(_,u,M,p);for(let A=0;A!==M;++A)x[A]=t[A];f.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(h,u,p,_){const g=h!==null?h.length:0;let m=null;if(g!==0){if(m=c.value,_!==!0||m===null){const f=p+g*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<f)&&(m=new Float32Array(f));for(let M=0,x=p;M!==g;++M,x+=4)a.copy(h[M]).applyMatrix4(v,o),a.normal.toArray(m,x),m[x+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function op(i){let e=new WeakMap;function t(a,o){return o===Js?a.mapping=Ui:o===Qs&&(a.mapping=Ni),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Js||o===Qs)if(e.has(a)){const c=e.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new Qd(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",r),t(l.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const wi=4,Wo=[.125,.215,.35,.446,.526,.582],Qn=20,Is=new ec,Xo=new We;let Ls=null,Us=0,Ns=0,Fs=!1;const Kn=(1+Math.sqrt(5))/2,Si=1/Kn,jo=[new L(-Kn,Si,0),new L(Kn,Si,0),new L(-Si,0,Kn),new L(Si,0,Kn),new L(0,Kn,-Si),new L(0,Kn,Si),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],lp=new L;class Yo{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){const{size:a=256,position:o=lp}=s;Ls=this._renderer.getRenderTarget(),Us=this._renderer.getActiveCubeFace(),Ns=this._renderer.getActiveMipmapLevel(),Fs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,r,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$o(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ls,Us,Ns),this._renderer.xr.enabled=Fs,e.scissorTest=!1,Nr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ui||e.mapping===Ni?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ls=this._renderer.getRenderTarget(),Us=this._renderer.getActiveCubeFace(),Ns=this._renderer.getActiveMipmapLevel(),Fs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Yt,minFilter:Yt,generateMipmaps:!1,type:cr,format:tn,colorSpace:Fi,depthBuffer:!1},r=qo(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qo(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=cp(s)),this._blurMaterial=dp(s,e,t)}return r}_compileMaterial(e){const t=new It(this._lodPlanes[0],e);this._renderer.compile(t,Is)}_sceneToCubeUV(e,t,n,r,s){const c=new zt(90,1,t,n),l=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,p=h.toneMapping;h.getClearColor(Xo),h.toneMapping=Vn,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));const g=new Wa({name:"PMREM.Background",side:Lt,depthWrite:!1,depthTest:!1}),m=new It(new oi,g);let f=!1;const v=e.background;v?v.isColor&&(g.color.copy(v),e.background=null,f=!0):(g.color.copy(Xo),f=!0);for(let M=0;M<6;M++){const x=M%3;x===0?(c.up.set(0,l[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+d[M],s.y,s.z)):x===1?(c.up.set(0,0,l[M]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+d[M],s.z)):(c.up.set(0,l[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+d[M]));const A=this._cubeSize;Nr(r,x*A,M>2?A:0,A,A),h.setRenderTarget(r),f&&h.render(m,c),h.render(e,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=p,h.autoClear=u,e.background=v}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===Ui||e.mapping===Ni;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zo()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$o());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new It(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const c=this._cubeSize;Nr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Is)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=jo[(r-s-1)%jo.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new It(this._lodPlanes[r],l),u=l.uniforms,p=this._sizeLods[n]-1,_=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Qn-1),g=s/_,m=isFinite(s)?1+Math.floor(d*g):Qn;m>Qn&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Qn}`);const f=[];let v=0;for(let T=0;T<Qn;++T){const P=T/g,y=Math.exp(-P*P/2);f.push(y),T===0?v+=y:T<m&&(v+=2*y)}for(let T=0;T<f.length;T++)f[T]=f[T]/v;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=f,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:M}=this;u.dTheta.value=_,u.mipInt.value=M-n;const x=this._sizeLods[r],A=3*x*(r>M-wi?r-M+wi:0),C=4*(this._cubeSize-x);Nr(t,A,C,3*x,2*x),c.setRenderTarget(t),c.render(h,Is)}}function cp(i){const e=[],t=[],n=[];let r=i;const s=i-wi+1+Wo.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);t.push(o);let c=1/o;a>i-wi?c=Wo[a-i+wi-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),d=-l,h=1+l,u=[d,d,h,d,h,h,d,d,h,h,d,h],p=6,_=6,g=3,m=2,f=1,v=new Float32Array(g*_*p),M=new Float32Array(m*_*p),x=new Float32Array(f*_*p);for(let C=0;C<p;C++){const T=C%3*2/3-1,P=C>2?0:-1,y=[T,P,0,T+2/3,P,0,T+2/3,P+1,0,T,P,0,T+2/3,P+1,0,T,P+1,0];v.set(y,g*_*C),M.set(u,m*_*C);const b=[C,C,C,C,C,C];x.set(b,f*_*C)}const A=new $t;A.setAttribute("position",new nn(v,g)),A.setAttribute("uv",new nn(M,m)),A.setAttribute("faceIndex",new nn(x,f)),e.push(A),r>wi&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function qo(i,e,t){const n=new si(i,e,t);return n.texture.mapping=Kr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Nr(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function dp(i,e,t){const n=new Float32Array(Qn),r=new L(0,1,0);return new An({name:"SphericalGaussianBlur",defines:{n:Qn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Za(),fragmentShader:`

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
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function $o(){return new An({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Za(),fragmentShader:`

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
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function Zo(){return new An({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Za(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function Za(){return`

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
	`}function up(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===Js||c===Qs,d=c===Ui||c===Ni;if(l||d){let h=e.get(o);const u=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new Yo(i)),h=l?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{const p=o.image;return l&&p&&p.height>0||d&&p&&r(p)?(t===null&&(t=new Yo(i)),h=l?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function r(o){let c=0;const l=6;for(let d=0;d<l;d++)o[d]!==void 0&&c++;return c===l}function s(o){const c=o.target;c.removeEventListener("dispose",s);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function hp(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&ar("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function fp(i,e,t,n){const r={},s=new WeakMap;function a(h){const u=h.target;u.index!==null&&e.remove(u.index);for(const _ in u.attributes)e.remove(u.attributes[_]);u.removeEventListener("dispose",a),delete r[u.id];const p=s.get(u);p&&(e.remove(p),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(h,u){return r[u.id]===!0||(u.addEventListener("dispose",a),r[u.id]=!0,t.memory.geometries++),u}function c(h){const u=h.attributes;for(const p in u)e.update(u[p],i.ARRAY_BUFFER)}function l(h){const u=[],p=h.index,_=h.attributes.position;let g=0;if(p!==null){const v=p.array;g=p.version;for(let M=0,x=v.length;M<x;M+=3){const A=v[M+0],C=v[M+1],T=v[M+2];u.push(A,C,C,T,T,A)}}else if(_!==void 0){const v=_.array;g=_.version;for(let M=0,x=v.length/3-1;M<x;M+=3){const A=M+0,C=M+1,T=M+2;u.push(A,C,C,T,T,A)}}else return;const m=new(kl(u)?Yl:jl)(u,1);m.version=g;const f=s.get(h);f&&e.remove(f),s.set(h,m)}function d(h){const u=s.get(h);if(u){const p=h.index;p!==null&&u.version<p.version&&l(h)}else l(h);return s.get(h)}return{get:o,update:c,getWireframeAttribute:d}}function pp(i,e,t){let n;function r(u){n=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function c(u,p){i.drawElements(n,p,s,u*a),t.update(p,n,1)}function l(u,p,_){_!==0&&(i.drawElementsInstanced(n,p,s,u*a,_),t.update(p,n,_))}function d(u,p,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,u,0,_);let m=0;for(let f=0;f<_;f++)m+=p[f];t.update(m,n,1)}function h(u,p,_,g){if(_===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<u.length;f++)l(u[f]/a,p[f],g[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,s,u,0,g,0,_);let f=0;for(let v=0;v<_;v++)f+=p[v]*g[v];t.update(f,n,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function mp(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function _p(i,e,t){const n=new WeakMap,r=new nt;function s(a,o,c){const l=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0;let u=n.get(o);if(u===void 0||u.count!==h){let b=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",b)};var p=b;u!==void 0&&u.texture.dispose();const _=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let x=0;_===!0&&(x=1),g===!0&&(x=2),m===!0&&(x=3);let A=o.attributes.position.count*x,C=1;A>e.maxTextureSize&&(C=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const T=new Float32Array(A*C*4*h),P=new Wl(T,A,C,h);P.type=an,P.needsUpdate=!0;const y=x*4;for(let R=0;R<h;R++){const D=f[R],U=v[R],H=M[R],F=A*C*4*R;for(let O=0;O<D.count;O++){const Y=O*y;_===!0&&(r.fromBufferAttribute(D,O),T[F+Y+0]=r.x,T[F+Y+1]=r.y,T[F+Y+2]=r.z,T[F+Y+3]=0),g===!0&&(r.fromBufferAttribute(U,O),T[F+Y+4]=r.x,T[F+Y+5]=r.y,T[F+Y+6]=r.z,T[F+Y+7]=0),m===!0&&(r.fromBufferAttribute(H,O),T[F+Y+8]=r.x,T[F+Y+9]=r.y,T[F+Y+10]=r.z,T[F+Y+11]=H.itemSize===4?r.w:1)}}u={count:h,texture:P,size:new Fe(A,C)},n.set(o,u),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let _=0;for(let m=0;m<l.length;m++)_+=l[m];const g=o.morphTargetsRelative?1:1-_;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:s}}function gp(i,e,t,n){let r=new WeakMap;function s(c){const l=n.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==l&&(e.update(h),r.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;r.get(u)!==l&&(u.update(),r.set(u,l))}return h}function a(){r=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:a}}const nc=new Et,Ko=new Kl(1,1),ic=new Wl,rc=new Fd,sc=new Zl,Jo=[],Qo=[],el=new Float32Array(16),tl=new Float32Array(9),nl=new Float32Array(4);function Vi(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=Jo[r];if(s===void 0&&(s=new Float32Array(r),Jo[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function _t(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function gt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ns(i,e){let t=Qo[e];t===void 0&&(t=new Int32Array(e),Qo[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function vp(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function xp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;i.uniform2fv(this.addr,e),gt(t,e)}}function Mp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_t(t,e))return;i.uniform3fv(this.addr,e),gt(t,e)}}function yp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;i.uniform4fv(this.addr,e),gt(t,e)}}function bp(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),gt(t,e)}else{if(_t(t,n))return;nl.set(n),i.uniformMatrix2fv(this.addr,!1,nl),gt(t,n)}}function Ep(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),gt(t,e)}else{if(_t(t,n))return;tl.set(n),i.uniformMatrix3fv(this.addr,!1,tl),gt(t,n)}}function Sp(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),gt(t,e)}else{if(_t(t,n))return;el.set(n),i.uniformMatrix4fv(this.addr,!1,el),gt(t,n)}}function Ap(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Tp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;i.uniform2iv(this.addr,e),gt(t,e)}}function wp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;i.uniform3iv(this.addr,e),gt(t,e)}}function Cp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;i.uniform4iv(this.addr,e),gt(t,e)}}function Rp(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Pp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;i.uniform2uiv(this.addr,e),gt(t,e)}}function Dp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;i.uniform3uiv(this.addr,e),gt(t,e)}}function Ip(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;i.uniform4uiv(this.addr,e),gt(t,e)}}function Lp(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Ko.compareFunction=Gl,s=Ko):s=nc,t.setTexture2D(e||s,r)}function Up(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||rc,r)}function Np(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||sc,r)}function Fp(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||ic,r)}function Op(i){switch(i){case 5126:return vp;case 35664:return xp;case 35665:return Mp;case 35666:return yp;case 35674:return bp;case 35675:return Ep;case 35676:return Sp;case 5124:case 35670:return Ap;case 35667:case 35671:return Tp;case 35668:case 35672:return wp;case 35669:case 35673:return Cp;case 5125:return Rp;case 36294:return Pp;case 36295:return Dp;case 36296:return Ip;case 35678:case 36198:case 36298:case 36306:case 35682:return Lp;case 35679:case 36299:case 36307:return Up;case 35680:case 36300:case 36308:case 36293:return Np;case 36289:case 36303:case 36311:case 36292:return Fp}}function zp(i,e){i.uniform1fv(this.addr,e)}function Bp(i,e){const t=Vi(e,this.size,2);i.uniform2fv(this.addr,t)}function Vp(i,e){const t=Vi(e,this.size,3);i.uniform3fv(this.addr,t)}function Hp(i,e){const t=Vi(e,this.size,4);i.uniform4fv(this.addr,t)}function Gp(i,e){const t=Vi(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function kp(i,e){const t=Vi(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Wp(i,e){const t=Vi(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Xp(i,e){i.uniform1iv(this.addr,e)}function jp(i,e){i.uniform2iv(this.addr,e)}function Yp(i,e){i.uniform3iv(this.addr,e)}function qp(i,e){i.uniform4iv(this.addr,e)}function $p(i,e){i.uniform1uiv(this.addr,e)}function Zp(i,e){i.uniform2uiv(this.addr,e)}function Kp(i,e){i.uniform3uiv(this.addr,e)}function Jp(i,e){i.uniform4uiv(this.addr,e)}function Qp(i,e,t){const n=this.cache,r=e.length,s=ns(t,r);_t(n,s)||(i.uniform1iv(this.addr,s),gt(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||nc,s[a])}function em(i,e,t){const n=this.cache,r=e.length,s=ns(t,r);_t(n,s)||(i.uniform1iv(this.addr,s),gt(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||rc,s[a])}function tm(i,e,t){const n=this.cache,r=e.length,s=ns(t,r);_t(n,s)||(i.uniform1iv(this.addr,s),gt(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||sc,s[a])}function nm(i,e,t){const n=this.cache,r=e.length,s=ns(t,r);_t(n,s)||(i.uniform1iv(this.addr,s),gt(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||ic,s[a])}function im(i){switch(i){case 5126:return zp;case 35664:return Bp;case 35665:return Vp;case 35666:return Hp;case 35674:return Gp;case 35675:return kp;case 35676:return Wp;case 5124:case 35670:return Xp;case 35667:case 35671:return jp;case 35668:case 35672:return Yp;case 35669:case 35673:return qp;case 5125:return $p;case 36294:return Zp;case 36295:return Kp;case 36296:return Jp;case 35678:case 36198:case 36298:case 36306:case 35682:return Qp;case 35679:case 36299:case 36307:return em;case 35680:case 36300:case 36308:case 36293:return tm;case 36289:case 36303:case 36311:case 36292:return nm}}class rm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Op(t.type)}}class sm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=im(t.type)}}class am{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],n)}}}const Os=/(\w+)(\])?(\[|\.)?/g;function il(i,e){i.seq.push(e),i.map[e.id]=e}function om(i,e,t){const n=i.name,r=n.length;for(Os.lastIndex=0;;){const s=Os.exec(n),a=Os.lastIndex;let o=s[1];const c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){il(t,l===void 0?new rm(o,i,e):new sm(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new am(o),il(t,h)),t=h}}}class Wr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);om(s,a,this)}}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&n.push(a)}return n}}function rl(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const lm=37297;let cm=0;function dm(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const sl=new Ge;function um(i){$e._getMatrix(sl,$e.workingColorSpace,i);const e=`mat3( ${sl.elements.map(t=>t.toFixed(4))} )`;switch($e.getTransfer(i)){case jr:return[e,"LinearTransferOETF"];case et:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function al(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+dm(i.getShaderSource(e),o)}else return s}function hm(i,e){const t=um(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function fm(i,e){let t;switch(e){case $c:t="Linear";break;case Zc:t="Reinhard";break;case Kc:t="Cineon";break;case Jc:t="ACESFilmic";break;case ed:t="AgX";break;case td:t="Neutral";break;case Qc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Fr=new L;function pm(){$e.getLuminanceCoefficients(Fr);const i=Fr.x.toFixed(4),e=Fr.y.toFixed(4),t=Fr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zi).join(`
`)}function _m(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function gm(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),a=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Zi(i){return i!==""}function ol(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ll(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const vm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pa(i){return i.replace(vm,Mm)}const xm=new Map;function Mm(i,e){let t=ke[e];if(t===void 0){const n=xm.get(e);if(n!==void 0)t=ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Pa(t)}const ym=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cl(i){return i.replace(ym,bm)}function bm(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function dl(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Em(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Pl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Dl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===xn&&(e="SHADOWMAP_TYPE_VSM"),e}function Sm(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ui:case Ni:e="ENVMAP_TYPE_CUBE";break;case Kr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Am(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ni:e="ENVMAP_MODE_REFRACTION";break}return e}function Tm(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Il:e="ENVMAP_BLENDING_MULTIPLY";break;case Yc:e="ENVMAP_BLENDING_MIX";break;case qc:e="ENVMAP_BLENDING_ADD";break}return e}function wm(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Cm(i,e,t,n){const r=i.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=Em(t),l=Sm(t),d=Am(t),h=Tm(t),u=wm(t),p=mm(t),_=_m(s),g=r.createProgram();let m,f,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Zi).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Zi).join(`
`),f.length>0&&(f+=`
`)):(m=[dl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zi).join(`
`),f=[dl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vn?"#define TONE_MAPPING":"",t.toneMapping!==Vn?ke.tonemapping_pars_fragment:"",t.toneMapping!==Vn?fm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ke.colorspace_pars_fragment,hm("linearToOutputTexel",t.outputColorSpace),pm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Zi).join(`
`)),a=Pa(a),a=ol(a,t),a=ll(a,t),o=Pa(o),o=ol(o,t),o=ll(o,t),a=cl(a),o=cl(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===mo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===mo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const M=v+m+a,x=v+f+o,A=rl(r,r.VERTEX_SHADER,M),C=rl(r,r.FRAGMENT_SHADER,x);r.attachShader(g,A),r.attachShader(g,C),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function T(R){if(i.debug.checkShaderErrors){const D=r.getProgramInfoLog(g)||"",U=r.getShaderInfoLog(A)||"",H=r.getShaderInfoLog(C)||"",F=D.trim(),O=U.trim(),Y=H.trim();let k=!0,ee=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,g,A,C);else{const se=al(r,A,"vertex"),G=al(r,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+F+`
`+se+`
`+G)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(O===""||Y==="")&&(ee=!1);ee&&(R.diagnostics={runnable:k,programLog:F,vertexShader:{log:O,prefix:m},fragmentShader:{log:Y,prefix:f}})}r.deleteShader(A),r.deleteShader(C),P=new Wr(r,g),y=gm(r,g)}let P;this.getUniforms=function(){return P===void 0&&T(this),P};let y;this.getAttributes=function(){return y===void 0&&T(this),y};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(g,lm)),b},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=cm++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=A,this.fragmentShader=C,this}let Rm=0;class Pm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Dm(e),t.set(e,n)),n}}class Dm{constructor(e){this.id=Rm++,this.code=e,this.usedTimes=0}}function Im(i,e,t,n,r,s,a){const o=new ka,c=new Pm,l=new Set,d=[],h=r.logarithmicDepthBuffer,u=r.vertexTextures;let p=r.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,b,R,D,U){const H=D.fog,F=U.geometry,O=y.isMeshStandardMaterial?D.environment:null,Y=(y.isMeshStandardMaterial?t:e).get(y.envMap||O),k=Y&&Y.mapping===Kr?Y.image.height:null,ee=_[y.type];y.precision!==null&&(p=r.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));const se=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,G=se!==void 0?se.length:0;let q=0;F.morphAttributes.position!==void 0&&(q=1),F.morphAttributes.normal!==void 0&&(q=2),F.morphAttributes.color!==void 0&&(q=3);let ce,pe,ge,W;if(ee){const Je=sn[ee];ce=Je.vertexShader,pe=Je.fragmentShader}else ce=y.vertexShader,pe=y.fragmentShader,c.update(y),ge=c.getVertexShaderID(y),W=c.getFragmentShaderID(y);const $=i.getRenderTarget(),ae=i.state.buffers.depth.getReversed(),Pe=U.isInstancedMesh===!0,ye=U.isBatchedMesh===!0,Be=!!y.map,Ze=!!y.matcap,I=!!Y,Ie=!!y.aoMap,ue=!!y.lightMap,be=!!y.bumpMap,ve=!!y.normalMap,Ke=!!y.displacementMap,_e=!!y.emissiveMap,xe=!!y.metalnessMap,je=!!y.roughnessMap,ot=y.anisotropy>0,w=y.clearcoat>0,E=y.dispersion>0,B=y.iridescence>0,K=y.sheen>0,Q=y.transmission>0,Z=ot&&!!y.anisotropyMap,we=w&&!!y.clearcoatMap,oe=w&&!!y.clearcoatNormalMap,Te=w&&!!y.clearcoatRoughnessMap,Ce=B&&!!y.iridescenceMap,ie=B&&!!y.iridescenceThicknessMap,me=K&&!!y.sheenColorMap,Oe=K&&!!y.sheenRoughnessMap,Re=!!y.specularMap,he=!!y.specularColorMap,He=!!y.specularIntensityMap,N=Q&&!!y.transmissionMap,re=Q&&!!y.thicknessMap,le=!!y.gradientMap,Ee=!!y.alphaMap,te=y.alphaTest>0,J=!!y.alphaHash,Ae=!!y.extensions;let Ve=Vn;y.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Ve=i.toneMapping);const st={shaderID:ee,shaderType:y.type,shaderName:y.name,vertexShader:ce,fragmentShader:pe,defines:y.defines,customVertexShaderID:ge,customFragmentShaderID:W,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:ye,batchingColor:ye&&U._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&U.instanceColor!==null,instancingMorph:Pe&&U.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Fi,alphaToCoverage:!!y.alphaToCoverage,map:Be,matcap:Ze,envMap:I,envMapMode:I&&Y.mapping,envMapCubeUVHeight:k,aoMap:Ie,lightMap:ue,bumpMap:be,normalMap:ve,displacementMap:u&&Ke,emissiveMap:_e,normalMapObjectSpace:ve&&y.normalMapType===sd,normalMapTangentSpace:ve&&y.normalMapType===Hl,metalnessMap:xe,roughnessMap:je,anisotropy:ot,anisotropyMap:Z,clearcoat:w,clearcoatMap:we,clearcoatNormalMap:oe,clearcoatRoughnessMap:Te,dispersion:E,iridescence:B,iridescenceMap:Ce,iridescenceThicknessMap:ie,sheen:K,sheenColorMap:me,sheenRoughnessMap:Oe,specularMap:Re,specularColorMap:he,specularIntensityMap:He,transmission:Q,transmissionMap:N,thicknessMap:re,gradientMap:le,opaque:y.transparent===!1&&y.blending===Ri&&y.alphaToCoverage===!1,alphaMap:Ee,alphaTest:te,alphaHash:J,combine:y.combine,mapUv:Be&&g(y.map.channel),aoMapUv:Ie&&g(y.aoMap.channel),lightMapUv:ue&&g(y.lightMap.channel),bumpMapUv:be&&g(y.bumpMap.channel),normalMapUv:ve&&g(y.normalMap.channel),displacementMapUv:Ke&&g(y.displacementMap.channel),emissiveMapUv:_e&&g(y.emissiveMap.channel),metalnessMapUv:xe&&g(y.metalnessMap.channel),roughnessMapUv:je&&g(y.roughnessMap.channel),anisotropyMapUv:Z&&g(y.anisotropyMap.channel),clearcoatMapUv:we&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:oe&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:me&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&g(y.sheenRoughnessMap.channel),specularMapUv:Re&&g(y.specularMap.channel),specularColorMapUv:he&&g(y.specularColorMap.channel),specularIntensityMapUv:He&&g(y.specularIntensityMap.channel),transmissionMapUv:N&&g(y.transmissionMap.channel),thicknessMapUv:re&&g(y.thicknessMap.channel),alphaMapUv:Ee&&g(y.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(ve||ot),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!F.attributes.uv&&(Be||Ee),fog:!!H,useFog:y.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ae,skinning:U.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:q,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ve,decodeVideoTexture:Be&&y.map.isVideoTexture===!0&&$e.getTransfer(y.map.colorSpace)===et,decodeVideoTextureEmissive:_e&&y.emissiveMap.isVideoTexture===!0&&$e.getTransfer(y.emissiveMap.colorSpace)===et,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Bt,flipSided:y.side===Lt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ae&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&y.extensions.multiDraw===!0||ye)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return st.vertexUv1s=l.has(1),st.vertexUv2s=l.has(2),st.vertexUv3s=l.has(3),l.clear(),st}function f(y){const b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(const R in y.defines)b.push(R),b.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(v(b,y),M(b,y),b.push(i.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function v(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapCubeUVHeight),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.morphAttributeCount),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function M(y,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),b.gradientMap&&o.enable(22),y.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),y.push(o.mask)}function x(y){const b=_[y.type];let R;if(b){const D=sn[b];R=$d.clone(D.uniforms)}else R=y.uniforms;return R}function A(y,b){let R;for(let D=0,U=d.length;D<U;D++){const H=d[D];if(H.cacheKey===b){R=H,++R.usedTimes;break}}return R===void 0&&(R=new Cm(i,b,y,s),d.push(R)),R}function C(y){if(--y.usedTimes===0){const b=d.indexOf(y);d[b]=d[d.length-1],d.pop(),y.destroy()}}function T(y){c.remove(y)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:x,acquireProgram:A,releaseProgram:C,releaseShaderCache:T,programs:d,dispose:P}}function Lm(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,c){i.get(a)[o]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Um(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function ul(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function hl(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(h,u,p,_,g,m){let f=i[e];return f===void 0?(f={id:h.id,object:h,geometry:u,material:p,groupOrder:_,renderOrder:h.renderOrder,z:g,group:m},i[e]=f):(f.id=h.id,f.object=h,f.geometry=u,f.material=p,f.groupOrder=_,f.renderOrder=h.renderOrder,f.z=g,f.group=m),e++,f}function o(h,u,p,_,g,m){const f=a(h,u,p,_,g,m);p.transmission>0?n.push(f):p.transparent===!0?r.push(f):t.push(f)}function c(h,u,p,_,g,m){const f=a(h,u,p,_,g,m);p.transmission>0?n.unshift(f):p.transparent===!0?r.unshift(f):t.unshift(f)}function l(h,u){t.length>1&&t.sort(h||Um),n.length>1&&n.sort(u||ul),r.length>1&&r.sort(u||ul)}function d(){for(let h=e,u=i.length;h<u;h++){const p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:c,finish:d,sort:l}}function Nm(){let i=new WeakMap;function e(n,r){const s=i.get(n);let a;return s===void 0?(a=new hl,i.set(n,[a])):r>=s.length?(a=new hl,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Fm(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new We};break;case"SpotLight":t={position:new L,direction:new L,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function Om(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let zm=0;function Bm(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Vm(i){const e=new Fm,t=Om(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);const r=new L,s=new rt,a=new rt;function o(l){let d=0,h=0,u=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let p=0,_=0,g=0,m=0,f=0,v=0,M=0,x=0,A=0,C=0,T=0;l.sort(Bm);for(let y=0,b=l.length;y<b;y++){const R=l[y],D=R.color,U=R.intensity,H=R.distance,F=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)d+=D.r*U,h+=D.g*U,u+=D.b*U;else if(R.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(R.sh.coefficients[O],U);T++}else if(R.isDirectionalLight){const O=e.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const Y=R.shadow,k=t.get(R);k.shadowIntensity=Y.intensity,k.shadowBias=Y.bias,k.shadowNormalBias=Y.normalBias,k.shadowRadius=Y.radius,k.shadowMapSize=Y.mapSize,n.directionalShadow[p]=k,n.directionalShadowMap[p]=F,n.directionalShadowMatrix[p]=R.shadow.matrix,v++}n.directional[p]=O,p++}else if(R.isSpotLight){const O=e.get(R);O.position.setFromMatrixPosition(R.matrixWorld),O.color.copy(D).multiplyScalar(U),O.distance=H,O.coneCos=Math.cos(R.angle),O.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),O.decay=R.decay,n.spot[g]=O;const Y=R.shadow;if(R.map&&(n.spotLightMap[A]=R.map,A++,Y.updateMatrices(R),R.castShadow&&C++),n.spotLightMatrix[g]=Y.matrix,R.castShadow){const k=t.get(R);k.shadowIntensity=Y.intensity,k.shadowBias=Y.bias,k.shadowNormalBias=Y.normalBias,k.shadowRadius=Y.radius,k.shadowMapSize=Y.mapSize,n.spotShadow[g]=k,n.spotShadowMap[g]=F,x++}g++}else if(R.isRectAreaLight){const O=e.get(R);O.color.copy(D).multiplyScalar(U),O.halfWidth.set(R.width*.5,0,0),O.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=O,m++}else if(R.isPointLight){const O=e.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),O.distance=R.distance,O.decay=R.decay,R.castShadow){const Y=R.shadow,k=t.get(R);k.shadowIntensity=Y.intensity,k.shadowBias=Y.bias,k.shadowNormalBias=Y.normalBias,k.shadowRadius=Y.radius,k.shadowMapSize=Y.mapSize,k.shadowCameraNear=Y.camera.near,k.shadowCameraFar=Y.camera.far,n.pointShadow[_]=k,n.pointShadowMap[_]=F,n.pointShadowMatrix[_]=R.shadow.matrix,M++}n.point[_]=O,_++}else if(R.isHemisphereLight){const O=e.get(R);O.skyColor.copy(R.color).multiplyScalar(U),O.groundColor.copy(R.groundColor).multiplyScalar(U),n.hemi[f]=O,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=de.LTC_FLOAT_1,n.rectAreaLTC2=de.LTC_FLOAT_2):(n.rectAreaLTC1=de.LTC_HALF_1,n.rectAreaLTC2=de.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=u;const P=n.hash;(P.directionalLength!==p||P.pointLength!==_||P.spotLength!==g||P.rectAreaLength!==m||P.hemiLength!==f||P.numDirectionalShadows!==v||P.numPointShadows!==M||P.numSpotShadows!==x||P.numSpotMaps!==A||P.numLightProbes!==T)&&(n.directional.length=p,n.spot.length=g,n.rectArea.length=m,n.point.length=_,n.hemi.length=f,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=x+A-C,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=T,P.directionalLength=p,P.pointLength=_,P.spotLength=g,P.rectAreaLength=m,P.hemiLength=f,P.numDirectionalShadows=v,P.numPointShadows=M,P.numSpotShadows=x,P.numSpotMaps=A,P.numLightProbes=T,n.version=zm++)}function c(l,d){let h=0,u=0,p=0,_=0,g=0;const m=d.matrixWorldInverse;for(let f=0,v=l.length;f<v;f++){const M=l[f];if(M.isDirectionalLight){const x=n.directional[h];x.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),h++}else if(M.isSpotLight){const x=n.spot[p];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),p++}else if(M.isRectAreaLight){const x=n.rectArea[_];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),a.identity(),s.copy(M.matrixWorld),s.premultiply(m),a.extractRotation(s),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){const x=n.point[u];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),u++}else if(M.isHemisphereLight){const x=n.hemi[g];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(m),g++}}}return{setup:o,setupView:c,state:n}}function fl(i){const e=new Vm(i),t=[],n=[];function r(d){l.camera=d,t.length=0,n.length=0}function s(d){t.push(d)}function a(d){n.push(d)}function o(){e.setup(t)}function c(d){e.setupView(t,d)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function Hm(i){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new fl(i),e.set(r,[o])):s>=a.length?(o=new fl(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Gm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,km=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Wm(i,e,t){let n=new Ya;const r=new Fe,s=new Fe,a=new nt,o=new cu({depthPacking:rd}),c=new du,l={},d=t.maxTextureSize,h={[Hn]:Lt,[Lt]:Hn,[Bt]:Bt},u=new An({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:Gm,fragmentShader:km}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const _=new $t;_.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new It(_,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pl;let f=this.type;this.render=function(C,T,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;const y=i.getRenderTarget(),b=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Bn),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const U=f!==xn&&this.type===xn,H=f===xn&&this.type!==xn;for(let F=0,O=C.length;F<O;F++){const Y=C[F],k=Y.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);const ee=k.getFrameExtents();if(r.multiply(ee),s.copy(k.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(s.x=Math.floor(d/ee.x),r.x=s.x*ee.x,k.mapSize.x=s.x),r.y>d&&(s.y=Math.floor(d/ee.y),r.y=s.y*ee.y,k.mapSize.y=s.y)),k.map===null||U===!0||H===!0){const G=this.type!==xn?{minFilter:Vt,magFilter:Vt}:{};k.map!==null&&k.map.dispose(),k.map=new si(r.x,r.y,G),k.map.texture.name=Y.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();const se=k.getViewportCount();for(let G=0;G<se;G++){const q=k.getViewport(G);a.set(s.x*q.x,s.y*q.y,s.x*q.z,s.y*q.w),D.viewport(a),k.updateMatrices(Y,G),n=k.getFrustum(),x(T,P,k.camera,Y,this.type)}k.isPointLightShadow!==!0&&this.type===xn&&v(k,P),k.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(y,b,R)};function v(C,T){const P=e.update(g);u.defines.VSM_SAMPLES!==C.blurSamples&&(u.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new si(r.x,r.y)),u.uniforms.shadow_pass.value=C.map.texture,u.uniforms.resolution.value=C.mapSize,u.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(T,null,P,u,g,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(T,null,P,p,g,null)}function M(C,T,P,y){let b=null;const R=P.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(R!==void 0)b=R;else if(b=P.isPointLight===!0?c:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const D=b.uuid,U=T.uuid;let H=l[D];H===void 0&&(H={},l[D]=H);let F=H[U];F===void 0&&(F=b.clone(),H[U]=F,T.addEventListener("dispose",A)),b=F}if(b.visible=T.visible,b.wireframe=T.wireframe,y===xn?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:h[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,P.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const D=i.properties.get(b);D.light=P}return b}function x(C,T,P,y,b){if(C.visible===!1)return;if(C.layers.test(T.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&b===xn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,C.matrixWorld);const U=e.update(C),H=C.material;if(Array.isArray(H)){const F=U.groups;for(let O=0,Y=F.length;O<Y;O++){const k=F[O],ee=H[k.materialIndex];if(ee&&ee.visible){const se=M(C,ee,y,b);C.onBeforeShadow(i,C,T,P,U,se,k),i.renderBufferDirect(P,null,U,se,C,k),C.onAfterShadow(i,C,T,P,U,se,k)}}}else if(H.visible){const F=M(C,H,y,b);C.onBeforeShadow(i,C,T,P,U,F,null),i.renderBufferDirect(P,null,U,F,C,null),C.onAfterShadow(i,C,T,P,U,F,null)}}const D=C.children;for(let U=0,H=D.length;U<H;U++)x(D[U],T,P,y,b)}function A(C){C.target.removeEventListener("dispose",A);for(const P in l){const y=l[P],b=C.target.uuid;b in y&&(y[b].dispose(),delete y[b])}}}const Xm={[Xs]:js,[Ys]:Zs,[qs]:Ks,[Li]:$s,[js]:Xs,[Zs]:Ys,[Ks]:qs,[$s]:Li};function jm(i,e){function t(){let N=!1;const re=new nt;let le=null;const Ee=new nt(0,0,0,0);return{setMask:function(te){le!==te&&!N&&(i.colorMask(te,te,te,te),le=te)},setLocked:function(te){N=te},setClear:function(te,J,Ae,Ve,st){st===!0&&(te*=Ve,J*=Ve,Ae*=Ve),re.set(te,J,Ae,Ve),Ee.equals(re)===!1&&(i.clearColor(te,J,Ae,Ve),Ee.copy(re))},reset:function(){N=!1,le=null,Ee.set(-1,0,0,0)}}}function n(){let N=!1,re=!1,le=null,Ee=null,te=null;return{setReversed:function(J){if(re!==J){const Ae=e.get("EXT_clip_control");J?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),re=J;const Ve=te;te=null,this.setClear(Ve)}},getReversed:function(){return re},setTest:function(J){J?$(i.DEPTH_TEST):ae(i.DEPTH_TEST)},setMask:function(J){le!==J&&!N&&(i.depthMask(J),le=J)},setFunc:function(J){if(re&&(J=Xm[J]),Ee!==J){switch(J){case Xs:i.depthFunc(i.NEVER);break;case js:i.depthFunc(i.ALWAYS);break;case Ys:i.depthFunc(i.LESS);break;case Li:i.depthFunc(i.LEQUAL);break;case qs:i.depthFunc(i.EQUAL);break;case $s:i.depthFunc(i.GEQUAL);break;case Zs:i.depthFunc(i.GREATER);break;case Ks:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ee=J}},setLocked:function(J){N=J},setClear:function(J){te!==J&&(re&&(J=1-J),i.clearDepth(J),te=J)},reset:function(){N=!1,le=null,Ee=null,te=null,re=!1}}}function r(){let N=!1,re=null,le=null,Ee=null,te=null,J=null,Ae=null,Ve=null,st=null;return{setTest:function(Je){N||(Je?$(i.STENCIL_TEST):ae(i.STENCIL_TEST))},setMask:function(Je){re!==Je&&!N&&(i.stencilMask(Je),re=Je)},setFunc:function(Je,fn,rn){(le!==Je||Ee!==fn||te!==rn)&&(i.stencilFunc(Je,fn,rn),le=Je,Ee=fn,te=rn)},setOp:function(Je,fn,rn){(J!==Je||Ae!==fn||Ve!==rn)&&(i.stencilOp(Je,fn,rn),J=Je,Ae=fn,Ve=rn)},setLocked:function(Je){N=Je},setClear:function(Je){st!==Je&&(i.clearStencil(Je),st=Je)},reset:function(){N=!1,re=null,le=null,Ee=null,te=null,J=null,Ae=null,Ve=null,st=null}}}const s=new t,a=new n,o=new r,c=new WeakMap,l=new WeakMap;let d={},h={},u=new WeakMap,p=[],_=null,g=!1,m=null,f=null,v=null,M=null,x=null,A=null,C=null,T=new We(0,0,0),P=0,y=!1,b=null,R=null,D=null,U=null,H=null;const F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,Y=0;const k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(k)[1]),O=Y>=1):k.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),O=Y>=2);let ee=null,se={};const G=i.getParameter(i.SCISSOR_BOX),q=i.getParameter(i.VIEWPORT),ce=new nt().fromArray(G),pe=new nt().fromArray(q);function ge(N,re,le,Ee){const te=new Uint8Array(4),J=i.createTexture();i.bindTexture(N,J),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ae=0;Ae<le;Ae++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(re,0,i.RGBA,1,1,Ee,0,i.RGBA,i.UNSIGNED_BYTE,te):i.texImage2D(re+Ae,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,te);return J}const W={};W[i.TEXTURE_2D]=ge(i.TEXTURE_2D,i.TEXTURE_2D,1),W[i.TEXTURE_CUBE_MAP]=ge(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[i.TEXTURE_2D_ARRAY]=ge(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),W[i.TEXTURE_3D]=ge(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),$(i.DEPTH_TEST),a.setFunc(Li),be(!1),ve(lo),$(i.CULL_FACE),Ie(Bn);function $(N){d[N]!==!0&&(i.enable(N),d[N]=!0)}function ae(N){d[N]!==!1&&(i.disable(N),d[N]=!1)}function Pe(N,re){return h[N]!==re?(i.bindFramebuffer(N,re),h[N]=re,N===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=re),N===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=re),!0):!1}function ye(N,re){let le=p,Ee=!1;if(N){le=u.get(re),le===void 0&&(le=[],u.set(re,le));const te=N.textures;if(le.length!==te.length||le[0]!==i.COLOR_ATTACHMENT0){for(let J=0,Ae=te.length;J<Ae;J++)le[J]=i.COLOR_ATTACHMENT0+J;le.length=te.length,Ee=!0}}else le[0]!==i.BACK&&(le[0]=i.BACK,Ee=!0);Ee&&i.drawBuffers(le)}function Be(N){return _!==N?(i.useProgram(N),_=N,!0):!1}const Ze={[Jn]:i.FUNC_ADD,[Pc]:i.FUNC_SUBTRACT,[Dc]:i.FUNC_REVERSE_SUBTRACT};Ze[Ic]=i.MIN,Ze[Lc]=i.MAX;const I={[Uc]:i.ZERO,[Nc]:i.ONE,[Fc]:i.SRC_COLOR,[ks]:i.SRC_ALPHA,[Gc]:i.SRC_ALPHA_SATURATE,[Vc]:i.DST_COLOR,[zc]:i.DST_ALPHA,[Oc]:i.ONE_MINUS_SRC_COLOR,[Ws]:i.ONE_MINUS_SRC_ALPHA,[Hc]:i.ONE_MINUS_DST_COLOR,[Bc]:i.ONE_MINUS_DST_ALPHA,[kc]:i.CONSTANT_COLOR,[Wc]:i.ONE_MINUS_CONSTANT_COLOR,[Xc]:i.CONSTANT_ALPHA,[jc]:i.ONE_MINUS_CONSTANT_ALPHA};function Ie(N,re,le,Ee,te,J,Ae,Ve,st,Je){if(N===Bn){g===!0&&(ae(i.BLEND),g=!1);return}if(g===!1&&($(i.BLEND),g=!0),N!==Rc){if(N!==m||Je!==y){if((f!==Jn||x!==Jn)&&(i.blendEquation(i.FUNC_ADD),f=Jn,x=Jn),Je)switch(N){case Ri:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case co:i.blendFunc(i.ONE,i.ONE);break;case uo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ho:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Ri:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case co:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case uo:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ho:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}v=null,M=null,A=null,C=null,T.set(0,0,0),P=0,m=N,y=Je}return}te=te||re,J=J||le,Ae=Ae||Ee,(re!==f||te!==x)&&(i.blendEquationSeparate(Ze[re],Ze[te]),f=re,x=te),(le!==v||Ee!==M||J!==A||Ae!==C)&&(i.blendFuncSeparate(I[le],I[Ee],I[J],I[Ae]),v=le,M=Ee,A=J,C=Ae),(Ve.equals(T)===!1||st!==P)&&(i.blendColor(Ve.r,Ve.g,Ve.b,st),T.copy(Ve),P=st),m=N,y=!1}function ue(N,re){N.side===Bt?ae(i.CULL_FACE):$(i.CULL_FACE);let le=N.side===Lt;re&&(le=!le),be(le),N.blending===Ri&&N.transparent===!1?Ie(Bn):Ie(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),s.setMask(N.colorWrite);const Ee=N.stencilWrite;o.setTest(Ee),Ee&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),_e(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):ae(i.SAMPLE_ALPHA_TO_COVERAGE)}function be(N){b!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),b=N)}function ve(N){N!==wc?($(i.CULL_FACE),N!==R&&(N===lo?i.cullFace(i.BACK):N===Cc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ae(i.CULL_FACE),R=N}function Ke(N){N!==D&&(O&&i.lineWidth(N),D=N)}function _e(N,re,le){N?($(i.POLYGON_OFFSET_FILL),(U!==re||H!==le)&&(i.polygonOffset(re,le),U=re,H=le)):ae(i.POLYGON_OFFSET_FILL)}function xe(N){N?$(i.SCISSOR_TEST):ae(i.SCISSOR_TEST)}function je(N){N===void 0&&(N=i.TEXTURE0+F-1),ee!==N&&(i.activeTexture(N),ee=N)}function ot(N,re,le){le===void 0&&(ee===null?le=i.TEXTURE0+F-1:le=ee);let Ee=se[le];Ee===void 0&&(Ee={type:void 0,texture:void 0},se[le]=Ee),(Ee.type!==N||Ee.texture!==re)&&(ee!==le&&(i.activeTexture(le),ee=le),i.bindTexture(N,re||W[N]),Ee.type=N,Ee.texture=re)}function w(){const N=se[ee];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function E(){try{i.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function B(){try{i.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function K(){try{i.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Q(){try{i.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Z(){try{i.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function we(){try{i.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function oe(){try{i.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Te(){try{i.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ce(){try{i.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ie(){try{i.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function me(N){ce.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),ce.copy(N))}function Oe(N){pe.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),pe.copy(N))}function Re(N,re){let le=l.get(re);le===void 0&&(le=new WeakMap,l.set(re,le));let Ee=le.get(N);Ee===void 0&&(Ee=i.getUniformBlockIndex(re,N.name),le.set(N,Ee))}function he(N,re){const Ee=l.get(re).get(N);c.get(re)!==Ee&&(i.uniformBlockBinding(re,Ee,N.__bindingPointIndex),c.set(re,Ee))}function He(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},ee=null,se={},h={},u=new WeakMap,p=[],_=null,g=!1,m=null,f=null,v=null,M=null,x=null,A=null,C=null,T=new We(0,0,0),P=0,y=!1,b=null,R=null,D=null,U=null,H=null,ce.set(0,0,i.canvas.width,i.canvas.height),pe.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:$,disable:ae,bindFramebuffer:Pe,drawBuffers:ye,useProgram:Be,setBlending:Ie,setMaterial:ue,setFlipSided:be,setCullFace:ve,setLineWidth:Ke,setPolygonOffset:_e,setScissorTest:xe,activeTexture:je,bindTexture:ot,unbindTexture:w,compressedTexImage2D:E,compressedTexImage3D:B,texImage2D:Ce,texImage3D:ie,updateUBOMapping:Re,uniformBlockBinding:he,texStorage2D:oe,texStorage3D:Te,texSubImage2D:K,texSubImage3D:Q,compressedTexSubImage2D:Z,compressedTexSubImage3D:we,scissor:me,viewport:Oe,reset:He}}function Ym(i,e,t,n,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Fe,d=new WeakMap;let h;const u=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(w,E){return p?new OffscreenCanvas(w,E):qr("canvas")}function g(w,E,B){let K=1;const Q=ot(w);if((Q.width>B||Q.height>B)&&(K=B/Math.max(Q.width,Q.height)),K<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const Z=Math.floor(K*Q.width),we=Math.floor(K*Q.height);h===void 0&&(h=_(Z,we));const oe=E?_(Z,we):h;return oe.width=Z,oe.height=we,oe.getContext("2d").drawImage(w,0,0,Z,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Z+"x"+we+")."),oe}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),w;return w}function m(w){return w.generateMipmaps}function f(w){i.generateMipmap(w)}function v(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(w,E,B,K,Q=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Z=E;if(E===i.RED&&(B===i.FLOAT&&(Z=i.R32F),B===i.HALF_FLOAT&&(Z=i.R16F),B===i.UNSIGNED_BYTE&&(Z=i.R8)),E===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.R8UI),B===i.UNSIGNED_SHORT&&(Z=i.R16UI),B===i.UNSIGNED_INT&&(Z=i.R32UI),B===i.BYTE&&(Z=i.R8I),B===i.SHORT&&(Z=i.R16I),B===i.INT&&(Z=i.R32I)),E===i.RG&&(B===i.FLOAT&&(Z=i.RG32F),B===i.HALF_FLOAT&&(Z=i.RG16F),B===i.UNSIGNED_BYTE&&(Z=i.RG8)),E===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RG8UI),B===i.UNSIGNED_SHORT&&(Z=i.RG16UI),B===i.UNSIGNED_INT&&(Z=i.RG32UI),B===i.BYTE&&(Z=i.RG8I),B===i.SHORT&&(Z=i.RG16I),B===i.INT&&(Z=i.RG32I)),E===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),B===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),B===i.UNSIGNED_INT&&(Z=i.RGB32UI),B===i.BYTE&&(Z=i.RGB8I),B===i.SHORT&&(Z=i.RGB16I),B===i.INT&&(Z=i.RGB32I)),E===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),B===i.UNSIGNED_INT&&(Z=i.RGBA32UI),B===i.BYTE&&(Z=i.RGBA8I),B===i.SHORT&&(Z=i.RGBA16I),B===i.INT&&(Z=i.RGBA32I)),E===i.RGB&&(B===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),E===i.RGBA){const we=Q?jr:$e.getTransfer(K);B===i.FLOAT&&(Z=i.RGBA32F),B===i.HALF_FLOAT&&(Z=i.RGBA16F),B===i.UNSIGNED_BYTE&&(Z=we===et?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function x(w,E){let B;return w?E===null||E===ri||E===nr?B=i.DEPTH24_STENCIL8:E===an?B=i.DEPTH32F_STENCIL8:E===tr&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ri||E===nr?B=i.DEPTH_COMPONENT24:E===an?B=i.DEPTH_COMPONENT32F:E===tr&&(B=i.DEPTH_COMPONENT16),B}function A(w,E){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==Vt&&w.minFilter!==Yt?Math.log2(Math.max(E.width,E.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?E.mipmaps.length:1}function C(w){const E=w.target;E.removeEventListener("dispose",C),P(E),E.isVideoTexture&&d.delete(E)}function T(w){const E=w.target;E.removeEventListener("dispose",T),b(E)}function P(w){const E=n.get(w);if(E.__webglInit===void 0)return;const B=w.source,K=u.get(B);if(K){const Q=K[E.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&y(w),Object.keys(K).length===0&&u.delete(B)}n.remove(w)}function y(w){const E=n.get(w);i.deleteTexture(E.__webglTexture);const B=w.source,K=u.get(B);delete K[E.__cacheKey],a.memory.textures--}function b(w){const E=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(E.__webglFramebuffer[K]))for(let Q=0;Q<E.__webglFramebuffer[K].length;Q++)i.deleteFramebuffer(E.__webglFramebuffer[K][Q]);else i.deleteFramebuffer(E.__webglFramebuffer[K]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[K])}else{if(Array.isArray(E.__webglFramebuffer))for(let K=0;K<E.__webglFramebuffer.length;K++)i.deleteFramebuffer(E.__webglFramebuffer[K]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let K=0;K<E.__webglColorRenderbuffer.length;K++)E.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[K]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const B=w.textures;for(let K=0,Q=B.length;K<Q;K++){const Z=n.get(B[K]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove(B[K])}n.remove(w)}let R=0;function D(){R=0}function U(){const w=R;return w>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+r.maxTextures),R+=1,w}function H(w){const E=[];return E.push(w.wrapS),E.push(w.wrapT),E.push(w.wrapR||0),E.push(w.magFilter),E.push(w.minFilter),E.push(w.anisotropy),E.push(w.internalFormat),E.push(w.format),E.push(w.type),E.push(w.generateMipmaps),E.push(w.premultiplyAlpha),E.push(w.flipY),E.push(w.unpackAlignment),E.push(w.colorSpace),E.join()}function F(w,E){const B=n.get(w);if(w.isVideoTexture&&xe(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&B.__version!==w.version){const K=w.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(B,w,E);return}}else w.isExternalTexture&&(B.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+E)}function O(w,E){const B=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&B.__version!==w.version){W(B,w,E);return}t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+E)}function Y(w,E){const B=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&B.__version!==w.version){W(B,w,E);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+E)}function k(w,E){const B=n.get(w);if(w.version>0&&B.__version!==w.version){$(B,w,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+E)}const ee={[er]:i.REPEAT,[ti]:i.CLAMP_TO_EDGE,[ea]:i.MIRRORED_REPEAT},se={[Vt]:i.NEAREST,[nd]:i.NEAREST_MIPMAP_NEAREST,[mr]:i.NEAREST_MIPMAP_LINEAR,[Yt]:i.LINEAR,[os]:i.LINEAR_MIPMAP_NEAREST,[yn]:i.LINEAR_MIPMAP_LINEAR},G={[ad]:i.NEVER,[hd]:i.ALWAYS,[od]:i.LESS,[Gl]:i.LEQUAL,[ld]:i.EQUAL,[ud]:i.GEQUAL,[cd]:i.GREATER,[dd]:i.NOTEQUAL};function q(w,E){if(E.type===an&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Yt||E.magFilter===os||E.magFilter===mr||E.magFilter===yn||E.minFilter===Yt||E.minFilter===os||E.minFilter===mr||E.minFilter===yn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,ee[E.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,ee[E.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,ee[E.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,se[E.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,se[E.minFilter]),E.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,G[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Vt||E.minFilter!==mr&&E.minFilter!==yn||E.type===an&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const B=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ce(w,E){let B=!1;w.__webglInit===void 0&&(w.__webglInit=!0,E.addEventListener("dispose",C));const K=E.source;let Q=u.get(K);Q===void 0&&(Q={},u.set(K,Q));const Z=H(E);if(Z!==w.__cacheKey){Q[Z]===void 0&&(Q[Z]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),Q[Z].usedTimes++;const we=Q[w.__cacheKey];we!==void 0&&(Q[w.__cacheKey].usedTimes--,we.usedTimes===0&&y(E)),w.__cacheKey=Z,w.__webglTexture=Q[Z].texture}return B}function pe(w,E,B){return Math.floor(Math.floor(w/B)/E)}function ge(w,E,B,K){const Z=w.updateRanges;if(Z.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,B,K,E.data);else{Z.sort((ie,me)=>ie.start-me.start);let we=0;for(let ie=1;ie<Z.length;ie++){const me=Z[we],Oe=Z[ie],Re=me.start+me.count,he=pe(Oe.start,E.width,4),He=pe(me.start,E.width,4);Oe.start<=Re+1&&he===He&&pe(Oe.start+Oe.count-1,E.width,4)===he?me.count=Math.max(me.count,Oe.start+Oe.count-me.start):(++we,Z[we]=Oe)}Z.length=we+1;const oe=i.getParameter(i.UNPACK_ROW_LENGTH),Te=i.getParameter(i.UNPACK_SKIP_PIXELS),Ce=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let ie=0,me=Z.length;ie<me;ie++){const Oe=Z[ie],Re=Math.floor(Oe.start/4),he=Math.ceil(Oe.count/4),He=Re%E.width,N=Math.floor(Re/E.width),re=he,le=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,He),i.pixelStorei(i.UNPACK_SKIP_ROWS,N),t.texSubImage2D(i.TEXTURE_2D,0,He,N,re,le,B,K,E.data)}w.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,oe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Te),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ce)}}function W(w,E,B){let K=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(K=i.TEXTURE_3D);const Q=ce(w,E),Z=E.source;t.bindTexture(K,w.__webglTexture,i.TEXTURE0+B);const we=n.get(Z);if(Z.version!==we.__version||Q===!0){t.activeTexture(i.TEXTURE0+B);const oe=$e.getPrimaries($e.workingColorSpace),Te=E.colorSpace===Fn?null:$e.getPrimaries(E.colorSpace),Ce=E.colorSpace===Fn||oe===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let ie=g(E.image,!1,r.maxTextureSize);ie=je(E,ie);const me=s.convert(E.format,E.colorSpace),Oe=s.convert(E.type);let Re=M(E.internalFormat,me,Oe,E.colorSpace,E.isVideoTexture);q(K,E);let he;const He=E.mipmaps,N=E.isVideoTexture!==!0,re=we.__version===void 0||Q===!0,le=Z.dataReady,Ee=A(E,ie);if(E.isDepthTexture)Re=x(E.format===rr,E.type),re&&(N?t.texStorage2D(i.TEXTURE_2D,1,Re,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,Re,ie.width,ie.height,0,me,Oe,null));else if(E.isDataTexture)if(He.length>0){N&&re&&t.texStorage2D(i.TEXTURE_2D,Ee,Re,He[0].width,He[0].height);for(let te=0,J=He.length;te<J;te++)he=He[te],N?le&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,he.width,he.height,me,Oe,he.data):t.texImage2D(i.TEXTURE_2D,te,Re,he.width,he.height,0,me,Oe,he.data);E.generateMipmaps=!1}else N?(re&&t.texStorage2D(i.TEXTURE_2D,Ee,Re,ie.width,ie.height),le&&ge(E,ie,me,Oe)):t.texImage2D(i.TEXTURE_2D,0,Re,ie.width,ie.height,0,me,Oe,ie.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){N&&re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ee,Re,He[0].width,He[0].height,ie.depth);for(let te=0,J=He.length;te<J;te++)if(he=He[te],E.format!==tn)if(me!==null)if(N){if(le)if(E.layerUpdates.size>0){const Ae=ko(he.width,he.height,E.format,E.type);for(const Ve of E.layerUpdates){const st=he.data.subarray(Ve*Ae/he.data.BYTES_PER_ELEMENT,(Ve+1)*Ae/he.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,Ve,he.width,he.height,1,me,st)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,he.width,he.height,ie.depth,me,he.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,Re,he.width,he.height,ie.depth,0,he.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?le&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,he.width,he.height,ie.depth,me,Oe,he.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,Re,he.width,he.height,ie.depth,0,me,Oe,he.data)}else{N&&re&&t.texStorage2D(i.TEXTURE_2D,Ee,Re,He[0].width,He[0].height);for(let te=0,J=He.length;te<J;te++)he=He[te],E.format!==tn?me!==null?N?le&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,he.width,he.height,me,he.data):t.compressedTexImage2D(i.TEXTURE_2D,te,Re,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?le&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,he.width,he.height,me,Oe,he.data):t.texImage2D(i.TEXTURE_2D,te,Re,he.width,he.height,0,me,Oe,he.data)}else if(E.isDataArrayTexture)if(N){if(re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ee,Re,ie.width,ie.height,ie.depth),le)if(E.layerUpdates.size>0){const te=ko(ie.width,ie.height,E.format,E.type);for(const J of E.layerUpdates){const Ae=ie.data.subarray(J*te/ie.data.BYTES_PER_ELEMENT,(J+1)*te/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,ie.width,ie.height,1,me,Oe,Ae)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,me,Oe,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Re,ie.width,ie.height,ie.depth,0,me,Oe,ie.data);else if(E.isData3DTexture)N?(re&&t.texStorage3D(i.TEXTURE_3D,Ee,Re,ie.width,ie.height,ie.depth),le&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,me,Oe,ie.data)):t.texImage3D(i.TEXTURE_3D,0,Re,ie.width,ie.height,ie.depth,0,me,Oe,ie.data);else if(E.isFramebufferTexture){if(re)if(N)t.texStorage2D(i.TEXTURE_2D,Ee,Re,ie.width,ie.height);else{let te=ie.width,J=ie.height;for(let Ae=0;Ae<Ee;Ae++)t.texImage2D(i.TEXTURE_2D,Ae,Re,te,J,0,me,Oe,null),te>>=1,J>>=1}}else if(He.length>0){if(N&&re){const te=ot(He[0]);t.texStorage2D(i.TEXTURE_2D,Ee,Re,te.width,te.height)}for(let te=0,J=He.length;te<J;te++)he=He[te],N?le&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,me,Oe,he):t.texImage2D(i.TEXTURE_2D,te,Re,me,Oe,he);E.generateMipmaps=!1}else if(N){if(re){const te=ot(ie);t.texStorage2D(i.TEXTURE_2D,Ee,Re,te.width,te.height)}le&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,Oe,ie)}else t.texImage2D(i.TEXTURE_2D,0,Re,me,Oe,ie);m(E)&&f(K),we.__version=Z.version,E.onUpdate&&E.onUpdate(E)}w.__version=E.version}function $(w,E,B){if(E.image.length!==6)return;const K=ce(w,E),Q=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+B);const Z=n.get(Q);if(Q.version!==Z.__version||K===!0){t.activeTexture(i.TEXTURE0+B);const we=$e.getPrimaries($e.workingColorSpace),oe=E.colorSpace===Fn?null:$e.getPrimaries(E.colorSpace),Te=E.colorSpace===Fn||we===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);const Ce=E.isCompressedTexture||E.image[0].isCompressedTexture,ie=E.image[0]&&E.image[0].isDataTexture,me=[];for(let J=0;J<6;J++)!Ce&&!ie?me[J]=g(E.image[J],!0,r.maxCubemapSize):me[J]=ie?E.image[J].image:E.image[J],me[J]=je(E,me[J]);const Oe=me[0],Re=s.convert(E.format,E.colorSpace),he=s.convert(E.type),He=M(E.internalFormat,Re,he,E.colorSpace),N=E.isVideoTexture!==!0,re=Z.__version===void 0||K===!0,le=Q.dataReady;let Ee=A(E,Oe);q(i.TEXTURE_CUBE_MAP,E);let te;if(Ce){N&&re&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ee,He,Oe.width,Oe.height);for(let J=0;J<6;J++){te=me[J].mipmaps;for(let Ae=0;Ae<te.length;Ae++){const Ve=te[Ae];E.format!==tn?Re!==null?N?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ae,0,0,Ve.width,Ve.height,Re,Ve.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ae,He,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ae,0,0,Ve.width,Ve.height,Re,he,Ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ae,He,Ve.width,Ve.height,0,Re,he,Ve.data)}}}else{if(te=E.mipmaps,N&&re){te.length>0&&Ee++;const J=ot(me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ee,He,J.width,J.height)}for(let J=0;J<6;J++)if(ie){N?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,me[J].width,me[J].height,Re,he,me[J].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,He,me[J].width,me[J].height,0,Re,he,me[J].data);for(let Ae=0;Ae<te.length;Ae++){const st=te[Ae].image[J].image;N?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ae+1,0,0,st.width,st.height,Re,he,st.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ae+1,He,st.width,st.height,0,Re,he,st.data)}}else{N?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Re,he,me[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,He,Re,he,me[J]);for(let Ae=0;Ae<te.length;Ae++){const Ve=te[Ae];N?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ae+1,0,0,Re,he,Ve.image[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ae+1,He,Re,he,Ve.image[J])}}}m(E)&&f(i.TEXTURE_CUBE_MAP),Z.__version=Q.version,E.onUpdate&&E.onUpdate(E)}w.__version=E.version}function ae(w,E,B,K,Q,Z){const we=s.convert(B.format,B.colorSpace),oe=s.convert(B.type),Te=M(B.internalFormat,we,oe,B.colorSpace),Ce=n.get(E),ie=n.get(B);if(ie.__renderTarget=E,!Ce.__hasExternalTextures){const me=Math.max(1,E.width>>Z),Oe=Math.max(1,E.height>>Z);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,Z,Te,me,Oe,E.depth,0,we,oe,null):t.texImage2D(Q,Z,Te,me,Oe,0,we,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),_e(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,Q,ie.__webglTexture,0,Ke(E)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,Q,ie.__webglTexture,Z),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Pe(w,E,B){if(i.bindRenderbuffer(i.RENDERBUFFER,w),E.depthBuffer){const K=E.depthTexture,Q=K&&K.isDepthTexture?K.type:null,Z=x(E.stencilBuffer,Q),we=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=Ke(E);_e(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe,Z,E.width,E.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,Z,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Z,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,w)}else{const K=E.textures;for(let Q=0;Q<K.length;Q++){const Z=K[Q],we=s.convert(Z.format,Z.colorSpace),oe=s.convert(Z.type),Te=M(Z.internalFormat,we,oe,Z.colorSpace),Ce=Ke(E);B&&_e(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce,Te,E.width,E.height):_e(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce,Te,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Te,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ye(w,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(E.depthTexture);K.__renderTarget=E,(!K.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),F(E.depthTexture,0);const Q=K.__webglTexture,Z=Ke(E);if(E.depthTexture.format===ir)_e(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(E.depthTexture.format===rr)_e(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Be(w){const E=n.get(w),B=w.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==w.depthTexture){const K=w.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),K){const Q=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,K.removeEventListener("dispose",Q)};K.addEventListener("dispose",Q),E.__depthDisposeCallback=Q}E.__boundDepthTexture=K}if(w.depthTexture&&!E.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");const K=w.texture.mipmaps;K&&K.length>0?ye(E.__webglFramebuffer[0],w):ye(E.__webglFramebuffer,w)}else if(B){E.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[K]),E.__webglDepthbuffer[K]===void 0)E.__webglDepthbuffer[K]=i.createRenderbuffer(),Pe(E.__webglDepthbuffer[K],w,!1);else{const Q=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=E.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,Z)}}else{const K=w.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Pe(E.__webglDepthbuffer,w,!1);else{const Q=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,Z)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ze(w,E,B){const K=n.get(w);E!==void 0&&ae(K.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Be(w)}function I(w){const E=w.texture,B=n.get(w),K=n.get(E);w.addEventListener("dispose",T);const Q=w.textures,Z=w.isWebGLCubeRenderTarget===!0,we=Q.length>1;if(we||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=E.version,a.memory.textures++),Z){B.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(E.mipmaps&&E.mipmaps.length>0){B.__webglFramebuffer[oe]=[];for(let Te=0;Te<E.mipmaps.length;Te++)B.__webglFramebuffer[oe][Te]=i.createFramebuffer()}else B.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){B.__webglFramebuffer=[];for(let oe=0;oe<E.mipmaps.length;oe++)B.__webglFramebuffer[oe]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(we)for(let oe=0,Te=Q.length;oe<Te;oe++){const Ce=n.get(Q[oe]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&_e(w)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let oe=0;oe<Q.length;oe++){const Te=Q[oe];B.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[oe]);const Ce=s.convert(Te.format,Te.colorSpace),ie=s.convert(Te.type),me=M(Te.internalFormat,Ce,ie,Te.colorSpace,w.isXRRenderTarget===!0),Oe=Ke(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe,me,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,B.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),Pe(B.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),q(i.TEXTURE_CUBE_MAP,E);for(let oe=0;oe<6;oe++)if(E.mipmaps&&E.mipmaps.length>0)for(let Te=0;Te<E.mipmaps.length;Te++)ae(B.__webglFramebuffer[oe][Te],w,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Te);else ae(B.__webglFramebuffer[oe],w,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);m(E)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){for(let oe=0,Te=Q.length;oe<Te;oe++){const Ce=Q[oe],ie=n.get(Ce);let me=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(me=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,ie.__webglTexture),q(me,Ce),ae(B.__webglFramebuffer,w,Ce,i.COLOR_ATTACHMENT0+oe,me,0),m(Ce)&&f(me)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(oe=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,K.__webglTexture),q(oe,E),E.mipmaps&&E.mipmaps.length>0)for(let Te=0;Te<E.mipmaps.length;Te++)ae(B.__webglFramebuffer[Te],w,E,i.COLOR_ATTACHMENT0,oe,Te);else ae(B.__webglFramebuffer,w,E,i.COLOR_ATTACHMENT0,oe,0);m(E)&&f(oe),t.unbindTexture()}w.depthBuffer&&Be(w)}function Ie(w){const E=w.textures;for(let B=0,K=E.length;B<K;B++){const Q=E[B];if(m(Q)){const Z=v(w),we=n.get(Q).__webglTexture;t.bindTexture(Z,we),f(Z),t.unbindTexture()}}}const ue=[],be=[];function ve(w){if(w.samples>0){if(_e(w)===!1){const E=w.textures,B=w.width,K=w.height;let Q=i.COLOR_BUFFER_BIT;const Z=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=n.get(w),oe=E.length>1;if(oe)for(let Ce=0;Ce<E.length;Ce++)t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer);const Te=w.texture.mipmaps;Te&&Te.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Ce=0;Ce<E.length;Ce++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,we.__webglColorRenderbuffer[Ce]);const ie=n.get(E[Ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ie,0)}i.blitFramebuffer(0,0,B,K,0,0,B,K,Q,i.NEAREST),c===!0&&(ue.length=0,be.length=0,ue.push(i.COLOR_ATTACHMENT0+Ce),w.depthBuffer&&w.resolveDepthBuffer===!1&&(ue.push(Z),be.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,be)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ue))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let Ce=0;Ce<E.length;Ce++){t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,we.__webglColorRenderbuffer[Ce]);const ie=n.get(E[Ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,ie,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&c){const E=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Ke(w){return Math.min(r.maxSamples,w.samples)}function _e(w){const E=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function xe(w){const E=a.render.frame;d.get(w)!==E&&(d.set(w,E),w.update())}function je(w,E){const B=w.colorSpace,K=w.format,Q=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||B!==Fi&&B!==Fn&&($e.getTransfer(B)===et?(K!==tn||Q!==dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),E}function ot(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=D,this.setTexture2D=F,this.setTexture2DArray=O,this.setTexture3D=Y,this.setTextureCube=k,this.rebindTextures=Ze,this.setupRenderTarget=I,this.updateRenderTargetMipmap=Ie,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=Be,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=_e}function qm(i,e){function t(n,r=Fn){let s;const a=$e.getTransfer(r);if(n===dn)return i.UNSIGNED_BYTE;if(n===Na)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Fa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Fl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ol)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ul)return i.BYTE;if(n===Nl)return i.SHORT;if(n===tr)return i.UNSIGNED_SHORT;if(n===Ua)return i.INT;if(n===ri)return i.UNSIGNED_INT;if(n===an)return i.FLOAT;if(n===cr)return i.HALF_FLOAT;if(n===zl)return i.ALPHA;if(n===Bl)return i.RGB;if(n===tn)return i.RGBA;if(n===ir)return i.DEPTH_COMPONENT;if(n===rr)return i.DEPTH_STENCIL;if(n===Jr)return i.RED;if(n===Oa)return i.RED_INTEGER;if(n===Vl)return i.RG;if(n===za)return i.RG_INTEGER;if(n===Ba)return i.RGBA_INTEGER;if(n===Vr||n===Hr||n===Gr||n===kr)if(a===et)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Vr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Hr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Gr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===kr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Vr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Hr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Gr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===kr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ta||n===na||n===ia||n===ra)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ta)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===na)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ia)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ra)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sa||n===aa||n===oa)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===sa||n===aa)return a===et?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===oa)return a===et?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===la||n===ca||n===da||n===ua||n===ha||n===fa||n===pa||n===ma||n===_a||n===ga||n===va||n===xa||n===Ma||n===ya)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===la)return a===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ca)return a===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===da)return a===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ua)return a===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ha)return a===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fa)return a===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pa)return a===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ma)return a===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_a)return a===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ga)return a===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===va)return a===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xa)return a===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ma)return a===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ya)return a===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ba||n===Ea||n===Sa)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===ba)return a===et?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ea)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Sa)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Aa||n===Ta||n===wa||n===Ca)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Aa)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ta)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ca)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===nr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const $m=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zm=`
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

}`;class Km{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Jl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new An({vertexShader:$m,fragmentShader:Zm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new It(new es(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Jm extends ai{constructor(e,t){super();const n=this;let r=null,s=1,a=null,o="local-floor",c=1,l=null,d=null,h=null,u=null,p=null,_=null;const g=typeof XRWebGLBinding<"u",m=new Km,f={},v=t.getContextAttributes();let M=null,x=null;const A=[],C=[],T=new Fe;let P=null;const y=new zt;y.viewport=new nt;const b=new zt;b.viewport=new nt;const R=[y,b],D=new _u;let U=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let $=A[W];return $===void 0&&($=new Cs,A[W]=$),$.getTargetRaySpace()},this.getControllerGrip=function(W){let $=A[W];return $===void 0&&($=new Cs,A[W]=$),$.getGripSpace()},this.getHand=function(W){let $=A[W];return $===void 0&&($=new Cs,A[W]=$),$.getHandSpace()};function F(W){const $=C.indexOf(W.inputSource);if($===-1)return;const ae=A[$];ae!==void 0&&(ae.update(W.inputSource,W.frame,l||a),ae.dispatchEvent({type:W.type,data:W.inputSource}))}function O(){r.removeEventListener("select",F),r.removeEventListener("selectstart",F),r.removeEventListener("selectend",F),r.removeEventListener("squeeze",F),r.removeEventListener("squeezestart",F),r.removeEventListener("squeezeend",F),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",Y);for(let W=0;W<A.length;W++){const $=C[W];$!==null&&(C[W]=null,A[W].disconnect($))}U=null,H=null,m.reset();for(const W in f)delete f[W];e.setRenderTarget(M),p=null,u=null,h=null,r=null,x=null,ge.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){s=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return h===null&&g&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(W){if(r=W,r!==null){if(M=e.getRenderTarget(),r.addEventListener("select",F),r.addEventListener("selectstart",F),r.addEventListener("selectend",F),r.addEventListener("squeeze",F),r.addEventListener("squeezestart",F),r.addEventListener("squeezeend",F),r.addEventListener("end",O),r.addEventListener("inputsourceschange",Y),v.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(T),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,Pe=null,ye=null;v.depth&&(ye=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=v.stencil?rr:ir,Pe=v.stencil?nr:ri);const Be={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:s};h=this.getBinding(),u=h.createProjectionLayer(Be),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),x=new si(u.textureWidth,u.textureHeight,{format:tn,type:dn,depthTexture:new Kl(u.textureWidth,u.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const ae={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,ae),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new si(p.framebufferWidth,p.framebufferHeight,{format:tn,type:dn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),ge.setContext(r),ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y(W){for(let $=0;$<W.removed.length;$++){const ae=W.removed[$],Pe=C.indexOf(ae);Pe>=0&&(C[Pe]=null,A[Pe].disconnect(ae))}for(let $=0;$<W.added.length;$++){const ae=W.added[$];let Pe=C.indexOf(ae);if(Pe===-1){for(let Be=0;Be<A.length;Be++)if(Be>=C.length){C.push(ae),Pe=Be;break}else if(C[Be]===null){C[Be]=ae,Pe=Be;break}if(Pe===-1)break}const ye=A[Pe];ye&&ye.connect(ae)}}const k=new L,ee=new L;function se(W,$,ae){k.setFromMatrixPosition($.matrixWorld),ee.setFromMatrixPosition(ae.matrixWorld);const Pe=k.distanceTo(ee),ye=$.projectionMatrix.elements,Be=ae.projectionMatrix.elements,Ze=ye[14]/(ye[10]-1),I=ye[14]/(ye[10]+1),Ie=(ye[9]+1)/ye[5],ue=(ye[9]-1)/ye[5],be=(ye[8]-1)/ye[0],ve=(Be[8]+1)/Be[0],Ke=Ze*be,_e=Ze*ve,xe=Pe/(-be+ve),je=xe*-be;if($.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(je),W.translateZ(xe),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),ye[10]===-1)W.projectionMatrix.copy($.projectionMatrix),W.projectionMatrixInverse.copy($.projectionMatrixInverse);else{const ot=Ze+xe,w=I+xe,E=Ke-je,B=_e+(Pe-je),K=Ie*I/w*ot,Q=ue*I/w*ot;W.projectionMatrix.makePerspective(E,B,K,Q,ot,w),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function G(W,$){$===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices($.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(r===null)return;let $=W.near,ae=W.far;m.texture!==null&&(m.depthNear>0&&($=m.depthNear),m.depthFar>0&&(ae=m.depthFar)),D.near=b.near=y.near=$,D.far=b.far=y.far=ae,(U!==D.near||H!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),U=D.near,H=D.far),D.layers.mask=W.layers.mask|6,y.layers.mask=D.layers.mask&3,b.layers.mask=D.layers.mask&5;const Pe=W.parent,ye=D.cameras;G(D,Pe);for(let Be=0;Be<ye.length;Be++)G(ye[Be],Pe);ye.length===2?se(D,y,b):D.projectionMatrix.copy(y.projectionMatrix),q(W,D,Pe)};function q(W,$,ae){ae===null?W.matrix.copy($.matrixWorld):(W.matrix.copy(ae.matrixWorld),W.matrix.invert(),W.matrix.multiply($.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy($.projectionMatrix),W.projectionMatrixInverse.copy($.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=sr*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(W){c=W,u!==null&&(u.fixedFoveation=W),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(W){return f[W]};let ce=null;function pe(W,$){if(d=$.getViewerPose(l||a),_=$,d!==null){const ae=d.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let Pe=!1;ae.length!==D.cameras.length&&(D.cameras.length=0,Pe=!0);for(let I=0;I<ae.length;I++){const Ie=ae[I];let ue=null;if(p!==null)ue=p.getViewport(Ie);else{const ve=h.getViewSubImage(u,Ie);ue=ve.viewport,I===0&&(e.setRenderTargetTextures(x,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(x))}let be=R[I];be===void 0&&(be=new zt,be.layers.enable(I),be.viewport=new nt,R[I]=be),be.matrix.fromArray(Ie.transform.matrix),be.matrix.decompose(be.position,be.quaternion,be.scale),be.projectionMatrix.fromArray(Ie.projectionMatrix),be.projectionMatrixInverse.copy(be.projectionMatrix).invert(),be.viewport.set(ue.x,ue.y,ue.width,ue.height),I===0&&(D.matrix.copy(be.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Pe===!0&&D.cameras.push(be)}const ye=r.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){h=n.getBinding();const I=h.getDepthInformation(ae[0]);I&&I.isValid&&I.texture&&m.init(I,r.renderState)}if(ye&&ye.includes("camera-access")&&g){e.state.unbindTexture(),h=n.getBinding();for(let I=0;I<ae.length;I++){const Ie=ae[I].camera;if(Ie){let ue=f[Ie];ue||(ue=new Jl,f[Ie]=ue);const be=h.getCameraImage(Ie);ue.sourceTexture=be}}}}for(let ae=0;ae<A.length;ae++){const Pe=C[ae],ye=A[ae];Pe!==null&&ye!==void 0&&ye.update(Pe,$,l||a)}ce&&ce(W,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),_=null}const ge=new tc;ge.setAnimationLoop(pe),this.setAnimationLoop=function(W){ce=W},this.dispose=function(){}}}const Zn=new hn,Qm=new rt;function e0(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,ql(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function r(m,f,v,M,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(m,f):f.isMeshToonMaterial?(s(m,f),h(m,f)):f.isMeshPhongMaterial?(s(m,f),d(m,f)):f.isMeshStandardMaterial?(s(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,x)):f.isMeshMatcapMaterial?(s(m,f),_(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),g(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?c(m,f,v,M):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Lt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Lt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const v=e.get(f),M=v.envMap,x=v.envMapRotation;M&&(m.envMap.value=M,Zn.copy(x),Zn.x*=-1,Zn.y*=-1,Zn.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Zn.y*=-1,Zn.z*=-1),m.envMapRotation.value.setFromMatrix4(Qm.makeRotationFromEuler(Zn)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,v,M){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*v,m.scale.value=M*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function d(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,v){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Lt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,f){f.matcap&&(m.matcap.value=f.matcap)}function g(m,f){const v=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function t0(i,e,t,n){let r={},s={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,M){const x=M.program;n.uniformBlockBinding(v,x)}function l(v,M){let x=r[v.id];x===void 0&&(_(v),x=d(v),r[v.id]=x,v.addEventListener("dispose",m));const A=M.program;n.updateUBOMapping(v,A);const C=e.render.frame;s[v.id]!==C&&(u(v),s[v.id]=C)}function d(v){const M=h();v.__bindingPointIndex=M;const x=i.createBuffer(),A=v.__size,C=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,A,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,x),x}function h(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){const M=r[v.id],x=v.uniforms,A=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let C=0,T=x.length;C<T;C++){const P=Array.isArray(x[C])?x[C]:[x[C]];for(let y=0,b=P.length;y<b;y++){const R=P[y];if(p(R,C,y,A)===!0){const D=R.__offset,U=Array.isArray(R.value)?R.value:[R.value];let H=0;for(let F=0;F<U.length;F++){const O=U[F],Y=g(O);typeof O=="number"||typeof O=="boolean"?(R.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,D+H,R.__data)):O.isMatrix3?(R.__data[0]=O.elements[0],R.__data[1]=O.elements[1],R.__data[2]=O.elements[2],R.__data[3]=0,R.__data[4]=O.elements[3],R.__data[5]=O.elements[4],R.__data[6]=O.elements[5],R.__data[7]=0,R.__data[8]=O.elements[6],R.__data[9]=O.elements[7],R.__data[10]=O.elements[8],R.__data[11]=0):(O.toArray(R.__data,H),H+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(v,M,x,A){const C=v.value,T=M+"_"+x;if(A[T]===void 0)return typeof C=="number"||typeof C=="boolean"?A[T]=C:A[T]=C.clone(),!0;{const P=A[T];if(typeof C=="number"||typeof C=="boolean"){if(P!==C)return A[T]=C,!0}else if(P.equals(C)===!1)return P.copy(C),!0}return!1}function _(v){const M=v.uniforms;let x=0;const A=16;for(let T=0,P=M.length;T<P;T++){const y=Array.isArray(M[T])?M[T]:[M[T]];for(let b=0,R=y.length;b<R;b++){const D=y[b],U=Array.isArray(D.value)?D.value:[D.value];for(let H=0,F=U.length;H<F;H++){const O=U[H],Y=g(O),k=x%A,ee=k%Y.boundary,se=k+ee;x+=ee,se!==0&&A-se<Y.storage&&(x+=A-se),D.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=x,x+=Y.storage}}}const C=x%A;return C>0&&(x+=A-C),v.__size=x,v.__cache={},this}function g(v){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=48,M.storage=48):v.isMatrix4?(M.boundary=64,M.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),M}function m(v){const M=v.target;M.removeEventListener("dispose",m);const x=a.indexOf(M.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function f(){for(const v in r)i.deleteBuffer(r[v]);a=[],r={},s={}}return{bind:c,update:l,dispose:f}}class n0{constructor(e={}){const{canvas:t=Rd(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const _=new Uint32Array(4),g=new Int32Array(4);let m=null,f=null;const v=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let A=!1;this._outputColorSpace=Pt;let C=0,T=0,P=null,y=-1,b=null;const R=new nt,D=new nt;let U=null;const H=new We(0);let F=0,O=t.width,Y=t.height,k=1,ee=null,se=null;const G=new nt(0,0,O,Y),q=new nt(0,0,O,Y);let ce=!1;const pe=new Ya;let ge=!1,W=!1;const $=new rt,ae=new L,Pe=new nt,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Be=!1;function Ze(){return P===null?k:1}let I=n;function Ie(S,z){return t.getContext(S,z)}try{const S={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${La}`),t.addEventListener("webglcontextlost",le,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",te,!1),I===null){const z="webgl2";if(I=Ie(z,S),I===null)throw Ie(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let ue,be,ve,Ke,_e,xe,je,ot,w,E,B,K,Q,Z,we,oe,Te,Ce,ie,me,Oe,Re,he,He;function N(){ue=new hp(I),ue.init(),Re=new qm(I,ue),be=new sp(I,ue,e,Re),ve=new jm(I,ue),be.reversedDepthBuffer&&u&&ve.buffers.depth.setReversed(!0),Ke=new mp(I),_e=new Lm,xe=new Ym(I,ue,ve,_e,be,Re,Ke),je=new op(x),ot=new up(x),w=new Mu(I),he=new ip(I,w),E=new fp(I,w,Ke,he),B=new gp(I,E,w,Ke),ie=new _p(I,be,xe),oe=new ap(_e),K=new Im(x,je,ot,ue,be,he,oe),Q=new e0(x,_e),Z=new Nm,we=new Hm(ue),Ce=new np(x,je,ot,ve,B,p,c),Te=new Wm(x,B,be),He=new t0(I,Ke,be,ve),me=new rp(I,ue,Ke),Oe=new pp(I,ue,Ke),Ke.programs=K.programs,x.capabilities=be,x.extensions=ue,x.properties=_e,x.renderLists=Z,x.shadowMap=Te,x.state=ve,x.info=Ke}N();const re=new Jm(x,I);this.xr=re,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const S=ue.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=ue.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(S){S!==void 0&&(k=S,this.setSize(O,Y,!1))},this.getSize=function(S){return S.set(O,Y)},this.setSize=function(S,z,X=!0){if(re.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=S,Y=z,t.width=Math.floor(S*k),t.height=Math.floor(z*k),X===!0&&(t.style.width=S+"px",t.style.height=z+"px"),this.setViewport(0,0,S,z)},this.getDrawingBufferSize=function(S){return S.set(O*k,Y*k).floor()},this.setDrawingBufferSize=function(S,z,X){O=S,Y=z,k=X,t.width=Math.floor(S*X),t.height=Math.floor(z*X),this.setViewport(0,0,S,z)},this.getCurrentViewport=function(S){return S.copy(R)},this.getViewport=function(S){return S.copy(G)},this.setViewport=function(S,z,X,j){S.isVector4?G.set(S.x,S.y,S.z,S.w):G.set(S,z,X,j),ve.viewport(R.copy(G).multiplyScalar(k).round())},this.getScissor=function(S){return S.copy(q)},this.setScissor=function(S,z,X,j){S.isVector4?q.set(S.x,S.y,S.z,S.w):q.set(S,z,X,j),ve.scissor(D.copy(q).multiplyScalar(k).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(S){ve.setScissorTest(ce=S)},this.setOpaqueSort=function(S){ee=S},this.setTransparentSort=function(S){se=S},this.getClearColor=function(S){return S.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor(...arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha(...arguments)},this.clear=function(S=!0,z=!0,X=!0){let j=0;if(S){let V=!1;if(P!==null){const ne=P.texture.format;V=ne===Ba||ne===za||ne===Oa}if(V){const ne=P.texture.type,fe=ne===dn||ne===ri||ne===tr||ne===nr||ne===Na||ne===Fa,Se=Ce.getClearColor(),Me=Ce.getClearAlpha(),Ue=Se.r,ze=Se.g,De=Se.b;fe?(_[0]=Ue,_[1]=ze,_[2]=De,_[3]=Me,I.clearBufferuiv(I.COLOR,0,_)):(g[0]=Ue,g[1]=ze,g[2]=De,g[3]=Me,I.clearBufferiv(I.COLOR,0,g))}else j|=I.COLOR_BUFFER_BIT}z&&(j|=I.DEPTH_BUFFER_BIT),X&&(j|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",le,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",te,!1),Ce.dispose(),Z.dispose(),we.dispose(),_e.dispose(),je.dispose(),ot.dispose(),B.dispose(),he.dispose(),He.dispose(),K.dispose(),re.dispose(),re.removeEventListener("sessionstart",rn),re.removeEventListener("sessionend",no),kn.stop()};function le(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Ee(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const S=Ke.autoReset,z=Te.enabled,X=Te.autoUpdate,j=Te.needsUpdate,V=Te.type;N(),Ke.autoReset=S,Te.enabled=z,Te.autoUpdate=X,Te.needsUpdate=j,Te.type=V}function te(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function J(S){const z=S.target;z.removeEventListener("dispose",J),Ae(z)}function Ae(S){Ve(S),_e.remove(S)}function Ve(S){const z=_e.get(S).programs;z!==void 0&&(z.forEach(function(X){K.releaseProgram(X)}),S.isShaderMaterial&&K.releaseShaderCache(S))}this.renderBufferDirect=function(S,z,X,j,V,ne){z===null&&(z=ye);const fe=V.isMesh&&V.matrixWorld.determinant()<0,Se=yc(S,z,X,j,V);ve.setMaterial(j,fe);let Me=X.index,Ue=1;if(j.wireframe===!0){if(Me=E.getWireframeAttribute(X),Me===void 0)return;Ue=2}const ze=X.drawRange,De=X.attributes.position;let Ye=ze.start*Ue,Qe=(ze.start+ze.count)*Ue;ne!==null&&(Ye=Math.max(Ye,ne.start*Ue),Qe=Math.min(Qe,(ne.start+ne.count)*Ue)),Me!==null?(Ye=Math.max(Ye,0),Qe=Math.min(Qe,Me.count)):De!=null&&(Ye=Math.max(Ye,0),Qe=Math.min(Qe,De.count));const dt=Qe-Ye;if(dt<0||dt===1/0)return;he.setup(V,j,Se,X,Me);let at,it=me;if(Me!==null&&(at=w.get(Me),it=Oe,it.setIndex(at)),V.isMesh)j.wireframe===!0?(ve.setLineWidth(j.wireframeLinewidth*Ze()),it.setMode(I.LINES)):it.setMode(I.TRIANGLES);else if(V.isLine){let Le=j.linewidth;Le===void 0&&(Le=1),ve.setLineWidth(Le*Ze()),V.isLineSegments?it.setMode(I.LINES):V.isLineLoop?it.setMode(I.LINE_LOOP):it.setMode(I.LINE_STRIP)}else V.isPoints?it.setMode(I.POINTS):V.isSprite&&it.setMode(I.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)ar("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),it.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(ue.get("WEBGL_multi_draw"))it.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Le=V._multiDrawStarts,lt=V._multiDrawCounts,qe=V._multiDrawCount,Ut=Me?w.get(Me).bytesPerElement:1,ci=_e.get(j).currentProgram.getUniforms();for(let Nt=0;Nt<qe;Nt++)ci.setValue(I,"_gl_DrawID",Nt),it.render(Le[Nt]/Ut,lt[Nt])}else if(V.isInstancedMesh)it.renderInstances(Ye,dt,V.count);else if(X.isInstancedBufferGeometry){const Le=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,lt=Math.min(X.instanceCount,Le);it.renderInstances(Ye,dt,lt)}else it.render(Ye,dt)};function st(S,z,X){S.transparent===!0&&S.side===Bt&&S.forceSinglePass===!1?(S.side=Lt,S.needsUpdate=!0,pr(S,z,X),S.side=Hn,S.needsUpdate=!0,pr(S,z,X),S.side=Bt):pr(S,z,X)}this.compile=function(S,z,X=null){X===null&&(X=S),f=we.get(X),f.init(z),M.push(f),X.traverseVisible(function(V){V.isLight&&V.layers.test(z.layers)&&(f.pushLight(V),V.castShadow&&f.pushShadow(V))}),S!==X&&S.traverseVisible(function(V){V.isLight&&V.layers.test(z.layers)&&(f.pushLight(V),V.castShadow&&f.pushShadow(V))}),f.setupLights();const j=new Set;return S.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const ne=V.material;if(ne)if(Array.isArray(ne))for(let fe=0;fe<ne.length;fe++){const Se=ne[fe];st(Se,X,V),j.add(Se)}else st(ne,X,V),j.add(ne)}),f=M.pop(),j},this.compileAsync=function(S,z,X=null){const j=this.compile(S,z,X);return new Promise(V=>{function ne(){if(j.forEach(function(fe){_e.get(fe).currentProgram.isReady()&&j.delete(fe)}),j.size===0){V(S);return}setTimeout(ne,10)}ue.get("KHR_parallel_shader_compile")!==null?ne():setTimeout(ne,10)})};let Je=null;function fn(S){Je&&Je(S)}function rn(){kn.stop()}function no(){kn.start()}const kn=new tc;kn.setAnimationLoop(fn),typeof self<"u"&&kn.setContext(self),this.setAnimationLoop=function(S){Je=S,re.setAnimationLoop(S),S===null?kn.stop():kn.start()},re.addEventListener("sessionstart",rn),re.addEventListener("sessionend",no),this.render=function(S,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(re.cameraAutoUpdate===!0&&re.updateCamera(z),z=re.getCamera()),S.isScene===!0&&S.onBeforeRender(x,S,z,P),f=we.get(S,M.length),f.init(z),M.push(f),$.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),pe.setFromProjectionMatrix($,on,z.reversedDepth),W=this.localClippingEnabled,ge=oe.init(this.clippingPlanes,W),m=Z.get(S,v.length),m.init(),v.push(m),re.enabled===!0&&re.isPresenting===!0){const ne=x.xr.getDepthSensingMesh();ne!==null&&ss(ne,z,-1/0,x.sortObjects)}ss(S,z,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(ee,se),Be=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,Be&&Ce.addToRenderList(m,S),this.info.render.frame++,ge===!0&&oe.beginShadows();const X=f.state.shadowsArray;Te.render(X,S,z),ge===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=m.opaque,V=m.transmissive;if(f.setupLights(),z.isArrayCamera){const ne=z.cameras;if(V.length>0)for(let fe=0,Se=ne.length;fe<Se;fe++){const Me=ne[fe];ro(j,V,S,Me)}Be&&Ce.render(S);for(let fe=0,Se=ne.length;fe<Se;fe++){const Me=ne[fe];io(m,S,Me,Me.viewport)}}else V.length>0&&ro(j,V,S,z),Be&&Ce.render(S),io(m,S,z);P!==null&&T===0&&(xe.updateMultisampleRenderTarget(P),xe.updateRenderTargetMipmap(P)),S.isScene===!0&&S.onAfterRender(x,S,z),he.resetDefaultState(),y=-1,b=null,M.pop(),M.length>0?(f=M[M.length-1],ge===!0&&oe.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function ss(S,z,X,j){if(S.visible===!1)return;if(S.layers.test(z.layers)){if(S.isGroup)X=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(z);else if(S.isLight)f.pushLight(S),S.castShadow&&f.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||pe.intersectsSprite(S)){j&&Pe.setFromMatrixPosition(S.matrixWorld).applyMatrix4($);const fe=B.update(S),Se=S.material;Se.visible&&m.push(S,fe,Se,X,Pe.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||pe.intersectsObject(S))){const fe=B.update(S),Se=S.material;if(j&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Pe.copy(S.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),Pe.copy(fe.boundingSphere.center)),Pe.applyMatrix4(S.matrixWorld).applyMatrix4($)),Array.isArray(Se)){const Me=fe.groups;for(let Ue=0,ze=Me.length;Ue<ze;Ue++){const De=Me[Ue],Ye=Se[De.materialIndex];Ye&&Ye.visible&&m.push(S,fe,Ye,X,Pe.z,De)}}else Se.visible&&m.push(S,fe,Se,X,Pe.z,null)}}const ne=S.children;for(let fe=0,Se=ne.length;fe<Se;fe++)ss(ne[fe],z,X,j)}function io(S,z,X,j){const V=S.opaque,ne=S.transmissive,fe=S.transparent;f.setupLightsView(X),ge===!0&&oe.setGlobalState(x.clippingPlanes,X),j&&ve.viewport(R.copy(j)),V.length>0&&fr(V,z,X),ne.length>0&&fr(ne,z,X),fe.length>0&&fr(fe,z,X),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function ro(S,z,X,j){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[j.id]===void 0&&(f.state.transmissionRenderTarget[j.id]=new si(1,1,{generateMipmaps:!0,type:ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float")?cr:dn,minFilter:yn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$e.workingColorSpace}));const ne=f.state.transmissionRenderTarget[j.id],fe=j.viewport||R;ne.setSize(fe.z*x.transmissionResolutionScale,fe.w*x.transmissionResolutionScale);const Se=x.getRenderTarget(),Me=x.getActiveCubeFace(),Ue=x.getActiveMipmapLevel();x.setRenderTarget(ne),x.getClearColor(H),F=x.getClearAlpha(),F<1&&x.setClearColor(16777215,.5),x.clear(),Be&&Ce.render(X);const ze=x.toneMapping;x.toneMapping=Vn;const De=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),f.setupLightsView(j),ge===!0&&oe.setGlobalState(x.clippingPlanes,j),fr(S,X,j),xe.updateMultisampleRenderTarget(ne),xe.updateRenderTargetMipmap(ne),ue.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let Qe=0,dt=z.length;Qe<dt;Qe++){const at=z[Qe],it=at.object,Le=at.geometry,lt=at.material,qe=at.group;if(lt.side===Bt&&it.layers.test(j.layers)){const Ut=lt.side;lt.side=Lt,lt.needsUpdate=!0,so(it,X,j,Le,lt,qe),lt.side=Ut,lt.needsUpdate=!0,Ye=!0}}Ye===!0&&(xe.updateMultisampleRenderTarget(ne),xe.updateRenderTargetMipmap(ne))}x.setRenderTarget(Se,Me,Ue),x.setClearColor(H,F),De!==void 0&&(j.viewport=De),x.toneMapping=ze}function fr(S,z,X){const j=z.isScene===!0?z.overrideMaterial:null;for(let V=0,ne=S.length;V<ne;V++){const fe=S[V],Se=fe.object,Me=fe.geometry,Ue=fe.group;let ze=fe.material;ze.allowOverride===!0&&j!==null&&(ze=j),Se.layers.test(X.layers)&&so(Se,z,X,Me,ze,Ue)}}function so(S,z,X,j,V,ne){S.onBeforeRender(x,z,X,j,V,ne),S.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),V.onBeforeRender(x,z,X,j,S,ne),V.transparent===!0&&V.side===Bt&&V.forceSinglePass===!1?(V.side=Lt,V.needsUpdate=!0,x.renderBufferDirect(X,z,j,V,S,ne),V.side=Hn,V.needsUpdate=!0,x.renderBufferDirect(X,z,j,V,S,ne),V.side=Bt):x.renderBufferDirect(X,z,j,V,S,ne),S.onAfterRender(x,z,X,j,V,ne)}function pr(S,z,X){z.isScene!==!0&&(z=ye);const j=_e.get(S),V=f.state.lights,ne=f.state.shadowsArray,fe=V.state.version,Se=K.getParameters(S,V.state,ne,z,X),Me=K.getProgramCacheKey(Se);let Ue=j.programs;j.environment=S.isMeshStandardMaterial?z.environment:null,j.fog=z.fog,j.envMap=(S.isMeshStandardMaterial?ot:je).get(S.envMap||j.environment),j.envMapRotation=j.environment!==null&&S.envMap===null?z.environmentRotation:S.envMapRotation,Ue===void 0&&(S.addEventListener("dispose",J),Ue=new Map,j.programs=Ue);let ze=Ue.get(Me);if(ze!==void 0){if(j.currentProgram===ze&&j.lightsStateVersion===fe)return oo(S,Se),ze}else Se.uniforms=K.getUniforms(S),S.onBeforeCompile(Se,x),ze=K.acquireProgram(Se,Me),Ue.set(Me,ze),j.uniforms=Se.uniforms;const De=j.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(De.clippingPlanes=oe.uniform),oo(S,Se),j.needsLights=Ec(S),j.lightsStateVersion=fe,j.needsLights&&(De.ambientLightColor.value=V.state.ambient,De.lightProbe.value=V.state.probe,De.directionalLights.value=V.state.directional,De.directionalLightShadows.value=V.state.directionalShadow,De.spotLights.value=V.state.spot,De.spotLightShadows.value=V.state.spotShadow,De.rectAreaLights.value=V.state.rectArea,De.ltc_1.value=V.state.rectAreaLTC1,De.ltc_2.value=V.state.rectAreaLTC2,De.pointLights.value=V.state.point,De.pointLightShadows.value=V.state.pointShadow,De.hemisphereLights.value=V.state.hemi,De.directionalShadowMap.value=V.state.directionalShadowMap,De.directionalShadowMatrix.value=V.state.directionalShadowMatrix,De.spotShadowMap.value=V.state.spotShadowMap,De.spotLightMatrix.value=V.state.spotLightMatrix,De.spotLightMap.value=V.state.spotLightMap,De.pointShadowMap.value=V.state.pointShadowMap,De.pointShadowMatrix.value=V.state.pointShadowMatrix),j.currentProgram=ze,j.uniformsList=null,ze}function ao(S){if(S.uniformsList===null){const z=S.currentProgram.getUniforms();S.uniformsList=Wr.seqWithValue(z.seq,S.uniforms)}return S.uniformsList}function oo(S,z){const X=_e.get(S);X.outputColorSpace=z.outputColorSpace,X.batching=z.batching,X.batchingColor=z.batchingColor,X.instancing=z.instancing,X.instancingColor=z.instancingColor,X.instancingMorph=z.instancingMorph,X.skinning=z.skinning,X.morphTargets=z.morphTargets,X.morphNormals=z.morphNormals,X.morphColors=z.morphColors,X.morphTargetsCount=z.morphTargetsCount,X.numClippingPlanes=z.numClippingPlanes,X.numIntersection=z.numClipIntersection,X.vertexAlphas=z.vertexAlphas,X.vertexTangents=z.vertexTangents,X.toneMapping=z.toneMapping}function yc(S,z,X,j,V){z.isScene!==!0&&(z=ye),xe.resetTextureUnits();const ne=z.fog,fe=j.isMeshStandardMaterial?z.environment:null,Se=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Fi,Me=(j.isMeshStandardMaterial?ot:je).get(j.envMap||fe),Ue=j.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,ze=!!X.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),De=!!X.morphAttributes.position,Ye=!!X.morphAttributes.normal,Qe=!!X.morphAttributes.color;let dt=Vn;j.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(dt=x.toneMapping);const at=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,it=at!==void 0?at.length:0,Le=_e.get(j),lt=f.state.lights;if(ge===!0&&(W===!0||S!==b)){const St=S===b&&j.id===y;oe.setState(j,S,St)}let qe=!1;j.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==lt.state.version||Le.outputColorSpace!==Se||V.isBatchedMesh&&Le.batching===!1||!V.isBatchedMesh&&Le.batching===!0||V.isBatchedMesh&&Le.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Le.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Le.instancing===!1||!V.isInstancedMesh&&Le.instancing===!0||V.isSkinnedMesh&&Le.skinning===!1||!V.isSkinnedMesh&&Le.skinning===!0||V.isInstancedMesh&&Le.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Le.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Le.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Le.instancingMorph===!1&&V.morphTexture!==null||Le.envMap!==Me||j.fog===!0&&Le.fog!==ne||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==oe.numPlanes||Le.numIntersection!==oe.numIntersection)||Le.vertexAlphas!==Ue||Le.vertexTangents!==ze||Le.morphTargets!==De||Le.morphNormals!==Ye||Le.morphColors!==Qe||Le.toneMapping!==dt||Le.morphTargetsCount!==it)&&(qe=!0):(qe=!0,Le.__version=j.version);let Ut=Le.currentProgram;qe===!0&&(Ut=pr(j,z,V));let ci=!1,Nt=!1,Hi=!1;const ct=Ut.getUniforms(),Ht=Le.uniforms;if(ve.useProgram(Ut.program)&&(ci=!0,Nt=!0,Hi=!0),j.id!==y&&(y=j.id,Nt=!0),ci||b!==S){ve.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),ct.setValue(I,"projectionMatrix",S.projectionMatrix),ct.setValue(I,"viewMatrix",S.matrixWorldInverse);const Ct=ct.map.cameraPosition;Ct!==void 0&&Ct.setValue(I,ae.setFromMatrixPosition(S.matrixWorld)),be.logarithmicDepthBuffer&&ct.setValue(I,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&ct.setValue(I,"isOrthographic",S.isOrthographicCamera===!0),b!==S&&(b=S,Nt=!0,Hi=!0)}if(V.isSkinnedMesh){ct.setOptional(I,V,"bindMatrix"),ct.setOptional(I,V,"bindMatrixInverse");const St=V.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),ct.setValue(I,"boneTexture",St.boneTexture,xe))}V.isBatchedMesh&&(ct.setOptional(I,V,"batchingTexture"),ct.setValue(I,"batchingTexture",V._matricesTexture,xe),ct.setOptional(I,V,"batchingIdTexture"),ct.setValue(I,"batchingIdTexture",V._indirectTexture,xe),ct.setOptional(I,V,"batchingColorTexture"),V._colorsTexture!==null&&ct.setValue(I,"batchingColorTexture",V._colorsTexture,xe));const Gt=X.morphAttributes;if((Gt.position!==void 0||Gt.normal!==void 0||Gt.color!==void 0)&&ie.update(V,X,Ut),(Nt||Le.receiveShadow!==V.receiveShadow)&&(Le.receiveShadow=V.receiveShadow,ct.setValue(I,"receiveShadow",V.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Ht.envMap.value=Me,Ht.flipEnvMap.value=Me.isCubeTexture&&Me.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&z.environment!==null&&(Ht.envMapIntensity.value=z.environmentIntensity),Nt&&(ct.setValue(I,"toneMappingExposure",x.toneMappingExposure),Le.needsLights&&bc(Ht,Hi),ne&&j.fog===!0&&Q.refreshFogUniforms(Ht,ne),Q.refreshMaterialUniforms(Ht,j,k,Y,f.state.transmissionRenderTarget[S.id]),Wr.upload(I,ao(Le),Ht,xe)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Wr.upload(I,ao(Le),Ht,xe),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&ct.setValue(I,"center",V.center),ct.setValue(I,"modelViewMatrix",V.modelViewMatrix),ct.setValue(I,"normalMatrix",V.normalMatrix),ct.setValue(I,"modelMatrix",V.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const St=j.uniformsGroups;for(let Ct=0,as=St.length;Ct<as;Ct++){const Wn=St[Ct];He.update(Wn,Ut),He.bind(Wn,Ut)}}return Ut}function bc(S,z){S.ambientLightColor.needsUpdate=z,S.lightProbe.needsUpdate=z,S.directionalLights.needsUpdate=z,S.directionalLightShadows.needsUpdate=z,S.pointLights.needsUpdate=z,S.pointLightShadows.needsUpdate=z,S.spotLights.needsUpdate=z,S.spotLightShadows.needsUpdate=z,S.rectAreaLights.needsUpdate=z,S.hemisphereLights.needsUpdate=z}function Ec(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(S,z,X){const j=_e.get(S);j.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),_e.get(S.texture).__webglTexture=z,_e.get(S.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:X,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,z){const X=_e.get(S);X.__webglFramebuffer=z,X.__useDefaultFramebuffer=z===void 0};const Sc=I.createFramebuffer();this.setRenderTarget=function(S,z=0,X=0){P=S,C=z,T=X;let j=!0,V=null,ne=!1,fe=!1;if(S){const Me=_e.get(S);if(Me.__useDefaultFramebuffer!==void 0)ve.bindFramebuffer(I.FRAMEBUFFER,null),j=!1;else if(Me.__webglFramebuffer===void 0)xe.setupRenderTarget(S);else if(Me.__hasExternalTextures)xe.rebindTextures(S,_e.get(S.texture).__webglTexture,_e.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const De=S.depthTexture;if(Me.__boundDepthTexture!==De){if(De!==null&&_e.has(De)&&(S.width!==De.image.width||S.height!==De.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");xe.setupDepthRenderbuffer(S)}}const Ue=S.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(fe=!0);const ze=_e.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(ze[z])?V=ze[z][X]:V=ze[z],ne=!0):S.samples>0&&xe.useMultisampledRTT(S)===!1?V=_e.get(S).__webglMultisampledFramebuffer:Array.isArray(ze)?V=ze[X]:V=ze,R.copy(S.viewport),D.copy(S.scissor),U=S.scissorTest}else R.copy(G).multiplyScalar(k).floor(),D.copy(q).multiplyScalar(k).floor(),U=ce;if(X!==0&&(V=Sc),ve.bindFramebuffer(I.FRAMEBUFFER,V)&&j&&ve.drawBuffers(S,V),ve.viewport(R),ve.scissor(D),ve.setScissorTest(U),ne){const Me=_e.get(S.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+z,Me.__webglTexture,X)}else if(fe){const Me=z;for(let Ue=0;Ue<S.textures.length;Ue++){const ze=_e.get(S.textures[Ue]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Ue,ze.__webglTexture,X,Me)}}else if(S!==null&&X!==0){const Me=_e.get(S.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Me.__webglTexture,X)}y=-1},this.readRenderTargetPixels=function(S,z,X,j,V,ne,fe,Se=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=_e.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&fe!==void 0&&(Me=Me[fe]),Me){ve.bindFramebuffer(I.FRAMEBUFFER,Me);try{const Ue=S.textures[Se],ze=Ue.format,De=Ue.type;if(!be.textureFormatReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!be.textureTypeReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=S.width-j&&X>=0&&X<=S.height-V&&(S.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Se),I.readPixels(z,X,j,V,Re.convert(ze),Re.convert(De),ne))}finally{const Ue=P!==null?_e.get(P).__webglFramebuffer:null;ve.bindFramebuffer(I.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(S,z,X,j,V,ne,fe,Se=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=_e.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&fe!==void 0&&(Me=Me[fe]),Me)if(z>=0&&z<=S.width-j&&X>=0&&X<=S.height-V){ve.bindFramebuffer(I.FRAMEBUFFER,Me);const Ue=S.textures[Se],ze=Ue.format,De=Ue.type;if(!be.textureFormatReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!be.textureTypeReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ye=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ye),I.bufferData(I.PIXEL_PACK_BUFFER,ne.byteLength,I.STREAM_READ),S.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Se),I.readPixels(z,X,j,V,Re.convert(ze),Re.convert(De),0);const Qe=P!==null?_e.get(P).__webglFramebuffer:null;ve.bindFramebuffer(I.FRAMEBUFFER,Qe);const dt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Pd(I,dt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ye),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ne),I.deleteBuffer(Ye),I.deleteSync(dt),ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,z=null,X=0){const j=Math.pow(2,-X),V=Math.floor(S.image.width*j),ne=Math.floor(S.image.height*j),fe=z!==null?z.x:0,Se=z!==null?z.y:0;xe.setTexture2D(S,0),I.copyTexSubImage2D(I.TEXTURE_2D,X,0,0,fe,Se,V,ne),ve.unbindTexture()};const Ac=I.createFramebuffer(),Tc=I.createFramebuffer();this.copyTextureToTexture=function(S,z,X=null,j=null,V=0,ne=null){ne===null&&(V!==0?(ar("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ne=V,V=0):ne=0);let fe,Se,Me,Ue,ze,De,Ye,Qe,dt;const at=S.isCompressedTexture?S.mipmaps[ne]:S.image;if(X!==null)fe=X.max.x-X.min.x,Se=X.max.y-X.min.y,Me=X.isBox3?X.max.z-X.min.z:1,Ue=X.min.x,ze=X.min.y,De=X.isBox3?X.min.z:0;else{const Gt=Math.pow(2,-V);fe=Math.floor(at.width*Gt),Se=Math.floor(at.height*Gt),S.isDataArrayTexture?Me=at.depth:S.isData3DTexture?Me=Math.floor(at.depth*Gt):Me=1,Ue=0,ze=0,De=0}j!==null?(Ye=j.x,Qe=j.y,dt=j.z):(Ye=0,Qe=0,dt=0);const it=Re.convert(z.format),Le=Re.convert(z.type);let lt;z.isData3DTexture?(xe.setTexture3D(z,0),lt=I.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(xe.setTexture2DArray(z,0),lt=I.TEXTURE_2D_ARRAY):(xe.setTexture2D(z,0),lt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,z.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,z.unpackAlignment);const qe=I.getParameter(I.UNPACK_ROW_LENGTH),Ut=I.getParameter(I.UNPACK_IMAGE_HEIGHT),ci=I.getParameter(I.UNPACK_SKIP_PIXELS),Nt=I.getParameter(I.UNPACK_SKIP_ROWS),Hi=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,at.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,at.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ue),I.pixelStorei(I.UNPACK_SKIP_ROWS,ze),I.pixelStorei(I.UNPACK_SKIP_IMAGES,De);const ct=S.isDataArrayTexture||S.isData3DTexture,Ht=z.isDataArrayTexture||z.isData3DTexture;if(S.isDepthTexture){const Gt=_e.get(S),St=_e.get(z),Ct=_e.get(Gt.__renderTarget),as=_e.get(St.__renderTarget);ve.bindFramebuffer(I.READ_FRAMEBUFFER,Ct.__webglFramebuffer),ve.bindFramebuffer(I.DRAW_FRAMEBUFFER,as.__webglFramebuffer);for(let Wn=0;Wn<Me;Wn++)ct&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,_e.get(S).__webglTexture,V,De+Wn),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,_e.get(z).__webglTexture,ne,dt+Wn)),I.blitFramebuffer(Ue,ze,fe,Se,Ye,Qe,fe,Se,I.DEPTH_BUFFER_BIT,I.NEAREST);ve.bindFramebuffer(I.READ_FRAMEBUFFER,null),ve.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(V!==0||S.isRenderTargetTexture||_e.has(S)){const Gt=_e.get(S),St=_e.get(z);ve.bindFramebuffer(I.READ_FRAMEBUFFER,Ac),ve.bindFramebuffer(I.DRAW_FRAMEBUFFER,Tc);for(let Ct=0;Ct<Me;Ct++)ct?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Gt.__webglTexture,V,De+Ct):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Gt.__webglTexture,V),Ht?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,St.__webglTexture,ne,dt+Ct):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,St.__webglTexture,ne),V!==0?I.blitFramebuffer(Ue,ze,fe,Se,Ye,Qe,fe,Se,I.COLOR_BUFFER_BIT,I.NEAREST):Ht?I.copyTexSubImage3D(lt,ne,Ye,Qe,dt+Ct,Ue,ze,fe,Se):I.copyTexSubImage2D(lt,ne,Ye,Qe,Ue,ze,fe,Se);ve.bindFramebuffer(I.READ_FRAMEBUFFER,null),ve.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Ht?S.isDataTexture||S.isData3DTexture?I.texSubImage3D(lt,ne,Ye,Qe,dt,fe,Se,Me,it,Le,at.data):z.isCompressedArrayTexture?I.compressedTexSubImage3D(lt,ne,Ye,Qe,dt,fe,Se,Me,it,at.data):I.texSubImage3D(lt,ne,Ye,Qe,dt,fe,Se,Me,it,Le,at):S.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ne,Ye,Qe,fe,Se,it,Le,at.data):S.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ne,Ye,Qe,at.width,at.height,it,at.data):I.texSubImage2D(I.TEXTURE_2D,ne,Ye,Qe,fe,Se,it,Le,at);I.pixelStorei(I.UNPACK_ROW_LENGTH,qe),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ut),I.pixelStorei(I.UNPACK_SKIP_PIXELS,ci),I.pixelStorei(I.UNPACK_SKIP_ROWS,Nt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Hi),ne===0&&z.generateMipmaps&&I.generateMipmap(lt),ve.unbindTexture()},this.initRenderTarget=function(S){_e.get(S).__webglFramebuffer===void 0&&xe.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?xe.setTextureCube(S,0):S.isData3DTexture?xe.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?xe.setTexture2DArray(S,0):xe.setTexture2D(S,0),ve.unbindTexture()},this.resetState=function(){C=0,T=0,P=null,ve.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return on}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=$e._getDrawingBufferColorSpace(e),t.unpackColorSpace=$e._getUnpackColorSpace()}}const i0={version:"4.0.0",fecha:"2026-12-22",uso:"Maqueta visual del levantamiento conversacional. Sin verificación en sitio.",unidad:"m",niveles:1,origen:[0,0,0],referencia:"Esquina frontal izquierda del terreno a ras del suelo. Vista desde la calle.",ejes:{X:"derecha, calle ascendente",Y:"arriba",Z:"fondo"},marco:{estimado:!0,nombre:"local de la casa",origen:"Esquina frontal izquierda del porche principal al nivel de piso terminado",traslacion_a_global:[1.9,1.15,2],regla:"Sumar la traslación una sola vez a cada posición local. En XZ sumar [1.90,2.00]. No trasladar tamaños, alturas relativas ni vectores. Toda la geometría, terreno y cámaras se expresan en local salvo indicación global. Para escena dextrógira con Y arriba invertir Z global y ajustar el orden de caras."},dimensiones_totales:{estimado:!0,frente_referencia_confirmado:12.35,cuerpo_con_porche_sin_extension_xz:[12.35,9.6],envolvente_con_extension_xz:[13.9,9.6],altura_sobre_porche:3.6,terreno_visual_xz:[17.75,19],area_nominal_sin_extension_m2:100.62,area_extension_m2:10.695,terreno_real_xz:null,area_con_extension_m2:111.315},plano:{archivo:"image.webp",frente:12.35,tramos:[3.7,8.6],profundidades:[6.9,2.7],cota_en_revision:8.1},ajustes:{estimado:!0,cierre:"3.70 + 8.60 = 12.30. Se asignan 0.05 al segundo tramo para cerrar en 12.35. Fondo provisional 6.90 + 2.70 = 9.60. Retiro 9.60 − 8.10 = 1.50.",ambiguedad:"La cota de frente incluye rejas y parte del muro blanco. El croquis no ubica la extensión respecto a sus extremos. Se preservan los ejes aprobados y se añade el corredor hacia X negativo. El tramo visible de referencia de 12.35 va de X local −1.55 a 10.80. El ancho físico total del lote queda desconocido. La envolvente visual incluye franjas laterales estimadas."},convenciones:["estimado se hereda por todos los valores descendientes salvo hechos explícitos confirmados. Todas las cotas de modelado son hipótesis salvo medidas documentadas. Precisión de escritura 0.001 m.","Límites nominales XZ. Muros interiores centrados y exteriores desde cara exterior hacia el vector interior XZ. Unir esquinas, recortar cruces y sustraer vanos una vez. Pisos bajo muros, sin caras internas coincidentes.","Cajas por dos esquinas XYZ mínimas y máximas. Alturas Y absolutas locales salvo antepechos y alturas relativas. Cubiertas por vértices XYZ de la cara inferior. Interpolar linealmente.","Fotografías identificadas en orden de recepción, las tres primeras separadas. No se incrustan archivos. HEX sRGB y parámetros PBR normalizados.","En iluminación, lista vacía significa ausencia de luminaria documentada. No equivale a ausencia de luz natural. Valores null indican información pendiente."],confirmado:["Una planta. Porche y sala al mismo nivel. Se sube un escalón hacia el pasillo. Desde cocina el principal queda a la izquierda.","Porche extendido hasta patio. Circulación exterior por ambos lados. Ventanas principales hacia patio frontal.","Pisos lisos de cemento, pintados rojos en porche y sala. Gris sin pintar en cuartos, cocina y pasillo. Misma pintura verde dentro y fuera. Paneles de anime.","Zinc verde y zinc gris de cocina. Composición de láminas antiguas claras desconocida. Mesón reforzado con cabillas. Conducto de campana antigua.","Puertas interiores de madera. Puerta posterior metálica desmontada. Mamón y cactus. Garaje y construcciones independientes excluidos."],fuentes:{"F01-A":"Fachada central","F01-B":"Frente derecho","F01-C":"Frente izquierdo","IMG-01":"Porche hacia patio frontal","IMG-02":"Portón interior","IMG-03":"Extensión","IMG-04":"Corredor a patio","IMG-05":"Sala hacia acceso","IMG-06":"Sala lateral","IMG-07":"Espacio sin uso","IMG-08":"Calle en subida","IMG-09":"Fachada posterior","IMG-10":"Árbol y patio","IMG-11":"Terraza y garaje excluido","IMG-12":"Salida cocina oblicua","IMG-13":"Salida cocina frontal","IMG-14":"Patio frontal hacia porche","IMG-15":"Lateral cocina","IMG-16":"Escalera superior","IMG-17":"Principal desde puerta","IMG-18":"Principal lateral","IMG-19":"Cocina hacia pasillo","IMG-20":"Cocina izquierda","IMG-21":"Cocina derecha","IMG-22":"Puertas enfrentadas","IMG-23":"Lavaplatos","IMG-24":"Cocina hacia patio","IMG-25":"Cocina desde patio","IMG-26":"Acceso baño","IMG-27":"Vano hacia sala","IMG-28":"Secundario","IMG-29":"Tabique residual","IMG-30":"Puerta desmontada y terraza"},criterio_terreno:"La envolvente 17.75 × 19.00 es una ventana de modelado estimada que incluye la terraza y el paso lateral. No sustituye la referencia de frente de 12.35 m."},r0={inicial:"actual",opciones:{estimado:!0,mostrar_electrodomesticos:!0,mostrar_mobiliario:!1,mostrar_objetos_temporales:!1,mostrar_vegetacion:!0,mostrar_cubiertas:!0,mostrar_cielos_rasos:!0,mostrar_cerramientos:!0,mostrar_instalaciones:!0},excluir:["garaje","construcciones independientes"],regla:"Las variantes se aplican antes de los controles de visibilidad. Mantener mesón, lavaplatos y grifería al ocultar electrodomésticos. P-07 tiene una única hoja maciza con dos posiciones alternativas.",actual:{desgaste:!0,tabique_closet:!0,hoja_P07:"apoyada en terraza",paneles:"usar huecos y desplazamientos",suelo_exterior:"mezcla irregular",tuberias:!0},restaurado:{desgaste:!1,tabique_closet:!1,remate:"Continuar cemento, pared y cielo raso en huella de ARQ-001",hoja_P07:{estimado:!0,posicion:"reinstalada cerrada",apertura:"hacia cocina"},paneles:"reponer y alinear",suelo_exterior:"MAT-059",tuberias:!0,conservar:["verde y rojo originales","mamón","cactus","rejas","pendientes","mesón abierto"],reparar:["pintura","óxido","escaleras","pañete","cubiertas","cableado superficial"],objetos_temporales:!1}},s0={estimado:!0,fotos:["F01-A","F01-B","F01-C","IMG-03","IMG-04","IMG-08","IMG-09","IMG-10","IMG-11","IMG-12","IMG-13","IMG-14","IMG-15","IMG-16","IMG-30"],dominio_visual:[[-1.9,-2],[15.85,-2],[15.85,17],[-1.9,17]],nota:"La terraza alta queda dentro del ámbito visual. Límites legales desconocidos. Los cierres no medidos se pueden ocultar.",calle:{estimado:!0,limites:[[-4,-7],[17,-7],[17,-2],[-4,-2]],perfil_xy:[[-4,-1.25],[-1.9,-1.15],[2.2,-.95],[7.05,-.65],[13.95,-.15],[17,.08]],material:"MAT-055"},terreno:{estimado:!0,instruccion:"Interpolación lineal por paño. Recortar huella de casa, escalones y pisos. Conectar borde de calle con frente. Interrumpir en desniveles. No desplazar encuentros rígidos. Recortar caja de la escalera superior en el desnivel, cerrar cantos. No cubrir tubo, paso de cocina ni el umbral del porche.",patio_frontal:[[7.05,0],[12.35,0],[12.35,1.5],[7.05,1.5]],lateral_derecho:[[12.35,0],[15.85,0],[15.85,9.6],[12.35,9.6]],patio_posterior:[[-1.9,9.6],[14.21,9.6],[14.21,17],[-1.9,17]],retorno_izquierdo:[[-1.9,6.9],[3.7,6.9],[3.7,9.6],[-1.9,9.6]],y_patio:0,terraza_alta:[[14.21,9.6],[15.85,9.6],[15.85,17],[14.21,17]],y_terraza:.85,relieve_max:.06,pesos_actual:{"MAT-042":.4,"MAT-045":.25,"MAT-047":.15,"MAT-044":.1,"MAT-056":.07,"MAT-046":.03},restaurado:"MAT-059",excepciones:"Mantener raíces, árboles, cactus, escaleras, cerramientos, tubos y pavimentos.",franja_lateral_izquierda:[[-1.9,0],[-1.55,0],[-1.55,6.9],[-1.9,6.9]],franja_frontal:[[-1.9,-2],[15.85,-2],[15.85,0],[-1.9,0]],borde_desnivel_terraza:[[14.21,9.6],[15.85,9.6]]},cerramientos:[{estimado:!0,id:"CER-001",desde:[7.05,0],hasta:[15.85,0],alto:2,espesor:.15,material_interior:"MAT-013",material_exterior:"MAT-002",base:"terreno local por tramos",tipo:"cerramiento con coronación escalonada",modulo:2.5},{estimado:!0,id:"CER-002",desde:[-1.85,0],hasta:[-1.85,17],alto:2,espesor:.15,material_interior:"MAT-013",material_exterior:null,base:"terreno local por tramos",tipo:"cerramiento con coronación escalonada",modulo:2.5},{estimado:!0,id:"CER-003",desde:[-1.85,17],hasta:[15.85,17],alto:2,espesor:.15,material_interior:"MAT-013",material_exterior:null,base:"terreno local por tramos",tipo:"cerramiento con coronación escalonada",modulo:2.5},{estimado:!0,id:"CER-004",desde:[14.21,9.6],hasta:[14.21,12.3],alto:.85,espesor:.2,material_interior:"MAT-054",material_exterior:null,base:"Y=0",tipo:"contención",modulo:2.5},{estimado:!0,id:"CER-005",desde:[14.21,13.5],hasta:[14.21,17],alto:.85,espesor:.2,material_interior:"MAT-054",material_exterior:null,base:"Y=0",tipo:"contención",modulo:2.5},{estimado:!0,id:"CER-006",desde:[15.85,0],hasta:[15.85,17],alto:2,espesor:.15,material_interior:"MAT-013",material_exterior:null,base:"terreno local por tramos",tipo:"cerramiento con coronación escalonada",modulo:2.5},{estimado:!0,id:"CER-007",desde:[14.21,9.6],hasta:[15.85,9.6],espesor:.2,alto:.85,base:"Y=0",tipo:"retorno provisional de contención",material_interior:"MAT-054"},{estimado:!0,id:"CER-008",desde:[-1.85,0],hasta:[-1.55,0],espesor:.15,alto:2,base:"terreno local",tipo:"cierre frontal lateral",material_interior:"MAT-013"}],escaleras:[{estimado:!0,id:"ESC-EXT-001",origen_centro_primer_frente_xyz:[2.2,-.8,-1.5],direccion_xz:[0,1],contrahuellas:5,altura:.16,huella:.3,ancho:3.9,y_llegada:0,materiales:["MAT-005","MAT-006","MAT-008"],fotos:["F01-A","F01-B","F01-C"],regla:"Primera contrahuella en origen. Última a (n−1) huellas, seguida por descanso."},{estimado:!0,id:"ESC-IZQ",origen_centro_primer_frente_xyz:[-.65,-1.04,-1.5],direccion_xz:[0,1],contrahuellas:2,altura:.16,huella:.3,ancho:1.8,y_llegada:-.72,materiales:["MAT-005","MAT-006","MAT-008"],fotos:["F01-A","F01-B","F01-C"],regla:"Primera contrahuella en origen. Última a (n−1) huellas, seguida por descanso."},{estimado:!0,id:"ESC-DER",origen_centro_primer_frente_xyz:[5.6,-.64,-1.2],direccion_xz:[0,1],contrahuellas:2,altura:.16,huella:.3,ancho:2.9,y_llegada:-.32,materiales:["MAT-005","MAT-006","MAT-008"],fotos:["F01-A","F01-B","F01-C"],regla:"Primera contrahuella en origen. Última a (n−1) huellas, seguida por descanso."},{estimado:!0,id:"ESC-EXT-002",origen_centro_primer_frente_xyz:[13.05,0,12.9],direccion_xz:[1,0],contrahuellas:5,altura:.17,huella:.29,ancho:1.2,y_llegada:.85,materiales:["MAT-009"],fotos:["IMG-11","IMG-16","IMG-30"],regla:"Primera contrahuella en origen. Última a (n−1) huellas, seguida por descanso."}],plataformas:{estimado:!0,material:"MAT-005",cajas:[[[-1.55,-.87,-.9],[.25,-.72,0]],[[4.15,-.47,-.6],[7.05,-.32,0]],[[.25,-.95,-2],[4.15,-.8,-1.5]],[[.25,-.15,-.3],[4.15,0,0]]],basamento_izquierdo:{estimado:!0,material:"MAT-007",caja:[[-1.55,-.72,-.1],[.25,0,0]]},nota:"Frente central unido al descanso del porche. Laterales bajos junto al basamento. Ajustar terreno en los encuentros con calle."},vegetacion:[{estimado:!0,id:"VEG-001",nombre:"Mamón (Melicoccus bijugatus)",anclaje_xz:[5.2,13.5],base:"terreno",altura:9,diametro:8,materiales:["MAT-048","MAT-049","MAT-050","MAT-051"],detalle:"Tronco irregular de 0.55, ramificar desde 2.20 m, copa asimétrica densa",estados:["actual","restaurado"]},{estimado:!0,id:"VEG-002",nombre:"Cactus, especie sin identificar",anclaje_xz:[4.9,10.18],base:"terreno",altura:2.4,diametro:.65,materiales:["MAT-050","MAT-051"],detalle:"Conservar contorno aproximado",estados:["actual","restaurado"]},{estimado:!0,id:"VEG-003",nombre:"Arbusto frontal",anclaje_xz:[7.85,-.36],base:"terreno",altura:.8,diametro:.85,materiales:["MAT-050","MAT-051"],detalle:"Conservar contorno aproximado",estados:["actual","restaurado"]},{estimado:!0,id:"VEG-004",nombre:"Vegetación sobre contención",anclaje_xz:[14.35,11.4],base:"terreno",altura:.45,diametro:1,materiales:["MAT-050","MAT-051"],detalle:"Conservar contorno aproximado",estados:["actual","restaurado"]},{estimado:!0,id:"VEG-005",nombre:"Maleza frontal",anclaje_xz:[9.4,.75],base:"terreno",altura:.25,diametro:1.5,materiales:["MAT-050","MAT-051"],detalle:"Conservar contorno aproximado",estados:["actual"]},{estimado:!0,id:"VEG-006",nombre:"Vegetación lateral",anclaje_xz:[13.66,5.4],base:"terreno",altura:.5,diametro:.9,materiales:["MAT-050","MAT-051"],detalle:"Conservar contorno aproximado",estados:["actual","restaurado"]},{estimado:!0,id:"VEG-007",nombre:"Tocón",anclaje_xz:[8.15,14.7],base:"terreno",altura:.6,diametro:.52,materiales:["MAT-048"],detalle:"Conservar contorno aproximado",estados:["actual","restaurado"]}],instalaciones:[{estimado:!0,id:"HID-001",nombre:"Tubo posterior",diametro:.05,recorrido_xyz:[[4,.04,9.96],[12.68,.04,9.96]],material:"MAT-038",funcion:null},{estimado:!0,id:"HID-002",nombre:"Tubo lateral",diametro:.05,recorrido_xyz:[[12.68,.04,9.96],[12.68,.04,1.8]],material:"MAT-038",funcion:null},{estimado:!0,id:"HID-003",nombre:"Manguera",diametro:.02,recorrido_xyz:[[5,.03,10.1],[9.7,.03,10.16],[12.73,.03,10.05],[12.8,.03,4]],material:"MAT-057",funcion:null},{estimado:!0,id:"HID-004",nombre:"Codo",diametro:.05,recorrido_xyz:[[12.63,.04,9.96],[12.68,.04,9.96],[12.68,.04,9.91]],material:"MAT-038",funcion:null},{estimado:!0,id:"HID-005",nombre:"Salida de muro",diametro:.02,recorrido_xyz:[[12.35,.44,6.3],[12.49,.44,6.3]],material:"MAT-038",funcion:null}],contexto_opcional:{estimado:!0,tendido_aereo:"Hilos paralelos a la calle, sin reproducción de edificios vecinos",temporales:["andamio","carretilla","cubetas","herramientas","colchón","perfiles y residuos"]}},a0=JSON.parse('[{"id":"N-01","muros":[{"estimado":true,"id":"MEX-01","desde":[0,1.5],"hasta":[0,6.9],"y_base":0,"y_coronacion_extremos":[3.6,3.6],"espesor":0.15,"material":"MAT-002","normal_interior":[1,0],"material_interior":"MAT-018"},{"estimado":true,"id":"MEX-02","desde":[0,6.9],"hasta":[3.7,6.9],"y_base":0,"y_coronacion_extremos":[3.6,3.3],"espesor":0.15,"material":"MAT-002","normal_interior":[0,-1],"material_interior":"MAT-001"},{"estimado":true,"id":"MEX-03","desde":[3.7,6.9],"hasta":[3.7,9.6],"y_base":0,"y_coronacion_extremos":[3.3,3.3],"espesor":0.15,"material":"MAT-053","normal_interior":[1,0],"material_interior":"MAT-018"},{"estimado":true,"id":"MEX-04","desde":[3.7,9.6],"hasta":[6,9.6],"y_base":0,"y_coronacion_extremos":[3.3,3],"espesor":0.15,"material":"MAT-053","normal_interior":[0,-1],"material_interior":"MAT-018"},{"estimado":true,"id":"MEX-05","desde":[6,9.6],"hasta":[9.3,9.6],"y_base":0,"y_coronacion_extremos":[3,3],"espesor":0.15,"material":"MAT-053","normal_interior":[0,-1],"material_interior":"MAT-018"},{"estimado":true,"id":"MEX-06","desde":[9.3,9.6],"hasta":[12.35,9.6],"y_base":0,"y_coronacion_extremos":[3,2.5],"espesor":0.15,"material":"MAT-027","normal_interior":[0,-1],"material_interior":"MAT-018"},{"estimado":true,"id":"MEX-07","desde":[12.35,9.6],"hasta":[12.35,1.5],"y_base":0,"y_coronacion_extremos":[2.5,2.5],"espesor":0.15,"material":"MAT-027","normal_interior":[-1,0],"material_interior":"MAT-018","tramos_acabado_exterior_z":[[1.5,4.85,"MAT-013"],[4.85,9.6,"MAT-027"]]},{"estimado":true,"id":"MEX-08","desde":[12.35,1.5],"hasta":[9.3,1.5],"y_base":0,"y_coronacion_extremos":[2.5,3],"espesor":0.15,"material":"MAT-027","normal_interior":[0,1],"material_interior":"MAT-018"},{"estimado":true,"id":"MEX-09","desde":[9.3,1.5],"hasta":[6,1.5],"y_base":0,"y_coronacion_extremos":[3,3.3],"espesor":0.15,"material":"MAT-002","normal_interior":[0,1],"material_interior":"MAT-018"},{"estimado":true,"id":"MEX-10","desde":[6,1.5],"hasta":[3.7,1.5],"y_base":0,"y_coronacion_extremos":[3.3,3.6],"espesor":0.15,"material":"MAT-002","normal_interior":[0,1],"material_interior":"MAT-018"},{"estimado":true,"id":"MEX-11","desde":[3.7,1.5],"hasta":[0,1.5],"y_base":0,"y_coronacion_extremos":[3.6,3.6],"espesor":0.15,"material":"MAT-002","normal_interior":[0,1],"material_interior":"MAT-018"},{"estimado":true,"id":"MIN-01","desde":[3.7,1.5],"hasta":[3.7,6.9],"y_base":0,"y_coronacion_extremos":[3.6,3.6],"espesor":0.12,"material":"MAT-018","normal_interior":null},{"estimado":true,"id":"MIN-02","desde":[6,1.5],"hasta":[6,5.78],"y_base":0,"y_coronacion_extremos":[3.3,3.3],"espesor":0.12,"material":"MAT-018","normal_interior":null},{"estimado":true,"id":"MIN-03","desde":[3.7,6.9],"hasta":[6,6.9],"y_base":0,"y_coronacion_extremos":[3.6,3.3],"espesor":0.12,"material":"MAT-018","normal_interior":null},{"estimado":true,"id":"MIN-04","desde":[6,6.9],"hasta":[6,9.6],"y_base":0,"y_coronacion_extremos":[3,3],"espesor":0.12,"material":"MAT-018","normal_interior":null},{"estimado":true,"id":"MIN-05","desde":[6,5.78],"hasta":[9.3,5.78],"y_base":0,"y_coronacion_extremos":[3.3,3],"espesor":0.12,"material":"MAT-018","normal_interior":null},{"estimado":true,"id":"MIN-06","desde":[6,6.9],"hasta":[9.3,6.9],"y_base":0,"y_coronacion_extremos":[3.3,3],"espesor":0.12,"material":"MAT-018","normal_interior":null,"nota":"Cerrar la diferencia de altura sobre el lado del baño con un remate junto a la cubierta verde, desde X=6."},{"estimado":true,"id":"MIN-07","desde":[9.3,1.5],"hasta":[9.3,9.6],"y_base":0,"y_coronacion_extremos":[2.9,2.9],"espesor":0.12,"material":"MAT-018","normal_interior":null,"nota":"Abertura superior de luz estimada entre dintel longitudinal y zinc, IMG-20."},{"estimado":true,"id":"MIN-08","desde":[6,5.78],"hasta":[6,6.9],"y_base":0,"y_coronacion_extremos":[3.3,3.3],"espesor":0.12,"material":"MAT-018","normal_interior":null},{"estimado":true,"id":"POR-D","desde":[7.05,0],"hasta":[7.05,1.5],"y_base":0,"y_coronacion_extremos":[2.5,2.5],"espesor":0.1,"material":"MAT-002","normal_interior":null},{"estimado":true,"id":"REJ-C","desde":[0.25,0],"hasta":[4.15,0],"y_base":0,"y_coronacion_extremos":[2.15,2.15],"espesor":0.04,"material":"MAT-003","normal_interior":null,"tipo":"reja fija con portón","patrones":["ORN-001","ORN-002"]}],"aberturas":[{"estimado":true,"id":"P-01","muro":"MEX-11","desde_inicio":1.2,"segmento_xz":[[2.5,1.5],[1.6,1.5]],"ancho":0.9,"alto":2.1,"y_piso_referencia":0,"antepecho":0,"y_inferior":0,"tipo":"abatible hacia sala","material":"MAT-024","fotos":["IMG-05","IMG-01"],"diagonales":true,"zonas":["HAB-01","HAB-02"]},{"estimado":true,"id":"P-02","muro":"MIN-01","desde_inicio":4.4,"segmento_xz":[[3.7,5.9],[3.7,6.8]],"ancho":0.9,"alto":2.1,"y_piso_referencia":0,"antepecho":0,"y_inferior":0,"tipo":"marco sin hoja","material":"MAT-018","fotos":["IMG-27"],"zonas":["HAB-02","HAB-03"]},{"estimado":true,"id":"P-03","muro":"MIN-03","desde_inicio":0.6,"segmento_xz":[[4.3,6.9],[5,6.9]],"ancho":0.7,"alto":2.05,"y_piso_referencia":0.15,"antepecho":0,"y_inferior":0.15,"tipo":"abatible, umbral sobre espacio sin uso","material":"MAT-023","fotos":["IMG-26"],"pomo":"MAT-025","zonas":["HAB-03","HAB-05"]},{"estimado":true,"id":"P-04","muro":"MIN-05","desde_inicio":0.35,"segmento_xz":[[6.35,5.78],[7.15,5.78]],"ancho":0.8,"alto":2.1,"y_piso_referencia":0.15,"antepecho":0,"y_inferior":0.15,"tipo":"abatible hacia cuarto","material":"MAT-029","fotos":["IMG-22","IMG-17"],"marco":"MAT-028","pomo":"MAT-025","zonas":["HAB-04","HAB-07"]},{"estimado":true,"id":"P-05","muro":"MIN-06","desde_inicio":0.35,"segmento_xz":[[6.35,6.9],[7.15,6.9]],"ancho":0.8,"alto":2.1,"y_piso_referencia":0.15,"antepecho":0,"y_inferior":0.15,"tipo":"abatible hacia cuarto","material":"MAT-029","fotos":["IMG-22","IMG-29"],"marco":"MAT-028","pomo":"MAT-025","zonas":["HAB-06","HAB-07"]},{"estimado":true,"id":"P-06","muro":"MIN-07","desde_inicio":4.365,"segmento_xz":[[9.3,5.865],[9.3,6.815]],"ancho":0.95,"alto":2.15,"y_piso_referencia":0.15,"antepecho":0,"y_inferior":0.15,"tipo":"vano libre","material":"MAT-018","fotos":["IMG-19","IMG-21"],"zonas":["HAB-07","HAB-08"]},{"estimado":true,"id":"P-07","muro":"MEX-06","desde_inicio":0.35,"segmento_xz":[[9.65,9.6],[10.55,9.6]],"ancho":0.9,"alto":2.1,"y_piso_referencia":0.15,"antepecho":0,"y_inferior":0.15,"tipo":"reja exterior abatible y hoja metálica independiente","material":"MAT-041","fotos":["IMG-09","IMG-12","IMG-24","IMG-30"],"reja":"MAT-003","hoja":"MAT-058","actual":{"estimado":true,"centro_xyz":[14,1.04,11.6],"normal_xz":[-1,0],"inclinacion_grados":10},"restaurado":{"estimado":true,"reinstalada":true,"material":"MAT-024"},"zonas":["HAB-08"]},{"estimado":true,"id":"P-08","muro":"MIN-08","desde_inicio":0.06,"segmento_xz":[[6,5.84],[6,6.84]],"ancho":1,"alto":2.15,"y_piso_referencia":0.15,"antepecho":0,"y_inferior":0.15,"tipo":"vano sobre escalón ESC-01","material":"MAT-018","fotos":["IMG-22","IMG-27"],"zonas":["HAB-03","HAB-07"]},{"estimado":true,"id":"P-09","muro":"POR-D","desde_inicio":0.38,"segmento_xz":[[7.05,0.38],[7.05,1.23]],"ancho":0.85,"alto":2.1,"y_piso_referencia":0,"antepecho":0,"y_inferior":0,"tipo":"paso al patio frontal","material":"MAT-002","fotos":["IMG-01","IMG-14"],"zonas":["HAB-01"]},{"estimado":true,"id":"P-10","muro":"REJ-C","desde_inicio":1.425,"segmento_xz":[[1.675,0],[2.725,0]],"ancho":1.05,"alto":2.15,"y_piso_referencia":0,"antepecho":0,"y_inferior":0,"tipo":"portón hacia dentro","material":"MAT-003","fotos":["F01-A","F01-B","F01-C","IMG-02"],"angulo_max_grados":90,"zonas":["HAB-01"]},{"estimado":true,"id":"V-01","muro":"MEX-01","desde_inicio":1.95,"segmento_xz":[[0,3.45],[0,4.95]],"ancho":1.5,"alto":1,"y_piso_referencia":0,"antepecho":0.9,"y_inferior":0.9,"tipo":"solo reja","material":"MAT-003","fotos":["IMG-05","IMG-06"],"vidrio":false,"protector":true,"detalle":{},"zonas":["HAB-02"]},{"estimado":true,"id":"V-02","muro":"MEX-10","desde_inicio":0.75,"segmento_xz":[[5.25,1.5],[4.45,1.5]],"ancho":0.8,"alto":1,"y_piso_referencia":0,"antepecho":1,"y_inferior":1,"tipo":"solo reja","material":"MAT-003","fotos":["IMG-01","IMG-07"],"vidrio":false,"protector":true,"detalle":{},"zonas":["HAB-01","HAB-03"]},{"estimado":true,"id":"V-03","muro":"MEX-09","desde_inicio":0.5,"segmento_xz":[[8.8,1.5],[8.4,1.5]],"ancho":0.4,"alto":0.4,"y_piso_referencia":0.15,"antepecho":1.6,"y_inferior":1.75,"tipo":"solo protector","material":"MAT-003","fotos":["IMG-17"],"vidrio":false,"protector":true,"detalle":{},"zonas":["HAB-04"]},{"estimado":true,"id":"V-04","muro":"MEX-09","desde_inicio":1.3,"segmento_xz":[[8,1.5],[7.1,1.5]],"ancho":0.9,"alto":1,"y_piso_referencia":0.15,"antepecho":1,"y_inferior":1.15,"tipo":"solo protector","material":"MAT-003","fotos":["IMG-17"],"vidrio":false,"protector":true,"detalle":{},"zonas":["HAB-04"]},{"estimado":true,"id":"V-05","muro":"MEX-04","desde_inicio":0.9,"segmento_xz":[[4.6,9.6],[5.1,9.6]],"ancho":0.5,"alto":0.4,"y_piso_referencia":0.15,"antepecho":1.7,"y_inferior":1.85,"tipo":"ventana alta probable","material":"MAT-003","fotos":["IMG-09"],"vidrio":null,"protector":true,"detalle":{},"zonas":["HAB-05"]},{"estimado":true,"id":"V-06","muro":"MEX-05","desde_inicio":1.15,"segmento_xz":[[7.15,9.6],[8.15,9.6]],"ancho":1,"alto":1,"y_piso_referencia":0.15,"antepecho":0.95,"y_inferior":1.1,"tipo":"panorámica y protector","material":"MAT-003","fotos":["IMG-09","IMG-28","IMG-29"],"vidrio":true,"protector":true,"detalle":{"patron":"ORN-004","vidrio":"MAT-030","marco_estimado":"MAT-031","mecanismo":null},"zonas":["HAB-06"]},{"estimado":true,"id":"V-07","muro":"MEX-07","desde_inicio":5.7,"segmento_xz":[[12.35,3.9],[12.35,3.3]],"ancho":0.6,"alto":0.55,"y_piso_referencia":0.15,"antepecho":1.15,"y_inferior":1.3,"tipo":"hoja hacia afuera","material":"MAT-003","fotos":["IMG-15","IMG-23"],"vidrio":null,"protector":true,"detalle":{"conjunto":"cocina","marco":"MAT-031"},"zonas":["HAB-08"]},{"estimado":true,"id":"V-08","muro":"MEX-07","desde_inicio":6.3,"segmento_xz":[[12.35,3.3],[12.35,2.7]],"ancho":0.6,"alto":0.55,"y_piso_referencia":0.15,"antepecho":1.15,"y_inferior":1.3,"tipo":"hoja hacia afuera","material":"MAT-003","fotos":["IMG-15","IMG-23"],"vidrio":null,"protector":true,"detalle":{"conjunto":"cocina","marco":"MAT-031"},"zonas":["HAB-08"]}],"pisos":[{"estimado":true,"id":"PIS-01","limites":[[0,0],[7.05,0],[7.05,1.5],[0,1.5]],"y":0,"espesor":0.1,"material":"MAT-004"},{"estimado":true,"id":"PIS-02","limites":[[0,1.5],[3.7,1.5],[3.7,6.9],[0,6.9]],"y":0,"espesor":0.1,"material":"MAT-004"},{"estimado":true,"id":"PIS-03","limites":[[3.7,1.5],[6,1.5],[6,6.9],[3.7,6.9]],"y":0,"espesor":0.1,"material":"MAT-022"},{"estimado":true,"id":"PIS-04","limites":[[6,1.5],[9.3,1.5],[9.3,5.78],[6,5.78]],"y":0.15,"espesor":0.1,"material":"MAT-022"},{"estimado":true,"id":"PIS-05","limites":[[3.7,6.9],[6,6.9],[6,9.6],[3.7,9.6]],"y":0.15,"espesor":0.1,"material":"MAT-022"},{"estimado":true,"id":"PIS-06","limites":[[6,6.9],[9.3,6.9],[9.3,9.6],[6,9.6]],"y":0.15,"espesor":0.1,"material":"MAT-022"},{"estimado":true,"id":"PIS-07","limites":[[6,5.78],[9.3,5.78],[9.3,6.9],[6,6.9]],"y":0.15,"espesor":0.1,"material":"MAT-022"},{"estimado":true,"id":"PIS-08","limites":[[9.3,1.5],[12.35,1.5],[12.35,9.6],[9.3,9.6]],"y":0.15,"espesor":0.1,"material":"MAT-022"},{"estimado":true,"id":"PIS-09","nombre":"Extensión cubierta hasta patio","limites":[[-1.55,0],[0,0],[0,6.9],[-1.55,6.9]],"y":0,"espesor":0.12,"material":"MAT-004"}],"techos":[{"estimado":true,"id":"CUB-001","vertices":[[0,2.67,-0.2],[7.1,2.67,-0.2],[7.1,2.67,1.5],[0,2.67,1.5]],"material":"MAT-002","zonas":["HAB-01"],"fotos":["F01-A","F01-B","F01-C"],"espesor":0.12,"nota":"Volumen de referencia, sistema superior desconocido"},{"estimado":true,"id":"CUB-002","vertices":[[-1.69,2.27,-0.15],[0,2.57,-0.15],[0,2.57,7.05],[-1.69,2.27,7.05]],"material":"MAT-011","zonas":["PIS-09"],"fotos":["IMG-03","IMG-04"],"paso":0.15,"onda_pico_valle":0.035,"espesor":0.006},{"estimado":true,"id":"CUB-003","vertices":[[3.7,3.6,1.5],[6,3.3,1.5],[6,3.3,6.9],[3.7,3.6,6.9]],"material":"MAT-017","zonas":["HAB-03"],"fotos":["IMG-07","IMG-26","IMG-27"],"paso":0.076,"onda_pico_valle":0.018,"espesor":0.0005},{"estimado":true,"id":"CUB-004","vertices":[[9.3,3,1.35],[12.5,2.475,1.35],[12.5,2.475,9.75],[9.3,3,9.75]],"material":"MAT-032","zonas":["HAB-08"],"fotos":["IMG-20","IMG-21","IMG-23","IMG-24","IMG-25"],"entrada_luz":"Separación provisional de 0.10 sobre MIN-07, cerramiento desconocido","paso":0.076,"onda_pico_valle":0.018,"espesor":0.0005},{"estimado":true,"id":"CUB-005","vertices":[[0,3.6,1.5],[3.7,3.6,1.5],[3.7,3.6,7],[0,3.6,7]],"material":"MAT-017","zonas":["HAB-02"],"fotos":["IMG-05","IMG-06"],"nota":"Cubierta oculta, plano auxiliar","paso":0.076,"onda_pico_valle":0.018,"espesor":0.0005},{"estimado":true,"id":"CUB-006","vertices":[[6,3.3,1.35],[9.3,3,1.35],[9.3,3,9.75],[6,3.3,9.75]],"material":"MAT-017","zonas":["HAB-04","HAB-07","HAB-06"],"fotos":["IMG-17","IMG-22","IMG-28"],"nota":"Continuidad sobre secundario estimada","paso":0.076,"onda_pico_valle":0.018,"espesor":0.0005},{"estimado":true,"id":"CUB-007","vertices":[[3.7,3.3,6.9],[6,3,6.9],[6,3,9.75],[3.7,3.3,9.75]],"material":"MAT-017","zonas":["HAB-05"],"fotos":["IMG-09"],"nota":"Forma y material de baño estimados","paso":0.076,"onda_pico_valle":0.018,"espesor":0.0005}],"cielos_rasos":[{"estimado":true,"id":"CR-01","zona":"HAB-01","y":2.5,"material":"MAT-010","modulo_xz":[0.25,1.5],"espesor":0.015,"perfil":null,"ancho_perfil":0.024,"indice":"Desde mínimos X,Z comenzando en cero. Recortar módulos de borde a caras interiores.","huecos_actuales":[],"inclinado_actual":null},{"estimado":true,"id":"CR-02","zona":"HAB-02","y":2.6,"material":"MAT-020","modulo_xz":[0.6,1.2],"espesor":0.015,"perfil":"MAT-021","ancho_perfil":0.024,"indice":"Desde mínimos X,Z comenzando en cero. Recortar módulos de borde a caras interiores.","huecos_actuales":[[0,0],[1,0],[0,1]],"inclinado_actual":null},{"estimado":true,"id":"CR-04","zona":"HAB-04","y":2.75,"material":"MAT-020","modulo_xz":[0.6,1.2],"espesor":0.015,"perfil":"MAT-021","ancho_perfil":0.024,"indice":"Desde mínimos X,Z comenzando en cero. Recortar módulos de borde a caras interiores.","huecos_actuales":[[0,1],[4,0],[4,1],[5,1]],"inclinado_actual":[4,2]},{"estimado":true,"id":"CR-06","zona":"HAB-06","y":2.75,"material":"MAT-020","modulo_xz":[0.6,1.2],"espesor":0.015,"perfil":"MAT-021","ancho_perfil":0.024,"indice":"Desde mínimos X,Z comenzando en cero. Recortar módulos de borde a caras interiores.","huecos_actuales":[],"inclinado_actual":null}],"elementos_estructurales":[{"estimado":true,"id":"COL-001","eje_xyz":[[0.125,0,0.125],[0.125,2.5,0.125]],"seccion":[0.25,0.25],"material":"MAT-001"},{"estimado":true,"id":"COL-002","eje_xyz":[[4.3,0,0.125],[4.3,2.5,0.125]],"seccion":[0.3,0.25],"material":"MAT-001"},{"estimado":true,"id":"COL-003","eje_xyz":[[6.925,0,0.125],[6.925,2.5,0.125]],"seccion":[0.25,0.25],"material":"MAT-001"},{"estimado":true,"id":"VIG-001","eje_xyz":[[0,2.36,0.125],[7.05,2.36,0.125]],"seccion":[0.25,0.28],"material":"MAT-001"},{"estimado":true,"id":"VIG-002","eje_xyz":[[0.125,2.375,0.25],[0.125,2.375,1.5]],"seccion":[0.2,0.25],"material":"MAT-001"},{"estimado":true,"id":"VIG-003","eje_xyz":[[4.3,2.375,0.25],[4.3,2.375,1.5]],"seccion":[0.2,0.25],"material":"MAT-001"},{"estimado":true,"id":"POSTE-1","eje_xyz":[[-1.5,0,0.05],[-1.5,2.3,0.05]],"seccion":[0.065,0.065],"material":"MAT-012"},{"estimado":true,"id":"POSTE-2","eje_xyz":[[-1.5,0,2.3],[-1.5,2.3,2.3]],"seccion":[0.065,0.065],"material":"MAT-012"},{"estimado":true,"id":"POSTE-3","eje_xyz":[[-1.5,0,4.6],[-1.5,2.3,4.6]],"seccion":[0.065,0.065],"material":"MAT-012"},{"estimado":true,"id":"POSTE-4","eje_xyz":[[-1.5,0,6.85],[-1.5,2.3,6.85]],"seccion":[0.065,0.065],"material":"MAT-012"},{"estimado":true,"id":"PERFIL-1","eje_xyz":[[9.55,2.919,1.5],[9.55,2.919,9.6]],"seccion":[0.05,0.08],"material":"MAT-033"},{"estimado":true,"id":"PERFIL-2","eje_xyz":[[10.85,2.706,1.5],[10.85,2.706,9.6]],"seccion":[0.05,0.08],"material":"MAT-033"},{"estimado":true,"id":"PERFIL-3","eje_xyz":[[12.15,2.492,1.5],[12.15,2.492,9.6]],"seccion":[0.05,0.08],"material":"MAT-033"},{"estimado":true,"id":"ARQ-001","eje_xyz":[[6.06,0.15,8.12],[6.61,0.15,8.12]],"seccion":[0.12,2.6],"material":"MAT-018","nota":"Tabique residual de clóset. Eje de base, extruir hacia arriba, sin puertas ni estantes.","solo":"actual","fotos":["IMG-29"]},{"estimado":true,"id":"ESC-01","frente_xz":[[6,5.84],[6,6.84]],"desde_y":0,"hasta_y":0.15,"sentido":"+X","material":"MAT-022","regla":"Remate de piso elevado en P-08. Sin peldaño adicional."},{"estimado":true,"id":"REM-01","eje_xyz":[[6,3,6.96],[6,3,9.6]],"seccion":[0.12,0.3],"material":"MAT-018","nota":"Eje inferior. Cerrar hasta CUB-006 en el encuentro de faldones."},{"estimado":true,"id":"REM-02","vertices":[[3.7,3.3,6.9],[6,3,6.9],[6,3.3,6.9],[3.7,3.6,6.9]],"material":"MAT-018","nota":"Pañete sobre el desnivel de cubiertas. Parte de MIN-03, no duplicar caras."}],"herreria":{"estimado":true,"material":"MAT-003","marco":0.04,"barrote":0.018,"separacion_ejes":0.15,"diametro_ornamento":0.01,"patrones":[{"estimado":true,"id":"ORN-001","forma":"Volutas inferiores enfrentadas","paso":0.3,"centro_y_rel":0.35,"alto":0.18},{"estimado":true,"id":"ORN-002","forma":"Rombo con extremos enrollados","paso":1.2,"ancho":0.3,"alto":0.65,"centro_y_rel":1.1},{"estimado":true,"id":"ORN-003","forma":"Remate trapezoidal bajo cubierta lateral, barrotes ajustados a pendiente"},{"estimado":true,"id":"ORN-004","forma":"Cuatro cuadrantes con radios diagonales convergentes en cada centro","reticula":[2,2],"diametro":0.01}],"paños":[{"estimado":true,"id":"frontal derecho","desde":[4.45,0],"hasta":[6.8,0],"alturas":[2.15,2.15],"ornamentos":[1,2]},{"estimado":true,"id":"extensión","desde":[-1.55,0],"hasta":[0,0],"alturas":[2.22,2.48],"ornamentos":[1,3]},{"estimado":true,"id":"lateral","desde":[-1.55,0],"hasta":[-1.55,2.3],"alturas":[2.22,2.22],"ornamentos":[]}],"nota":"Frontal central en REJ-C. Marco compartido en V-07 y V-08."},"cocina":{"estimado":true,"fotos":["IMG-15","IMG-20","IMG-21","IMG-23","IMG-24","IMG-25"],"meson":{"estimado":true,"id":"MOB-001","material":"MAT-034","armado":"Cabillas interiores ocultas, cuantía desconocida","encimera_union":[[[11.6,0.985,1.65],[12.2,1.05,5.05]],[[9.9,0.985,1.65],[11.6,1.05,2.25]]],"divisiones_z":[2.25,3.25,4.35,5.01],"divisiones_x":[9.94,10.75,11.56],"espesor":0.08,"alto":0.835,"base_y":0.15,"gabinetes":"abiertos","salpicadero":{"estimado":true,"material":"MAT-035","alto":0.65,"espesor":0.015,"criterio":"Seguir ambos muros, recortar ventanas"},"hueco_libre_xz":[[11.68,4.45],[12.12,4.45],[12.12,4.92],[11.68,4.92]]},"lavaplatos":{"estimado":true,"id":"SAN-001","centro":[11.9,1.05,3.6],"tamano_xz":[0.5,1],"cubeta_xyz":[0.4,0.18,0.45],"material":"MAT-036","recortar_encimera":true,"grifo":{"estimado":true,"material":"MAT-037","altura":0.32},"sifon":"MAT-038"},"conducto":{"estimado":true,"id":"INS-001","funcion":"Antigua campana extractora","material":"MAT-039","diametro":0.15,"recorrido":[[12.2,2.33,4.85],[11.98,2.33,4.85],[11.98,2.14,4.85]],"codo_grados":90},"nevera":{"estimado":true,"id":"MOB-002","grupo":"electrodomesticos","caja":[[9.38,0.15,2.32],[10.06,1.8,2.97]],"material":"MAT-040","puertas":2,"frente":"+X"}},"luces":[{"estimado":true,"id":"LUZ-001","posicion":[2.2,2.48,0.79],"tipo":"plafón","material":"MAT-016","normal":[0,-1,0],"diametro":0.18,"flujo_lm":900,"kelvin":6000,"encendida_inicial":true,"identificacion_dudosa":false},{"estimado":true,"id":"LUZ-002","posicion":[5.58,2.48,0.79],"tipo":"plafón","material":"MAT-016","normal":[0,-1,0],"diametro":0.18,"flujo_lm":900,"kelvin":6000,"encendida_inicial":true,"identificacion_dudosa":false},{"estimado":true,"id":"LUZ-003","posicion":[0.125,2,-0.03],"tipo":"aplique","material":"MAT-016","normal":[0,0,-1],"diametro":0.18,"flujo_lm":400,"kelvin":4000,"encendida_inicial":false,"identificacion_dudosa":true},{"estimado":true,"id":"LUZ-004","posicion":[4.3,2,-0.03],"tipo":"aplique","material":"MAT-016","normal":[0,0,-1],"diametro":0.18,"flujo_lm":400,"kelvin":4000,"encendida_inicial":false,"identificacion_dudosa":true},{"estimado":true,"id":"LUZ-005","posicion":[1.85,2.58,4.2],"tipo":"plafón","material":"MAT-016","normal":[0,-1,0],"diametro":0.18,"flujo_lm":1000,"kelvin":6000,"encendida_inicial":false,"identificacion_dudosa":false},{"estimado":true,"id":"LUZ-006","posicion":[7.65,2.73,3.64],"tipo":"plafón","material":"MAT-016","normal":[0,-1,0],"diametro":0.18,"flujo_lm":1000,"kelvin":6000,"encendida_inicial":false,"identificacion_dudosa":false},{"estimado":true,"id":"LUZ-007","posicion":[7.65,2.73,8.25],"tipo":"plafón","material":"MAT-016","normal":[0,-1,0],"diametro":0.18,"flujo_lm":900,"kelvin":6000,"encendida_inicial":false,"identificacion_dudosa":false},{"estimado":true,"id":"LUZ-008","posicion":[12.17,2.13,7.8],"tipo":"aplique","material":"MAT-016","normal":[-1,0,0],"diametro":0.18,"flujo_lm":null,"kelvin":null,"encendida_inicial":false,"identificacion_dudosa":true},{"estimado":true,"id":"LUZ-009","posicion":[12.17,2.13,3.99],"tipo":"aplique","material":"MAT-016","normal":[-1,0,0],"diametro":0.18,"flujo_lm":null,"kelvin":null,"encendida_inicial":false,"identificacion_dudosa":true},{"estimado":true,"id":"LUZ-010","posicion":[12.39,2.26,6.25],"tipo":"reflector exterior","material":"MAT-016","normal":[1,0,0],"diametro":null,"flujo_lm":1200,"kelvin":6000,"encendida_inicial":true,"identificacion_dudosa":false}],"electricidad":[{"estimado":true,"id":"ELE-001","detalle":"Cable de sala","posicion":[0.17,1.2,6.3]},{"estimado":true,"id":"ELE-002","detalle":"Punto cerca del acceso","posicion":[3.62,1.3,2]},{"estimado":true,"id":"ELE-003","detalle":"Cable sobre cielo raso","posicion":[1.4,2.7,1.8]},{"estimado":true,"id":"ELE-004","detalle":"Cable suspendido","posicion":[4.1,3,4]},{"estimado":true,"id":"ELE-005","detalle":"Cable junto a baño","posicion":[5.92,1.3,6.3]},{"estimado":true,"id":"ELE-006","detalle":"Interruptor principal","posicion":[6.27,1.35,5.71]},{"estimado":true,"id":"ELE-007","detalle":"Toma principal","posicion":[9.23,0.6,3.5]},{"estimado":true,"id":"ELE-008","detalle":"Toma cerca de ventana","posicion":[8.9,0.6,1.66]},{"estimado":true,"id":"ELE-009","detalle":"Cable superficial","posicion":[9.22,0.3,4]},{"estimado":true,"id":"ELE-010","detalle":"Punto alto secundario","posicion":[6.07,2.67,7.2]},{"estimado":true,"id":"ELE-011","detalle":"Interruptor de cocina","posicion":[9.37,1.37,5.6]},{"estimado":true,"id":"ELE-012","detalle":"Toma salpicadero","posicion":[10.8,1.43,1.67]},{"estimado":true,"id":"ELE-013","detalle":"Toma lavaplatos","posicion":[12.17,1.41,2.65]},{"estimado":true,"id":"ELE-014","detalle":"Punto nevera","posicion":[9.38,1.45,2.5]},{"estimado":true,"id":"ELE-015","detalle":"Interruptor salida","posicion":[10.8,1.32,9.44]},{"estimado":true,"id":"ELE-016","detalle":"Punto superior","posicion":[12.17,2.14,5.9]}],"material_cable":"MAT-026","luz_natural":{"estimado":true,"norte":null,"solar":"Iluminación diurna configurable, sombras de rejas, copa y aleros. Sin orientación solar medida."},"reglas_acabado":{"estimado":true,"actual":"Desgaste fotográfico por manchas localizadas, mortero y oxidación. Preservar sombras de barrotes. Sin vidrio en V-01 a V-04.","restaurado":"Resanar y repintar sin cambiar tonos. Retirar ARQ-001. Mantener rejas y tuberías. Reponer anime solo donde existe cielo raso.","ventana_desconocida":"Omitir superficies de vidrio cuando falte confirmación. No borrar los marcos ni la protección."}}]'),o0=[{estimado:!0,id:"HAB-01",nombre:"Porche",limites:[[0,0],[7.05,0],[7.05,1.5],[0,1.5]],piso:"PIS-01",y:0,camara:"CAM-016",iluminacion:["LUZ-001","LUZ-002","LUZ-003","LUZ-004"],acabados:{piso:"MAT-004",pared:"MAT-002",cielo_raso:"MAT-010"},fotos:["F01-A","F01-B","F01-C","IMG-01","IMG-02"],aberturas:["P-01","P-09","P-10","V-02"],otras_camaras:[],area_nominal_m2:10.575,muros:["MEX-09","MEX-10","MEX-11","POR-D","REJ-C"],luz_natural:"rejas y patio"},{estimado:!0,id:"HAB-02",nombre:"Sala",limites:[[0,1.5],[3.7,1.5],[3.7,6.9],[0,6.9]],piso:"PIS-02",y:0,camara:"CAM-001",iluminacion:["LUZ-005"],acabados:{piso:"MAT-004",pared:"MAT-018",cielo_raso:"MAT-020"},fotos:["IMG-05","IMG-06","IMG-27"],otras_camaras:["CAM-002","CAM-003"],aberturas:["P-01","P-02","V-01"],area_nominal_m2:19.98,muros:["MEX-01","MEX-02","MEX-11","MIN-01"],luz_natural:"V-01 y P-01"},{estimado:!0,id:"HAB-03",nombre:"Espacio sin uso",limites:[[3.7,1.5],[6,1.5],[6,6.9],[3.7,6.9]],piso:"PIS-03",y:0,camara:"CAM-004",iluminacion:[],acabados:{piso:"MAT-022",pared:"MAT-018",cielo_raso:null},fotos:["IMG-07","IMG-26","IMG-27"],otras_camaras:["CAM-005"],aberturas:["P-02","P-03","P-08","V-02"],area_nominal_m2:12.42,muros:["MEX-10","MIN-01","MIN-02","MIN-03","MIN-08"],luz_natural:"V-02 y vanos"},{estimado:!0,id:"HAB-04",nombre:"Cuarto principal",limites:[[6,1.5],[9.3,1.5],[9.3,5.78],[6,5.78]],piso:"PIS-04",y:.15,camara:"CAM-006",iluminacion:["LUZ-006"],acabados:{piso:"MAT-022",pared:"MAT-018",cielo_raso:"MAT-020"},fotos:["IMG-17","IMG-18"],otras_camaras:["CAM-007"],aberturas:["P-04","V-03","V-04"],area_nominal_m2:14.124,muros:["MEX-09","MIN-02","MIN-05","MIN-07"],luz_natural:"V-03 y V-04"},{estimado:!0,id:"HAB-05",nombre:"Baño",limites:[[3.7,6.9],[6,6.9],[6,9.6],[3.7,9.6]],piso:"PIS-05",y:.15,camara:"CAM-017",iluminacion:[],acabados:{piso:"MAT-022",pared:"MAT-018",cielo_raso:null},fotos:["IMG-09","IMG-26"],interior_documentado:!1,criterio:"Solo envolvente provisional. Sin asignar sanitarios, luminarias, revestimientos ni cielo raso.",aberturas:["P-03","V-05"],otras_camaras:[],area_nominal_m2:6.21,muros:["MEX-03","MEX-04","MIN-03","MIN-04"],luz_natural:"V-05 provisional"},{estimado:!0,id:"HAB-06",nombre:"Cuarto secundario",limites:[[6,6.9],[9.3,6.9],[9.3,9.6],[6,9.6]],piso:"PIS-06",y:.15,camara:"CAM-008",iluminacion:["LUZ-007"],acabados:{piso:"MAT-022",pared:"MAT-018",cielo_raso:"MAT-020"},fotos:["IMG-09","IMG-28","IMG-29"],otras_camaras:["CAM-009"],aberturas:["P-05","V-06"],area_nominal_m2:8.91,muros:["MEX-05","MIN-04","MIN-06","MIN-07"],luz_natural:"V-06"},{estimado:!0,id:"HAB-07",nombre:"Pasillo",limites:[[6,5.78],[9.3,5.78],[9.3,6.9],[6,6.9]],piso:"PIS-07",y:.15,camara:"CAM-010",iluminacion:[],acabados:{piso:"MAT-022",pared:"MAT-018",cielo_raso:null},fotos:["IMG-19","IMG-22","IMG-27"],otras_camaras:["CAM-011"],aberturas:["P-04","P-05","P-06","P-08"],area_nominal_m2:3.696,muros:["MIN-05","MIN-06","MIN-07","MIN-08"],luz_natural:"luz indirecta por vanos"},{estimado:!0,id:"HAB-08",nombre:"Cocina",limites:[[9.3,1.5],[12.35,1.5],[12.35,9.6],[9.3,9.6]],piso:"PIS-08",y:.15,camara:"CAM-012",iluminacion:["LUZ-008","LUZ-009"],acabados:{piso:"MAT-022",pared:"MAT-018",cielo_raso:null},fotos:["IMG-15","IMG-20","IMG-21","IMG-23","IMG-24","IMG-25","IMG-30"],otras_camaras:["CAM-013","CAM-014","CAM-015"],aberturas:["P-06","P-07","V-07","V-08"],area_nominal_m2:24.705,muros:["MEX-06","MEX-07","MEX-08","MIN-07"],luz_natural:"V-07, V-08, P-07 y franja alta"}],l0={"MAT-001":{estimado:!0,nombre:"Pintura verde",color_hex:"#B5BD54",rugosidad:.82,metalicidad:0,textura_procedural:"Pañete mate, grano 1.5 mm, tono ±4 %"},"MAT-002":{estimado:!0,nombre:"Pañete blanco exterior",color_hex:"#E9E9E3",rugosidad:.88,metalicidad:0,textura_procedural:"Grano fino, manchas bajas"},"MAT-003":{estimado:!0,nombre:"Hierro pintado blanco",color_hex:"#EAECE9",rugosidad:.45,metalicidad:0,textura_procedural:"Esmalte, desgaste revela acero y óxido"},"MAT-004":{estimado:!0,nombre:"Cemento pintado rojo",color_hex:"#804E46",rugosidad:.62,metalicidad:0,textura_procedural:"Máscara de desgaste sobre MAT-022, manchas de 0.8 m, fisuras de 1 a 3 mm"},"MAT-005":{estimado:!0,nombre:"Baldosa roja",color_hex:"#A34B3B",rugosidad:.68,metalicidad:0,textura_procedural:"Piezas de 0.30 m, junta de 8 mm y bisel de 2 mm"},"MAT-006":{estimado:!0,nombre:"Contrahuella roja",color_hex:"#812F26",rugosidad:.65,metalicidad:0,textura_procedural:"Juntas alineadas a huellas"},"MAT-007":{estimado:!0,nombre:"Revestimiento ladrillo",color_hex:"#94452F",rugosidad:.89,metalicidad:0,textura_procedural:"Hiladas alternas, mortero gris"},"MAT-008":{estimado:!0,nombre:"Mortero",color_hex:"#9A9184",rugosidad:.96,metalicidad:0,textura_procedural:"Árido fino y juntas hundidas"},"MAT-009":{estimado:!0,nombre:"Concreto exterior",color_hex:"#A49F94",rugosidad:.94,metalicidad:0,textura_procedural:"Poros y árido descubierto"},"MAT-010":{estimado:!0,nombre:"Cielo raso lineal",color_hex:"#E3E1D8",rugosidad:.71,metalicidad:0,textura_procedural:"Estrías y juntas paralelas"},"MAT-011":{estimado:!0,nombre:"Lámina antigua clara",color_hex:"#C2BBAE",rugosidad:.87,metalicidad:0,textura_procedural:"Ondas físicas y pátina, composición desconocida"},"MAT-012":{estimado:!0,nombre:"Perfil gris",color_hex:"#90918B",rugosidad:.53,metalicidad:.75,textura_procedural:"Metal satinado irregular"},"MAT-013":{estimado:!0,nombre:"Bloque gris",color_hex:"#777976",rugosidad:.96,metalicidad:0,textura_procedural:"Hiladas trabadas de 0.40 × 0.20 m, juntas de 0.01 m"},"MAT-014":{estimado:!0,nombre:"Óxido",color_hex:"#81432C",rugosidad:.94,metalicidad:0,textura_procedural:"Picaduras en bordes y uniones"},"MAT-015":{estimado:!0,nombre:"Acero",color_hex:"#777A7C",rugosidad:.42,metalicidad:1,textura_procedural:"Rayas finas"},"MAT-016":{estimado:!0,nombre:"Difusor",color_hex:"#F4F5EF",rugosidad:.35,metalicidad:0,textura_procedural:"Opalino, emisión según luz"},"MAT-017":{estimado:!0,nombre:"Zinc verde",color_hex:"#176649",rugosidad:.48,metalicidad:0,textura_procedural:"Ondulado opaco, reverso #155541, pintura sobre metal"},"MAT-018":{estimado:!0,nombre:"Pañete interior",color_hex:"#E5E3DA",rugosidad:.86,metalicidad:0,textura_procedural:"Ondulación leve y mate"},"MAT-019":{estimado:!0,nombre:"Verde interior",color_hex:"#B5BD54",rugosidad:.82,metalicidad:0,textura_procedural:"Referencia única a MAT-001",alias_de:"MAT-001"},"MAT-020":{estimado:!0,nombre:"Anime EPS",color_hex:"#E8E5DB",rugosidad:.94,metalicidad:0,textura_procedural:"Rombos y cuadrados concéntricos con ondas de 2 mm y microgránulos"},"MAT-021":{estimado:!0,nombre:"Retícula",color_hex:"#A8A69D",rugosidad:.48,metalicidad:.7,textura_procedural:"Metal gris satinado"},"MAT-022":{estimado:!0,nombre:"Cemento liso",color_hex:"#918E85",rugosidad:.88,metalicidad:0,textura_procedural:"Nubes de 0.65 m, grano fino y marcas de alisado"},"MAT-023":{estimado:!0,nombre:"Madera barnizada",color_hex:"#A56537",rugosidad:.38,metalicidad:0,textura_procedural:"Veta vertical miel y marrón"},"MAT-024":{estimado:!0,nombre:"Puerta blanca",color_hex:"#E1E1D9",rugosidad:.51,metalicidad:0,textura_procedural:"Esmalte y diagonales en relieve"},"MAT-025":{estimado:!0,nombre:"Pomo",color_hex:"#AAA497",rugosidad:.3,metalicidad:.95,textura_procedural:"Metal pulido con microrrayas"},"MAT-026":{estimado:!0,nombre:"Aislante negro",color_hex:"#252525",rugosidad:.65,metalicidad:0,textura_procedural:"Caucho liso"},"MAT-027":{estimado:!0,nombre:"Mortero visto",color_hex:"#807C73",rugosidad:.95,metalicidad:0,textura_procedural:"Paños irregulares y porosos"},"MAT-028":{estimado:!0,nombre:"Marco madera",color_hex:"#A75F35",rugosidad:.45,metalicidad:0,textura_procedural:"Veta longitudinal por jamba y dintel"},"MAT-029":{estimado:!0,nombre:"Puerta interior",color_hex:"#98552F",rugosidad:.42,metalicidad:0,textura_procedural:"Veta vertical satinada"},"MAT-030":{estimado:!0,nombre:"Vidrio",color_hex:"#F2FAF8",rugosidad:.05,metalicidad:0,textura_procedural:"Transparente con leve tinte",transmision:.98,ior:1.52,espesor:.004},"MAT-031":{estimado:!0,nombre:"Marco panorámico",color_hex:"#B7B9B8",rugosidad:.3,metalicidad:.9,textura_procedural:"Aluminio satinado supuesto"},"MAT-032":{estimado:!0,nombre:"Zinc gris",color_hex:"#A6A69D",rugosidad:.67,metalicidad:.85,textura_procedural:"Ondas físicas opacas con envejecimiento"},"MAT-033":{estimado:!0,nombre:"Perfil blanco",color_hex:"#DEDCD2",rugosidad:.52,metalicidad:0,textura_procedural:"Pintura semimate y uniones"},"MAT-034":{estimado:!0,nombre:"Mesón armado",color_hex:"#85847C",rugosidad:.79,metalicidad:0,textura_procedural:"Cemento alisado y cantos porosos"},"MAT-035":{estimado:!0,nombre:"Salpicadero",color_hex:"#72736E",rugosidad:.9,metalicidad:0,textura_procedural:"Gris irregular de llana"},"MAT-036":{estimado:!0,nombre:"Lavaplatos",color_hex:"#BABFBD",rugosidad:.28,metalicidad:1,textura_procedural:"Acero cepillado lineal"},"MAT-037":{estimado:!0,nombre:"Grifería",color_hex:"#CBD0CE",rugosidad:.16,metalicidad:1,textura_procedural:"Cromo pulido"},"MAT-038":{estimado:!0,nombre:"Tubería blanca",color_hex:"#DBDCD5",rugosidad:.48,metalicidad:0,textura_procedural:"Superficie lisa, uniones anulares"},"MAT-039":{estimado:!0,nombre:"Conducto",color_hex:"#747675",rugosidad:.55,metalicidad:.85,textura_procedural:"Anillos corrugados"},"MAT-040":{estimado:!0,nombre:"Nevera",color_hex:"#E1E2DC",rugosidad:.29,metalicidad:0,textura_procedural:"Esmalte brillante"},"MAT-041":{estimado:!0,nombre:"Marco posterior",color_hex:"#214C3F",rugosidad:.57,metalicidad:0,textura_procedural:"Pintura verde oscura"},"MAT-042":{estimado:!0,nombre:"Tierra compactada",color_hex:"#81634B",rugosidad:.98,metalicidad:0,textura_procedural:"Grano y manchas secas"},"MAT-043":{estimado:!0,nombre:"Tierra rojiza",color_hex:"#955A3D",rugosidad:.97,metalicidad:0,textura_procedural:"Taludes terrosos"},"MAT-044":{estimado:!0,nombre:"Tierra oscura",color_hex:"#504337",rugosidad:.91,metalicidad:0,textura_procedural:"Parches bajo copa"},"MAT-045":{estimado:!0,nombre:"Pasto irregular",color_hex:"#627D37",rugosidad:.92,metalicidad:0,textura_procedural:"Mechones dispersos"},"MAT-046":{estimado:!0,nombre:"Hierba seca",color_hex:"#AC915E",rugosidad:.94,metalicidad:0,textura_procedural:"Fibras ocres"},"MAT-047":{estimado:!0,nombre:"Hojarasca",color_hex:"#69513A",rugosidad:.96,metalicidad:0,textura_procedural:"Hojas de 4 a 20 cm"},"MAT-048":{estimado:!0,nombre:"Corteza",color_hex:"#625342",rugosidad:.96,metalicidad:0,textura_procedural:"Surcos verticales"},"MAT-049":{estimado:!0,nombre:"Follaje oscuro",color_hex:"#254625",rugosidad:.82,metalicidad:0,textura_procedural:"Hojas interiores nervadas"},"MAT-050":{estimado:!0,nombre:"Follaje medio",color_hex:"#487331",rugosidad:.79,metalicidad:0,textura_procedural:"Hojas asimétricas"},"MAT-051":{estimado:!0,nombre:"Follaje claro",color_hex:"#779642",rugosidad:.76,metalicidad:0,textura_procedural:"Brotes y bordes iluminados"},"MAT-052":{estimado:!0,nombre:"Mampostería antigua",color_hex:"#887561",rugosidad:.96,metalicidad:0,textura_procedural:"Manchas ocres por hilada"},"MAT-053":{estimado:!0,nombre:"Pañete posterior",color_hex:"#B1A28B",rugosidad:.94,metalicidad:0,textura_procedural:"Relieve rugoso beige"},"MAT-054":{estimado:!0,nombre:"Concreto envejecido",color_hex:"#756A56",rugosidad:.93,metalicidad:0,textura_procedural:"Manchas inferiores difusas"},"MAT-055":{estimado:!0,nombre:"Calle",color_hex:"#77746B",rugosidad:.95,metalicidad:0,textura_procedural:"Pavimento con agregado visto"},"MAT-056":{estimado:!0,nombre:"Grava",color_hex:"#998B77",rugosidad:.96,metalicidad:0,textura_procedural:"Cantos angulosos de 1 a 12 cm"},"MAT-057":{estimado:!0,nombre:"Manguera",color_hex:"#376458",rugosidad:.6,metalicidad:0,textura_procedural:"Verde flexible liso"},"MAT-058":{estimado:!0,nombre:"Puerta metálica",color_hex:"#B99B8D",rugosidad:.81,metalicidad:0,textura_procedural:"Pintura gastada sobre metal con diagonales"},"MAT-059":{estimado:!0,nombre:"Césped uniforme",color_hex:"#52843B",rugosidad:.89,metalicidad:0,textura_procedural:"Altura 0.05 m, variación tonal ±8 %"}},c0=[{estimado:!0,id:"CAM-001",posicion:[2.8,1.6,6.2],objetivo:[1.7,1.3,1.5],fov_vertical_grados:62},{estimado:!0,id:"CAM-002",posicion:[3.2,1.6,4.2],objetivo:[0,1.4,4.2],fov_vertical_grados:62},{estimado:!0,id:"CAM-003",posicion:[.55,1.6,2.05],objetivo:[3.1,1.35,6.2],fov_vertical_grados:62},{estimado:!0,id:"CAM-004",posicion:[4.85,1.6,6.3],objetivo:[4.85,1.4,1.5],fov_vertical_grados:62},{estimado:!0,id:"CAM-005",posicion:[4.85,1.6,2.1],objetivo:[4.85,1.2,6.9],fov_vertical_grados:62},{estimado:!0,id:"CAM-006",posicion:[6.75,1.75,5.4],objetivo:[7.65,1.4,1.5],fov_vertical_grados:62},{estimado:!0,id:"CAM-007",posicion:[8.8,1.75,2],objetivo:[6.75,1.4,5.78],fov_vertical_grados:62},{estimado:!0,id:"CAM-008",posicion:[6.75,1.75,7.2],objetivo:[7.65,1.4,9.6],fov_vertical_grados:62},{estimado:!0,id:"CAM-009",posicion:[8.85,1.75,9.1],objetivo:[6.35,1.4,7.6],fov_vertical_grados:62},{estimado:!0,id:"CAM-010",posicion:[9,1.75,6.34],objetivo:[3.7,1.45,6.34],fov_vertical_grados:62},{estimado:!0,id:"CAM-011",posicion:[6.2,1.75,6.34],objetivo:[10.8,1.45,6.34],fov_vertical_grados:62},{estimado:!0,id:"CAM-012",posicion:[10.2,1.75,9.2],objetivo:[10.9,1.4,2],fov_vertical_grados:62},{estimado:!0,id:"CAM-013",posicion:[10.6,1.75,2.8],objetivo:[10.1,1.4,9.6],fov_vertical_grados:62},{estimado:!0,id:"CAM-014",posicion:[10.1,1.75,3.5],objetivo:[12.1,1.2,3.5],fov_vertical_grados:62},{estimado:!0,id:"CAM-015",posicion:[11.8,1.75,6.34],objetivo:[5,1.4,6.34],fov_vertical_grados:62},{estimado:!0,id:"CAM-016",posicion:[.45,1.6,.72],objetivo:[6,.95,.7],fov_vertical_grados:62},{estimado:!0,id:"CAM-017",posicion:[4.85,1.75,7.32],objetivo:[4.85,1.4,9.6],fov_vertical_grados:62},{estimado:!0,id:"CAM-018",posicion:[3.3,.75,-5],objetivo:[3.3,1.1,.5],fov_vertical_grados:62},{estimado:!0,id:"CAM-019",posicion:[8,1.65,15],objetivo:[8,1.3,9.6],fov_vertical_grados:62},{estimado:!0,id:"CAM-020",posicion:[11.7,1.7,.75],objetivo:[7,1.35,.8],fov_vertical_grados:62},{estimado:!0,id:"CAM-021",posicion:[-1,1.6,.55],objetivo:[-1,1.2,7],fov_vertical_grados:62},{estimado:!0,id:"CAM-022",posicion:[10.1,1.75,10],objetivo:[6,1.5,14],fov_vertical_grados:62}],d0=["Verificar ancho total, extensión y ubicación de linderos antes de usar como levantamiento métrico.","Revisar cota 8.10, espesores, alturas, caídas, escalones y geometría de cubierta oculta.","Baño sin fotos interiores. Ventana alta probable. Sin datos de instalaciones sanitarias.","Sistema de apertura de V-06 y vidrio de V-07 y V-08 desconocidos. No asumir hoja de vidrio donde vidrio sea null.","Calibrar colores, intensidad de luz y posiciones con mediciones. Láminas claras antiguas sin identificar.","Posiciones de objetos desmontados, vegetación, huecos del cielo raso y puntos eléctricos aproximadas.","Reinstalar la puerta maciza en restaurado es propuesta. Dirección de giro sin confirmar. Luz superior de cocina y continuidad de techos inferidas."],u0={alcance:"Comprobación numérica de la especificación, sin ensayo de montaje 3D.",comprobaciones:["JSON leído de vuelta, sin números no finitos","Identificadores de objetos únicos y materiales resueltos","Perímetro exterior cerrado, polígonos de piso sin superposición de área","Segmentos de aberturas dentro del muro y de los recintos asociados, sin cruce de vanos en un mismo muro","Cámaras interiores dentro de límites nominales XZ","Desniveles de escaleras coherentes con número de contrahuellas","33 referencias de imagen utilizadas"]},On={metadata:i0,configuracion:r0,terreno_y_exterior:s0,niveles:a0,habitaciones:o0,materiales:l0,camaras:c0,pendientes:d0,control:u0},h0=[{id:"HAB-01",nombre:"Porche",limites:[[0,0],[7.05,0],[7.05,1.5],[0,1.5]],aberturas:["P-01","P-09","P-10","V-02"]},{id:"HAB-02",nombre:"Sala",limites:[[0,1.5],[3.7,1.5],[3.7,6.9],[0,6.9]],aberturas:["P-01","P-02","V-01"]},{id:"HAB-03",nombre:"Espacio sin uso",limites:[[3.7,1.5],[6,1.5],[6,6.9],[3.7,6.9]],aberturas:["P-02","P-03","P-08","V-02"]},{id:"HAB-04",nombre:"Cuarto principal",limites:[[6,1.5],[9.3,1.5],[9.3,5.78],[6,5.78]],aberturas:["P-04","V-03","V-04"]},{id:"HAB-05",nombre:"Baño",limites:[[3.7,6.9],[6,6.9],[6,9.6],[3.7,9.6]],aberturas:["P-03","V-05"]},{id:"HAB-06",nombre:"Cuarto secundario",limites:[[6,6.9],[9.3,6.9],[9.3,9.6],[6,9.6]],aberturas:["P-05","V-06"]},{id:"HAB-07",nombre:"Pasillo",limites:[[6,5.78],[9.3,5.78],[9.3,6.9],[6,6.9]],aberturas:["P-04","P-05","P-06","P-08"]},{id:"HAB-08",nombre:"Cocina",limites:[[9.3,1.5],[12.35,1.5],[12.35,9.6],[9.3,9.6]],aberturas:["P-06","P-07","V-07","V-08"]}],f0=[{id:"P-01",muro:"MEX-11",segmento_xz:[[2.5,1.5],[1.6,1.5]]},{id:"P-02",muro:"MIN-01",segmento_xz:[[3.7,5.9],[3.7,6.8]]},{id:"P-03",muro:"MIN-03",segmento_xz:[[4.3,6.9],[5,6.9]]},{id:"P-04",muro:"MIN-05",segmento_xz:[[6.35,5.78],[7.15,5.78]]},{id:"P-05",muro:"MIN-06",segmento_xz:[[6.35,6.9],[7.15,6.9]]},{id:"P-06",muro:"MIN-07",segmento_xz:[[9.3,5.865],[9.3,6.815]]},{id:"P-07",muro:"MEX-06",segmento_xz:[[9.65,9.6],[10.55,9.6]]},{id:"P-08",muro:"MIN-08",segmento_xz:[[6,5.84],[6,6.84]]},{id:"P-09",muro:"POR-D",segmento_xz:[[7.05,.38],[7.05,1.23]]},{id:"P-10",muro:"REJ-C",segmento_xz:[[1.675,0],[2.725,0]]},{id:"V-01",muro:"MEX-01",segmento_xz:[[0,3.45],[0,4.95]]},{id:"V-02",muro:"MEX-10",segmento_xz:[[5.25,1.5],[4.45,1.5]]},{id:"V-03",muro:"MEX-09",segmento_xz:[[8.8,1.5],[8.4,1.5]]},{id:"V-04",muro:"MEX-09",segmento_xz:[[8,1.5],[7.1,1.5]]},{id:"V-05",muro:"MEX-04",segmento_xz:[[4.6,9.6],[5.1,9.6]]},{id:"V-06",muro:"MEX-05",segmento_xz:[[7.15,9.6],[8.15,9.6]]},{id:"V-07",muro:"MEX-07",segmento_xz:[[12.35,3.9],[12.35,3.3]]},{id:"V-08",muro:"MEX-07",segmento_xz:[[12.35,3.3],[12.35,2.7]]}],p0={blanco:"#F5F1E8",arena:"#C9AE8E",madera:"#B17A48",oliva:"#74794E"},m0=[{zona:"frente",estado:"diseño A aprobado",cierre_en_z:0,vanos:["puerta amplia","ventana panorámica privada"],lado_izquierdo:"ciego desde calle",rampa:"desde derecha, cotas pendientes",revisar:["P-10","REJ-C","P-09"]},{zona:"HAB-01",estado:"aprobado con interferencia pendiente en P-09",mantener:["profundidad","P-01","V-02"]},{zona:"lateral izquierdo",cubierta:"independiente",hamacas:2,ancho_base:1.55,ancho_final:null},{zona:"HAB-04",cama_m:[1.5,2],armario_estimado_ancho_fondo_alto:[1.95,.6,2.6],tv:!0,climatizacion:["ventana actual","split futuro por resolver"],ventanas_afectadas:["V-03","V-04"]},{zona:"suite nueva",estado:"programa aprobado, implantación tentativa",ejecutar_automaticamente:!1,rectangulo_xz_hipotesis:[[7.05,0],[10.65,1.5]],acceso_solo:"HAB-04",revisar:["MEX-09","MEX-08","P-09","POR-D","ventilación","altura de piso","paso útil","instalaciones"],piezas:["ducha","sanitario","lavamanos","gabinetes compartidos"]},{zona:"HAB-06",cama_m:[1.35,1.9],armario_estimado_m:[1.2,.5],retirar:["ARQ-001"],conservar:["V-06"]},{zona:"HAB-08",meson:"L con península",puestos_barra:2,puestos_comedor:4,mesa_estimada_m:[1.25,.78],mantener:["P-06","P-07","orientación V-07 y V-08"],electrodomesticos_conmutables:!0},{zona:"HAB-07",conservar:["P-04","P-05","P-06","P-08","escalón ascendente desde HAB-03"]},{zona:"cubierta",propuesta:"platabanda",excluir:["corredor lateral"],estructura_calculada:!1}],_0={estado:"bloqueado para rediseño",usar_render_rechazado:!1,fuentes:["evidencia/IMG-09.webp","evidencia/IMG-10.webp","evidencia/IMG-11.webp","evidencia/IMG-12.webp","evidencia/IMG-13.webp","evidencia/IMG-14.webp","evidencia/IMG-15.webp","evidencia/IMG-16.webp","evidencia/IMG-30.webp"],anclajes_estimados_base:[{estimado:!0,id:"VEG-001",nombre:"Mamón (Melicoccus bijugatus)",anclaje_xz:[5.2,13.5],base:"terreno",altura:9,diametro:8,materiales:["MAT-048","MAT-049","MAT-050","MAT-051"],detalle:"Tronco irregular de 0.55, ramificar desde 2.20 m, copa asimétrica densa",estados:["actual","restaurado"]},{estimado:!0,id:"VEG-002",nombre:"Cactus, especie sin identificar",anclaje_xz:[4.9,10.18],base:"terreno",altura:2.4,diametro:.65,materiales:["MAT-050","MAT-051"],detalle:"Conservar contorno aproximado",estados:["actual","restaurado"]},{estimado:!0,id:"ESC-EXT-002",origen_centro_primer_frente_xyz:[13.05,0,12.9],direccion_xz:[1,0],contrahuellas:5,altura:.17,huella:.29,ancho:1.2,y_llegada:.85,materiales:["MAT-009"],fotos:["IMG-11","IMG-16","IMG-30"],regla:"Primera contrahuella en origen. Última a (n−1) huellas, seguida por descanso."}],programa_sin_posiciones:["grama","caminería","corredor","muro iluminado","parrillera","comedor exterior"]},ac={zonas_base:h0,vanos_base:f0,paleta_srgb_sugerida:p0,cambios:m0,patio:_0};function g0(i,e){const t=i.niveles[0],n=i.terreno_y_exterior,[[r,s],[a,o]]=e.cambios.find(h=>h.zona==="suite nueva").rectangulo_xz_hipotesis,c=["P-09","V-03","V-04"];t.aberturas=t.aberturas.filter(h=>!c.includes(h.id));for(const h of i.habitaciones)h.aberturas=h.aberturas.filter(u=>!c.includes(u));t.aberturas.push({id:"P-11",tipo:"Corredera empotrada",muro:"MEX-09",segmento_xz:[[8.87,o],[8.01,o]],ancho:.86,alto:2.14,y_inferior:.15,zonas:["HAB-04","SUITE"]}),i.habitaciones.find(h=>h.id==="HAB-04").aberturas.push("P-11");const l=[[r,s],[a,s],[a,o],[r,o]];i.habitaciones.push({id:"SUITE",nombre:"Baño privado",limites:l,aberturas:["P-11"],piso:"PIS-S",y:.15,otras_camaras:[]}),t.pisos.push({id:"PIS-S",limites:l,espesor:.15,y:.15,material:"travertino"});const d=(h,u,p,_)=>({id:h,desde:u,hasta:p,normal_interior:_,espesor:.12,y_base:0,y_coronacion_extremos:[3.05,3.05],material:"cal",material_interior:"travertino"});t.muros.push(d("SUITE-F",[r,s],[a,s],[0,1]),d("SUITE-D",[a,s],[a,o],[-1,0])),t.muros.find(h=>h.id==="POR-D").material="travertino",n.cerramientos.find(h=>h.id==="CER-001").desde=[a,s],n.terreno.patio_frontal[0][0]=a,n.terreno.patio_frontal[3][0]=a}const qt=(i,e,t)=>[i,e,-t],jt=(i,e,t)=>i+(e-i)*t,Di=i=>[...new Set(i.map(e=>+e.toFixed(8)))].sort((e,t)=>e-t),Ka=i=>[Math.min(...i),Math.max(...i)];function xt(i){return[0,1].map(e=>Ka(i.map(t=>t[e])))}const is=(i,e)=>i.every(([t,n],r)=>e[r]>=t&&e[r]<=n);function ht(i,e,t,n,r){const s=n.map(d=>qt(...d)),[a,o,c]=qt(...r),l=s[0];for(let d=2;d<s.length;d++){const h=s[d-1],u=s[d],[p,_,g]=h.map((x,A)=>x-l[A]),[m,f,v]=u.map((x,A)=>x-l[A]),M=a*(_*v-g*f)+o*(g*m-p*v)+c*(p*f-_*m);Math.abs(M)<1e-12||i.push({id:e,mat:t,xyz:M>0?[...l,...h,...u]:[...l,...u,...h]})}}function ii(i,e,t,n,r,s=t,a=[!0,!0,!0,!0]){const o=n.map(([l,,d],h)=>[l,Array.isArray(r)?r[h]:r,d]);ht(i,e,t,n,[0,1,0]),ht(i,e,t,o,[0,-1,0]),[[0,0,-1],[1,0,0],[0,0,1],[-1,0,0]].forEach((l,d)=>{const h=(d+1)%4;a[d]&&ht(i,e,Array.isArray(s)?s[d]:s,[n[d],n[h],o[h],o[d]],l)})}function Dt(i,e,t,[[n,r,s],[a,o,c]],l,d){ii(i,e,t,[[n,o,s],[a,o,s],[a,o,c],[n,o,c]],r,l,d)}function zs(i,e,t,[n,r],[s,a],o){ht(i,e,t,[[n,s],[r,s],[r,a],[n,a]].map(([l,d])=>[l,o(l,d),d]),[0,1,0])}function Mn(i){const[e,,t]=i.origen_centro_primer_frente_xyz;return[e,t].map((n,r)=>i.direccion_xz[r]?[n,n+i.huella*i.contrahuellas]:[n-i.ancho/2,n+i.ancho/2])}function v0(i){const e=[],{calle:t,terreno:n,escaleras:r,plataformas:s}=i,a=Object.entries(n.pesos_actual).sort((y,b)=>b[1]-y[1])[0][0],o=t.perfil_xy,c=y=>{const b=o.findIndex(([F],O)=>O>0&&F>=y),[R,D]=o[b-1],[U,H]=o[b];return jt(D,H,(y-R)/(U-R))};for(let y=1;y<o.length;y++)zs(e,"Calle",t.material,[o[y-1][0],o[y][0]],xt(t.limites)[1],c);const l=r.filter(y=>y.direccion_xz[1]),[[d,h],[u,p]]=xt(n.franja_frontal),_=Di([d,h,...o.map(y=>y[0]),...l.flatMap(y=>Mn(y)[0])]).filter(y=>y>=d&&y<=h);for(let y=1;y<_.length;y++){const b=_[y-1],R=_[y],D=l.find(O=>{const[[Y,k]]=Mn(O);return(b+R)/2>Y&&(b+R)/2<k}),U=s.cajas.find(([[O,,Y],[k]])=>Y===u&&b>=O&&R<=k),[,,H]=(D==null?void 0:D.origen_centro_primer_frente_xyz)??[0,0,p],F=(D==null?void 0:D.origen_centro_primer_frente_xyz[1])??n.y_patio;if(U){const O=U[1][1];ht(e,"Franja frontal",s.material,[[b,c(b),u],[R,c(R),u],[R,O,u],[b,O,u]],[0,0,-1])}else zs(e,"Franja frontal",a,[b,R],[u,H],(O,Y)=>Y===u?c(O):F)}for(const y of Di(l.flatMap(b=>Mn(b)[0]))){const b=[1,0].map(D=>{const U=l.find(se=>Math.abs(Mn(se)[0][D]-y)<1e-6),H=U==null?void 0:U.origen_centro_primer_frente_xyz[0],F=U&&s.cajas.find(([[se,,G],[q]])=>G===u&&H>=se&&H<=q),[,O,Y]=(U==null?void 0:U.origen_centro_primer_frente_xyz)??[y,n.y_patio,p],k=U?Mn(U)[1][1]:p,ee=U&&s.cajas.find(([[se,,G],[q]])=>Math.abs(G-k)<1e-6&&H>=se&&H<=q);return{z:Y,end:k,base:se=>F?F[1][1]:jt(c(y),O,(se-u)/(Y-u)),middle:O,last:(ee==null?void 0:ee[0][1])??O}}),R=Di([u,p,...b.flatMap(D=>[D.z,D.end])]);for(let D=1;D<R.length;D++){const U=R[D-1],H=R[D],F=(U+H)/2,[O,Y]=b.map(G=>F<G.z?G.base:()=>F<G.end?G.middle:G.last),k=O(U)-Y(U),ee=O(H)-Y(H),se=k*ee<0?[U,jt(U,H,k/(k-ee)),H]:[U,H];for(let G=1;G<se.length;G++){const q=se[G-1],ce=se[G],pe=(q+ce)/2;ht(e,"Franja frontal",a,[[y,O(q),q],[y,O(ce),ce],[y,Y(ce),ce],[y,Y(q),q]],[O(pe)>Y(pe)?1:-1,0,0])}}}const g=r.find(y=>y.direccion_xz[0]),[[m,f],[v,M]]=Mn(g);for(const[y,b]of Object.entries(n)){if(!Array.isArray(b)||b.length!==4||y==="franja_frontal")continue;const[[R,D],[U,H]]=xt(b),F=y==="terraza_alta",O=F?n.y_terraza:n.y_patio,Y=D<=m||R>=f||H<=v||U>=M?[[[R,D],[U,H]]]:[[[R,D],[U,v]],[[R,D],[M,H]],[F?[f,D]:[R,m],[v,M]]];for(const[k,ee]of Y)zs(e,y,a,k,ee,()=>O)}const[[x,A],[C,T]]=xt(n.terraza_alta),P=([y,b],[R,D],U)=>ht(e,"Terraza",a,[[y,n.y_patio,b],[R,n.y_patio,D],[R,n.y_terraza,D],[y,n.y_terraza,b]],U);return P([x,C],[A,C],[0,0,-1]),P([x,C],[x,v],[-1,0,0]),P([x,M],[x,T],[-1,0,0]),P([A,C],[A,T],[1,0,0]),P([x,T],[A,T],[0,0,1]),e}function x0(i,e){const t=[],{plataformas:n}=i;for(const a of i.escaleras){const o=Mn(a),c=a.direccion_xz[0]?0:1,[l,d=l]=a.materiales,h=a.origen_centro_primer_frente_xyz[1];for(let u=0;u<a.contrahuellas;u++){const p=o[c][0]+u*a.huella,_=p+a.huella,g=h+a.altura*(u+1),[[m,f],[v,M]]=o.map((P,y)=>y===c?[p,_]:P);if(n.cajas.some(([[P,,y],[b,R,D]])=>Math.abs(P-m)+Math.abs(b-f)+Math.abs(y-v)+Math.abs(D-M)+Math.abs(R-g)<1e-7))continue;const A=c===0?[!0,!1,!0,!1]:[!1,!0,!1,!0];Dt(t,a.id,l,[[m,h,v],[f,g,M]],d,A);const C=c===0?m:f,T=c===0?M:v;ht(t,a.id,d,[[m,g,v],[C,g,T],[C,g-a.altura,T],[m,g-a.altura,v]],c===0?[-1,0,0]:[0,0,-1])}}const r=xt(i.calle.limites)[1][1];for(const a of n.cajas){const o=a[0][2];if(o===r)Dt(t,"Plataformas",n.material,a,n.material,[!1,!1,!0,!1]);else if(i.escaleras.some(c=>Math.abs(Mn(c)[1][1]-o)<1e-7))Dt(t,"Plataformas",n.material,a);else{const[[c,,l],[d,h,u]]=a,p=i.escaleras.find(_=>Math.abs(Mn(_)[0][0]-c)<1e-7);Dt(t,"Plataformas",n.material,a,n.material,[!1,!0,!0,!0]),ht(t,p.id,p.materiales[1],[[c,h,l],[d,h,l],[d,h-p.altura,l],[c,h-p.altura,l]],[0,0,-1])}}const s=n.basamento_izquierdo;Dt(t,"Basamento",s.material,s.caja);for(const[[a],[o,c,l]]of n.cajas){const d=e.find(u=>xt(u.limites)[1][0]===l&&xt(u.limites)[0][0]<=a&&xt(u.limites)[0][1]>=o);if(!d||a===s.caja[0][0])continue;const h=d.y-d.espesor;c<h&&ht(t,"Basamento",n.material,[[a,c,l],[o,c,l],[o,h,l],[a,h,l]],[0,0,-1])}return t}function M0(i){const e=[],t=i.terreno,[[n],[r]]=xt(t.terraza_alta);for(const s of i.cerramientos){const{desde:a,hasta:o,espesor:c,material_interior:l,material_exterior:d}=s,h=a[0]===o[0]?1:0,u=a[h],p=o[h],_=a[1-h],g=[u,p,h?r:n];if(s.modulo)for(let f=u+s.modulo;f<p;f+=s.modulo)g.push(f);const m=Di(g).filter(f=>f>=u&&f<=p);for(let f=1;f<m.length;f++){const v=m[f-1],M=m[f],[x,A]=h?[_,v]:[v,_],T=x>=n&&A>=r&&s.base!=="Y=0"?t.y_terraza:t.y_patio,P=c/2,y=h?[_-P,T,v]:[v,T,_-P],b=h?[_+P,T+s.alto,M]:[M,T+s.alto,_+P];Dt(e,s.id,l,[y,b],[d??l,l,l,l])}}return e}function y0(i,e){const{desde:t,hasta:n,espesor:r,normal_interior:s,y_coronacion_extremos:[a,o]}=i,c=t[0]===n[0]?1:0,l=1-c,d=xt([t,n]);d[l]=s?Ka([t[l],t[l]+s[l]*r]):[t[l]-r/2,t[l]+r/2];const h=e.aberturas.filter(u=>u.muro===i.id).map(u=>({span:xt(u.segmento_xz)[c],low:u.y_inferior,high:u.y_inferior+u.alto}));return{w:i,axis:c,rect:d,holes:h,top:u=>jt(a,o,(u[c]-t[c])/(n[c]-t[c]))}}const b0=([i,e],[t,n])=>[[i,t],[e,t],[e,n],[i,n]],wt=([i,e],t)=>[i,t,e],oc=[[0,0,-1],[1,0,0],[0,0,1],[-1,0,0]];function E0(i){const e=[],t=new Map,n=i.muros.map(a=>y0(a,i)),[r,s]=[0,1].map(a=>Di(n.flatMap(({rect:o,axis:c,holes:l,w:d})=>[...o[a],...a===c?l.flatMap(h=>h.span):[],...(a===1?d.tramos_acabado_exterior_z??[]:[]).flatMap(([h,u])=>[h,u])])));for(let a=1;a<r.length;a++)for(let o=1;o<s.length;o++){const c=b0(r.slice(a-1,a+1),s.slice(o-1,o+1)),l=c[0].map((v,M)=>(c[2][M]+v)/2),d=n.filter(v=>is(v.rect,l));if(!d.length)continue;const h=v=>v.holes.find(({span:[M,x]})=>M<l[v.axis]&&l[v.axis]<x),u=d.find(h)??d[0],{w:p,top:_}=u,g=h(u),m=()=>p.y_base;let f=g?[[m,()=>g.low],[()=>g.high,_]]:[[m,_]];if(p.patrones){const v=i.herreria.marco;f=g?[]:[[m,()=>m()+v],[M=>_(M)-v,_]]}f=f.filter(([v,M])=>M(l)>v(l)+1e-8),t.set([a,o].join(),{i:a,j:o,points:c,mid:l,w:p,bands:f})}for(const{i:a,j:o,points:c,mid:l,w:d,bands:h}of t.values())for(const[u,p]of h)ht(e,d.id,d.material,c.map(_=>wt(_,p(_))),[0,1,0]),ht(e,d.id,d.material,c.map(_=>wt(_,u(_))),[0,-1,0]),oc.forEach(([_,g,m],f)=>{var R;const v=t.get([a+_,o+m].join()),M=c[f],x=c[(f+1)%4],A=d.normal_interior,C=A&&A[0]*_+A[1]*m>0,T=(R=d.tramos_acabado_exterior_z)==null?void 0:R.find(([D,U])=>D<=l[1]&&l[1]<U),P=(C?d.material_interior:T==null?void 0:T[2])??d.material;let y=u;function b(D){const U=F=>y(F),H=F=>Math.max(U(F),Math.min(p(F),D(F)));ht(e,d.id,P,[wt(M,U(M)),wt(x,U(x)),wt(x,H(x)),wt(M,H(M))],[_,g,m])}for(const[D,U]of(v==null?void 0:v.bands)??[]){b(D);const H=y;y=F=>Math.max(H(F),U(F))}b(p)});return e}function S0(i){const e=[];for(const t of i.pisos){const n=t.limites.map(r=>wt(r,t.y));ii(e,t.id,t.material,n,t.y-t.espesor,t.material,[]),oc.forEach((r,s)=>{const a=t.limites[s],o=t.limites[(s+1)%4],c=s%2,l=1-c,[d,h]=Ka([a[c],o[c]]),u=i.pisos.filter(_=>_!==t&&_.y===t.y&&xt(_.limites)[l].includes(a[l])),p=Di([d,h,...u.flatMap(_=>xt(_.limites)[c])]).filter(_=>_>=d&&_<=h);for(let _=1;_<p.length;_++){const g=A=>c?[a[0],A]:[A,a[1]],m=g(p[_-1]),f=g(p[_]),v=u.find(A=>is(xt(A.limites),g((p[_-1]+p[_])/2))),M=t.y-t.espesor,x=t.y-((v==null?void 0:v.espesor)??0);x>M&&ht(e,t.id,t.material,[wt(m,M),wt(f,M),wt(f,x),wt(m,x)],r)}})}return e}function A0(i){const e=[];for(const t of i.elementos_estructurales){const{id:n,material:r}=t;if(t.vertices)continue;if(t.frente_xz){const[f,v]=t.frente_xz,M=i.pisos.find(A=>A.y===t.hasta_y&&is(xt(A.limites),f)),x=t.hasta_y-M.espesor;ht(e,n,r,[wt(f,t.desde_y),wt(v,t.desde_y),wt(v,x),wt(f,x)],[-1,0,0]);continue}const[[s,a,o],[c,l,d]]=t.eje_xyz,[h,u]=t.seccion,p=a!==l,_=s===c?h/2:0,g=o===d?(p?u:h)/2:0,m=p||n.startsWith("ARQ")||n.startsWith("REM")?a:a-u/2;Dt(e,n,r,[[s-_,m,o-g],[c+_,p?l:m+u,d+g]])}return e}function T0(i){const e=[];for(const n of i){let g=function(m,f,v){const M=m.map((x,A)=>jt(x,f[A],v));return h&&(M[1]+=u/2*(1-Math.cos(2*Math.PI*p*v/h))),M};var t=g;const{id:r,vertices:[s,a,o,c],espesor:l,material:d,paso:h,onda_pico_valle:u}=n,p=c[2]-s[2],_=h?Math.ceil(p/h*12):1;for(let m=0;m<_;m++){const f=m/_,v=(m+1)/_,M=[g(s,c,f),g(a,o,f),g(a,o,v),g(s,c,v)];ii(e,r,d,M.map(([x,A,C])=>[x,A+l,C]),M.map(x=>x[1]),d,[m===0,!0,m===_-1,!0])}}return e}function lc(i){function e(r,s){if(!r)throw new Error("Especificación inválida en "+s)}const t=i.niveles[0];e(i.metadata.unidad==="m","unidad");const n=new Set;for(const r of[...t.muros,...t.aberturas,...t.pisos,...t.techos,...t.elementos_estructurales,...i.camaras,...i.terreno_y_exterior.escaleras,...i.terreno_y_exterior.cerramientos])e(r.id&&!n.has(r.id),r.id),n.add(r.id),r.material&&e(i.materiales[r.material],r.id);for(const r of t.muros)e(r.desde.filter((s,a)=>s!==r.hasta[a]).length===1&&r.espesor>0&&r.y_coronacion_extremos.every(s=>s>r.y_base),r.id);for(const r of t.aberturas){const s=t.muros.find(c=>c.id===r.muro),[a,o]=r.segmento_xz;e(s&&r.segmento_xz.every(c=>is(xt([s.desde,s.hasta]),c))&&Math.abs(Math.hypot(a[0]-o[0],a[1]-o[1])-r.ancho)<1e-6&&r.y_inferior>=s.y_base&&r.alto>0,r.id)}for(const r of i.camaras)e([r.posicion,r.objetivo].every(s=>s.length===3&&s.every(Number.isFinite))&&r.fov_vertical_grados>0&&r.fov_vertical_grados<180,r.id);for(const r of i.terreno_y_exterior.escaleras)e(Math.abs(r.origen_centro_primer_frente_xyz[1]+r.contrahuellas*r.altura-r.y_llegada)<1e-6,r.id)}function cc(i){lc(i);const e=i.niveles[0],t=i.terreno_y_exterior,n={terreno:v0(t),escaleras:x0(t,e.pisos),cerramientos:M0(t),pisos:S0(e),muros:E0(e),estructura:A0(e),cubiertas:T0(e.techos)};for(const r of Object.values(n))for(const{id:s,xyz:a,mat:o}of r)if(!a.every(Number.isFinite)||!i.materiales[o])throw Error("Geometría inválida en "+s);return n}function w0(i){const e=["Fachada","Patio posterior","Patio frontal","Corredor lateral","Terraza posterior"];return i.camaras.map(t=>{const n=i.habitaciones.find(r=>[r.camara,...r.otras_camaras].includes(t.id));return{id:t.id,name:(n==null?void 0:n.nombre)??e[Number(t.id.slice(4))-18]??"Exterior",eye:qt(...t.posicion),target:qt(...t.objetivo),fov:t.fov_vertical_grados}})}function li(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}const Qt=i=>Math.max(0,Math.min(1,i)),pl=i=>i*i*(3-2*i),Xr=(i,e,t)=>i+(e-i)*t,Da=i=>i.slice(1).match(/../g).map(e=>parseInt(e,16)),Bs=new Map;function zn(i,e){const t=i+"/"+e;if(Bs.has(t))return Bs.get(t);const n=li(e+728),r=e,s=Float32Array.from({length:r*r},()=>n()*2-1),a=new Float32Array(i*i);for(let o=0;o<i;o++){const c=o*r/i,l=Math.floor(c),d=l*r,h=(l+1)%r*r,u=pl(c-l);for(let p=0;p<i;p++){const _=p*r/i,g=Math.floor(_),m=(g+1)%r,f=pl(_-g);a[o*i+p]=Xr(Xr(s[d+g],s[d+m],f),Xr(s[h+g],s[h+m],f),u)}}return Bs.set(t,a),a}function C0(i,e,t){const n=t.slice().sort();let r=0;return Object.entries(i).map(([s,a])=>(r+=a,{id:s,color:Da(e[s].color_hex),limit:n[Math.min(n.length-1,Math.floor(r*n.length))]}))}function R0(i,e,t,n,r=!1){var ge;const s=e[i],a=s.textura_procedural,o=Number(i.slice(4)),c=!!n,l=/Hiladas trabadas/.test(a),d=/Hiladas alternas|por hilada/.test(a),h=/Piezas|Juntas alineadas/.test(a),u=/Veta|Surcos/.test(a),p=/Pañete|Grano fino|Ondulación leve|Relieve rugoso|Manchas inferiores|Referencia única/.test(a),_=/Ondas físicas|Ondulado/.test(a),g=/Nubes|Paños irregulares|Cemento|llana|árido/i.test(a),m=o===59||o===45||o===46,f=c||o===4||l||m?1024:512,v=c?9.6:h||o===20?1.2:d?1.6:l?4:o===10?1:u?1.6:m?3.2:4.8,M=Da(r?((ge=a.match(/#[0-9A-Fa-f]{6}/))==null?void 0:ge[0])??s.color_hex:s.color_hex),x=W=>Da(e[W].color_hex),A=x("MAT-008"),C=x("MAT-022"),T=x("MAT-014"),P=zn(f,3),y=zn(f,7),b=zn(f,29),R=zn(f,113),D=li(173+o),U=new Uint8ClampedArray(f*f*4),H=new Uint8Array(f*f),F=c?P.map((W,$)=>W*.48+y[$]*.43+b[$]*.27+R[$]*.16):null,O=(n==null?void 0:n["MAT-056"])??0,Y=(n==null?void 0:n["MAT-047"])??0,k=(n==null?void 0:n["MAT-046"])??0,ee=x("MAT-056"),se=x("MAT-047"),G=x("MAT-046"),q=c?Object.fromEntries(Object.entries(n).filter(([W])=>!["MAT-056","MAT-047","MAT-046"].includes(W)).map(([W,$])=>[W,$/(1-O-Y-k)])):null,ce=c?C0(q,e,F):null,pe=Math.PI*2;for(let W=0;W<f;W++){const $=(W+.5)*v/f;for(let ae=0;ae<f;ae++){const Pe=W*f+ae,ye=(ae+.5)*v/f,Be=P[Pe],Ze=y[Pe],I=b[Pe],Ie=R[Pe],ue=D()*2-1,be=.45*Be+.32*Ze+.17*I+.06*Ie;let ve=M,Ke=M,_e=0,xe=1+.046*be+.025*ue,je=.5+.09*ue+.065*I;if(c){let w=0;for(;w<ce.length-1&&F[Pe]>ce[w].limit;)w++;ve=ce[w].color;const E=ce[w].id;xe=1+.28*ue+.23*I+.15*Ie+.12*Ze,je=.5+.24*Ie+.19*ue+.11*I;const B=(ue+1)/2;B<O?(ve=ee,je+=.2,xe=1+.26*Ie):B<O+Y?(ve=se,xe=1+.3*Ie+.29*I,je+=.12):B<O+Y+k&&(ve=G,xe=.93+.12*I),E==="MAT-045"&&(xe+=.14*Math.sin(ae*2+Ie*3))}else if(m){const w=Math.sin(ae*2.53+Ie*4+W*.32);xe=1+.08*(.55*Ze+.45*Be)+.19*ue+.13*w+.08*I,je=.5+.27*w+.2*ue}else if(h||l||d){const w=h?.3:l?.4:.2,E=h?.3:l?.2:.08,B=ye+(h?0:Math.floor($/E)%2*w/2),K=Math.min(B%w,w-B%w,o===6?E:Math.min($%E,E-$%E)),Z=Qt((K-(h?.004:.005))/.002);xe=1+Math.sin(Math.floor(B/w)*37+Math.floor($/E)*53)*(h?.045:.12)+.09*Ze+.06*Ie+ue*(h?.045:.14),t&&(xe-=.19*Qt((be+.15)*2)),Ke=A,_e=(1-Z)*(h?.62:.92),je=.19+.49*Z+.06*ue+.04*Ie,xe*=.74+.26*Z}else if(o===4||g||o===55){const w=o===55,E=Math.sin($*40+I*2+Be*5);xe=1+.19*be+.055*Ie+.06*I+.024*E+ue*(w?.26:.085),je=.5+.16*ue+.09*Ie+.06*Ze,w&&(xe=1+.09*be+.1*Ie+.26*ue),(w||o===9)&&(ue>.78&&(xe+=.23),ue<-.83&&(xe-=.23),je+=.16*ue),t&&(xe-=.24*Qt((Ze+.38*I+.18*Ie)*1.8),o===4&&(Ke=C,_e=Qt((.25*Be+.55*Ze+.24*I+.22*Ie+.12*ue-.21)*3),ue>.976&&I>.05&&(_e=1),je-=_e*.13))}else if(p){if(xe=1+(o===1||o===19?.04:.075)*be+.035*ue+.02*Ie,je=.5+.14*ue+.06*Ie+.08*I,t){const E=Qt(1-$/(.49+.24*Ze+.12*I+.06*Ie)),B=Qt((be+.07*Ie-.19)*2);Ke=C,_e=.42*E+.23*B+.11*Qt((I+Ie-1)*3),xe-=.17*E+.055*B}}else if(o===20){const w=Math.abs(ye%.3-.15),E=Math.abs($%.3-.15),B=Math.cos(2*pe*Math.max(w,E)/.15)+Math.cos(pe*(w+E)/.075);je=.48+.18*B+.08*ue,xe=1+.047*B+.025*ue}else if(o===10||o===39){const w=o===10?ye/.25:$/.04,E=w%1<.029;xe=E?.68:1+.034*Math.cos(w*pe*5)+.026*ue,je=E?.13:.57+.12*Math.cos(w*pe*5)}else if(u){const w=Math.sin(88*pe*ye/v+6*be+1.8*I+Ie);xe=1+.2*be+.115*w+.05*ue,je=.5+.17*w+.05*ue}else if(o===24||o===58){const w=(ye+$)%.24;je=w<.018?.25:.64,xe=w<.018?.83:1+.04*be,t&&(Ke=T,_e=Qt((be+.18*Ie-.39)*3))}else _||/Metal|Esmalte|Acero|Pintura|Rayas|Aluminio|Picaduras/.test(a)?(xe=1+.065*be+.03*ue+.02*Math.sin(W*3),je=.5+.065*ue+.04*Ie,t&&(Ke=T,_e=Qt((.32*Be+.44*Ze+.26*Ie+.17*ue-(_?.36:.48))*3),xe-=.17*Qt((be+.35)*1.4),je+=.12*_e)):o>=42&&o<=56&&(xe=1+.19*be+.21*ue+.14*Ie,je=.5+.19*Ie+.19*ue);const ot=Pe*4;for(let w=0;w<3;w++)U[ot+w]=Xr(ve[w],Ke[w],_e)*xe;U[ot+3]=255,H[Pe]=255*Qt(je)}}return{size:f,meters:v,data:U,height:H}}function dc(i){const e=i.paleta_srgb_sugerida;return{cal:e.blanco,arena:e.arena,roble:e.madera,oliva:e.oliva,nogal:"#905830",lino:"#EDE1C9",algodon:"#FFF9EE",tapiz:"#DBBA92",cuarzo:"#F1E7D9",travertino:"#E4CEAF",gres:"#D6B894",porcelana:"#DAC2A4",bronce:"#443327",carbon:"#332b29",negro:"#242425",acero:"#9DABA9",espejo:"#a2b7b3",cristal:"#739594",visillo:"#BDA98B",luz:"#FFDF9E",tarea:"#FFF8E5",hoja:"#546D37",palma:"#829443",barro:"#BF7044",estudio:"#E35A2D",eje:"#278EBA"}}function P0(i){const t=new Uint8ClampedArray(1048576),n=li(157),r=i==="roble"||i==="nogal",s=i==="porcelana"||i==="gres",a=zn(512,3),o=zn(512,7),c=zn(512,113),l=zn(512,29);for(let h=0;h<512;h++)for(let u=0;u<512;u++){const p=h*512+u,_=u*2*Math.PI/512,g=h*2*Math.PI/512,m=a[p]*.48+o[p]*.29+l[p]*.16+c[p]*.07,f=n()-.5;let v=247+m*12+f*8,M=0;if(r){const x=34*_+Math.sin(3*g+2*_)+Math.sin(7*_)+m*4;v=228+Math.sin(x)*11+Math.sin(x*4)*6+f*14+16*m,M=5+4*m}else if(i==="cloth"||i==="visillo"){const x=Math.cos(128*_)*Math.sin(128*g);v=i==="visillo"?h%6===0?169:240:231+x*19+f*18+m*11}else if(i!=="plaster"){const x=i==="travertino"?7*g+m*2:3*_+2*g+m*6,A=Math.pow(Math.max(0,Math.cos(x)),14);v=243+m*17+c[p]*4-A*13+f*8,i==="travertino"&&c[p]>.69&&(v-=32),s&&(u<2||h<2)&&(v=192),M=A*3}t[4*p]=v+M,t[4*p+1]=v,t[4*p+2]=v-M,t[4*p+3]=255}const d=new ja(new Uint8Array(t.buffer),512,512);return d.wrapS=d.wrapT=er,d.colorSpace=Pt,d.magFilter=Yt,d.minFilter=yn,d.generateMipmaps=!0,d.anisotropy=4,d.repeat.set(r?1.4:1/1.2,r?.42:1/1.2),i==="cloth"&&d.repeat.set(2.3,2.3),i==="plaster"&&d.repeat.set(.43,.43),d.needsUpdate=!0,d}function D0(i){const e={},t=new Map;for(const[n,r]of Object.entries(dc(i))){const s=["bronce","acero"].includes(n),a=n==="cristal",o=n==="estudio"||n==="eje",c=new hr({name:n,color:r,roughness:a?.15:s?.32:.74,metalness:s?.52:0,transparent:a||o,opacity:a?.32:o?.68:1,depthWrite:!(a||o)});["lino","hoja","palma"].includes(n)&&(c.side=Bt);const l=["algodon","tapiz","oliva","lino"].includes(n)?"cloth":["cal","arena"].includes(n)?"plaster":n;["cloth","plaster","roble","nogal","porcelana","gres","cuarzo","travertino","visillo"].includes(l)&&(t.has(l)||t.set(l,P0(l)),c.map=c.bumpMap=t.get(l),c.bumpScale=l==="cloth"?.022:l==="plaster"?.006:.012,["cuarzo","porcelana"].includes(l)&&(c.roughness=.47)),n==="espejo"&&(c.roughness=.14,c.metalness=.24),(["luz","tarea"].includes(n)||o)&&c.emissive.set(r),e[n]=c}return e}const $i=new L;function Wt(i,e,t,n,r,s){const a=2*Math.PI*r/4,o=Math.max(s-2*r,0),c=Math.PI/4;$i.copy(e),$i[n]=0,$i.normalize();const l=.5*a/(a+o),d=1-$i.angleTo(i)/c;return Math.sign($i[t])===1?d*l:o/(a+o)+l+l*(1-d)}class Ja extends oi{constructor(e=1,t=1,n=1,r=2,s=.1){const a=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const c=new L,l=new L,d=new L(e,t,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,u=this.attributes.normal.array,p=this.attributes.uv.array,_=h.length/6,g=new L,m=.5/a;for(let f=0,v=0;f<h.length;f+=3,v+=2)switch(c.fromArray(h,f),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),h[f+0]=d.x*Math.sign(c.x)+l.x*s,h[f+1]=d.y*Math.sign(c.y)+l.y*s,h[f+2]=d.z*Math.sign(c.z)+l.z*s,u[f+0]=l.x,u[f+1]=l.y,u[f+2]=l.z,Math.floor(f/_)){case 0:g.set(1,0,0),p[v+0]=Wt(g,l,"z","y",s,n),p[v+1]=1-Wt(g,l,"y","z",s,t);break;case 1:g.set(-1,0,0),p[v+0]=1-Wt(g,l,"z","y",s,n),p[v+1]=1-Wt(g,l,"y","z",s,t);break;case 2:g.set(0,1,0),p[v+0]=1-Wt(g,l,"x","z",s,e),p[v+1]=Wt(g,l,"z","x",s,n);break;case 3:g.set(0,-1,0),p[v+0]=1-Wt(g,l,"x","z",s,e),p[v+1]=1-Wt(g,l,"z","x",s,n);break;case 4:g.set(0,0,1),p[v+0]=1-Wt(g,l,"x","y",s,e),p[v+1]=1-Wt(g,l,"y","x",s,t);break;case 5:g.set(0,0,-1),p[v+0]=Wt(g,l,"x","y",s,e),p[v+1]=1-Wt(g,l,"y","x",s,t);break}}static fromJSON(e){return new Ja(e.width,e.height,e.depth,e.segments,e.radius)}}const ml=new Qr(.5,.5,1,24).toNonIndexed(),I0=new ts(.5,12,8).toNonIndexed(),L0=new Ja(1,1,1,1,.16),_l=new L(0,1,0);function mt(i,e){const t=(c,l,d,h,u,p,_)=>Dt(i,e,c,[[l-u/2,d,h-_/2],[l+u/2,d+p,h+_/2]]);function n(c,l,d,h,u,p,_,g,m){const f=c.attributes.position,v=new L;for(let M=0;M<f.count;M+=3){const x=[];for(let A=M;A<M+3;A++)v.fromBufferAttribute(f,A).multiply({x:p,y:_,z:g}),m&&v.applyQuaternion(m),x.push(v.x+d,v.y+h,v.z-u);i.push({id:e,mat:l,xyz:x})}}const r=(...c)=>n(ml,...c),s=(...c)=>n(L0,...c);function a(c,l,d,h){const u=new L(...qt(...d)).sub(new L(...qt(...l))),p=u.length();n(ml,c,...l.map((_,g)=>(_+d[g])/2),h,p,h,new un().setFromUnitVectors(_l,u.normalize()))}function o(c,l,d,h){r("barro",c,l+h*.13,d,h*.32,h*.26,h*.32);for(let u=0;u<12;u++){const p=u*2.4,_=h*(.43+u%4*.16),g=[c+Math.cos(p)*h*.34,l+_,d+Math.sin(p)*h*.34],m=[c,l+h*.22,d],f=new L(...qt(...g)).sub(new L(...qt(...m)));n(I0,u%2?"palma":"hoja",...m.map((v,M)=>(v+g[M])/2),h*.11,f.length(),h*.065,new un().setFromUnitVectors(_l,f.normalize()))}}return{block:t,soft:s,round:r,rod:a,plant:o}}function gl(i,e,t){const{block:n,soft:r,round:s,plant:a}=mt(i.mobiliario,e.zona),[o,c]=e.cama_m,[l,d,h=2.45]=e.armario_estimado_ancho_fondo_alto??e.armario_estimado_m,u=t?3.33:8.25,p=9.12-c/2;n("tapiz",p-.23,.151,u,c+.55,.012,o+.53),n("nogal",p,.17,u,c,.26,o),r("algodon",p,.55,u,c,.29,o),r("lino",p-.21,.673,u,c-.38,.12,o+.04),r(t?"tapiz":"barro",p-c/2+.28,.732,u,.48,.052,o+.06),n("nogal",9.194,.17,u,.072,1.35,o+.93);for(let g=-18;g<=18;g++)n("roble",9.142,.21,u+g*.06,.03,1.29,.043);n("luz",9.15,1.525,u,.06,.018,o+.92);for(const g of[-1,1]){r("algodon",8.83,.83,u+g*o*.24,.41,.37,o*.43),r("oliva",8.54,.849,u+g*.19,.21,.32,.35);const m=u+g*(o/2+.245);n("roble",8.94,.52,m,.38,.17,.4),s("bronce",8.99,1.18,m,.17,.14,.17),s("luz",8.99,1.1,m,.14,.027,.14),n("bronce",9.08,1.18,m,.18,.04,.04),n("nogal",9.21,1.73,u+g*.36,.04,.73,.55),n("lino",9.185,1.77,u+g*.36,.02,.65,.47);for(let f=0;f<3;f++)n("oliva",9.17,1.84,u+g*.36+(f-1)*.095,.012,.22+.12*f,.06)}const _=t?3:2;for(let g=0;g<_;g++){const m=(g+.5)*l/_,f=g===1?"arena":"roble";t?(n(f,7.23+m,.15,5.71-d/2,l/_-.008,h,d),n("bronce",7.23+m-.24,1,5.7-d,.017,.28,.022)):(n(f,6.07+d/2,.15,7.53+m,d,h,l/_-.008),n("bronce",6.08+d,1,7.53+m-.21,.022,.28,.017))}t?(mt(i.mobiliario,"Televisor").block("negro",6.104,1.06,u,.079,.78,1.38),n("roble",6.19,.61,u,.25,.14,1.62),a(6.45,.15,2.05,.86)):a(6.56,.15,9.11,.56)}function U0(i,e){const{block:t,round:n,rod:r,soft:s,plant:a}=mt(i.mobiliario,"HAB-08");t("nogal",11.89,.15,3.46,.55,.84,2.36),t("roble",11.28,.15,1.97,1.76,.84,.62),t("cuarzo",11.28,.99,1.97,1.83,.065,.66);for(let _=0;_<4;_++)t("roble",11.594,.235,2.595+_*.58,.038,.75,.568),t("cal",11.27+_*.264,1.79,1.86,.256,.96,.396);for(const[_,g]of[[2.59,.58],[4.08,1.12]])t("cuarzo",11.885,.99,_,.622,.065,g);for(const _ of[11.625,12.145])t("cuarzo",_,.99,3.2,.102,.065,.64);t("acero",11.885,.988,3.2,.41,.027,.64),r("bronce",[12.12,1.055,3.21],[12.12,1.42,3.21],.031),r("bronce",[12.12,1.42,3.21],[11.87,1.42,3.21],.031),r("bronce",[11.87,1.42,3.21],[11.87,1.33,3.21],.031),t("tarea",11.52,1.769,2.03,1.25,.019,.038),t("roble",11.36,.15,4.99,1.51,.92,.64);for(let _=0;_<29;_++)t("nogal",10.65+_*.051,.19,5.324,.023,.86,.028);t("cuarzo",11.34,1.07,5.063,1.69,.068,.84),t("luz",11.35,1.045,5.35,1.49,.021,.02),t("roble",12,1.138,5.05,.355,1.61,.52);for(let _=0;_<4;_++)t("nogal",11.972,1.18+_*.38,5.32,.31,.027,.1),n("lino",11.97,1.3+_*.38,5.35,.085,.18,.085);const{block:o,round:c}=mt(i.electrodomesticos,"Equipos");o("acero",9.89,.15,2.04,.82,1.97,.73),o("negro",9.89,.86,2.411,.816,.019,.015),o("bronce",10.246,1.02,2.43,.031,.8,.04),o("negro",10.81,1.055,1.99,.72,.025,.49);for(const _ of[10.63,10.97])for(const g of[1.88,2.1])c("acero",_,1.084,g,.17,.009,.17);o("acero",10.77,1.83,1.956,.72,.1,.58),o("acero",10.77,1.93,1.85,.31,.97,.27),o("negro",10.82,.36,2.29,.66,.49,.025);const l=mt(i.cielos_rasos,"Barra");l.block("roble",11.31,2.835,5.05,1.73,.103,.76);for(let _=0;_<e.puestos_barra;_++){const g=10.84+_*.623;n("nogal",g,.506,5.66,.094,.71,.094),n("bronce",g,.17,5.66,.36,.04,.36),n("tapiz",g,.89,5.66,.403,.12,.403),l.round("bronce",g,2.55,5.04,.018,.57,.018);for(let m=0;m<7;m++)l.round("roble",g,2.19+m*.029,5.04,.31-m*.027,.021,.31-m*.027);l.round("luz",g,2.18,5.04,.22,.053,.22)}const[d,h]=e.mesa_estimada_m,u=11.24,p=7.83;n("nogal",u,.49,p,.36,.68,.47),n("roble",u,.88,p,h,.078,d),a(u,.919,p,.31);for(const _ of[7.42,8.22]){t("nogal",12.178,1.39,_,.036,.87,.62),t("lino",12.156,1.43,_,.01,.79,.54),r("oliva",[12.144,1.53,_-.09],[12.144,2.08,_+.08],.014);for(let g=0;g<6;g++){const m=1.59+g*.076,f=_-.07+g*.024;r(g%2?"palma":"oliva",[12.14,m,f],[12.14,m+.108,f+(g%2?-.128:.125)],.049)}}for(let _=0;_<e.puestos_comedor;_++){const g=_%2?1:-1,m=u+g*.59,f=p+(_<2?-.32:.32);for(const v of[-.15,.15])for(const M of[-.145,.145])r("nogal",[m+v*1.15,.15,f+M*1.15],[m+v,.58,f+M],.043);s("oliva",m,.61,f,.43,.11,.455),s("oliva",m+g*.19,.819,f,.098,.43,.458)}}function N0(i,e){const{block:t,round:n}=mt(i.muros,"Fachada");t("roble",2.76,2.76,-.133,8.58,.129,.26),t("cal",2.76,2.89,-.155,8.62,.21,.307);for(const o of[-1.37,6.91])t("roble",o,0,-.077,.24,2.76,.15);for(const o of[.67,6.795,8.5,11.4]){const c=o<1||e&&o===8.5?-.064:o<7?-.208:-.139;t("bronce",o,1.45,c,.155,.28,.129);for(const l of[1.44,1.74])t("luz",o,l,c,.119,.02,.109)}for(let o=0;o<6;o++)n("luz",-.96+o*1.465,2.749,-.14,.095,.018,.095);const r=mt(i.vegetacion,"Jardineras");r.block("travertino",-.25,-1.08,-.46,2.28,1.22,.87);for(let o=0;o<7;o++)r.plant(-1.2+o*.305,-.11,-.47,.74+o*7%5*.19);for(let o=0;o<12;o++)r.plant(-1.63,0,2.54+o*.36,.6+o%3*.2);for(let o=0;o<3;o++)r.plant(12.12+o*.86,-.09,-.55,.86-o*.14);const s=mt(i.cerramientos,"Corredor");for(let o=0;o<3;o++)s.block("travertino",-1.76,0,2.51+o*1.93,.05,2,.43),s.block("bronce",-1.67,1.47,2.51+o*1.93,.16,.25,.13),s.block("luz",-1.67,1.45,2.51+o*1.93,.115,.025,.09);const a=mt(i.mobiliario,"Hamacas");a.block("roble",-1.38,0,2.3,.1,2.32,.1);for(const o of[2.3,4.6]){const c=(l,d)=>[-1.19+.26*d*Math.sin(Math.PI*l),1.45-.91*Math.sin(Math.PI*l)+.1*d*d,o+l*2.25];for(let l=0;l<24;l++){const d=l/24,h=(l+1)/24;for(const u of[-1,0])ht(i.mobiliario,"Hamacas","lino",[c(d,u),c(h,u),c(h,u+1),c(d,u+1)],[0,1,0]);l>1&&l<23&&a.rod("tapiz",c(d,1),c(d,1).map((u,p)=>p===1?u-.124:u),.013)}for(const l of[0,1])a.rod("lino",c(l,0),[l||o>3?-1.5:-1.38,1.56,o+l*2.25],.022)}}function F0(i,e,t){for(const l of["mobiliario","electrodomesticos","vegetacion","anclajes"])i[l]=[];const n=l=>e.cambios.find(d=>d.zona===l);U0(i,n("HAB-08")),gl(i,n("HAB-04"),!0),gl(i,n("HAB-06"),!1),N0(i,t),t&&O0(i),z0(i);const r=mt(i.cielos_rasos,"Iluminación");for(const[l,d]of[[7.7,3.53],[7.71,8.23],[10.6,3.25],[11.2,7.86],[1,.74],[3.5,.74],[6,.74],[7.69,6.35]])r.round("luz",l,2.929,d,.14,.02,.14);for(const l of[.26,1.38])r.block("luz",3.5,2.9,l,6.75,.03,.044);const[s,a,o]=e.patio.anclajes_estimados_base;for(const l of[s,a]){const[d,h]=l.anclaje_xz;mt(i.anclajes,l.id).round("estudio",d,.95,h,.28,1.9,.28)}const c=mt(i.anclajes,"Ejes P-07");for(const[l,d]of[s.anclaje_xz,[10.1,16.5],o.origen_centro_primer_frente_xyz.filter((h,u)=>u!==1)])c.rod("eje",[10.1,.2,9.6],[l,.2,d],.047)}function O0(i){const{block:e,soft:t,round:n,rod:r,plant:s}=mt(i.mobiliario,"SUITE");e("travertino",10.01,.151,.81,1.02,.042,1.35),e("cristal",9.49,.19,.47,.017,2.14,.69),e("bronce",9.49,.19,.806,.026,2.15,.024),e("bronce",9.49,2.31,.81,.034,.033,1.36),r("bronce",[10.46,2.33,.78],[10.025,2.33,.78],.034),r("bronce",[10.46,2.33,.78],[10.46,1.11,.78],.032),n("bronce",10.025,2.3,.78,.27,.035,.27),e("bronce",10.45,1.05,.78,.13,.14,.2),e("travertino",9.99,1.06,.2,.62,.063,.155);for(let o=0;o<3;o++)n(o===1?"nogal":"lino",9.86+o*.13,1.22,.19,.084,.25,.084);for(const o of[8.47,9.15])for(const c of[.47,.72])e("roble",o,c,.366,.672,.24,.46);e("cuarzo",8.81,.965,.36,1.39,.056,.48),t("algodon",8.81,1.052,.4,.67,.093,.32),r("bronce",[8.81,1.01,.21],[8.81,1.28,.21],.028),r("bronce",[8.81,1.28,.21],[8.81,1.28,.37],.028),t("luz",8.81,1.86,.16,1.32,1.01,.061),t("espejo",8.81,1.86,.197,1.23,.92,.034),e("luz",8.81,.455,.36,1.22,.02,.34),s(8.3,1.022,.38,.36),t("algodon",7.62,.62,.244,.41,.91,.23),n("algodon",7.62,.343,.547,.333,.38,.46),n("cal",7.62,.567,.55,.42,.097,.58),e("roble",7.62,1.49,.27,.76,.91,.29),e("bronce",7.62,1.55,.427,.021,.68,.021);const a=mt(i.cielos_rasos,"Luz de baño");for(const o of[7.65,8.81,9.94])a.round("tarea",o,2.925,.8,.132,.024,.132)}function z0(i){const{block:e,round:t,rod:n,plant:r}=mt(i.mobiliario,"Patio"),s=10.91,a=14.83;e("roble",s,.746,a,2.02,.078,.91);for(const l of[-1,1]){for(const d of[-1,1])e("bronce",s+l*.78,0,a+d*.34,.066,.75,.066);for(let d=-1;d<=1;d++){const h=s+d*.67,u=a+l*.766;for(const p of[-.17,.17])for(const _ of[-.17,.17])n("nogal",[h+p,0,u+_],[h+p,.45,u+_],.036);e("oliva",h,.44,u,.47,.084,.46),e("roble",h,.47,u+.208*l,.46,.41,.045)}}t("lino",s,.866,a,.25,.08,.25),e("travertino",12.72,.01,16.52,2.12,.87,.65),e("negro",12.72,.88,16.51,2.18,.074,.7),e("bronce",12.46,.96,16.5,1.06,.23,.55),mt(i.mobiliario,"Brasas").block("carbon",12.46,1.19,16.5,.97,.012,.46);for(let l=0;l<13;l++)e("acero",12.01+l*.076,1.192,16.5,.019,.021,.485);const o=mt(i.cerramientos,"Apliques de patio");for(const l of[2,5.9,9.8,13.39])o.block("travertino",l,0,16.89,.67,2,.06),o.block("bronce",l,1.48,16.81,.18,.26,.125),o.block("luz",l,1.46,16.81,.144,.02,.117);for(const l of[11,13.92,7.27])r(l,0,16.46,.87);const c=mt(i.pisos,"Camino exterior");for(let l=0;l<6;l++)c.block("travertino",10.1,.003,10.03+l*.574,1.09,.013,.461);for(let l=0;l<6;l++)c.block("travertino",9.14-l*.84,.003,11.65,.744,.013,.59)}function B0(i,e,t=!0){const n=structuredClone(i),r=n.niveles[0];for(const[d,h]of[[n.habitaciones,e.zonas_base],[r.aberturas,e.vanos_base]])for(const u of h){const p=d.find(_=>_.id===u.id);if(!p||Object.keys(u).some(_=>JSON.stringify(u[_])!==JSON.stringify(p[_])))throw Error("Revisar referencia de Moderno "+u.id)}for(const[d,h]of Object.entries(dc(e)))n.materiales[d]={color_hex:h};const a=e.cambios.find(d=>d.zona==="frente").cierre_en_z,o=r.muros.find(d=>d.id==="REJ-C");delete o.patrones,Object.assign(o,{desde:[-1.55,a],hasta:[7.05,a],espesor:.15,normal_interior:[0,1]}),r.muros.push({id:"LAT-M",desde:[-1.55,.15],hasta:[-1.55,2.3],espesor:.12,normal_interior:[1,0],y_base:0});for(const d of r.muros)d.y_coronacion_extremos=d.id==="LAT-M"?[2.32,2.32]:[3.05,3.05],d.material=d.material_interior="cal",delete d.tramos_acabado_exterior_z;const c=r.aberturas.find(d=>d.id==="P-10");Object.assign(c,{segmento_xz:[[1.25,a],[3.15,a]],ancho:1.9,alto:2.35}),r.aberturas.push({id:"V-M",muro:o.id,segmento_xz:[[3.53,a],[6.61,a]],ancho:3.08,alto:1.44,y_inferior:.78,zonas:["HAB-01"]}),n.habitaciones.find(d=>d.id==="HAB-01").aberturas.push("V-M"),r.herreria.paños=[],r.elementos_estructurales=r.elementos_estructurales.filter(d=>d.id==="ESC-01"||d.id.startsWith("POSTE-")&&+d.id.slice(-1)>2);for(const d of r.elementos_estructurales)d.material="roble";for(const d of r.pisos)d.id!=="PIS-05"&&(d.material=["PIS-01","PIS-09"].includes(d.id)?"gres":"porcelana");t&&g0(n,e);const l=r.techos.find(d=>d.id==="CUB-002");l.material="arena";for(const d of l.vertices.slice(0,2))d[2]=.15;for(const d of[l.vertices[0],l.vertices[3]])d[0]=-1.55;r.techos=[l,...r.pisos.filter(d=>d.id!=="PIS-09").map(d=>({id:"LOSA-"+d.id,material:"cal",espesor:.19,vertices:d.limites.map(([h,u])=>[h,3.05,u])}))];for(const d of n.terreno_y_exterior.cerramientos)["CER-001","CER-002","CER-008"].includes(d.id)&&(d.material_interior=d.material_exterior="arena");return lc(n),n}function V0(i,e){for(const{id:n,segmento_xz:[[r,s],[a,o]],alto:c,y_inferior:l,ancho:d}of i.aberturas){let m=function(v,M,x,A,C,T,P){const y=(b,R,D)=>r===a?[p+g+D,l+R,_+b]:[p+b,l+R,_+g+D];Dt(e,n,v,[y(M,x,A),y(C,T,P)])};var t=m;if(["P-02","P-06","P-08","P-09"].includes(n))continue;const h=n.startsWith("V"),u=n==="P-10",p=Math.min(r,a),_=Math.min(s,o),g=["P-03","P-04","P-05"].includes(n)?0:["V-05","V-06","V-07","V-08","P-07"].includes(n)?-.075:.075,f=h?"bronce":"nogal";for(const v of[0,d-.045])m(f,v,0,-.049,v+.045,c,.049);if(m(f,.045,c-.045,-.049,d-.045,c,.049),h){m(f,.045,0,-.049,d-.045,.045,.049);const v=n==="V-M"?3:d>1?2:1;for(let M=1;M<v;M++)m(f,M*d/v-.018,.045,-.04,M*d/v+.018,c-.045,.04);m("cristal",.045,.045,-.006,d-.045,c-.045,.006),(n==="V-M"||n==="V-05"||n==="V-06")&&m("visillo",.045,n==="V-06"?c*.68:.045,n==="V-M"?.052:-.06,d-.045,c-.045,n==="V-M"?.06:-.052)}else{const v=u?2:1;for(let M=0;M<v;M++){const x=.045+(d-.09)*M/v,A=x+(d-.09)/v,C=e.length;m("roble",x+.003,.008,-.032,A-.003,c-.045,.032);for(let P=x+.135;P<A-.02;P+=.135)m("nogal",P,.01,-.035,P+.009,c-.046,-.032);const T=M?x+.08:A-.08;for(const P of[-.08,.06])m("bronce",T,.84,P,T+.026,u?1.77:1.05,P+.02);for(let P=C;P<e.length;P++)e[P].leaf=M?n+"/right":n}}}}function H0(i,e){const t=e.escaleras,n=i.calle.perfil_xy,r=4.8,s=r+6.8*2/3,a=u=>{const p=n.findIndex(([v])=>v>=u),[_,g]=n[p-1],[m,f]=n[p];return jt(g,f,(u-_)/(m-_))},o=u=>a(s)*(u-r)/(s-r),c=(u,p,_,g,m,f,v,M="gres")=>ii(t,u,M,[[p,f,g],[_,v,g],[_,v,m],[p,f,m]],-1.28);c("Descanso",.94,3.36,-.65,0,0,0),c("Giro",3.36,r,-2,0,0,0);for(let u=0;u<5;u++){const p=-2+u*.27,_=a(2.2)*(4-u)/5;c("ESC-EXT-001",.94,3.36,p,p+.27,_,_),Dt(t,"Peldaños","luz",[[1,_-.038,p-.009],[3.3,_-.023,p]])}const l=s-1.35;c("Rampa",r,l,-2,0,0,o(l)),c("Rampa",l,s,-1.45,0,o(l),o(s)),ii(t,"Rampa","gres",[[l,a(l),-2],[s,a(s),-2],[s,o(s),-1.45],[l,o(l),-1.45]],-1.28),ht(t,"Rampa","gres",[[l,a(l),-2],[l,o(l),-2],[l,o(l),-1.45]],[1,0,0]),ht(e.terreno,"Jardín","MAT-059",[[s,a(s),-2],[s,a(s),0],[s,0,0]],[-1,0,0]),ht(t,"Zócalo de fachada","arena",[[r,0,0],[s,o(s),0],[s,0,0]],[0,0,-1]);for(const u of[-1.94,-.1]){const p=(m,f)=>ii(t,"Pasamanos","bronce",[[m,o(m)+.89,u],[f,o(f)+.89,u],[f,o(f)+.89,u+.034],[m,o(m)+.89,u+.034]],[m,f,f,m].map(v=>o(v)+.85)),_=r+.035,g=u<-1?l:s-.1;p(_,g);for(let m=0;m<=5;m++){const f=jt(_,g,m/5);Dt(t,"Pasamanos","bronce",[[f-.017,o(f)-.01,u],[f+.017,o(f)+.85,u+.034]])}}const[[d],[h]]=i.terreno.franja_frontal;for(const[u,p]of[[d,.94],[s,13.95],[13.95,h]])ht(e.terreno,"Jardín","MAT-059",[[u,a(u),-2],[p,a(p),-2],[p,0,0],[u,0,0]],[0,1,0])}function G0(i,e,t=!0){const n=B0(i,e,t),r=n.niveles[0],s=cc(n);s.aberturas=[],V0(r,s.aberturas),s.escaleras=s.escaleras.filter(a=>a.id==="ESC-EXT-002"),s.terreno=s.terreno.filter(a=>a.id!=="Franja frontal"),H0(n.terreno_y_exterior,s),s.cielos_rasos=[];for(const a of r.pisos.filter(o=>o.id!=="PIS-09")){const[[o,c],,[l,d]]=a.limites;Dt(s.cielos_rasos,"Cielo "+a.id,a.id==="PIS-01"?"roble":"cal",[[o,2.94,c],[l,3.045,d]])}return F0(s,e,t),s}function k0(i,e){const t=i.habitaciones.find(s=>s.id===e.zona),n=xt(t.limites),r=n.map(s=>s.slice());for(const s of i.niveles[0].muros){if(s.patrones)continue;const a=s.desde[0]===s.hasta[0]?0:1,o=n[a].indexOf(s.desde[a]),[c,l]=xt([s.desde,s.hasta])[1-a];if(o<0||l<=n[1-a][0]||c>=n[1-a][1])continue;const d=o?-1:1;s.normal_interior&&s.normal_interior[a]!==d||(r[a][o]=n[a][o]+d*s.espesor*(s.normal_interior?1:.5))}return r}function W0(i){const e=[];for(const t of i.niveles[0].cielos_rasos){const[[n,r],[s,a]]=k0(i,t),[o,c]=t.modulo_xz,{y:l,espesor:d,ancho_perfil:h,perfil:u,id:p}=t,_=u?h/2:0,g=(m,f,v)=>(m==null?void 0:m[0])===f&&m[1]===v;for(let m=0;n+m*o<r-1e-6;m++){const f=n+m*o,v=Math.min(f+o,r);u&&Dt(e,p,u,[[f-_,l-d,s],[f+_,l+d,a]]);for(let M=0;s+M*c<a-1e-6;M++){const x=s+M*c,A=Math.min(x+c,a);if(v-f<=2*_||A-x<=2*_||(u&&Dt(e,p,u,[[f+_,l-d,x-_],[v-_,l+d,x+_]]),t.huecos_actuales.some(P=>g(P,m,M))))continue;const C=g(t.inclinado_actual,m,M)?h:0,T=[[f+_,l+d,x+_],[v-_,l+d,x+_],[v-_,l+d-C,A-_],[f+_,l+d-C,A-_]];ii(e,p,t.material,T,T.map(P=>P[1]-d))}}}return e}function X0(i){const e=i.vegetacion.find(o=>o.id==="VEG-005"),[t,n]=e.anclaje_xz,r=i.terreno.y_patio,s=li(5),a=[];for(let o=0;o<320;o++){const c=2*Math.PI*s(),l=Math.sqrt(s())*e.diametro/2,d=t+l*Math.cos(c),h=n+l*Math.sin(c);for(let u=0;u<4;u++){const p=e.altura*(.35+.65*s()),_=c+u*1.57,g=Math.cos(_)*p*.08,m=Math.sin(_)*p*.08,f=[...qt(d-g,r,h-m),...qt(d+g,r,h+m),...qt(d-5*m,r+p,h+5*g)];a.push({id:e.id,mat:e.materiales[o%e.materiales.length],xyz:f})}}return a}const j0=new oi().toNonIndexed(),Y0=new L(0,1,0),Ln=(i,e,t)=>new L(...qt(i,e,t));function Un(i,e,t,n,r,s,a=s){const o=r.clone().sub(n),c=new L(s,o.length(),a),l=new un().setFromUnitVectors(Y0,o.normalize()),d=new rt().compose(n.clone().lerp(r,.5),l,c),h=j0.attributes.position;for(let u=0;u<h.count;u+=3){const p=[];for(let _=u;_<u+3;_++)p.push(...new L().fromBufferAttribute(h,_).applyMatrix4(d).toArray());i.push({id:e,mat:t,xyz:p})}}function q0(i,e){var d;const t=[],n=i.herreria,r=n.marco;function s(h,u,p,_,g,m=[],f=!1){const[[v,M],[x,A]]=u,C=Math.hypot(x-v,A-M),T=(R,D)=>Ln(jt(v,x,R/C),p+D,jt(M,A,R/C)),P=R=>jt(..._,R/C),y=(R,D,U,H,F)=>Un(t,h,g,T(R,D),T(U,H),F);y(0,r/2,C,r/2,r),y(0,_[0]-r/2,C,_[1]-r/2,r);for(const R of[r/2,C-r/2])y(R,r,R,P(R)-r,r);if(m.includes(4)){const[R,D]=n.patrones.find(F=>F.id==="ORN-004").reticula,U=C/R,H=_[0]/D;for(let F=0;F<R;F++)for(let O=0;O<D;O++)F&&y(F*U,O*H,F*U,(O+1)*H,n.barrote),O&&y(F*U,O*H,(F+1)*U,O*H,n.barrote),y(F*U,O*H,(F+1)*U,(O+1)*H,n.diametro_ornamento),y(F*U,(O+1)*H,(F+1)*U,O*H,n.diametro_ornamento);return}const b=Math.round(C/n.separacion_ejes);for(let R=1;R<b;R++){const D=R*C/b;y(D,r,D,P(D)-r,n.barrote)}if(!f)for(const R of m){const D=n.patrones.find(H=>H.id==="ORN-00"+R);if(!(D!=null&&D.paso))continue;const U=Math.max(1,Math.floor(C/D.paso));for(let H=0;H<U;H++){const F=C/2+(H-(U-1)/2)*D.paso,O=D.centro_y_rel;for(const Y of[-1,1]){if(R===2){const G=F+Y*D.ancho/2;y(F,O-D.alto/2,G,O,n.diametro_ornamento),y(G,O,F,O+D.alto/2,n.diametro_ornamento)}const k=R===1?D.alto/2:n.marco,ee=R===1?O:O+Y*D.alto/2;let se=[F,ee];for(let G=1;G<=16;G++){const q=G/16,ce=k*(1-.82*q),pe=[F+Y*(k-ce*Math.cos(8*q)),ee+Y*ce*Math.sin(8*q)];y(...se,...pe,n.diametro_ornamento),se=pe}}}}}for(const h of n.paños)s(h.id,[h.desde,h.hasta],0,h.alturas,n.material,h.ornamentos);const a=(h,u)=>{const p=t.length;u();for(let _=p;_<t.length;_++)t[_].leaf=h},o=i.aberturas.find(h=>h.id==="P-10"),c=i.muros.find(h=>h.id===o.muro),l=[c.desde,...o.segmento_xz,c.hasta];for(let h=0;h<3;h++){const u=()=>s(h===1?o.id:c.id,[l[h],l[h+1]],c.y_base,c.y_coronacion_extremos,c.material,[1,2]);h===1?a(o.id,u):u()}for(const h of i.aberturas){const{id:u,segmento_xz:p,ancho:_,alto:g,y_inferior:m}=h,[[f,v],[M,x]]=p,A=(f+M)/2,C=(v+x)/2,T=i.muros.find(R=>R.id===h.muro),[P,y]=T.normal_interior??[0,0],b=(R,D=0)=>Ln(A+P*D,R,C+y*D);if(h.protector&&(s(u,p,m,[g,g],h.material,((d=h.detalle)==null?void 0:d.patron)==="ORN-004"?[4]:[],!0),h.vidrio===!0)){const R=T.espesor/2,D=h.detalle.vidrio,U=e[D].espesor;Un(t,u,D,b(m+r,R),b(m+g-r,R),f===M?U:_-2*r,f===M?_-2*r:U)}if(u==="P-07"){a(u,()=>s(u,p,m,[g,g],h.reja));for(const Y of[f+r/2,M-r/2])Un(t,u,h.material,Ln(Y,m,v+y*T.espesor/2),Ln(Y,m+g,v+y*T.espesor/2),r);Un(t,u,h.material,b(m+g-r,T.espesor/2),b(m+g,T.espesor/2),_-2*r,r);const{centro_xyz:R,normal_xz:D,inclinacion_grados:U}=h.actual,H=Ln(...R),F=U*Math.PI/180,O=Ln(-D[0]*Math.sin(F),Math.cos(F),-D[1]*Math.sin(F));Un(t,u,h.hoja,H.clone().addScaledVector(O,-g/2),H.clone().addScaledVector(O,g/2),r,_)}if(["P-01","P-03","P-04","P-05"].includes(u)){const R=T.espesor/2,D=h.material,U=h.marco??h.material;for(const[H,F]of p){const O=jt(H,A,r/_)+P*R,Y=jt(F,C,r/_)+y*R;Un(t,u,U,Ln(O,m,Y),Ln(O,m+g,Y),r)}Un(t,u,U,b(m+g-r,R),b(m+g,R),_-2*r,r),a(u,()=>Un(t,u,D,b(m,R),b(m+g-r,R),_-2*r,r))}}return t}function $0(i){const{position:e,normal:t}=i.attributes,n=new Float32Array(e.count*2);for(let r=0;r<e.count;r++){const s=Math.abs(t.getY(r))>.707,a=!s&&Math.abs(t.getX(r))>Math.abs(t.getZ(r));n[2*r]=a?-e.getZ(r):e.getX(r),n[2*r+1]=s?-e.getZ(r):e.getY(r)}i.setAttribute("uv",new ft(n,2))}function Z0(i,e,t){const n=li(411);i.strokeStyle="rgba(35,25,20,.48)",i.lineWidth=.002*e/t;for(let r=0;r<7;r++){let s=n()*e,a=n()*e,o=n()*2*Math.PI;i.beginPath(),i.moveTo(s,a);for(let c=0;c<34;c++)o+=(n()-.5)*1.5,s+=Math.cos(o)*6,a+=Math.sin(o)*6,i.lineTo(s,a);i.stroke()}}function K0(i,e,t=4){const n=new Map;return(r,s,a=!1,o=!1)=>{a&&!s&&(r="MAT-059");const c=i[r],l=s&&!/MAT-(010|020|021|030|045|049|050|051|055|059)$/.test(r),d=[r,l,a,o].join("/");if(n.has(d))return n.get(d);const h={name:r,roughness:c.rugosidad,metalness:c.metalicidad};if(c.transmision){const C=new lu({...h,color:c.color_hex,transmission:c.transmision,ior:c.ior,thickness:c.espesor});return n.set(d,C),C}const{size:u,meters:p,data:_,height:g}=R0(r,i,l,a&&l?e.pesos_actual:null,o),m=document.createElement("canvas");m.width=m.height=u;const f=m.getContext("2d");f.putImageData(new ImageData(_,u,u),0,0),l&&r==="MAT-004"&&Z0(f,u,p);const v=new ou(m);v.flipY=!1,v.colorSpace=Pt;const M=new ja(g,u,u,Jr);for(const C of[v,M])C.wrapS=C.wrapT=er,C.repeat.set(1/p,1/p),C.generateMipmaps=!0,C.magFilter=Yt,C.minFilter=yn,C.anisotropy=t,C.needsUpdate=!0;const x=a?.04:/MAT-(005|006|007|013|055)/.test(r)?.026:.009,A=new hr({...h,map:v,bumpMap:M,bumpScale:x});return n.set(d,A),A}}function J0(i,e,t,n){e.shadowMap.enabled=!0,e.shadowMap.type=Dl;const r=new mu(16774110,2.15);r.target.position.copy(t),r.position.copy(t).addScaledVector({x:-.65,y:1.2,z:.8},n),r.castShadow=!0,r.shadow.mapSize.set(2048,2048);const s=n*.75;Object.assign(r.shadow.camera,{left:-s,right:s,bottom:-s,top:s,near:.1,far:n*3}),r.shadow.camera.updateProjectionMatrix(),r.shadow.normalBias=.012,r.shadow.bias=-12e-5;const a=new uu(15988991,16772052,1.75);i.add(r,r.target,a);const o=[[2.22,2.64,-.51,16761211],[5.26,2.62,-.49,16761211],[10.9,2.35,3.1,16774103],[11.26,2.36,7.84,16764816],[7.55,2.58,3.7,16766884],[7.63,2.54,8.14,16766884],[8.77,2.33,.85,16770493],[11.2,2.1,15.86,16760435]].map(([c,l,d,h])=>{const u=new fu(h,0,3.5,2);return u.position.set(c,l,-d),i.add(u),u});return function(l,d){const h=d.atardecer;r.intensity=h?.38:2.15,r.color.setHex(h?16758138:16774110),a.intensity=h?.68:1.75,o.forEach((u,p)=>{const _=l&&(p!==6||d.bath)&&(p===2||p===6?d.tareas:d.ambiental);u.visible=_,u.intensity=_?h?2.8:1.15:0})}}function Q0(){const i=[],e=new Set;function t(s,a){const[o,c]=a.split("/"),l=s.geometry;l.computeBoundingBox();const d=s.userData.mode==="moderno",[h,u,p]={"P-10":d?c==="right"?[3.105,.075,1]:[1.295,.075,-1]:[1.675,0,-1],"P-01":[1.64,1.575,1],"P-03":[4.34,6.9,1],"P-04":[6.39,5.78,-1],"P-05":[7.11,6.9,-1],"P-07":[9.69,d?9.525:9.6,1],"P-11":[8,1.575,0]}[o],_=new L(h,0,-u);l.translate(-h,0,u),s.position.copy(_),s.userData.door=o,i.push({mesh:s,pivot:_,turn:p,id:o,t:0})}function n(s,a){a?e.add(s):e.delete(s)}function r(s,a){let o=!1;for(const c of i){const l=Number(e.has(c.id));if(c.t===l)continue;c.t+=Math.sign(l-c.t)*Math.min(Math.abs(l-c.t),a?1:s/.38);const d=c.t*c.t*(3-2*c.t);c.turn?c.mesh.rotation.y=c.turn*d*Math.PI/2:c.mesh.position.x=c.pivot.x-.88*d,o=!0}return o}return{register:t,set:n,tick:r,isOpen:s=>e.has(s)}}function vl(i,e,t,n,r=!1){const s=new $t;s.setAttribute("position",new ft(t,3)),s.setAttribute("color",new ft(n,3)),s.computeVertexNormals();const a=r?hr:Wa,o=new It(s,new a({vertexColors:!0,side:Bt}));o.name=e,o.receiveShadow=r,i.add(o)}function e_(i){const e=new ni;i.add(e);const t=new It(new ts(1,48,24),new An({side:Bt,depthWrite:!1,uniforms:{dusk:{value:0}},vertexShader:`
      varying vec3 ray;
      void main(){
        ray=position;
        vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
        gl_Position=p.xyww;
      }`,fragmentShader:`
      varying vec3 ray;
      uniform float dusk;
      void main(){
        vec3 d=normalize(ray);
        float h=pow(clamp(d.y,0.,1.),.56);
        vec3 day=mix(vec3(.86,.95,1.),vec3(.15,.55,.96),h);
        vec3 evening=mix(vec3(1.,.50,.27),vec3(.12,.16,.35),h);
        vec3 sun=normalize(vec3(.97,mix(.61,.31,dusk),-1.));
        float a=distance(d,sun);
        vec3 color=mix(day,evening,dusk)+vec3(1.,.82,.49)*(.45*exp(-11.*a)+2.*(1.-smoothstep(.033,.036,a)));
        gl_FragColor=vec4(color,1.);
        #include <colorspace_fragment>
      }`}));t.frustumCulled=!1,t.renderOrder=-10,t.name="Cielo",i.add(t),i.fog=new Xa(14873852,24,140);const n=li(52);for(const o of[0,1]){const c=[],l=[],h=[];for(let u=0;u<240;u++){const p=u*2*Math.PI/240,_=p+o*1.71,g=12+7*o+4.5*Math.sin(4*_)+3.2*Math.cos(7*_)+1.8*Math.sin(12*_)+.77*Math.sin(29*_)+n()*1.15,m=[];for(let f=0;f<=6;f++){const v=f/6,M=32+v*29+o*32+n()*2.6;m.push([6+M*Math.cos(p),-2+(g+2)*v+(1-v)*n()*2,-5+M*Math.sin(p)])}h.push(m)}for(let u=0;u<240;u++)for(let p=0;p<6;p++){const _=h[u],g=h[(u+1)%240],m=new We(o?"#568097":"#477c6b").multiplyScalar(.84+.18*n()+.13*Math.cos(u*.46));for(const f of[_[p],_[p+1],g[p+1],g[p+1],g[p],_[p]])c.push(...f),l.push(...m.clone().lerp(new We("#98aea3"),Math.max(0,f[1]/55)).toArray())}vl(e,"Sierra "+o,c,l)}const r=[],s=[];function a(o,c,l,d,h,u,p){const _=new We(p);for(const[g,m,f]of[[o,l,h],[c,l,h],[c,d,u],[o,l,h],[c,d,u],[o,d,u]])r.push(g,f,-m),s.push(..._.toArray())}a(-74,84,-67,75,-1.44,-1.44,"#94ad70"),a(-53,-4,-7,-2,-1.25,-1.25,"#686e71"),a(17,60,-7,-2,.08,.08,"#686e71"),a(-9,-4,-2,52,-1.25,-1.25,"#616972");for(const o of[-9.37,-4])a(o,o+.37,-2,52,-1.219,-1.219,"#c1baab");for(let o=0;o<50;o+=4)a(-6.54,-6.46,o,o+1.85,-1.238,-1.238,"#ffe5a1");return a(-3.63,-1.9,-2,17,-1.15,.005,"#86a15b"),a(-1.9,15.85,17.01,42,-.01,-1.32,"#8fae68"),a(15.86,45,-1,32,-.1,-1.37,"#88a662"),vl(e,"Carretera lateral",r,s,!0),{group:e,update(o){t.material.uniforms.dusk.value=Number(o),i.fog.color.set(o?16104339:14873852)}}}function t_(i){const e=new ni,t=li(124),n=new Map,r=new Qr(.74,1,1,10),s=new $r(1,1),a=new $r(1,0),o=new Mt,c=new L(0,1,0);function l(M,x,A,C,T,P){o.position.set(C[0],C[1],-C[2]),o.scale.set(...T),P?o.quaternion.setFromUnitVectors(c,P):o.rotation.set(t()*.8,t()*Math.PI,t()*.7),o.updateMatrix(),n.has(M)||n.set(M,[]),n.get(M).push({name:x,matrix:o.matrix.clone(),color:new We(A).multiplyScalar(.74+t()*.38)})}function d(M,x,A,C="#76543b"){const T=new L(x[0]-M[0],x[1]-M[1],M[2]-x[2]);l(r,"Ramas",C,M.map((P,y)=>(P+x[y])/2),[A,T.length(),A],T.normalize())}const h=M=>i.vegetacion.find(x=>x.id===M).anclaje_xz,[u,p]=h("VEG-001"),_=[u-.14,2.23,p+.06];d([u,0,p],_,.31);for(let M=0;M<10;M++){const x=M*2.4,A=Math.cos(x),C=Math.sin(x);d([u,.19,p],[u+.8*A,.02,p+.8*C],.092);const T=[u+A*.92,3.27+t(),p+C*.92];d(_,T,.178);for(let P=0;P<4;P++){const y=x+(t()-.5)*1.55,b=.57+t()*2.58,R=[u+Math.sin(y)*b,7.7-b*.83+t()*.55,p+Math.cos(y)*b],D=[R[0],R[1]-1,R[2]];d(T,D,.083),l(s,"Copa","#3e7038",R,[1.32,.99,1.23]);for(let U=0;U<56;U++){const H=t()*6.283,F=t()*2-1,O=Math.sqrt(1-F*F),Y=[R[0]+1.2*O*Math.cos(H),R[1]+F*.96,R[2]+1.13*O*Math.sin(H)];l(a,"Follaje",F>.3?"#779a3d":"#48782d",Y,[.24,.087,.19])}}}const[g,m]=h("VEG-002");for(let M=0;M<6;M++){const x=g+Math.cos(M*2.4)*.21,A=m+Math.sin(M*2.4)*.21,C=M===0?2.4:.55+t()*1.55;d([g,0,m],[x,.47,A],.079,"#527039"),d([x,.43,A],[x,C,A],.083,"#63884b"),l(s,"Cactus","#83a452",[x,C,A],[.063,.084,.063])}for(const M of["VEG-004","VEG-006"]){const[x,A]=h(M);for(let C=0;C<32;C++)l(a,"Arbustos","#669147",[x+t()-.5,(M==="VEG-004"?.85:0)+t()*.35,A+t()-.5],[.19,.16,.16])}const[f,v]=h("VEG-007");d([f,0,v],[f-.13,.59,v],.26);for(const[M,x]of n){const A=new iu(M,new hr({roughness:.9}),x.length);A.name=M===r?"Troncos y cactus":"Follaje",x.forEach(({matrix:C,color:T},P)=>{A.setMatrixAt(P,C),A.setColorAt(P,T)}),A.castShadow=A.receiveShadow=!0,e.add(A)}return e}const xl={type:"change"},Qa={type:"start"},uc={type:"end"},Or=new Ga,Ml=new Nn,n_=Math.cos(70*Qi.DEG2RAD),pt=new L,Rt=2*Math.PI,tt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Vs=1e-6;class i_ extends vu{constructor(e,t=null){super(e,t),this.state=tt.NONE,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ci.ROTATE,MIDDLE:Ci.DOLLY,RIGHT:Ci.PAN},this.touches={ONE:Ti.ROTATE,TWO:Ti.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new un,this._lastTargetPosition=new L,this._quat=new un().setFromUnitVectors(e.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Go,this._sphericalDelta=new Go,this._scale=1,this._panOffset=new L,this._rotateStart=new Fe,this._rotateEnd=new Fe,this._rotateDelta=new Fe,this._panStart=new Fe,this._panEnd=new Fe,this._panDelta=new Fe,this._dollyStart=new Fe,this._dollyEnd=new Fe,this._dollyDelta=new Fe,this._dollyDirection=new L,this._mouse=new Fe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=s_.bind(this),this._onPointerDown=r_.bind(this),this._onPointerUp=a_.bind(this),this._onContextMenu=f_.bind(this),this._onMouseWheel=c_.bind(this),this._onKeyDown=d_.bind(this),this._onTouchStart=u_.bind(this),this._onTouchMove=h_.bind(this),this._onMouseDown=o_.bind(this),this._onMouseMove=l_.bind(this),this._interceptControlDown=p_.bind(this),this._interceptControlUp=m_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(xl),this.update(),this.state=tt.NONE}update(e=null){const t=this.object.position;pt.copy(t).sub(this.target),pt.applyQuaternion(this._quat),this._spherical.setFromVector3(pt),this.autoRotate&&this.state===tt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=Rt:n>Math.PI&&(n-=Rt),r<-Math.PI?r+=Rt:r>Math.PI&&(r-=Rt),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(pt.setFromSpherical(this._spherical),pt.applyQuaternion(this._quatInverse),t.copy(this.target).add(pt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=pt.length();a=this._clampDistance(o*this._scale);const c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),s=!!c}else if(this.object.isOrthographicCamera){const o=new L(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=c!==this.object.zoom;const l=new L(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=pt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Or.origin.copy(this.object.position),Or.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Or.direction))<n_?this.object.lookAt(this.target):(Ml.setFromNormalAndCoplanarPoint(this.object.up,this.target),Or.intersectPlane(Ml,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Vs||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Vs||this._lastTargetPosition.distanceToSquared(this.target)>Vs?(this.dispatchEvent(xl),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Rt/60*this.autoRotateSpeed*e:Rt/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){pt.setFromMatrixColumn(t,0),pt.multiplyScalar(-e),this._panOffset.add(pt)}_panUp(e,t){this.screenSpacePanning===!0?pt.setFromMatrixColumn(t,1):(pt.setFromMatrixColumn(t,0),pt.crossVectors(this.object.up,pt)),pt.multiplyScalar(e),this._panOffset.add(pt)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const r=this.object.position;pt.copy(r).sub(this.target);let s=pt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),r=e-n.left,s=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Rt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Rt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Rt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Rt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Rt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Rt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),r=.5*(e.pageX+n.x),s=.5*(e.pageY+n.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Rt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Rt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Fe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function r_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function s_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function a_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(uc),this.state=tt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function o_(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ci.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=tt.DOLLY;break;case Ci.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=tt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=tt.ROTATE}break;case Ci.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=tt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=tt.PAN}break;default:this.state=tt.NONE}this.state!==tt.NONE&&this.dispatchEvent(Qa)}function l_(i){switch(this.state){case tt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case tt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case tt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function c_(i){this.enabled===!1||this.enableZoom===!1||this.state!==tt.NONE||(i.preventDefault(),this.dispatchEvent(Qa),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(uc))}function d_(i){this.enabled!==!1&&this._handleKeyDown(i)}function u_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ti.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=tt.TOUCH_ROTATE;break;case Ti.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=tt.TOUCH_PAN;break;default:this.state=tt.NONE}break;case 2:switch(this.touches.TWO){case Ti.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=tt.TOUCH_DOLLY_PAN;break;case Ti.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=tt.TOUCH_DOLLY_ROTATE;break;default:this.state=tt.NONE}break;default:this.state=tt.NONE}this.state!==tt.NONE&&this.dispatchEvent(Qa)}function h_(i){switch(this._trackPointer(i),this.state){case tt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case tt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case tt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case tt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=tt.NONE}}function f_(i){this.enabled!==!1&&i.preventDefault()}function p_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function m_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}/**
 * lil-gui
 * https://lil-gui.georgealways.com
 * @version 0.20.0
 * @author George Michael Brower
 * @license MIT
 */class cn{constructor(e,t,n,r,s="div"){this.parent=e,this.object=t,this.property=n,this._disabled=!1,this._hidden=!1,this.initialValue=this.getValue(),this.domElement=document.createElement(s),this.domElement.classList.add("controller"),this.domElement.classList.add(r),this.$name=document.createElement("div"),this.$name.classList.add("name"),cn.nextNameID=cn.nextNameID||0,this.$name.id=`lil-gui-name-${++cn.nextNameID}`,this.$widget=document.createElement("div"),this.$widget.classList.add("widget"),this.$disable=this.$widget,this.domElement.appendChild(this.$name),this.domElement.appendChild(this.$widget),this.domElement.addEventListener("keydown",a=>a.stopPropagation()),this.domElement.addEventListener("keyup",a=>a.stopPropagation()),this.parent.children.push(this),this.parent.controllers.push(this),this.parent.$children.appendChild(this.domElement),this._listenCallback=this._listenCallback.bind(this),this.name(n)}name(e){return this._name=e,this.$name.textContent=e,this}onChange(e){return this._onChange=e,this}_callOnChange(){this.parent._callOnChange(this),this._onChange!==void 0&&this._onChange.call(this,this.getValue()),this._changed=!0}onFinishChange(e){return this._onFinishChange=e,this}_callOnFinishChange(){this._changed&&(this.parent._callOnFinishChange(this),this._onFinishChange!==void 0&&this._onFinishChange.call(this,this.getValue())),this._changed=!1}reset(){return this.setValue(this.initialValue),this._callOnFinishChange(),this}enable(e=!0){return this.disable(!e)}disable(e=!0){return e===this._disabled?this:(this._disabled=e,this.domElement.classList.toggle("disabled",e),this.$disable.toggleAttribute("disabled",e),this)}show(e=!0){return this._hidden=!e,this.domElement.style.display=this._hidden?"none":"",this}hide(){return this.show(!1)}options(e){const t=this.parent.add(this.object,this.property,e);return t.name(this._name),this.destroy(),t}min(e){return this}max(e){return this}step(e){return this}decimals(e){return this}listen(e=!0){return this._listening=e,this._listenCallbackID!==void 0&&(cancelAnimationFrame(this._listenCallbackID),this._listenCallbackID=void 0),this._listening&&this._listenCallback(),this}_listenCallback(){this._listenCallbackID=requestAnimationFrame(this._listenCallback);const e=this.save();e!==this._listenPrevValue&&this.updateDisplay(),this._listenPrevValue=e}getValue(){return this.object[this.property]}setValue(e){return this.getValue()!==e&&(this.object[this.property]=e,this._callOnChange(),this.updateDisplay()),this}updateDisplay(){return this}load(e){return this.setValue(e),this._callOnFinishChange(),this}save(){return this.getValue()}destroy(){this.listen(!1),this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.controllers.splice(this.parent.controllers.indexOf(this),1),this.parent.$children.removeChild(this.domElement)}}class __ extends cn{constructor(e,t,n){super(e,t,n,"boolean","label"),this.$input=document.createElement("input"),this.$input.setAttribute("type","checkbox"),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$widget.appendChild(this.$input),this.$input.addEventListener("change",()=>{this.setValue(this.$input.checked),this._callOnFinishChange()}),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.checked=this.getValue(),this}}function Ia(i){let e,t;return(e=i.match(/(#|0x)?([a-f0-9]{6})/i))?t=e[2]:(e=i.match(/rgb\(\s*(\d*)\s*,\s*(\d*)\s*,\s*(\d*)\s*\)/))?t=parseInt(e[1]).toString(16).padStart(2,0)+parseInt(e[2]).toString(16).padStart(2,0)+parseInt(e[3]).toString(16).padStart(2,0):(e=i.match(/^#?([a-f0-9])([a-f0-9])([a-f0-9])$/i))&&(t=e[1]+e[1]+e[2]+e[2]+e[3]+e[3]),t?"#"+t:!1}const g_={isPrimitive:!0,match:i=>typeof i=="string",fromHexString:Ia,toHexString:Ia},or={isPrimitive:!0,match:i=>typeof i=="number",fromHexString:i=>parseInt(i.substring(1),16),toHexString:i=>"#"+i.toString(16).padStart(6,0)},v_={isPrimitive:!1,match:i=>Array.isArray(i),fromHexString(i,e,t=1){const n=or.fromHexString(i);e[0]=(n>>16&255)/255*t,e[1]=(n>>8&255)/255*t,e[2]=(n&255)/255*t},toHexString([i,e,t],n=1){n=255/n;const r=i*n<<16^e*n<<8^t*n<<0;return or.toHexString(r)}},x_={isPrimitive:!1,match:i=>Object(i)===i,fromHexString(i,e,t=1){const n=or.fromHexString(i);e.r=(n>>16&255)/255*t,e.g=(n>>8&255)/255*t,e.b=(n&255)/255*t},toHexString({r:i,g:e,b:t},n=1){n=255/n;const r=i*n<<16^e*n<<8^t*n<<0;return or.toHexString(r)}},M_=[g_,or,v_,x_];function y_(i){return M_.find(e=>e.match(i))}class b_ extends cn{constructor(e,t,n,r){super(e,t,n,"color"),this.$input=document.createElement("input"),this.$input.setAttribute("type","color"),this.$input.setAttribute("tabindex",-1),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$text=document.createElement("input"),this.$text.setAttribute("type","text"),this.$text.setAttribute("spellcheck","false"),this.$text.setAttribute("aria-labelledby",this.$name.id),this.$display=document.createElement("div"),this.$display.classList.add("display"),this.$display.appendChild(this.$input),this.$widget.appendChild(this.$display),this.$widget.appendChild(this.$text),this._format=y_(this.initialValue),this._rgbScale=r,this._initialValueHexString=this.save(),this._textFocused=!1,this.$input.addEventListener("input",()=>{this._setValueFromHexString(this.$input.value)}),this.$input.addEventListener("blur",()=>{this._callOnFinishChange()}),this.$text.addEventListener("input",()=>{const s=Ia(this.$text.value);s&&this._setValueFromHexString(s)}),this.$text.addEventListener("focus",()=>{this._textFocused=!0,this.$text.select()}),this.$text.addEventListener("blur",()=>{this._textFocused=!1,this.updateDisplay(),this._callOnFinishChange()}),this.$disable=this.$text,this.updateDisplay()}reset(){return this._setValueFromHexString(this._initialValueHexString),this}_setValueFromHexString(e){if(this._format.isPrimitive){const t=this._format.fromHexString(e);this.setValue(t)}else this._format.fromHexString(e,this.getValue(),this._rgbScale),this._callOnChange(),this.updateDisplay()}save(){return this._format.toHexString(this.getValue(),this._rgbScale)}load(e){return this._setValueFromHexString(e),this._callOnFinishChange(),this}updateDisplay(){return this.$input.value=this._format.toHexString(this.getValue(),this._rgbScale),this._textFocused||(this.$text.value=this.$input.value.substring(1)),this.$display.style.backgroundColor=this.$input.value,this}}class Hs extends cn{constructor(e,t,n){super(e,t,n,"function"),this.$button=document.createElement("button"),this.$button.appendChild(this.$name),this.$widget.appendChild(this.$button),this.$button.addEventListener("click",r=>{r.preventDefault(),this.getValue().call(this.object),this._callOnChange()}),this.$button.addEventListener("touchstart",()=>{},{passive:!0}),this.$disable=this.$button}}class E_ extends cn{constructor(e,t,n,r,s,a){super(e,t,n,"number"),this._initInput(),this.min(r),this.max(s);const o=a!==void 0;this.step(o?a:this._getImplicitStep(),o),this.updateDisplay()}decimals(e){return this._decimals=e,this.updateDisplay(),this}min(e){return this._min=e,this._onUpdateMinMax(),this}max(e){return this._max=e,this._onUpdateMinMax(),this}step(e,t=!0){return this._step=e,this._stepExplicit=t,this}updateDisplay(){const e=this.getValue();if(this._hasSlider){let t=(e-this._min)/(this._max-this._min);t=Math.max(0,Math.min(t,1)),this.$fill.style.width=t*100+"%"}return this._inputFocused||(this.$input.value=this._decimals===void 0?e:e.toFixed(this._decimals)),this}_initInput(){this.$input=document.createElement("input"),this.$input.setAttribute("type","text"),this.$input.setAttribute("aria-labelledby",this.$name.id),window.matchMedia("(pointer: coarse)").matches&&(this.$input.setAttribute("type","number"),this.$input.setAttribute("step","any")),this.$widget.appendChild(this.$input),this.$disable=this.$input;const t=()=>{let v=parseFloat(this.$input.value);isNaN(v)||(this._stepExplicit&&(v=this._snap(v)),this.setValue(this._clamp(v)))},n=v=>{const M=parseFloat(this.$input.value);isNaN(M)||(this._snapClampSetValue(M+v),this.$input.value=this.getValue())},r=v=>{v.key==="Enter"&&this.$input.blur(),v.code==="ArrowUp"&&(v.preventDefault(),n(this._step*this._arrowKeyMultiplier(v))),v.code==="ArrowDown"&&(v.preventDefault(),n(this._step*this._arrowKeyMultiplier(v)*-1))},s=v=>{this._inputFocused&&(v.preventDefault(),n(this._step*this._normalizeMouseWheel(v)))};let a=!1,o,c,l,d,h;const u=5,p=v=>{o=v.clientX,c=l=v.clientY,a=!0,d=this.getValue(),h=0,window.addEventListener("mousemove",_),window.addEventListener("mouseup",g)},_=v=>{if(a){const M=v.clientX-o,x=v.clientY-c;Math.abs(x)>u?(v.preventDefault(),this.$input.blur(),a=!1,this._setDraggingStyle(!0,"vertical")):Math.abs(M)>u&&g()}if(!a){const M=v.clientY-l;h-=M*this._step*this._arrowKeyMultiplier(v),d+h>this._max?h=this._max-d:d+h<this._min&&(h=this._min-d),this._snapClampSetValue(d+h)}l=v.clientY},g=()=>{this._setDraggingStyle(!1,"vertical"),this._callOnFinishChange(),window.removeEventListener("mousemove",_),window.removeEventListener("mouseup",g)},m=()=>{this._inputFocused=!0},f=()=>{this._inputFocused=!1,this.updateDisplay(),this._callOnFinishChange()};this.$input.addEventListener("input",t),this.$input.addEventListener("keydown",r),this.$input.addEventListener("wheel",s,{passive:!1}),this.$input.addEventListener("mousedown",p),this.$input.addEventListener("focus",m),this.$input.addEventListener("blur",f)}_initSlider(){this._hasSlider=!0,this.$slider=document.createElement("div"),this.$slider.classList.add("slider"),this.$fill=document.createElement("div"),this.$fill.classList.add("fill"),this.$slider.appendChild(this.$fill),this.$widget.insertBefore(this.$slider,this.$input),this.domElement.classList.add("hasSlider");const e=(f,v,M,x,A)=>(f-v)/(M-v)*(A-x)+x,t=f=>{const v=this.$slider.getBoundingClientRect();let M=e(f,v.left,v.right,this._min,this._max);this._snapClampSetValue(M)},n=f=>{this._setDraggingStyle(!0),t(f.clientX),window.addEventListener("mousemove",r),window.addEventListener("mouseup",s)},r=f=>{t(f.clientX)},s=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener("mousemove",r),window.removeEventListener("mouseup",s)};let a=!1,o,c;const l=f=>{f.preventDefault(),this._setDraggingStyle(!0),t(f.touches[0].clientX),a=!1},d=f=>{f.touches.length>1||(this._hasScrollBar?(o=f.touches[0].clientX,c=f.touches[0].clientY,a=!0):l(f),window.addEventListener("touchmove",h,{passive:!1}),window.addEventListener("touchend",u))},h=f=>{if(a){const v=f.touches[0].clientX-o,M=f.touches[0].clientY-c;Math.abs(v)>Math.abs(M)?l(f):(window.removeEventListener("touchmove",h),window.removeEventListener("touchend",u))}else f.preventDefault(),t(f.touches[0].clientX)},u=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener("touchmove",h),window.removeEventListener("touchend",u)},p=this._callOnFinishChange.bind(this),_=400;let g;const m=f=>{if(Math.abs(f.deltaX)<Math.abs(f.deltaY)&&this._hasScrollBar)return;f.preventDefault();const M=this._normalizeMouseWheel(f)*this._step;this._snapClampSetValue(this.getValue()+M),this.$input.value=this.getValue(),clearTimeout(g),g=setTimeout(p,_)};this.$slider.addEventListener("mousedown",n),this.$slider.addEventListener("touchstart",d,{passive:!1}),this.$slider.addEventListener("wheel",m,{passive:!1})}_setDraggingStyle(e,t="horizontal"){this.$slider&&this.$slider.classList.toggle("active",e),document.body.classList.toggle("lil-gui-dragging",e),document.body.classList.toggle(`lil-gui-${t}`,e)}_getImplicitStep(){return this._hasMin&&this._hasMax?(this._max-this._min)/1e3:.1}_onUpdateMinMax(){!this._hasSlider&&this._hasMin&&this._hasMax&&(this._stepExplicit||this.step(this._getImplicitStep(),!1),this._initSlider(),this.updateDisplay())}_normalizeMouseWheel(e){let{deltaX:t,deltaY:n}=e;return Math.floor(e.deltaY)!==e.deltaY&&e.wheelDelta&&(t=0,n=-e.wheelDelta/120,n*=this._stepExplicit?1:10),t+-n}_arrowKeyMultiplier(e){let t=this._stepExplicit?1:10;return e.shiftKey?t*=10:e.altKey&&(t/=10),t}_snap(e){let t=0;return this._hasMin?t=this._min:this._hasMax&&(t=this._max),e-=t,e=Math.round(e/this._step)*this._step,e+=t,e=parseFloat(e.toPrecision(15)),e}_clamp(e){return e<this._min&&(e=this._min),e>this._max&&(e=this._max),e}_snapClampSetValue(e){this.setValue(this._clamp(this._snap(e)))}get _hasScrollBar(){const e=this.parent.root.$children;return e.scrollHeight>e.clientHeight}get _hasMin(){return this._min!==void 0}get _hasMax(){return this._max!==void 0}}class S_ extends cn{constructor(e,t,n,r){super(e,t,n,"option"),this.$select=document.createElement("select"),this.$select.setAttribute("aria-labelledby",this.$name.id),this.$display=document.createElement("div"),this.$display.classList.add("display"),this.$select.addEventListener("change",()=>{this.setValue(this._values[this.$select.selectedIndex]),this._callOnFinishChange()}),this.$select.addEventListener("focus",()=>{this.$display.classList.add("focus")}),this.$select.addEventListener("blur",()=>{this.$display.classList.remove("focus")}),this.$widget.appendChild(this.$select),this.$widget.appendChild(this.$display),this.$disable=this.$select,this.options(r)}options(e){return this._values=Array.isArray(e)?e:Object.values(e),this._names=Array.isArray(e)?e:Object.keys(e),this.$select.replaceChildren(),this._names.forEach(t=>{const n=document.createElement("option");n.textContent=t,this.$select.appendChild(n)}),this.updateDisplay(),this}updateDisplay(){const e=this.getValue(),t=this._values.indexOf(e);return this.$select.selectedIndex=t,this.$display.textContent=t===-1?e:this._names[t],this}}class A_ extends cn{constructor(e,t,n){super(e,t,n,"string"),this.$input=document.createElement("input"),this.$input.setAttribute("type","text"),this.$input.setAttribute("spellcheck","false"),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$input.addEventListener("input",()=>{this.setValue(this.$input.value)}),this.$input.addEventListener("keydown",r=>{r.code==="Enter"&&this.$input.blur()}),this.$input.addEventListener("blur",()=>{this._callOnFinishChange()}),this.$widget.appendChild(this.$input),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.value=this.getValue(),this}}var T_=`.lil-gui {
  font-family: var(--font-family);
  font-size: var(--font-size);
  line-height: 1;
  font-weight: normal;
  font-style: normal;
  text-align: left;
  color: var(--text-color);
  user-select: none;
  -webkit-user-select: none;
  touch-action: manipulation;
  --background-color: #1f1f1f;
  --text-color: #ebebeb;
  --title-background-color: #111111;
  --title-text-color: #ebebeb;
  --widget-color: #424242;
  --hover-color: #4f4f4f;
  --focus-color: #595959;
  --number-color: #2cc9ff;
  --string-color: #a2db3c;
  --font-size: 11px;
  --input-font-size: 11px;
  --font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
  --font-family-mono: Menlo, Monaco, Consolas, "Droid Sans Mono", monospace;
  --padding: 4px;
  --spacing: 4px;
  --widget-height: 20px;
  --title-height: calc(var(--widget-height) + var(--spacing) * 1.25);
  --name-width: 45%;
  --slider-knob-width: 2px;
  --slider-input-width: 27%;
  --color-input-width: 27%;
  --slider-input-min-width: 45px;
  --color-input-min-width: 45px;
  --folder-indent: 7px;
  --widget-padding: 0 0 0 3px;
  --widget-border-radius: 2px;
  --checkbox-size: calc(0.75 * var(--widget-height));
  --scrollbar-width: 5px;
}
.lil-gui, .lil-gui * {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
.lil-gui.root {
  width: var(--width, 245px);
  display: flex;
  flex-direction: column;
  background: var(--background-color);
}
.lil-gui.root > .title {
  background: var(--title-background-color);
  color: var(--title-text-color);
}
.lil-gui.root > .children {
  overflow-x: hidden;
  overflow-y: auto;
}
.lil-gui.root > .children::-webkit-scrollbar {
  width: var(--scrollbar-width);
  height: var(--scrollbar-width);
  background: var(--background-color);
}
.lil-gui.root > .children::-webkit-scrollbar-thumb {
  border-radius: var(--scrollbar-width);
  background: var(--focus-color);
}
@media (pointer: coarse) {
  .lil-gui.allow-touch-styles, .lil-gui.allow-touch-styles .lil-gui {
    --widget-height: 28px;
    --padding: 6px;
    --spacing: 6px;
    --font-size: 13px;
    --input-font-size: 16px;
    --folder-indent: 10px;
    --scrollbar-width: 7px;
    --slider-input-min-width: 50px;
    --color-input-min-width: 65px;
  }
}
.lil-gui.force-touch-styles, .lil-gui.force-touch-styles .lil-gui {
  --widget-height: 28px;
  --padding: 6px;
  --spacing: 6px;
  --font-size: 13px;
  --input-font-size: 16px;
  --folder-indent: 10px;
  --scrollbar-width: 7px;
  --slider-input-min-width: 50px;
  --color-input-min-width: 65px;
}
.lil-gui.autoPlace {
  max-height: 100%;
  position: fixed;
  top: 0;
  right: 15px;
  z-index: 1001;
}

.lil-gui .controller {
  display: flex;
  align-items: center;
  padding: 0 var(--padding);
  margin: var(--spacing) 0;
}
.lil-gui .controller.disabled {
  opacity: 0.5;
}
.lil-gui .controller.disabled, .lil-gui .controller.disabled * {
  pointer-events: none !important;
}
.lil-gui .controller > .name {
  min-width: var(--name-width);
  flex-shrink: 0;
  white-space: pre;
  padding-right: var(--spacing);
  line-height: var(--widget-height);
}
.lil-gui .controller .widget {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  min-height: var(--widget-height);
}
.lil-gui .controller.string input {
  color: var(--string-color);
}
.lil-gui .controller.boolean {
  cursor: pointer;
}
.lil-gui .controller.color .display {
  width: 100%;
  height: var(--widget-height);
  border-radius: var(--widget-border-radius);
  position: relative;
}
@media (hover: hover) {
  .lil-gui .controller.color .display:hover:before {
    content: " ";
    display: block;
    position: absolute;
    border-radius: var(--widget-border-radius);
    border: 1px solid #fff9;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
  }
}
.lil-gui .controller.color input[type=color] {
  opacity: 0;
  width: 100%;
  height: 100%;
  cursor: pointer;
}
.lil-gui .controller.color input[type=text] {
  margin-left: var(--spacing);
  font-family: var(--font-family-mono);
  min-width: var(--color-input-min-width);
  width: var(--color-input-width);
  flex-shrink: 0;
}
.lil-gui .controller.option select {
  opacity: 0;
  position: absolute;
  width: 100%;
  max-width: 100%;
}
.lil-gui .controller.option .display {
  position: relative;
  pointer-events: none;
  border-radius: var(--widget-border-radius);
  height: var(--widget-height);
  line-height: var(--widget-height);
  max-width: 100%;
  overflow: hidden;
  word-break: break-all;
  padding-left: 0.55em;
  padding-right: 1.75em;
  background: var(--widget-color);
}
@media (hover: hover) {
  .lil-gui .controller.option .display.focus {
    background: var(--focus-color);
  }
}
.lil-gui .controller.option .display.active {
  background: var(--focus-color);
}
.lil-gui .controller.option .display:after {
  font-family: "lil-gui";
  content: "↕";
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  padding-right: 0.375em;
}
.lil-gui .controller.option .widget,
.lil-gui .controller.option select {
  cursor: pointer;
}
@media (hover: hover) {
  .lil-gui .controller.option .widget:hover .display {
    background: var(--hover-color);
  }
}
.lil-gui .controller.number input {
  color: var(--number-color);
}
.lil-gui .controller.number.hasSlider input {
  margin-left: var(--spacing);
  width: var(--slider-input-width);
  min-width: var(--slider-input-min-width);
  flex-shrink: 0;
}
.lil-gui .controller.number .slider {
  width: 100%;
  height: var(--widget-height);
  background: var(--widget-color);
  border-radius: var(--widget-border-radius);
  padding-right: var(--slider-knob-width);
  overflow: hidden;
  cursor: ew-resize;
  touch-action: pan-y;
}
@media (hover: hover) {
  .lil-gui .controller.number .slider:hover {
    background: var(--hover-color);
  }
}
.lil-gui .controller.number .slider.active {
  background: var(--focus-color);
}
.lil-gui .controller.number .slider.active .fill {
  opacity: 0.95;
}
.lil-gui .controller.number .fill {
  height: 100%;
  border-right: var(--slider-knob-width) solid var(--number-color);
  box-sizing: content-box;
}

.lil-gui-dragging .lil-gui {
  --hover-color: var(--widget-color);
}
.lil-gui-dragging * {
  cursor: ew-resize !important;
}

.lil-gui-dragging.lil-gui-vertical * {
  cursor: ns-resize !important;
}

.lil-gui .title {
  height: var(--title-height);
  font-weight: 600;
  padding: 0 var(--padding);
  width: 100%;
  text-align: left;
  background: none;
  text-decoration-skip: objects;
}
.lil-gui .title:before {
  font-family: "lil-gui";
  content: "▾";
  padding-right: 2px;
  display: inline-block;
}
.lil-gui .title:active {
  background: var(--title-background-color);
  opacity: 0.75;
}
@media (hover: hover) {
  body:not(.lil-gui-dragging) .lil-gui .title:hover {
    background: var(--title-background-color);
    opacity: 0.85;
  }
  .lil-gui .title:focus {
    text-decoration: underline var(--focus-color);
  }
}
.lil-gui.root > .title:focus {
  text-decoration: none !important;
}
.lil-gui.closed > .title:before {
  content: "▸";
}
.lil-gui.closed > .children {
  transform: translateY(-7px);
  opacity: 0;
}
.lil-gui.closed:not(.transition) > .children {
  display: none;
}
.lil-gui.transition > .children {
  transition-duration: 300ms;
  transition-property: height, opacity, transform;
  transition-timing-function: cubic-bezier(0.2, 0.6, 0.35, 1);
  overflow: hidden;
  pointer-events: none;
}
.lil-gui .children:empty:before {
  content: "Empty";
  padding: 0 var(--padding);
  margin: var(--spacing) 0;
  display: block;
  height: var(--widget-height);
  font-style: italic;
  line-height: var(--widget-height);
  opacity: 0.5;
}
.lil-gui.root > .children > .lil-gui > .title {
  border: 0 solid var(--widget-color);
  border-width: 1px 0;
  transition: border-color 300ms;
}
.lil-gui.root > .children > .lil-gui.closed > .title {
  border-bottom-color: transparent;
}
.lil-gui + .controller {
  border-top: 1px solid var(--widget-color);
  margin-top: 0;
  padding-top: var(--spacing);
}
.lil-gui .lil-gui .lil-gui > .title {
  border: none;
}
.lil-gui .lil-gui .lil-gui > .children {
  border: none;
  margin-left: var(--folder-indent);
  border-left: 2px solid var(--widget-color);
}
.lil-gui .lil-gui .controller {
  border: none;
}

.lil-gui label, .lil-gui input, .lil-gui button {
  -webkit-tap-highlight-color: transparent;
}
.lil-gui input {
  border: 0;
  outline: none;
  font-family: var(--font-family);
  font-size: var(--input-font-size);
  border-radius: var(--widget-border-radius);
  height: var(--widget-height);
  background: var(--widget-color);
  color: var(--text-color);
  width: 100%;
}
@media (hover: hover) {
  .lil-gui input:hover {
    background: var(--hover-color);
  }
  .lil-gui input:active {
    background: var(--focus-color);
  }
}
.lil-gui input:disabled {
  opacity: 1;
}
.lil-gui input[type=text],
.lil-gui input[type=number] {
  padding: var(--widget-padding);
  -moz-appearance: textfield;
}
.lil-gui input[type=text]:focus,
.lil-gui input[type=number]:focus {
  background: var(--focus-color);
}
.lil-gui input[type=checkbox] {
  appearance: none;
  width: var(--checkbox-size);
  height: var(--checkbox-size);
  border-radius: var(--widget-border-radius);
  text-align: center;
  cursor: pointer;
}
.lil-gui input[type=checkbox]:checked:before {
  font-family: "lil-gui";
  content: "✓";
  font-size: var(--checkbox-size);
  line-height: var(--checkbox-size);
}
@media (hover: hover) {
  .lil-gui input[type=checkbox]:focus {
    box-shadow: inset 0 0 0 1px var(--focus-color);
  }
}
.lil-gui button {
  outline: none;
  cursor: pointer;
  font-family: var(--font-family);
  font-size: var(--font-size);
  color: var(--text-color);
  width: 100%;
  border: none;
}
.lil-gui .controller button {
  height: var(--widget-height);
  text-transform: none;
  background: var(--widget-color);
  border-radius: var(--widget-border-radius);
}
@media (hover: hover) {
  .lil-gui .controller button:hover {
    background: var(--hover-color);
  }
  .lil-gui .controller button:focus {
    box-shadow: inset 0 0 0 1px var(--focus-color);
  }
}
.lil-gui .controller button:active {
  background: var(--focus-color);
}

@font-face {
  font-family: "lil-gui";
  src: url("data:application/font-woff;charset=utf-8;base64,d09GRgABAAAAAAUsAAsAAAAACJwAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAABHU1VCAAABCAAAAH4AAADAImwmYE9TLzIAAAGIAAAAPwAAAGBKqH5SY21hcAAAAcgAAAD0AAACrukyyJBnbHlmAAACvAAAAF8AAACEIZpWH2hlYWQAAAMcAAAAJwAAADZfcj2zaGhlYQAAA0QAAAAYAAAAJAC5AHhobXR4AAADXAAAABAAAABMAZAAAGxvY2EAAANsAAAAFAAAACgCEgIybWF4cAAAA4AAAAAeAAAAIAEfABJuYW1lAAADoAAAASIAAAIK9SUU/XBvc3QAAATEAAAAZgAAAJCTcMc2eJxVjbEOgjAURU+hFRBK1dGRL+ALnAiToyMLEzFpnPz/eAshwSa97517c/MwwJmeB9kwPl+0cf5+uGPZXsqPu4nvZabcSZldZ6kfyWnomFY/eScKqZNWupKJO6kXN3K9uCVoL7iInPr1X5baXs3tjuMqCtzEuagm/AAlzQgPAAB4nGNgYRBlnMDAysDAYM/gBiT5oLQBAwuDJAMDEwMrMwNWEJDmmsJwgCFeXZghBcjlZMgFCzOiKOIFAB71Bb8AeJy1kjFuwkAQRZ+DwRAwBtNQRUGKQ8OdKCAWUhAgKLhIuAsVSpWz5Bbkj3dEgYiUIszqWdpZe+Z7/wB1oCYmIoboiwiLT2WjKl/jscrHfGg/pKdMkyklC5Zs2LEfHYpjcRoPzme9MWWmk3dWbK9ObkWkikOetJ554fWyoEsmdSlt+uR0pCJR34b6t/TVg1SY3sYvdf8vuiKrpyaDXDISiegp17p7579Gp3p++y7HPAiY9pmTibljrr85qSidtlg4+l25GLCaS8e6rRxNBmsnERunKbaOObRz7N72ju5vdAjYpBXHgJylOAVsMseDAPEP8LYoUHicY2BiAAEfhiAGJgZWBgZ7RnFRdnVJELCQlBSRlATJMoLV2DK4glSYs6ubq5vbKrJLSbGrgEmovDuDJVhe3VzcXFwNLCOILB/C4IuQ1xTn5FPilBTj5FPmBAB4WwoqAHicY2BkYGAA4sk1sR/j+W2+MnAzpDBgAyEMQUCSg4EJxAEAwUgFHgB4nGNgZGBgSGFggJMhDIwMqEAYAByHATJ4nGNgAIIUNEwmAABl3AGReJxjYAACIQYlBiMGJ3wQAEcQBEV4nGNgZGBgEGZgY2BiAAEQyQWEDAz/wXwGAAsPATIAAHicXdBNSsNAHAXwl35iA0UQXYnMShfS9GPZA7T7LgIu03SSpkwzYTIt1BN4Ak/gKTyAeCxfw39jZkjymzcvAwmAW/wgwHUEGDb36+jQQ3GXGot79L24jxCP4gHzF/EIr4jEIe7wxhOC3g2TMYy4Q7+Lu/SHuEd/ivt4wJd4wPxbPEKMX3GI5+DJFGaSn4qNzk8mcbKSR6xdXdhSzaOZJGtdapd4vVPbi6rP+cL7TGXOHtXKll4bY1Xl7EGnPtp7Xy2n00zyKLVHfkHBa4IcJ2oD3cgggWvt/V/FbDrUlEUJhTn/0azVWbNTNr0Ens8de1tceK9xZmfB1CPjOmPH4kitmvOubcNpmVTN3oFJyjzCvnmrwhJTzqzVj9jiSX911FjeAAB4nG3HMRKCMBBA0f0giiKi4DU8k0V2GWbIZDOh4PoWWvq6J5V8If9NVNQcaDhyouXMhY4rPTcG7jwYmXhKq8Wz+p762aNaeYXom2n3m2dLTVgsrCgFJ7OTmIkYbwIbC6vIB7WmFfAAAA==") format("woff");
}`;function w_(i){const e=document.createElement("style");e.innerHTML=i;const t=document.querySelector("head link[rel=stylesheet], head style");t?document.head.insertBefore(e,t):document.head.appendChild(e)}let yl=!1;class Zr{constructor({parent:e,autoPlace:t=e===void 0,container:n,width:r,title:s="Controls",closeFolders:a=!1,injectStyles:o=!0,touchStyles:c=!0}={}){if(this.parent=e,this.root=e?e.root:this,this.children=[],this.controllers=[],this.folders=[],this._closed=!1,this._hidden=!1,this.domElement=document.createElement("div"),this.domElement.classList.add("lil-gui"),this.$title=document.createElement("button"),this.$title.classList.add("title"),this.$title.setAttribute("aria-expanded",!0),this.$title.addEventListener("click",()=>this.openAnimated(this._closed)),this.$title.addEventListener("touchstart",()=>{},{passive:!0}),this.$children=document.createElement("div"),this.$children.classList.add("children"),this.domElement.appendChild(this.$title),this.domElement.appendChild(this.$children),this.title(s),this.parent){this.parent.children.push(this),this.parent.folders.push(this),this.parent.$children.appendChild(this.domElement);return}this.domElement.classList.add("root"),c&&this.domElement.classList.add("allow-touch-styles"),!yl&&o&&(w_(T_),yl=!0),n?n.appendChild(this.domElement):t&&(this.domElement.classList.add("autoPlace"),document.body.appendChild(this.domElement)),r&&this.domElement.style.setProperty("--width",r+"px"),this._closeFolders=a}add(e,t,n,r,s){if(Object(n)===n)return new S_(this,e,t,n);const a=e[t];switch(typeof a){case"number":return new E_(this,e,t,n,r,s);case"boolean":return new __(this,e,t);case"string":return new A_(this,e,t);case"function":return new Hs(this,e,t)}console.error(`gui.add failed
	property:`,t,`
	object:`,e,`
	value:`,a)}addColor(e,t,n=1){return new b_(this,e,t,n)}addFolder(e){const t=new Zr({parent:this,title:e});return this.root._closeFolders&&t.close(),t}load(e,t=!0){return e.controllers&&this.controllers.forEach(n=>{n instanceof Hs||n._name in e.controllers&&n.load(e.controllers[n._name])}),t&&e.folders&&this.folders.forEach(n=>{n._title in e.folders&&n.load(e.folders[n._title])}),this}save(e=!0){const t={controllers:{},folders:{}};return this.controllers.forEach(n=>{if(!(n instanceof Hs)){if(n._name in t.controllers)throw new Error(`Cannot save GUI with duplicate property "${n._name}"`);t.controllers[n._name]=n.save()}}),e&&this.folders.forEach(n=>{if(n._title in t.folders)throw new Error(`Cannot save GUI with duplicate folder "${n._title}"`);t.folders[n._title]=n.save()}),t}open(e=!0){return this._setClosed(!e),this.$title.setAttribute("aria-expanded",!this._closed),this.domElement.classList.toggle("closed",this._closed),this}close(){return this.open(!1)}_setClosed(e){this._closed!==e&&(this._closed=e,this._callOnOpenClose(this))}show(e=!0){return this._hidden=!e,this.domElement.style.display=this._hidden?"none":"",this}hide(){return this.show(!1)}openAnimated(e=!0){return this._setClosed(!e),this.$title.setAttribute("aria-expanded",!this._closed),requestAnimationFrame(()=>{const t=this.$children.clientHeight;this.$children.style.height=t+"px",this.domElement.classList.add("transition");const n=s=>{s.target===this.$children&&(this.$children.style.height="",this.domElement.classList.remove("transition"),this.$children.removeEventListener("transitionend",n))};this.$children.addEventListener("transitionend",n);const r=e?this.$children.scrollHeight:0;this.domElement.classList.toggle("closed",!e),requestAnimationFrame(()=>{this.$children.style.height=r+"px"})}),this}title(e){return this._title=e,this.$title.textContent=e,this}reset(e=!0){return(e?this.controllersRecursive():this.controllers).forEach(n=>n.reset()),this}onChange(e){return this._onChange=e,this}_callOnChange(e){this.parent&&this.parent._callOnChange(e),this._onChange!==void 0&&this._onChange.call(this,{object:e.object,property:e.property,value:e.getValue(),controller:e})}onFinishChange(e){return this._onFinishChange=e,this}_callOnFinishChange(e){this.parent&&this.parent._callOnFinishChange(e),this._onFinishChange!==void 0&&this._onFinishChange.call(this,{object:e.object,property:e.property,value:e.getValue(),controller:e})}onOpenClose(e){return this._onOpenClose=e,this}_callOnOpenClose(e){this.parent&&this.parent._callOnOpenClose(e),this._onOpenClose!==void 0&&this._onOpenClose.call(this,e)}destroy(){this.parent&&(this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.folders.splice(this.parent.folders.indexOf(this),1)),this.domElement.parentElement&&this.domElement.parentElement.removeChild(this.domElement),Array.from(this.children).forEach(e=>e.destroy())}controllersRecursive(){let e=Array.from(this.controllers);return this.folders.forEach(t=>{e=e.concat(t.controllersRecursive())}),e}foldersRecursive(){let e=Array.from(this.folders);return this.folders.forEach(t=>{e=e.concat(t.foldersRecursive())}),e}}function C_(i,e,t,n,r,s){const a=new i_(i,e);a.enableDamping=!0,a.dampingFactor=.1,a.minDistance=.12,a.maxDistance=120,a.maxPolarAngle=Math.PI-.01;const o=T=>document.getElementById(T),c={view:"general"},l=new Zr({title:"Capas",width:205}),d={cubiertas:"Cubiertas",cielos_rasos:"Cielos rasos",aberturas:"Puertas y rejas",vegetacion:"Vegetación",muros:"Muros",estructura:"Estructura",pisos:"Pisos",escaleras:"Escaleras",cerramientos:"Cerramientos",terreno:"Terreno y calle"},h=()=>window.dispatchEvent(new Event("layers"));let u,p;for(const[T,P]of Object.entries(d)){const y=l.add(t[T],"visible").name(P).onChange(h);T==="cubiertas"&&(u=y),T==="cielos_rasos"&&(p=y)}const _=l.add(t.instalaciones,"visible").name("Instalaciones").onChange(h),g=l.addFolder("Moderno");for(const[T,P]of Object.entries({mobiliario:"Mobiliario",electrodomesticos:"Electrodomésticos",anclajes:"Guías del patio"}))g.add(t[T],"visible").name(P).listen().onChange(h);g.add(s,"bath").name("Baño privado").listen().onChange(h),g.add(s,"piso",["120 × 120","120 × 240"]).name("Piso · cm").onChange(h);for(const[T,P]of[["ambiental","Luz ambiental"],["tareas","Luz de trabajo"],["atardecer","Atardecer"]])g.add(s,T).name(P).listen().onChange(h);g.add({frontal(){t.anclajes.visible=!0,g.controllers.forEach(T=>T.updateDisplay()),A("frontal")}},"frontal").name("Vista desde P-07");const m=()=>{_.show(document.body.dataset.scene==="actual"),g.show(document.body.dataset.scene==="moderno")};window.addEventListener("layers",m),m(),l.close();const f=new Zr({container:o("views"),title:"Cámaras"}),v={"Vista general":"general",Planta:"planta","Acceso desde la calle":"acceso","P-07 · Hacia el patio":"frontal"};for(const T of n)v[T.id+" · "+T.name]=T.id;const M=f.add(c,"view",v).name("Cámara").onChange(A);M.domElement.querySelector("select").setAttribute("aria-label","Cámara");let x=null;function A(T){c.view=T,M.updateDisplay();const P=T==="planta";P&&x===null&&(x=[t.cubiertas.visible,t.cielos_rasos.visible]),P?(u.setValue(!1),p.setValue(!1)):x!==null&&(u.setValue(x[0]),p.setValue(x[1]),x=null),o("home").classList.toggle("active",T==="general"),o("plan").classList.toggle("active",P),a.enableDamping=!1,a.update();const y=T==="acceso"?{eye:[4.8,1.35,Math.max(8.6,14/i.aspect)],target:[4.8,1.18,0],fov:55}:T==="frontal"?{eye:[10.1,1.75,-9.61],target:[10.1,1.45,-14],fov:62}:n.find(b=>b.id===T);if(y)i.near=.025,i.far=200,i.fov=y.fov,i.position.fromArray(y.eye),a.target.fromArray(y.target);else{const b=r.getSize(new L);r.getCenter(a.target),i.fov=P?12:42;const R=Math.max(b.x/i.aspect,b.z)/2/Math.tan(i.fov*Math.PI/360),D=P?new L(0,1,1e-4):new L(-.52,.86,1);i.position.copy(a.target).addScaledVector(D.normalize(),R*(P?1.34:1.55)),a.maxDistance=Math.max(120,R*2),i.near=P?.2:.05,i.far=a.maxDistance+b.length()*2}i.updateProjectionMatrix(),a.update(),a.enableDamping=!0,h()}function C(T){const P=n.findIndex(b=>b.id===c.view),y=P===-1&&T<0?0:P;A(n[(y+T+n.length)%n.length].id)}return o("home").onclick=()=>A("general"),o("plan").onclick=()=>A("planta"),o("reset").onclick=()=>A(c.view),o("prev").onclick=()=>C(-1),o("next").onclick=()=>C(1),window.addEventListener("keydown",T=>{!a.enabled||document.querySelector("dialog[open]")||T.target.matches("select,input")||T.metaKey||T.ctrlKey||T.altKey||(T.key==="ArrowRight"&&C(1),T.key==="ArrowLeft"&&C(-1),T.key==="Home"&&A("general"),T.key.toLowerCase()==="r"&&A(c.view))}),a.enabled=!1,{orbit:a,start(){a.enabled=!0,A(c.view)},stop(){x!==null&&(u.setValue(x[0]),p.setValue(x[1]),x=null),a.enabled=!1,l.close()},resize(){c.view.startsWith("CAM-")||A(c.view)}}}function bl(i,e=!0){const t={};function n(d,h,u,p,_=[],g){t[d]={id:d,name:h,pos:u,look:p,images:_,feature:g,edges:{}}}function r(d,h,u,p,..._){t[d].edges[h]={to:u,door:p,via:_},t[u].edges.s={to:d,door:p,via:[..._].reverse()}}const s=["fachada-A"],a=["porche-interior"],o=["corredor"],c=["principal-suite","principal-armario"],l=["cocina-trabajo","cocina-comedor"];return n("street","Fachada",[2.2,.69,-6.6],[3.9,1.24,0],s,"day"),n("steps","Entrada",[2.2,1.19,-1.37],[2.2,1.24,.4],s),n("porch","Porche",[2.05,1.57,.79],[2.05,1.48,2.6],a,"day"),n("gallery","Corredor",[-.51,1.57,1.16],[-.7,1.36,5.67],o,"day"),n("hammocks","Lateral izquierdo",[-.5,1.57,4.42],[-1.08,1.14,6.6],o),n("garden","Jardín lateral",[-.48,1.57,8.05],[4.85,1.3,13.5],[],"tree"),n("porchEnd","Fondo del porche",[6.23,1.57,.76],i&&e?[1,1.37,.75]:[9.1,1.37,.75],a),n("living","Sala",[2.05,1.58,3.19],[1.3,1.28,6.4],[],"day"),n("livingEnd","Fondo de la sala",[2.63,1.58,6.34],[4.82,1.38,6.34]),n("hall","Distribuidor",[4.66,1.58,6.34],[7.7,1.48,6.34]),n("spare","Espacio sin uso",[4.84,1.58,3.87],[4.65,1.24,1.5]),n("common","Baño común",[4.66,1.73,7.94],[5.1,1.46,9.6]),n("passage","Pasillo",[6.75,1.73,6.34],[10,1.53,6.34]),n("guest","Huéspedes",[6.83,1.73,7.29],[8.36,1.12,8.53],["huespedes"],"day"),n("guestWindow","Ventana de huéspedes",[6.89,1.73,8.94],[7.65,1.59,9.63],["huespedes"],"shade"),n("master","Dormitorio principal",[6.75,1.73,4.74],[8.22,1.07,3.32],c,"tv"),n("closet","Armario",[6.76,1.73,2.14],[7.98,1.39,5.38],[...c].reverse(),"day"),n("kitchen","Cocina",[9.98,1.73,6.33],[11.44,1.25,4.12],l,"appliances"),n("counter","Zona de trabajo",[9.98,1.73,4.12],[11.49,1.33,2.42],l,"task"),n("dining","Comedor",[10.01,1.73,7.29],[11.27,1,7.91],[...l].reverse(),"day"),n("backDoor","Salida de cocina",[10.1,1.73,8.66],[10.1,1.42,11],[...l].reverse()),n("patio","Patio posterior",[10.1,1.58,10.55],[7.4,1.79,15],[],"tree"),n("tree","Mamón",[6.89,1.58,11.77],[5.2,2.69,13.5],[],"tree"),n("terrace","Escalera exterior",[11.94,1.58,12.9],[14.25,1.12,12.9]),n("upper","Terraza alta",[14.98,2.43,12.9],[7.8,1.52,10],[],"day"),n("road","Calle lateral",[-5.2,.36,-4.38],[-6.45,.78,6],s,"day"),r("street","a","road",null,[-2,.46,-5.3]),r("street","w","steps",null,[2.2,.66,-2.03]),r("steps","w","porch","P-10",[2.2,1.58,-.38],[2.2,1.58,.36]),r("porch","a","gallery",null,[-.51,1.57,.79]),r("gallery","w","hammocks"),r("hammocks","w","garden"),r("porch","d","porchEnd"),r("porch","w","living","P-01"),r("living","w","livingEnd"),r("livingEnd","w","hall"),r("hall","a","common","P-03",[4.66,1.58,6.73],[4.66,1.73,7.08]),r("hall","d","spare"),r("hall","w","passage",null,[5.81,1.58,6.34],[6.14,1.73,6.34]),r("passage","a","guest","P-05"),r("guest","w","guestWindow"),r("passage","d","master","P-04"),r("master","w","closet"),r("passage","w","kitchen"),r("kitchen","d","counter"),r("kitchen","w","dining"),r("dining","w","backDoor"),r("backDoor","w","patio","P-07",[10.1,1.73,9.43],[10.1,1.58,9.82]),r("patio","a","tree"),r("patio","d","terrace"),r("terrace","w","upper",null,[12.99,1.58,12.9],[14.35,2.43,12.9]),i&&(n("outdoor","Comedor exterior",[10.1,1.58,13.13],[11.06,1.26,15.18],[],"day"),n("grill","Parrillera",[12.76,1.58,15.09],[12.63,1.15,16.56],[],"grill"),r("patio","w","outdoor"),r("outdoor","d","grill",null,[12.76,1.58,13.13])),i&&e?(n("bathEntry","Acceso al baño",[8.43,1.73,2.07],[8.43,1.44,.23],["bano-privado"]),n("suite","Baño privado",[8.43,1.73,1.19],[8.91,1.43,.25],["bano-privado"],"task"),r("closet","d","bathEntry"),r("bathEntry","w","suite","P-11")):(n("frontYard","Patio frontal",[9.82,1.57,.83],[7.05,1.28,.74],a),r("porchEnd","w","frontYard")),t}const zr={"fachada-A":"Fachada con rampa","porche-interior":"Interior del porche",corredor:"Corredor y hamacas","principal-suite":"Dormitorio principal","principal-armario":"Armario del dormitorio","bano-privado":"Baño privado",huespedes:"Dormitorio de huéspedes","cocina-trabajo":"Cocina · zona de trabajo","cocina-comedor":"Cocina · comedor de cuatro plazas"},El={"P-01":"sala","P-03":"baño común","P-04":"principal","P-05":"huéspedes","P-07":"patio","P-10":"entrada","P-11":"baño privado"};function R_(i){return Math.min(86,Math.max(32,i))}function P_(i,e){const t=i.slice(1).map((r,s)=>Math.hypot(...r.map((a,o)=>a-i[s][o])));let n=e*t.reduce((r,s)=>r+s,0);for(let r=0;r<t.length;r++){if(n<=t[r])return i[r].map((s,a)=>s+(i[r+1][a]-s)*n/t[r]);n-=t[r]}return i.at(-1)}const Ne=i=>document.getElementById(i),Gs=i=>[...document.querySelectorAll(i)],Br=Qi.clamp,hc=i=>"./renders/"+i+".png",Sl={a:"Izquierda",s:"Volver",w:"Avanzar",d:"Derecha"};function D_(i){const e=Ne("gallery"),t=Ne("picture-list"),n=Object.keys(zr);for(const o of n)t.add(new Option(zr[o],o));let r=[],s=0;function a(o){s=(o+r.length)%r.length;const c=r[s];t.value=c,Ne("picture").src=hc(c),Ne("picture").alt=zr[c],Ne("caption").textContent=zr[c]+" · "+(s+1)+" / "+r.length}Ne("render").onclick=()=>{const{images:o,name:c}=i();r=[...o,...n.filter(l=>!o.includes(l))],Ne("missing").hidden=o.length>0,Ne("missing").textContent=c+" todavía no tiene un render aprobado. Puedes consultar los otros espacios.",Ne("picture-title").textContent=o.length?"Diseño · "+c:"Galería del proyecto",a(0),e.showModal()},t.onchange=()=>a(r.indexOf(t.value)),Ne("earlier").onclick=()=>a(s-1),Ne("later").onclick=()=>a(s+1),e.addEventListener("keydown",o=>{o.target!==t&&(o.key==="ArrowLeft"&&a(s-1),o.key==="ArrowRight"&&a(s+1))}),e.onclose=()=>Ne("picture").removeAttribute("src")}function I_({camera:i,canvas:e,options:t,doors:n,layers:r,navigation:s,invalidate:a}){let o=!0,c=bl(!0,t.bath),l="street",d=null,h=0,u=0,p=70,_=!0;const g=()=>c[l],m=()=>Ne("reduce").checked;Ne("reduce").checked=window.matchMedia("(prefers-reduced-motion: reduce)").matches;const f=G=>{Ne("announcement").textContent=G};function v(G){const[q,ce,pe]=G.pos,[ge,W,$]=G.look;return[Math.atan2(ge-q,$-pe),Math.atan2(W-ce,Math.hypot(ge-q,$-pe))]}function M(){u=Br(u,-1.42,1.42),i.rotation.set(u,-h,0,"YXZ"),i.near=.02,i.far=245,i.fov=p,i.updateProjectionMatrix(),i.updateMatrixWorld(),a()}function x(G){d&&(d.zoomed=!0),p=R_(p+G),M()}function A(G){return i.aspect<1?82:G==="street"?60:70}function C([G,q,ce]){i.position.set(G,q,-ce)}function T(){const G=g();[h,u]=v(G),p=A(l),M()}function P(G){d=null,l=G,C(g().pos),T(),Y(),f("Estás en "+g().name)}function y(G){if(!_||d)return;const q=g().edges[G];if(!q)return;const ce=q.door&&!n.isOpen(q.door)?.4:0;if(q.door&&n.set(q.door,!0),m())return n.tick(1,!0),P(q.to);const pe=c[q.to],ge=[g().pos,...q.via,pe.pos],W=ge.slice(1).reduce((Ze,I,Ie)=>Ze+Math.hypot(...I.map((ue,be)=>ue-ge[Ie][be])),0),[$,ae]=v(pe),Pe=Math.atan2(pe.pos[0]-g().pos[0],pe.pos[2]-g().pos[2]),ye=(Ze,I)=>Math.atan2(Math.sin(Ze-I),Math.cos(Ze-I)),Be=G==="s"?0:ye(Pe,h);d={points:ge,to:q.to,elapsed:-ce,duration:Br(W/1.75,.83,2.85),yaw:h,pitch:u,turn:Be,dy:ye($,h+Be),dp:ae-u,manual:!1,fov:p},Ne("travel").querySelector("span").textContent=pe.name,Ne("travel").querySelector("progress").value=0,Y(),f("Hacia "+pe.name)}function b(G){if(!d)return;const q=d;q.elapsed+=G;const ce=Br(q.elapsed/q.duration,0,1),pe=ce*ce*(3-2*ce);C(P_(q.points,pe)),q.manual||(h=q.yaw+q.turn*Qi.smoothstep(ce,0,.42)+q.dy*Qi.smoothstep(ce,.43,1),u=q.pitch+q.dp*pe),q.zoomed||(p=Qi.lerp(q.fov,A(q.to),pe)),Ne("travel").querySelector("progress").value=ce,M(),ce>=1&&(l=q.to,d=null,Y(),f("Estás en "+g().name))}function R(G,q){d&&(d.manual=!0),h+=G,u+=q,M()}const D=()=>window.dispatchEvent(new Event("layers"));function U(G){n.set(G,!n.isOpen(G)),f("Puerta de "+El[G]+(n.isOpen(G)?" abierta":" cerrada")),O()}function H(){const G={day:[t,"atardecer","Atardecer","Volver al día"],task:[t,"tareas","Encender luz","Apagar luz"],appliances:[r.electrodomesticos,"visible","Ver equipos","Ocultar equipos"],tv:[t,"tv","Encender TV","Apagar TV"],shade:[t,"shade","Bajar persiana","Subir persiana"],grill:[t,"grill","Encender parrillera","Apagar parrillera"],tree:[r.anclajes,"visible","Mostrar guías","Ocultar guías"]},q=g().feature;return!o&&q!=="day"?G.day:G[q]}function F(){return Object.values(g().edges).map(G=>G.door).filter(Boolean)}function O(){const G=Ne("actions"),q=G.contains(document.activeElement)?document.activeElement.dataset.control:null;G.replaceChildren();const ce=(ge,W,$)=>{const ae=document.createElement("button");ae.dataset.control=ge,ae.textContent=W,ae.onclick=$,G.append(ae),q===ge&&ae.focus({preventScroll:!0})};if(r.aberturas.visible)for(const ge of F())ce(ge,(n.isOpen(ge)?"Cerrar · ":"Abrir · ")+El[ge],()=>U(ge));const pe=H();if(pe){const[ge,W,$,ae]=pe;ce(W,ge[W]?ae:$,()=>{ge[W]=!ge[W],D(),O(),f(ge[W]?$:ae)})}}function Y(){const G=g();Ne("location").textContent=G.name,Ne("places").setAttribute("aria-label","Elegir destino. Ahora en "+G.name),Ne("travel").hidden=!d,Ne("directions").hidden=Ne("actions").hidden=!!d,Ne("center").disabled=!!d;for(const ce of Gs("[data-step]")){const pe=ce.dataset.step,ge=G.edges[pe];if(ce.hidden=!ge,!ge)continue;const W=c[ge.to].name;ce.querySelector("span").textContent=W,ce.setAttribute("aria-label",Sl[pe]+" · "+W)}const q=G.images[0];Ne("thumb").hidden=!q,q&&(Ne("thumb").src=hc(q)),Ne("render").querySelector("span").textContent=q?"Ver render":"Galería",O()}for(const G of Gs("[data-step]"))G.onclick=()=>y(G.dataset.step);for(const G of Gs("[data-close]"))G.onclick=()=>G.closest("dialog").close();Ne("skip").onclick=()=>{d&&(n.tick(1,!0),P(d.to))},Ne("places").onclick=()=>{const G=Ne("destinations");G.replaceChildren();for(const q of Object.values(c)){const ce=document.createElement("button");ce.textContent=q.name,q===g()&&ce.setAttribute("aria-current","location"),ce.onclick=()=>{Ne("map").close(),P(q.id)},G.append(ce)}Ne("map").showModal()},Ne("help").onclick=()=>{Ne("annex").checked=t.bath,Ne("evening").checked=t.atardecer,Ne("suite-control").hidden=!o,Ne("guide").showModal()},Ne("annex").onchange=()=>{t.bath=Ne("annex").checked,D()},Ne("evening").onchange=()=>{t.atardecer=Ne("evening").checked,D(),O()},Ne("reduce").onchange=()=>{d&&m()&&P(d.to)},Ne("center").onclick=()=>{d||T()},Ne("zoom-in").onclick=()=>x(-7),Ne("zoom-out").onclick=()=>x(7),Ne("switch").onclick=()=>{_=!_,document.body.classList.toggle("overview",!_),Ne("switch").querySelector("span").textContent=_?"Maqueta":"Recorrido",_?(s.stop(),P(l)):(d=null,s.start())},D_(g);const k=new Map;let ee=0;const se=()=>{const[G,q]=k.values();return Math.hypot(G.x-q.x,G.y-q.y)};e.addEventListener("pointerdown",G=>{!_||G.button!==0||(e.setPointerCapture(G.pointerId),k.set(G.pointerId,{x:G.clientX,y:G.clientY}),ee=k.size>1?100:0)}),e.addEventListener("pointermove",G=>{const q=k.get(G.pointerId);if(!q||!_)return;const ce=k.size===2?se():0,pe=G.clientX-q.x,ge=G.clientY-q.y;ee+=Math.hypot(pe,ge),q.x=G.clientX,q.y=G.clientY,ce?x((ce-se())*.16):k.size===1&&R(-pe*p*61e-6,ge*p*61e-6)}),e.addEventListener("pointerup",G=>{var ge,W;if(!k.delete(G.pointerId)||d||!_||ee>7)return;const q=new gu;q.setFromCamera(new Fe(2*G.clientX/innerWidth-1,1-2*G.clientY/innerHeight),i);const ce=[];for(const $ of Object.values(r))$.traverseVisible(ae=>{ae.isMesh&&ce.push(ae)});const pe=(ge=q.intersectObjects(ce,!1)[0])==null?void 0:ge.object;if(pe!=null&&pe.userData.door&&F().includes(pe.userData.door))U(pe.userData.door);else if(["Televisor","V-06","Equipos","Brasas"].includes(pe==null?void 0:pe.name)){const $={Televisor:"tv","V-06":"shade",Equipos:"visible",Brasas:"grill"}[pe.name];(W=Ne("actions").querySelector('[data-control="'+$+'"]'))==null||W.click()}});for(const G of["pointercancel","lostpointercapture"])e.addEventListener(G,q=>k.delete(q.pointerId));return e.addEventListener("wheel",G=>{_&&(G.preventDefault(),x(Br(G.deltaY*.045,-9,9)))},{passive:!1}),window.addEventListener("keydown",G=>{if(!_||G.ctrlKey||G.altKey||G.metaKey||document.querySelector("dialog[open]")||G.target.matches("select,input,textarea"))return;const q=G.key.toLowerCase();if(Object.hasOwn(Sl,q))G.repeat||y(q);else if(q==="arrowleft")R(-.1,0);else if(q==="arrowright")R(.1,0);else if(q==="arrowup")R(0,.09);else if(q==="arrowdown")R(0,-.09);else if(q==="+"||q==="=")x(-5);else if(q==="-")x(5);else if(q==="r"&&!d)T();else if(q==="home")P("street");else return;G.preventDefault()}),P(l),{active:()=>_,tick:b,reduced:m,resize:M,changeMode(G,q){o=G;const ce=bl(o,q);for(;!ce[l];)l=c[l].edges.s.to;c=ce,_&&(d||g().pos.some((pe,ge)=>Math.abs(pe-[i.position.x,i.position.y,-i.position.z][ge])>.001)?P(l):Y())}}}const bn=new tu,zi=new zt(55,1,.025,250),Gn=new n0({canvas:document.querySelector("canvas"),antialias:!0}),lr=On.terreno_y_exterior,L_=On.niveles[0],U_=K0(On.materiales,lr.terreno,Math.min(4,Gn.capabilities.getMaxAnisotropy())),Sn={},fc=new Tn,ei=D0(ac),Xt={atardecer:!1,ambiental:!0,tareas:!0,piso:"120 × 120",bath:!0,tv:!1,shade:!0},eo=Q0(),Al=new Set;let to="moderno",Tl,Ii=!0,ln;function pc(i,e,t){if(!Sn[i]){const r=new ni;r.name=i,r.visible=i!=="anclajes",bn.add(r),Sn[i]=r}const n=new Map;for(const{id:r,mat:s,xyz:a,leaf:o}of e){if(t==="actual"&&i==="muros"&&r==="REJ-C")continue;const c=s==="MAT-017"&&(a[5]-a[2])*(a[6]-a[0])-(a[3]-a[0])*(a[8]-a[2])<0,l=[r,s,c,o].join("/");n.has(l)||n.set(l,{id:r,mat:s,reverse:c,leaf:o,positions:[]}),n.get(l).positions.push(...a)}for(const{id:r,mat:s,reverse:a,leaf:o,positions:c}of n.values()){const l=new $t;l.setAttribute("position",new ft(c,3)),l.computeVertexNormals(),$0(l);const d=i==="terreno"&&s in lr.terreno.pesos_actual,h=ei[s]??U_(s,t==="actual",d,a);i==="vegetacion"&&t==="actual"&&(h.side=Bt);const u=new It(l,h);u.castShadow=i!=="terreno"&&!h.transparent&&!h.transmission,u.receiveShadow=!0,u.name=r,u.userData={mat:s,mode:t==="actual"?"actual":"moderno",variant:t},o&&eo.register(u,o),Sn[i].add(u)}}function mc(i){if(Al.has(i))return;const e=i==="actual"?{...cc(On),aberturas:q0(L_,On.materiales),cielos_rasos:W0(On),vegetacion:X0(lr)}:G0(On,ac,i==="suite");if(i==="actual"){e.instalaciones=[];for(const t of lr.instalaciones){const n=mt(e.instalaciones,t.id);for(let r=1;r<t.recorrido_xyz.length;r++)n.rod(t.material,t.recorrido_xyz[r-1],t.recorrido_xyz[r],t.diametro)}}for(const[t,n]of Object.entries(e))pc(t,n,i);Al.add(i)}mc("suite");pc("instalaciones",[],"actual");for(const i of["pisos","muros","cubiertas"])fc.expandByObject(Sn[i]);const wl=new Tn().setFromObject(bn),N_=J0(bn,Gn,wl.getCenter(new L),wl.getSize(new L).length()),Cl=e_(bn),_c=t_(lr);bn.add(_c);const gc=ei.negro.clone();gc.emissive.setHex(5414337);function F_(){const i=to==="moderno",e=i?Xt.bath?"suite":"paso":"actual",t=Tl!==e;Tl=e,mc(e);for(const n of Object.values(Sn))for(const r of n.children)r.visible=r.userData.variant===e,r.visible&&(r.name==="Televisor"&&(r.material=Xt.tv?gc:ei.negro),r.name==="V-06"&&r.userData.mat==="visillo"&&(r.visible=Xt.shade));_c.visible=Sn.vegetacion.visible,Cl.group.visible=Sn.terreno.visible,Cl.update(Xt.atardecer),ei.porcelana.map.repeat.y=1/(Xt.piso==="120 × 240"?2.4:1.2),ei.carbon.emissive.setHex(Xt.grill?16731656:0),ei.luz.emissiveIntensity=Xt.ambiental?1.2:0,ei.tarea.emissiveIntensity=Xt.tareas?1.1:0,N_(i,Xt),t&&(ln==null||ln.changeMode(i,Xt.bath)),Ii=!0}function vc(i){to=i,document.body.dataset.scene=i;for(const e of document.querySelectorAll("[data-mode]"))e.tagName==="BUTTON"&&e.setAttribute("aria-pressed",String(e.dataset.mode===i));window.dispatchEvent(new Event("layers"))}for(const i of document.querySelectorAll("button[data-mode]"))i.onclick=()=>vc(i.dataset.mode);window.addEventListener("layers",F_);vc(to);function xc(){Gn.setPixelRatio(Math.min(devicePixelRatio,2)),Gn.setSize(innerWidth,innerHeight,!1),zi.aspect=innerWidth/innerHeight,zi.updateProjectionMatrix(),Ii=!0}xc();const rs=C_(zi,Gn.domElement,Sn,w0(On),fc,Xt),Mc=()=>{Ii=!0};ln=I_({camera:zi,canvas:Gn.domElement,options:Xt,doors:eo,layers:Sn,navigation:rs,invalidate:Mc});window.addEventListener("resize",()=>{xc(),ln.active()?ln.resize():rs.resize()});rs.orbit.addEventListener("change",Mc);let Rl=0;Gn.setAnimationLoop(i=>{const e=Math.min(.08,Math.max(0,(i-Rl)/1e3));Rl=i,eo.tick(e,ln.reduced())&&(Ii=!0),ln.active()?ln.tick(e):rs.orbit.update(),Ii&&(bn.fog.near=ln.active()?24:Math.max(24,zi.position.length()+12),bn.fog.far=bn.fog.near+116,Gn.render(bn,zi),Ii=!1)});
