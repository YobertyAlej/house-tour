(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ua="180",Ni={ROTATE:0,DOLLY:1,PAN:2},Li={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Su=0,Wa=1,Eu=2,pc=1,mc=2,En=3,jn=0,Dt=1,It=2,Wn=0,Fi=1,po=2,Xa=3,ja=4,Au=5,ri=100,Tu=101,wu=102,Cu=103,Ru=104,Pu=200,Iu=201,Du=202,Lu=203,mo=204,_o=205,Uu=206,Nu=207,Fu=208,Ou=209,zu=210,Bu=211,Vu=212,ku=213,Hu=214,go=0,vo=1,xo=2,Vi=3,Mo=4,yo=5,bo=6,So=7,ha=0,Gu=1,Wu=2,Xn=0,Xu=1,ju=2,Yu=3,qu=4,$u=5,Zu=6,Ku=7,_c=300,ki=301,Hi=302,Eo=303,Ao=304,_s=306,pr=1e3,oi=1001,To=1002,Wt=1003,Ju=1004,Ir=1005,Gt=1006,Ts=1007,wn=1008,ln=1009,gc=1010,vc=1011,mr=1012,da=1013,ci=1014,dn=1015,Yi=1016,fa=1017,pa=1018,_r=1020,xc=35902,Mc=35899,yc=1021,bc=1022,tn=1023,gr=1026,vr=1027,gs=1028,ma=1029,Sc=1030,_a=1031,ga=1033,ss=33776,os=33777,as=33778,ls=33779,wo=35840,Co=35841,Ro=35842,Po=35843,Io=36196,Do=37492,Lo=37496,Uo=37808,No=37809,Fo=37810,Oo=37811,zo=37812,Bo=37813,Vo=37814,ko=37815,Ho=37816,Go=37817,Wo=37818,Xo=37819,jo=37820,Yo=37821,qo=36492,$o=36494,Zo=36495,Ko=36283,Jo=36284,Qo=36285,ea=36286,Qu=3200,eh=3201,va=0,th=1,Vn="",Nt="srgb",Gi="srgb-linear",hs="linear",nt="srgb",_i=7680,Ya=519,nh=512,ih=513,rh=514,Ec=515,sh=516,oh=517,ah=518,lh=519,qa=35044,$a="300 es",fn=2e3,ds=2001;class di{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const St=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Za=1234567;const lr=Math.PI/180,xr=180/Math.PI;function fi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(St[i&255]+St[i>>8&255]+St[i>>16&255]+St[i>>24&255]+"-"+St[e&255]+St[e>>8&255]+"-"+St[e>>16&15|64]+St[e>>24&255]+"-"+St[t&63|128]+St[t>>8&255]+"-"+St[t>>16&255]+St[t>>24&255]+St[n&255]+St[n>>8&255]+St[n>>16&255]+St[n>>24&255]).toLowerCase()}function He(i,e,t){return Math.max(e,Math.min(t,i))}function xa(i,e){return(i%e+e)%e}function ch(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function uh(i,e,t){return i!==e?(t-i)/(e-i):0}function cr(i,e,t){return(1-t)*i+t*e}function hh(i,e,t,n){return cr(i,e,1-Math.exp(-t*n))}function dh(i,e=1){return e-Math.abs(xa(i,e*2)-e)}function fh(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function ph(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function mh(i,e){return i+Math.floor(Math.random()*(e-i+1))}function _h(i,e){return i+Math.random()*(e-i)}function gh(i){return i*(.5-Math.random())}function vh(i){i!==void 0&&(Za=i);let e=Za+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function xh(i){return i*lr}function Mh(i){return i*xr}function yh(i){return(i&i-1)===0&&i!==0}function bh(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Sh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Eh(i,e,t,n,r){const s=Math.cos,o=Math.sin,a=s(t/2),u=o(t/2),l=s((e+n)/2),c=o((e+n)/2),h=s((e-n)/2),f=o((e-n)/2),d=s((n-e)/2),_=o((n-e)/2);switch(r){case"XYX":i.set(a*c,u*h,u*f,a*l);break;case"YZY":i.set(u*f,a*c,u*h,a*l);break;case"ZXZ":i.set(u*h,u*f,a*c,a*l);break;case"XZX":i.set(a*c,u*_,u*d,a*l);break;case"YXY":i.set(u*d,a*c,u*_,a*l);break;case"ZYZ":i.set(u*_,u*d,a*c,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Di(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ct(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const ur={DEG2RAD:lr,RAD2DEG:xr,generateUUID:fi,clamp:He,euclideanModulo:xa,mapLinear:ch,inverseLerp:uh,lerp:cr,damp:hh,pingpong:dh,smoothstep:fh,smootherstep:ph,randInt:mh,randFloat:_h,randFloatSpread:gh,seededRandom:vh,degToRad:xh,radToDeg:Mh,isPowerOfTwo:yh,ceilPowerOfTwo:bh,floorPowerOfTwo:Sh,setQuaternionFromProperEuler:Eh,normalize:Ct,denormalize:Di};class ce{constructor(e=0,t=0){ce.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(He(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Rn{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let u=n[r+0],l=n[r+1],c=n[r+2],h=n[r+3];const f=s[o+0],d=s[o+1],_=s[o+2],v=s[o+3];if(a===0){e[t+0]=u,e[t+1]=l,e[t+2]=c,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=_,e[t+3]=v;return}if(h!==v||u!==f||l!==d||c!==_){let m=1-a;const p=u*f+l*d+c*_+h*v,g=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const b=Math.sqrt(M),A=Math.atan2(b,p*g);m=Math.sin(m*A)/b,a=Math.sin(a*A)/b}const x=a*g;if(u=u*m+f*x,l=l*m+d*x,c=c*m+_*x,h=h*m+v*x,m===1-a){const b=1/Math.sqrt(u*u+l*l+c*c+h*h);u*=b,l*=b,c*=b,h*=b}}e[t]=u,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,o){const a=n[r],u=n[r+1],l=n[r+2],c=n[r+3],h=s[o],f=s[o+1],d=s[o+2],_=s[o+3];return e[t]=a*_+c*h+u*d-l*f,e[t+1]=u*_+c*f+l*h-a*d,e[t+2]=l*_+c*d+a*f-u*h,e[t+3]=c*_-a*h-u*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,u=Math.sin,l=a(n/2),c=a(r/2),h=a(s/2),f=u(n/2),d=u(r/2),_=u(s/2);switch(o){case"XYZ":this._x=f*c*h+l*d*_,this._y=l*d*h-f*c*_,this._z=l*c*_+f*d*h,this._w=l*c*h-f*d*_;break;case"YXZ":this._x=f*c*h+l*d*_,this._y=l*d*h-f*c*_,this._z=l*c*_-f*d*h,this._w=l*c*h+f*d*_;break;case"ZXY":this._x=f*c*h-l*d*_,this._y=l*d*h+f*c*_,this._z=l*c*_+f*d*h,this._w=l*c*h-f*d*_;break;case"ZYX":this._x=f*c*h-l*d*_,this._y=l*d*h+f*c*_,this._z=l*c*_-f*d*h,this._w=l*c*h+f*d*_;break;case"YZX":this._x=f*c*h+l*d*_,this._y=l*d*h+f*c*_,this._z=l*c*_-f*d*h,this._w=l*c*h-f*d*_;break;case"XZY":this._x=f*c*h-l*d*_,this._y=l*d*h-f*c*_,this._z=l*c*_+f*d*h,this._w=l*c*h+f*d*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],u=t[9],l=t[2],c=t[6],h=t[10],f=n+a+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(c-u)*d,this._y=(s-l)*d,this._z=(o-r)*d}else if(n>a&&n>h){const d=2*Math.sqrt(1+n-a-h);this._w=(c-u)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+l)/d}else if(a>h){const d=2*Math.sqrt(1+a-n-h);this._w=(s-l)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(u+c)/d}else{const d=2*Math.sqrt(1+h-n-a);this._w=(o-r)/d,this._x=(s+l)/d,this._y=(u+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(He(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,u=t._y,l=t._z,c=t._w;return this._x=n*c+o*a+r*l-s*u,this._y=r*c+o*u+s*a-n*l,this._z=s*c+o*l+n*u-r*a,this._w=o*c-n*a-r*u-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;const u=1-a*a;if(u<=Number.EPSILON){const d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}const l=Math.sqrt(u),c=Math.atan2(l,a),h=Math.sin((1-t)*c)/l,f=Math.sin(t*c)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(e=0,t=0,n=0){L.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ka.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ka.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,u=e.w,l=2*(o*r-a*n),c=2*(a*t-s*r),h=2*(s*n-o*t);return this.x=t+u*l+o*h-a*c,this.y=n+u*c+a*l-s*h,this.z=r+u*h+s*c-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,u=t.z;return this.x=r*u-s*a,this.y=s*o-n*u,this.z=n*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ws.copy(this).projectOnVector(e),this.sub(ws)}reflect(e){return this.sub(ws.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(He(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ws=new L,Ka=new Rn;class We{constructor(e,t,n,r,s,o,a,u,l){We.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,u,l)}set(e,t,n,r,s,o,a,u,l){const c=this.elements;return c[0]=e,c[1]=r,c[2]=a,c[3]=t,c[4]=s,c[5]=u,c[6]=n,c[7]=o,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],u=n[6],l=n[1],c=n[4],h=n[7],f=n[2],d=n[5],_=n[8],v=r[0],m=r[3],p=r[6],g=r[1],M=r[4],x=r[7],b=r[2],A=r[5],T=r[8];return s[0]=o*v+a*g+u*b,s[3]=o*m+a*M+u*A,s[6]=o*p+a*x+u*T,s[1]=l*v+c*g+h*b,s[4]=l*m+c*M+h*A,s[7]=l*p+c*x+h*T,s[2]=f*v+d*g+_*b,s[5]=f*m+d*M+_*A,s[8]=f*p+d*x+_*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],u=e[6],l=e[7],c=e[8];return t*o*c-t*a*l-n*s*c+n*a*u+r*s*l-r*o*u}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],u=e[6],l=e[7],c=e[8],h=c*o-a*l,f=a*u-c*s,d=l*s-o*u,_=t*h+n*f+r*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/_;return e[0]=h*v,e[1]=(r*l-c*n)*v,e[2]=(a*n-r*o)*v,e[3]=f*v,e[4]=(c*t-r*u)*v,e[5]=(r*s-a*t)*v,e[6]=d*v,e[7]=(n*u-l*t)*v,e[8]=(o*t-n*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){const u=Math.cos(s),l=Math.sin(s);return this.set(n*u,n*l,-n*(u*o+l*a)+o+e,-r*l,r*u,-r*(-l*o+u*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Cs.makeScale(e,t)),this}rotate(e){return this.premultiply(Cs.makeRotation(-e)),this}translate(e,t){return this.premultiply(Cs.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Cs=new We;function Ac(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function fs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ah(){const i=fs("canvas");return i.style.display="block",i}const Ja={};function Mr(i){i in Ja||(Ja[i]=!0,console.warn(i))}function Th(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const Qa=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),el=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wh(){const i={enabled:!0,workingColorSpace:Gi,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===nt&&(r.r=Cn(r.r),r.g=Cn(r.g),r.b=Cn(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===nt&&(r.r=Oi(r.r),r.g=Oi(r.g),r.b=Oi(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Vn?hs:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Mr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Mr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Gi]:{primaries:e,whitePoint:n,transfer:hs,toXYZ:Qa,fromXYZ:el,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Nt},outputColorSpaceConfig:{drawingBufferColorSpace:Nt}},[Nt]:{primaries:e,whitePoint:n,transfer:nt,toXYZ:Qa,fromXYZ:el,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Nt}}}),i}const $e=wh();function Cn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Oi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let gi;class Ch{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{gi===void 0&&(gi=fs("canvas")),gi.width=e.width,gi.height=e.height;const r=gi.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=gi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=fs("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Cn(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Cn(t[n]/255)*255):t[n]=Cn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Rh=0;class Ma{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Rh++}),this.uuid=fi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Rs(r[o].image)):s.push(Rs(r[o]))}else s=Rs(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function Rs(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ch.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ph=0;const Ps=new L;class At extends di{constructor(e=At.DEFAULT_IMAGE,t=At.DEFAULT_MAPPING,n=oi,r=oi,s=Gt,o=wn,a=tn,u=ln,l=At.DEFAULT_ANISOTROPY,c=Vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ph++}),this.uuid=fi(),this.name="",this.source=new Ma(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=u,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ps).x}get height(){return this.source.getSize(Ps).y}get depth(){return this.source.getSize(Ps).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==_c)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case pr:e.x=e.x-Math.floor(e.x);break;case oi:e.x=e.x<0?0:1;break;case To:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case pr:e.y=e.y-Math.floor(e.y);break;case oi:e.y=e.y<0?0:1;break;case To:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}At.DEFAULT_IMAGE=null;At.DEFAULT_MAPPING=_c;At.DEFAULT_ANISOTROPY=1;class Je{constructor(e=0,t=0,n=0,r=1){Je.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const u=e.elements,l=u[0],c=u[4],h=u[8],f=u[1],d=u[5],_=u[9],v=u[2],m=u[6],p=u[10];if(Math.abs(c-f)<.01&&Math.abs(h-v)<.01&&Math.abs(_-m)<.01){if(Math.abs(c+f)<.1&&Math.abs(h+v)<.1&&Math.abs(_+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(l+1)/2,x=(d+1)/2,b=(p+1)/2,A=(c+f)/4,T=(h+v)/4,R=(_+m)/4;return M>x&&M>b?M<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(M),r=A/n,s=T/n):x>b?x<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),n=A/r,s=R/r):b<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),n=T/s,r=R/s),this.set(n,r,s,t),this}let g=Math.sqrt((m-_)*(m-_)+(h-v)*(h-v)+(f-c)*(f-c));return Math.abs(g)<.001&&(g=1),this.x=(m-_)/g,this.y=(h-v)/g,this.z=(f-c)/g,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this.w=He(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this.w=He(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ih extends di{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Je(0,0,e,t),this.scissorTest=!1,this.viewport=new Je(0,0,e,t);const r={width:e,height:t,depth:n.depth},s=new At(r);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Gt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ma(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Yn extends Ih{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Tc extends At{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Dh extends At{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class In{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint($t.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint($t.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=$t.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,$t):$t.fromBufferAttribute(s,o),$t.applyMatrix4(e.matrixWorld),this.expandByPoint($t);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Dr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Dr.copy(n.boundingBox)),Dr.applyMatrix4(e.matrixWorld),this.union(Dr)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,$t),$t.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ji),Lr.subVectors(this.max,Ji),vi.subVectors(e.a,Ji),xi.subVectors(e.b,Ji),Mi.subVectors(e.c,Ji),Dn.subVectors(xi,vi),Ln.subVectors(Mi,xi),Kn.subVectors(vi,Mi);let t=[0,-Dn.z,Dn.y,0,-Ln.z,Ln.y,0,-Kn.z,Kn.y,Dn.z,0,-Dn.x,Ln.z,0,-Ln.x,Kn.z,0,-Kn.x,-Dn.y,Dn.x,0,-Ln.y,Ln.x,0,-Kn.y,Kn.x,0];return!Is(t,vi,xi,Mi,Lr)||(t=[1,0,0,0,1,0,0,0,1],!Is(t,vi,xi,Mi,Lr))?!1:(Ur.crossVectors(Dn,Ln),t=[Ur.x,Ur.y,Ur.z],Is(t,vi,xi,Mi,Lr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$t).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($t).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const xn=[new L,new L,new L,new L,new L,new L,new L,new L],$t=new L,Dr=new In,vi=new L,xi=new L,Mi=new L,Dn=new L,Ln=new L,Kn=new L,Ji=new L,Lr=new L,Ur=new L,Jn=new L;function Is(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Jn.fromArray(i,s);const a=r.x*Math.abs(Jn.x)+r.y*Math.abs(Jn.y)+r.z*Math.abs(Jn.z),u=e.dot(Jn),l=t.dot(Jn),c=n.dot(Jn);if(Math.max(-Math.max(u,l,c),Math.min(u,l,c))>a)return!1}return!0}const Lh=new In,Qi=new L,Ds=new L;class wr{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Lh.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qi.subVectors(e,this.center);const t=Qi.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Qi,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ds.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qi.copy(e.center).add(Ds)),this.expandByPoint(Qi.copy(e.center).sub(Ds))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Mn=new L,Ls=new L,Nr=new L,Un=new L,Us=new L,Fr=new L,Ns=new L;class ya{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Mn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mn.copy(this.origin).addScaledVector(this.direction,t),Mn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ls.copy(e).add(t).multiplyScalar(.5),Nr.copy(t).sub(e).normalize(),Un.copy(this.origin).sub(Ls);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Nr),a=Un.dot(this.direction),u=-Un.dot(Nr),l=Un.lengthSq(),c=Math.abs(1-o*o);let h,f,d,_;if(c>0)if(h=o*u-a,f=o*a-u,_=s*c,h>=0)if(f>=-_)if(f<=_){const v=1/c;h*=v,f*=v,d=h*(h+o*f+2*a)+f*(o*h+f+2*u)+l}else f=s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*u)+l;else f=-s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*u)+l;else f<=-_?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-u),s),d=-h*h+f*(f+2*u)+l):f<=_?(h=0,f=Math.min(Math.max(-s,-u),s),d=f*(f+2*u)+l):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-u),s),d=-h*h+f*(f+2*u)+l);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*u)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Ls).addScaledVector(Nr,f),d}intersectSphere(e,t){Mn.subVectors(e.center,this.origin);const n=Mn.dot(this.direction),r=Mn.dot(Mn)-n*n,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,u=n+o;return u<0?null:a<0?this.at(u,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,u;const l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,r=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,r=(e.min.x-f.x)*l),c>=0?(s=(e.min.y-f.y)*c,o=(e.max.y-f.y)*c):(s=(e.max.y-f.y)*c,o=(e.min.y-f.y)*c),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,u=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,u=(e.min.z-f.z)*h),n>u||a>r)||((a>n||n!==n)&&(n=a),(u<r||r!==r)&&(r=u),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Mn)!==null}intersectTriangle(e,t,n,r,s){Us.subVectors(t,e),Fr.subVectors(n,e),Ns.crossVectors(Us,Fr);let o=this.direction.dot(Ns),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Un.subVectors(this.origin,e);const u=a*this.direction.dot(Fr.crossVectors(Un,Fr));if(u<0)return null;const l=a*this.direction.dot(Us.cross(Un));if(l<0||u+l>o)return null;const c=-a*Un.dot(Ns);return c<0?null:this.at(c/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Qe{constructor(e,t,n,r,s,o,a,u,l,c,h,f,d,_,v,m){Qe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,u,l,c,h,f,d,_,v,m)}set(e,t,n,r,s,o,a,u,l,c,h,f,d,_,v,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=u,p[2]=l,p[6]=c,p[10]=h,p[14]=f,p[3]=d,p[7]=_,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qe().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,r=1/yi.setFromMatrixColumn(e,0).length(),s=1/yi.setFromMatrixColumn(e,1).length(),o=1/yi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),u=Math.cos(r),l=Math.sin(r),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const f=o*c,d=o*h,_=a*c,v=a*h;t[0]=u*c,t[4]=-u*h,t[8]=l,t[1]=d+_*l,t[5]=f-v*l,t[9]=-a*u,t[2]=v-f*l,t[6]=_+d*l,t[10]=o*u}else if(e.order==="YXZ"){const f=u*c,d=u*h,_=l*c,v=l*h;t[0]=f+v*a,t[4]=_*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*c,t[9]=-a,t[2]=d*a-_,t[6]=v+f*a,t[10]=o*u}else if(e.order==="ZXY"){const f=u*c,d=u*h,_=l*c,v=l*h;t[0]=f-v*a,t[4]=-o*h,t[8]=_+d*a,t[1]=d+_*a,t[5]=o*c,t[9]=v-f*a,t[2]=-o*l,t[6]=a,t[10]=o*u}else if(e.order==="ZYX"){const f=o*c,d=o*h,_=a*c,v=a*h;t[0]=u*c,t[4]=_*l-d,t[8]=f*l+v,t[1]=u*h,t[5]=v*l+f,t[9]=d*l-_,t[2]=-l,t[6]=a*u,t[10]=o*u}else if(e.order==="YZX"){const f=o*u,d=o*l,_=a*u,v=a*l;t[0]=u*c,t[4]=v-f*h,t[8]=_*h+d,t[1]=h,t[5]=o*c,t[9]=-a*c,t[2]=-l*c,t[6]=d*h+_,t[10]=f-v*h}else if(e.order==="XZY"){const f=o*u,d=o*l,_=a*u,v=a*l;t[0]=u*c,t[4]=-h,t[8]=l*c,t[1]=f*h+v,t[5]=o*c,t[9]=d*h-_,t[2]=_*h-d,t[6]=a*c,t[10]=v*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Uh,e,Nh)}lookAt(e,t,n){const r=this.elements;return Bt.subVectors(e,t),Bt.lengthSq()===0&&(Bt.z=1),Bt.normalize(),Nn.crossVectors(n,Bt),Nn.lengthSq()===0&&(Math.abs(n.z)===1?Bt.x+=1e-4:Bt.z+=1e-4,Bt.normalize(),Nn.crossVectors(n,Bt)),Nn.normalize(),Or.crossVectors(Bt,Nn),r[0]=Nn.x,r[4]=Or.x,r[8]=Bt.x,r[1]=Nn.y,r[5]=Or.y,r[9]=Bt.y,r[2]=Nn.z,r[6]=Or.z,r[10]=Bt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],u=n[8],l=n[12],c=n[1],h=n[5],f=n[9],d=n[13],_=n[2],v=n[6],m=n[10],p=n[14],g=n[3],M=n[7],x=n[11],b=n[15],A=r[0],T=r[4],R=r[8],y=r[12],S=r[1],C=r[5],I=r[9],U=r[13],z=r[2],F=r[6],O=r[10],X=r[14],G=r[3],Q=r[7],te=r[11],oe=r[15];return s[0]=o*A+a*S+u*z+l*G,s[4]=o*T+a*C+u*F+l*Q,s[8]=o*R+a*I+u*O+l*te,s[12]=o*y+a*U+u*X+l*oe,s[1]=c*A+h*S+f*z+d*G,s[5]=c*T+h*C+f*F+d*Q,s[9]=c*R+h*I+f*O+d*te,s[13]=c*y+h*U+f*X+d*oe,s[2]=_*A+v*S+m*z+p*G,s[6]=_*T+v*C+m*F+p*Q,s[10]=_*R+v*I+m*O+p*te,s[14]=_*y+v*U+m*X+p*oe,s[3]=g*A+M*S+x*z+b*G,s[7]=g*T+M*C+x*F+b*Q,s[11]=g*R+M*I+x*O+b*te,s[15]=g*y+M*U+x*X+b*oe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],u=e[9],l=e[13],c=e[2],h=e[6],f=e[10],d=e[14],_=e[3],v=e[7],m=e[11],p=e[15];return _*(+s*u*h-r*l*h-s*a*f+n*l*f+r*a*d-n*u*d)+v*(+t*u*d-t*l*f+s*o*f-r*o*d+r*l*c-s*u*c)+m*(+t*l*h-t*a*d-s*o*h+n*o*d+s*a*c-n*l*c)+p*(-r*a*c-t*u*h+t*a*f+r*o*h-n*o*f+n*u*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],u=e[6],l=e[7],c=e[8],h=e[9],f=e[10],d=e[11],_=e[12],v=e[13],m=e[14],p=e[15],g=h*m*l-v*f*l+v*u*d-a*m*d-h*u*p+a*f*p,M=_*f*l-c*m*l-_*u*d+o*m*d+c*u*p-o*f*p,x=c*v*l-_*h*l+_*a*d-o*v*d-c*a*p+o*h*p,b=_*h*u-c*v*u-_*a*f+o*v*f+c*a*m-o*h*m,A=t*g+n*M+r*x+s*b;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/A;return e[0]=g*T,e[1]=(v*f*s-h*m*s-v*r*d+n*m*d+h*r*p-n*f*p)*T,e[2]=(a*m*s-v*u*s+v*r*l-n*m*l-a*r*p+n*u*p)*T,e[3]=(h*u*s-a*f*s-h*r*l+n*f*l+a*r*d-n*u*d)*T,e[4]=M*T,e[5]=(c*m*s-_*f*s+_*r*d-t*m*d-c*r*p+t*f*p)*T,e[6]=(_*u*s-o*m*s-_*r*l+t*m*l+o*r*p-t*u*p)*T,e[7]=(o*f*s-c*u*s+c*r*l-t*f*l-o*r*d+t*u*d)*T,e[8]=x*T,e[9]=(_*h*s-c*v*s-_*n*d+t*v*d+c*n*p-t*h*p)*T,e[10]=(o*v*s-_*a*s+_*n*l-t*v*l-o*n*p+t*a*p)*T,e[11]=(c*a*s-o*h*s-c*n*l+t*h*l+o*n*d-t*a*d)*T,e[12]=b*T,e[13]=(c*v*r-_*h*r+_*n*f-t*v*f-c*n*m+t*h*m)*T,e[14]=(_*a*r-o*v*r-_*n*u+t*v*u+o*n*m-t*a*m)*T,e[15]=(o*h*r-c*a*r+c*n*u-t*h*u-o*n*f+t*a*f)*T,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,u=e.z,l=s*o,c=s*a;return this.set(l*o+n,l*a-r*u,l*u+r*a,0,l*a+r*u,c*a+n,c*u-r*o,0,l*u-r*a,c*u+r*o,s*u*u+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,o=t._y,a=t._z,u=t._w,l=s+s,c=o+o,h=a+a,f=s*l,d=s*c,_=s*h,v=o*c,m=o*h,p=a*h,g=u*l,M=u*c,x=u*h,b=n.x,A=n.y,T=n.z;return r[0]=(1-(v+p))*b,r[1]=(d+x)*b,r[2]=(_-M)*b,r[3]=0,r[4]=(d-x)*A,r[5]=(1-(f+p))*A,r[6]=(m+g)*A,r[7]=0,r[8]=(_+M)*T,r[9]=(m-g)*T,r[10]=(1-(f+v))*T,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;let s=yi.set(r[0],r[1],r[2]).length();const o=yi.set(r[4],r[5],r[6]).length(),a=yi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Zt.copy(this);const l=1/s,c=1/o,h=1/a;return Zt.elements[0]*=l,Zt.elements[1]*=l,Zt.elements[2]*=l,Zt.elements[4]*=c,Zt.elements[5]*=c,Zt.elements[6]*=c,Zt.elements[8]*=h,Zt.elements[9]*=h,Zt.elements[10]*=h,t.setFromRotationMatrix(Zt),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=fn,u=!1){const l=this.elements,c=2*s/(t-e),h=2*s/(n-r),f=(t+e)/(t-e),d=(n+r)/(n-r);let _,v;if(u)_=s/(o-s),v=o*s/(o-s);else if(a===fn)_=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===ds)_=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=fn,u=!1){const l=this.elements,c=2/(t-e),h=2/(n-r),f=-(t+e)/(t-e),d=-(n+r)/(n-r);let _,v;if(u)_=1/(o-s),v=o/(o-s);else if(a===fn)_=-2/(o-s),v=-(o+s)/(o-s);else if(a===ds)_=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=_,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const yi=new L,Zt=new Qe,Uh=new L(0,0,0),Nh=new L(1,1,1),Nn=new L,Or=new L,Bt=new L,tl=new Qe,nl=new Rn;class cn{constructor(e=0,t=0,n=0,r=cn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],u=r[1],l=r[5],c=r[9],h=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-He(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(u,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(He(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(u,s));break;case"ZYX":this._y=Math.asin(-He(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(u,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(He(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-c,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return tl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(tl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nl.setFromEuler(this),this.setFromQuaternion(nl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}cn.DEFAULT_ORDER="XYZ";class ba{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Fh=0;const il=new L,bi=new Rn,yn=new Qe,zr=new L,er=new L,Oh=new L,zh=new Rn,rl=new L(1,0,0),sl=new L(0,1,0),ol=new L(0,0,1),al={type:"added"},Bh={type:"removed"},Si={type:"childadded",child:null},Fs={type:"childremoved",child:null};class vt extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fh++}),this.uuid=fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=vt.DEFAULT_UP.clone();const e=new L,t=new cn,n=new Rn,r=new L(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Qe},normalMatrix:{value:new We}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=vt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ba,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return bi.setFromAxisAngle(e,t),this.quaternion.multiply(bi),this}rotateOnWorldAxis(e,t){return bi.setFromAxisAngle(e,t),this.quaternion.premultiply(bi),this}rotateX(e){return this.rotateOnAxis(rl,e)}rotateY(e){return this.rotateOnAxis(sl,e)}rotateZ(e){return this.rotateOnAxis(ol,e)}translateOnAxis(e,t){return il.copy(e).applyQuaternion(this.quaternion),this.position.add(il.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rl,e)}translateY(e){return this.translateOnAxis(sl,e)}translateZ(e){return this.translateOnAxis(ol,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?zr.copy(e):zr.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yn.lookAt(er,zr,this.up):yn.lookAt(zr,er,this.up),this.quaternion.setFromRotationMatrix(yn),r&&(yn.extractRotation(r.matrixWorld),bi.setFromRotationMatrix(yn),this.quaternion.premultiply(bi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(al),Si.child=e,this.dispatchEvent(Si),Si.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bh),Fs.child=e,this.dispatchEvent(Fs),Fs.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yn.multiply(e.parent.matrixWorld)),e.applyMatrix4(yn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(al),Si.child=e,this.dispatchEvent(Si),Si.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,e,Oh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,zh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,u){return a[u.uuid]===void 0&&(a[u.uuid]=u.toJSON(e)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const u=a.shapes;if(Array.isArray(u))for(let l=0,c=u.length;l<c;l++){const h=u[l];s(e.shapes,h)}else s(e.shapes,u)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let u=0,l=this.material.length;u<l;u++)a.push(s(e.materials,this.material[u]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const u=this.animations[a];r.animations.push(s(e.animations,u))}}if(t){const a=o(e.geometries),u=o(e.materials),l=o(e.textures),c=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),_=o(e.nodes);a.length>0&&(n.geometries=a),u.length>0&&(n.materials=u),l.length>0&&(n.textures=l),c.length>0&&(n.images=c),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),_.length>0&&(n.nodes=_)}return n.object=r,n;function o(a){const u=[];for(const l in a){const c=a[l];delete c.metadata,u.push(c)}return u}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}vt.DEFAULT_UP=new L(0,1,0);vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Kt=new L,bn=new L,Os=new L,Sn=new L,Ei=new L,Ai=new L,ll=new L,zs=new L,Bs=new L,Vs=new L,ks=new Je,Hs=new Je,Gs=new Je;class Qt{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Kt.subVectors(e,t),r.cross(Kt);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Kt.subVectors(r,t),bn.subVectors(n,t),Os.subVectors(e,t);const o=Kt.dot(Kt),a=Kt.dot(bn),u=Kt.dot(Os),l=bn.dot(bn),c=bn.dot(Os),h=o*l-a*a;if(h===0)return s.set(0,0,0),null;const f=1/h,d=(l*u-a*c)*f,_=(o*c-a*u)*f;return s.set(1-d-_,_,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Sn)===null?!1:Sn.x>=0&&Sn.y>=0&&Sn.x+Sn.y<=1}static getInterpolation(e,t,n,r,s,o,a,u){return this.getBarycoord(e,t,n,r,Sn)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(s,Sn.x),u.addScaledVector(o,Sn.y),u.addScaledVector(a,Sn.z),u)}static getInterpolatedAttribute(e,t,n,r,s,o){return ks.setScalar(0),Hs.setScalar(0),Gs.setScalar(0),ks.fromBufferAttribute(e,t),Hs.fromBufferAttribute(e,n),Gs.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(ks,s.x),o.addScaledVector(Hs,s.y),o.addScaledVector(Gs,s.z),o}static isFrontFacing(e,t,n,r){return Kt.subVectors(n,t),bn.subVectors(e,t),Kt.cross(bn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Kt.subVectors(this.c,this.b),bn.subVectors(this.a,this.b),Kt.cross(bn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Qt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Qt.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return Qt.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return Qt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Qt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let o,a;Ei.subVectors(r,n),Ai.subVectors(s,n),zs.subVectors(e,n);const u=Ei.dot(zs),l=Ai.dot(zs);if(u<=0&&l<=0)return t.copy(n);Bs.subVectors(e,r);const c=Ei.dot(Bs),h=Ai.dot(Bs);if(c>=0&&h<=c)return t.copy(r);const f=u*h-c*l;if(f<=0&&u>=0&&c<=0)return o=u/(u-c),t.copy(n).addScaledVector(Ei,o);Vs.subVectors(e,s);const d=Ei.dot(Vs),_=Ai.dot(Vs);if(_>=0&&d<=_)return t.copy(s);const v=d*l-u*_;if(v<=0&&l>=0&&_<=0)return a=l/(l-_),t.copy(n).addScaledVector(Ai,a);const m=c*_-d*h;if(m<=0&&h-c>=0&&d-_>=0)return ll.subVectors(s,r),a=(h-c)/(h-c+(d-_)),t.copy(r).addScaledVector(ll,a);const p=1/(m+v+f);return o=v*p,a=f*p,t.copy(n).addScaledVector(Ei,o).addScaledVector(Ai,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const wc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fn={h:0,s:0,l:0},Br={h:0,s:0,l:0};function Ws(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Be{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=$e.workingColorSpace){return this.r=e,this.g=t,this.b=n,$e.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=$e.workingColorSpace){if(e=xa(e,1),t=He(t,0,1),n=He(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Ws(o,s,e+1/3),this.g=Ws(o,s,e),this.b=Ws(o,s,e-1/3)}return $e.colorSpaceToWorking(this,r),this}setStyle(e,t=Nt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nt){const n=wc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Cn(e.r),this.g=Cn(e.g),this.b=Cn(e.b),this}copyLinearToSRGB(e){return this.r=Oi(e.r),this.g=Oi(e.g),this.b=Oi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nt){return $e.workingToColorSpace(Et.copy(this),e),Math.round(He(Et.r*255,0,255))*65536+Math.round(He(Et.g*255,0,255))*256+Math.round(He(Et.b*255,0,255))}getHexString(e=Nt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.workingToColorSpace(Et.copy(this),t);const n=Et.r,r=Et.g,s=Et.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let u,l;const c=(a+o)/2;if(a===o)u=0,l=0;else{const h=o-a;switch(l=c<=.5?h/(o+a):h/(2-o-a),o){case n:u=(r-s)/h+(r<s?6:0);break;case r:u=(s-n)/h+2;break;case s:u=(n-r)/h+4;break}u/=6}return e.h=u,e.s=l,e.l=c,e}getRGB(e,t=$e.workingColorSpace){return $e.workingToColorSpace(Et.copy(this),t),e.r=Et.r,e.g=Et.g,e.b=Et.b,e}getStyle(e=Nt){$e.workingToColorSpace(Et.copy(this),e);const t=Et.r,n=Et.g,r=Et.b;return e!==Nt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Fn),this.setHSL(Fn.h+e,Fn.s+t,Fn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Fn),e.getHSL(Br);const n=cr(Fn.h,Br.h,t),r=cr(Fn.s,Br.s,t),s=cr(Fn.l,Br.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Et=new Be;Be.NAMES=wc;let Vh=0;class qi extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vh++}),this.uuid=fi(),this.name="",this.type="Material",this.blending=Fi,this.side=jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mo,this.blendDst=_o,this.blendEquation=ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=Vi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ya,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_i,this.stencilZFail=_i,this.stencilZPass=_i,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Fi&&(n.blending=this.blending),this.side!==jn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==mo&&(n.blendSrc=this.blendSrc),this.blendDst!==_o&&(n.blendDst=this.blendDst),this.blendEquation!==ri&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Vi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ya&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_i&&(n.stencilFail=this.stencilFail),this.stencilZFail!==_i&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==_i&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const u=s[a];delete u.metadata,o.push(u)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class vs extends qi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=ha,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const mt=new L,Vr=new ce;let kh=0;class on{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=qa,this.updateRanges=[],this.gpuType=dn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Vr.fromBufferAttribute(this,t),Vr.applyMatrix3(e),this.setXY(t,Vr.x,Vr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.applyMatrix3(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.applyMatrix4(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.applyNormalMatrix(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.transformDirection(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Di(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ct(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Di(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Di(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Di(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Di(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),r=Ct(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),r=Ct(r,this.array),s=Ct(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==qa&&(e.usage=this.usage),e}}class Cc extends on{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Rc extends on{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class rt extends on{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Hh=0;const Yt=new Qe,Xs=new vt,Ti=new L,Vt=new In,tr=new In,yt=new L;class Tt extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hh++}),this.uuid=fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ac(e)?Rc:Cc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new We().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Yt.makeRotationFromQuaternion(e),this.applyMatrix4(Yt),this}rotateX(e){return Yt.makeRotationX(e),this.applyMatrix4(Yt),this}rotateY(e){return Yt.makeRotationY(e),this.applyMatrix4(Yt),this}rotateZ(e){return Yt.makeRotationZ(e),this.applyMatrix4(Yt),this}translate(e,t,n){return Yt.makeTranslation(e,t,n),this.applyMatrix4(Yt),this}scale(e,t,n){return Yt.makeScale(e,t,n),this.applyMatrix4(Yt),this}lookAt(e){return Xs.lookAt(e),Xs.updateMatrix(),this.applyMatrix4(Xs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ti).negate(),this.translate(Ti.x,Ti.y,Ti.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new rt(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new In);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];Vt.setFromBufferAttribute(s),this.morphTargetsRelative?(yt.addVectors(this.boundingBox.min,Vt.min),this.boundingBox.expandByPoint(yt),yt.addVectors(this.boundingBox.max,Vt.max),this.boundingBox.expandByPoint(yt)):(this.boundingBox.expandByPoint(Vt.min),this.boundingBox.expandByPoint(Vt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){const n=this.boundingSphere.center;if(Vt.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];tr.setFromBufferAttribute(a),this.morphTargetsRelative?(yt.addVectors(Vt.min,tr.min),Vt.expandByPoint(yt),yt.addVectors(Vt.max,tr.max),Vt.expandByPoint(yt)):(Vt.expandByPoint(tr.min),Vt.expandByPoint(tr.max))}Vt.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)yt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(yt));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],u=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++)yt.fromBufferAttribute(a,l),u&&(Ti.fromBufferAttribute(e,l),yt.add(Ti)),r=Math.max(r,n.distanceToSquared(yt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new on(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],u=[];for(let R=0;R<n.count;R++)a[R]=new L,u[R]=new L;const l=new L,c=new L,h=new L,f=new ce,d=new ce,_=new ce,v=new L,m=new L;function p(R,y,S){l.fromBufferAttribute(n,R),c.fromBufferAttribute(n,y),h.fromBufferAttribute(n,S),f.fromBufferAttribute(s,R),d.fromBufferAttribute(s,y),_.fromBufferAttribute(s,S),c.sub(l),h.sub(l),d.sub(f),_.sub(f);const C=1/(d.x*_.y-_.x*d.y);isFinite(C)&&(v.copy(c).multiplyScalar(_.y).addScaledVector(h,-d.y).multiplyScalar(C),m.copy(h).multiplyScalar(d.x).addScaledVector(c,-_.x).multiplyScalar(C),a[R].add(v),a[y].add(v),a[S].add(v),u[R].add(m),u[y].add(m),u[S].add(m))}let g=this.groups;g.length===0&&(g=[{start:0,count:e.count}]);for(let R=0,y=g.length;R<y;++R){const S=g[R],C=S.start,I=S.count;for(let U=C,z=C+I;U<z;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const M=new L,x=new L,b=new L,A=new L;function T(R){b.fromBufferAttribute(r,R),A.copy(b);const y=a[R];M.copy(y),M.sub(b.multiplyScalar(b.dot(y))).normalize(),x.crossVectors(A,y);const C=x.dot(u[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,C)}for(let R=0,y=g.length;R<y;++R){const S=g[R],C=S.start,I=S.count;for(let U=C,z=C+I;U<z;U+=3)T(e.getX(U+0)),T(e.getX(U+1)),T(e.getX(U+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new on(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const r=new L,s=new L,o=new L,a=new L,u=new L,l=new L,c=new L,h=new L;if(e)for(let f=0,d=e.count;f<d;f+=3){const _=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,_),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),c.subVectors(o,s),h.subVectors(r,s),c.cross(h),a.fromBufferAttribute(n,_),u.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(c),u.add(c),l.add(c),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(v,u.x,u.y,u.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),c.subVectors(o,s),h.subVectors(r,s),c.cross(h),n.setXYZ(f+0,c.x,c.y,c.z),n.setXYZ(f+1,c.x,c.y,c.z),n.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)yt.fromBufferAttribute(e,t),yt.normalize(),e.setXYZ(t,yt.x,yt.y,yt.z)}toNonIndexed(){function e(a,u){const l=a.array,c=a.itemSize,h=a.normalized,f=new l.constructor(u.length*c);let d=0,_=0;for(let v=0,m=u.length;v<m;v++){a.isInterleavedBufferAttribute?d=u[v]*a.data.stride+a.offset:d=u[v]*c;for(let p=0;p<c;p++)f[_++]=l[d++]}return new on(f,c,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Tt,n=this.index.array,r=this.attributes;for(const a in r){const u=r[a],l=e(u,n);t.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const u=[],l=s[a];for(let c=0,h=l.length;c<h;c++){const f=l[c],d=e(f,n);u.push(d)}t.morphAttributes[a]=u}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,u=o.length;a<u;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const u=this.parameters;for(const l in u)u[l]!==void 0&&(e[l]=u[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const u in n){const l=n[u];e.data.attributes[u]=l.toJSON(e.data)}const r={};let s=!1;for(const u in this.morphAttributes){const l=this.morphAttributes[u],c=[];for(let h=0,f=l.length;h<f;h++){const d=l[h];c.push(d.toJSON(e.data))}c.length>0&&(r[u]=c,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const l in r){const c=r[l];this.setAttribute(l,c.clone(t))}const s=e.morphAttributes;for(const l in s){const c=[],h=s[l];for(let f=0,d=h.length;f<d;f++)c.push(h[f].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,c=o.length;l<c;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const u=e.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const cl=new Qe,Qn=new ya,kr=new wr,ul=new L,Hr=new L,Gr=new L,Wr=new L,js=new L,Xr=new L,hl=new L,jr=new L;class ct extends vt{constructor(e=new Tt,t=new vs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Xr.set(0,0,0);for(let u=0,l=s.length;u<l;u++){const c=a[u],h=s[u];c!==0&&(js.fromBufferAttribute(h,e),o?Xr.addScaledVector(js,c):Xr.addScaledVector(js.sub(t),c))}t.add(Xr)}return t}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),kr.copy(n.boundingSphere),kr.applyMatrix4(s),Qn.copy(e.ray).recast(e.near),!(kr.containsPoint(Qn.origin)===!1&&(Qn.intersectSphere(kr,ul)===null||Qn.origin.distanceToSquared(ul)>(e.far-e.near)**2))&&(cl.copy(s).invert(),Qn.copy(e.ray).applyMatrix4(cl),!(n.boundingBox!==null&&Qn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Qn)))}_computeIntersections(e,t,n){let r;const s=this.geometry,o=this.material,a=s.index,u=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,v=f.length;_<v;_++){const m=f[_],p=o[m.materialIndex],g=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let x=g,b=M;x<b;x+=3){const A=a.getX(x),T=a.getX(x+1),R=a.getX(x+2);r=Yr(this,p,e,n,l,c,h,A,T,R),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const _=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=_,p=v;m<p;m+=3){const g=a.getX(m),M=a.getX(m+1),x=a.getX(m+2);r=Yr(this,o,e,n,l,c,h,g,M,x),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(u!==void 0)if(Array.isArray(o))for(let _=0,v=f.length;_<v;_++){const m=f[_],p=o[m.materialIndex],g=Math.max(m.start,d.start),M=Math.min(u.count,Math.min(m.start+m.count,d.start+d.count));for(let x=g,b=M;x<b;x+=3){const A=x,T=x+1,R=x+2;r=Yr(this,p,e,n,l,c,h,A,T,R),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const _=Math.max(0,d.start),v=Math.min(u.count,d.start+d.count);for(let m=_,p=v;m<p;m+=3){const g=m,M=m+1,x=m+2;r=Yr(this,o,e,n,l,c,h,g,M,x),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function Gh(i,e,t,n,r,s,o,a){let u;if(e.side===Dt?u=n.intersectTriangle(o,s,r,!0,a):u=n.intersectTriangle(r,s,o,e.side===jn,a),u===null)return null;jr.copy(a),jr.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(jr);return l<t.near||l>t.far?null:{distance:l,point:jr.clone(),object:i}}function Yr(i,e,t,n,r,s,o,a,u,l){i.getVertexPosition(a,Hr),i.getVertexPosition(u,Gr),i.getVertexPosition(l,Wr);const c=Gh(i,e,t,n,Hr,Gr,Wr,hl);if(c){const h=new L;Qt.getBarycoord(hl,Hr,Gr,Wr,h),r&&(c.uv=Qt.getInterpolatedAttribute(r,a,u,l,h,new ce)),s&&(c.uv1=Qt.getInterpolatedAttribute(s,a,u,l,h,new ce)),o&&(c.normal=Qt.getInterpolatedAttribute(o,a,u,l,h,new L),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));const f={a,b:u,c:l,normal:new L,materialIndex:0};Qt.getNormal(Hr,Gr,Wr,f.normal),c.face=f,c.barycoord=h}return c}class qn extends Tt{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const u=[],l=[],c=[],h=[];let f=0,d=0;_("z","y","x",-1,-1,n,t,e,o,s,0),_("z","y","x",1,-1,n,t,-e,o,s,1),_("x","z","y",1,1,e,n,t,r,o,2),_("x","z","y",1,-1,e,n,-t,r,o,3),_("x","y","z",1,-1,e,t,n,r,s,4),_("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(u),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(c,3)),this.setAttribute("uv",new rt(h,2));function _(v,m,p,g,M,x,b,A,T,R,y){const S=x/T,C=b/R,I=x/2,U=b/2,z=A/2,F=T+1,O=R+1;let X=0,G=0;const Q=new L;for(let te=0;te<O;te++){const oe=te*C-U;for(let W=0;W<F;W++){const Z=W*S-I;Q[v]=Z*g,Q[m]=oe*M,Q[p]=z,l.push(Q.x,Q.y,Q.z),Q[v]=0,Q[m]=0,Q[p]=A>0?1:-1,c.push(Q.x,Q.y,Q.z),h.push(W/T),h.push(1-te/R),X+=1}}for(let te=0;te<R;te++)for(let oe=0;oe<T;oe++){const W=f+oe+F*te,Z=f+oe+F*(te+1),de=f+(oe+1)+F*(te+1),pe=f+(oe+1)+F*te;u.push(W,Z,pe),u.push(Z,de,pe),G+=6}a.addGroup(d,G,y),d+=G,f+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Wi(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Rt(i){const e={};for(let t=0;t<i.length;t++){const n=Wi(i[t]);for(const r in n)e[r]=n[r]}return e}function Wh(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Pc(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:$e.workingColorSpace}const Ic={clone:Wi,merge:Rt};var Xh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class _n extends qi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xh,this.fragmentShader=jh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Wi(e.uniforms),this.uniformsGroups=Wh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Dc extends vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const On=new L,dl=new ce,fl=new ce;class Ft extends Dc{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=xr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(lr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xr*2*Math.atan(Math.tan(lr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){On.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(On.x,On.y).multiplyScalar(-e/On.z),On.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(On.x,On.y).multiplyScalar(-e/On.z)}getViewSize(e,t){return this.getViewBounds(e,dl,fl),t.subVectors(fl,dl)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(lr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const u=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/u,t-=o.offsetY*n/l,r*=o.width/u,n*=o.height/l}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const wi=-90,Ci=1;class Yh extends vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Ft(wi,Ci,e,t);r.layers=this.layers,this.add(r);const s=new Ft(wi,Ci,e,t);s.layers=this.layers,this.add(s);const o=new Ft(wi,Ci,e,t);o.layers=this.layers,this.add(o);const a=new Ft(wi,Ci,e,t);a.layers=this.layers,this.add(a);const u=new Ft(wi,Ci,e,t);u.layers=this.layers,this.add(u);const l=new Ft(wi,Ci,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,u]=t;for(const l of t)this.remove(l);if(e===fn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(e===ds)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,u,l,c]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,u),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,r),e.render(t,c),e.setRenderTarget(h,f,d),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class Lc extends At{constructor(e=[],t=ki,n,r,s,o,a,u,l,c){super(e,t,n,r,s,o,a,u,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class qh extends Yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Lc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new qn(5,5,5),s=new _n({name:"CubemapFromEquirect",uniforms:Wi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Dt,blending:Wn});s.uniforms.tEquirect.value=t;const o=new ct(r,s),a=t.minFilter;return t.minFilter===wn&&(t.minFilter=Gt),new Yh(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}}class nn extends vt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const $h={type:"move"};class Ys{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null;const a=this._targetRay,u=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=c.position.distanceTo(h.position),d=.02,_=.005;l.inputState.pinching&&f>d+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else u!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(u.matrix.fromArray(s.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,s.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(s.linearVelocity)):u.hasLinearVelocity=!1,s.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(s.angularVelocity)):u.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($h)))}return a!==null&&(a.visible=r!==null),u!==null&&(u.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new nn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Sa{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Be(e),this.near=t,this.far=n}clone(){return new Sa(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Uc extends vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class xs extends At{constructor(e=null,t=1,n=1,r,s,o,a,u,l=Wt,c=Wt,h,f){super(null,o,a,u,l,c,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class pl extends on{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ri=new Qe,ml=new Qe,qr=[],_l=new In,Zh=new Qe,nr=new ct,ir=new wr;class Nc extends ct{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new pl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Zh)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new In),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ri),_l.copy(e.boundingBox).applyMatrix4(Ri),this.boundingBox.union(_l)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new wr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ri),ir.copy(e.boundingSphere).applyMatrix4(Ri),this.boundingSphere.union(ir)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){const n=this.matrixWorld,r=this.count;if(nr.geometry=this.geometry,nr.material=this.material,nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ir.copy(this.boundingSphere),ir.applyMatrix4(n),e.ray.intersectsSphere(ir)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ri),ml.multiplyMatrices(n,Ri),nr.matrixWorld=ml,nr.raycast(e,qr);for(let o=0,a=qr.length;o<a;o++){const u=qr[o];u.instanceId=s,u.object=this,t.push(u)}qr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new pl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new xs(new Float32Array(r*this.count),r,this.count,gs,dn));const s=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,u=r*e;s[u]=a,s.set(n,u+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const qs=new L,Kh=new L,Jh=new We;class An{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=qs.subVectors(n,t).cross(Kh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(qs),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Jh.getNormalMatrix(e),r=this.coplanarPoint(qs).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ei=new wr,Qh=new ce(.5,.5),$r=new L;class Ea{constructor(e=new An,t=new An,n=new An,r=new An,s=new An,o=new An){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=fn,n=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],u=s[2],l=s[3],c=s[4],h=s[5],f=s[6],d=s[7],_=s[8],v=s[9],m=s[10],p=s[11],g=s[12],M=s[13],x=s[14],b=s[15];if(r[0].setComponents(l-o,d-c,p-_,b-g).normalize(),r[1].setComponents(l+o,d+c,p+_,b+g).normalize(),r[2].setComponents(l+a,d+h,p+v,b+M).normalize(),r[3].setComponents(l-a,d-h,p-v,b-M).normalize(),n)r[4].setComponents(u,f,m,x).normalize(),r[5].setComponents(l-u,d-f,p-m,b-x).normalize();else if(r[4].setComponents(l-u,d-f,p-m,b-x).normalize(),t===fn)r[5].setComponents(l+u,d+f,p+m,b+x).normalize();else if(t===ds)r[5].setComponents(u,f,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ei.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ei.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ei)}intersectsSprite(e){ei.center.set(0,0,0);const t=Qh.distanceTo(e.center);return ei.radius=.7071067811865476+t,ei.applyMatrix4(e.matrixWorld),this.intersectsSphere(ei)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if($r.x=r.normal.x>0?e.max.x:e.min.x,$r.y=r.normal.y>0?e.max.y:e.min.y,$r.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint($r)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ed extends At{constructor(e,t,n,r,s,o,a,u,l){super(e,t,n,r,s,o,a,u,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Fc extends At{constructor(e,t,n=ci,r,s,o,a=Wt,u=Wt,l,c=gr,h=1){if(c!==gr&&c!==vr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,r,s,o,a,u,c,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ma(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Oc extends At{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class $i extends Tt{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:u};const l=this;r=Math.floor(r),s=Math.floor(s);const c=[],h=[],f=[],d=[];let _=0;const v=[],m=n/2;let p=0;g(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(c),this.setAttribute("position",new rt(h,3)),this.setAttribute("normal",new rt(f,3)),this.setAttribute("uv",new rt(d,2));function g(){const x=new L,b=new L;let A=0;const T=(t-e)/n;for(let R=0;R<=s;R++){const y=[],S=R/s,C=S*(t-e)+e;for(let I=0;I<=r;I++){const U=I/r,z=U*u+a,F=Math.sin(z),O=Math.cos(z);b.x=C*F,b.y=-S*n+m,b.z=C*O,h.push(b.x,b.y,b.z),x.set(F,T,O).normalize(),f.push(x.x,x.y,x.z),d.push(U,1-S),y.push(_++)}v.push(y)}for(let R=0;R<r;R++)for(let y=0;y<s;y++){const S=v[y][R],C=v[y+1][R],I=v[y+1][R+1],U=v[y][R+1];(e>0||y!==0)&&(c.push(S,C,U),A+=3),(t>0||y!==s-1)&&(c.push(C,I,U),A+=3)}l.addGroup(p,A,0),p+=A}function M(x){const b=_,A=new ce,T=new L;let R=0;const y=x===!0?e:t,S=x===!0?1:-1;for(let I=1;I<=r;I++)h.push(0,m*S,0),f.push(0,S,0),d.push(.5,.5),_++;const C=_;for(let I=0;I<=r;I++){const z=I/r*u+a,F=Math.cos(z),O=Math.sin(z);T.x=y*O,T.y=m*S,T.z=y*F,h.push(T.x,T.y,T.z),f.push(0,S,0),A.x=F*.5+.5,A.y=O*.5*S+.5,d.push(A.x,A.y),_++}for(let I=0;I<r;I++){const U=b+I,z=C+I;x===!0?c.push(z,z+1,U):c.push(z+1,z,U),R+=3}l.addGroup(p,R,x===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Aa extends Tt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};const s=[],o=[];a(r),l(n),c(),this.setAttribute("position",new rt(s,3)),this.setAttribute("normal",new rt(s.slice(),3)),this.setAttribute("uv",new rt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(g){const M=new L,x=new L,b=new L;for(let A=0;A<t.length;A+=3)d(t[A+0],M),d(t[A+1],x),d(t[A+2],b),u(M,x,b,g)}function u(g,M,x,b){const A=b+1,T=[];for(let R=0;R<=A;R++){T[R]=[];const y=g.clone().lerp(x,R/A),S=M.clone().lerp(x,R/A),C=A-R;for(let I=0;I<=C;I++)I===0&&R===A?T[R][I]=y:T[R][I]=y.clone().lerp(S,I/C)}for(let R=0;R<A;R++)for(let y=0;y<2*(A-R)-1;y++){const S=Math.floor(y/2);y%2===0?(f(T[R][S+1]),f(T[R+1][S]),f(T[R][S])):(f(T[R][S+1]),f(T[R+1][S+1]),f(T[R+1][S]))}}function l(g){const M=new L;for(let x=0;x<s.length;x+=3)M.x=s[x+0],M.y=s[x+1],M.z=s[x+2],M.normalize().multiplyScalar(g),s[x+0]=M.x,s[x+1]=M.y,s[x+2]=M.z}function c(){const g=new L;for(let M=0;M<s.length;M+=3){g.x=s[M+0],g.y=s[M+1],g.z=s[M+2];const x=m(g)/2/Math.PI+.5,b=p(g)/Math.PI+.5;o.push(x,1-b)}_(),h()}function h(){for(let g=0;g<o.length;g+=6){const M=o[g+0],x=o[g+2],b=o[g+4],A=Math.max(M,x,b),T=Math.min(M,x,b);A>.9&&T<.1&&(M<.2&&(o[g+0]+=1),x<.2&&(o[g+2]+=1),b<.2&&(o[g+4]+=1))}}function f(g){s.push(g.x,g.y,g.z)}function d(g,M){const x=g*3;M.x=e[x+0],M.y=e[x+1],M.z=e[x+2]}function _(){const g=new L,M=new L,x=new L,b=new L,A=new ce,T=new ce,R=new ce;for(let y=0,S=0;y<s.length;y+=9,S+=6){g.set(s[y+0],s[y+1],s[y+2]),M.set(s[y+3],s[y+4],s[y+5]),x.set(s[y+6],s[y+7],s[y+8]),A.set(o[S+0],o[S+1]),T.set(o[S+2],o[S+3]),R.set(o[S+4],o[S+5]),b.copy(g).add(M).add(x).divideScalar(3);const C=m(b);v(A,S+0,g,C),v(T,S+2,M,C),v(R,S+4,x,C)}}function v(g,M,x,b){b<0&&g.x===1&&(o[M]=g.x-1),x.x===0&&x.z===0&&(o[M]=b/2/Math.PI+.5)}function m(g){return Math.atan2(g.z,-g.x)}function p(g){return Math.atan2(-g.y,Math.sqrt(g.x*g.x+g.z*g.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Aa(e.vertices,e.indices,e.radius,e.details)}}class gn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let r=0;const s=n.length;let o;t?o=t:o=e*n[s-1];let a=0,u=s-1,l;for(;a<=u;)if(r=Math.floor(a+(u-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)u=r-1;else{u=r;break}if(r=u,n[r]===o)return r/(s-1);const c=n[r],f=n[r+1]-c,d=(o-c)/f;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),u=t||(o.isVector2?new ce:new L);return u.copy(a).sub(o).normalize(),u}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new L,r=[],s=[],o=[],a=new L,u=new Qe;for(let d=0;d<=e;d++){const _=d/e;r[d]=this.getTangentAt(_,new L)}s[0]=new L,o[0]=new L;let l=Number.MAX_VALUE;const c=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);c<=l&&(l=c,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();const _=Math.acos(He(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(u.makeRotationAxis(a,_))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(He(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let _=1;_<=e;_++)s[_].applyMatrix4(u.makeRotationAxis(r[_],d*_)),o[_].crossVectors(r[_],s[_])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Ta extends gn{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,u=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=u}getPoint(e,t=new ce){const n=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let u=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=u-this.aX,d=l-this.aY;u=f*c-d*h+this.aX,l=f*h+d*c+this.aY}return n.set(u,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class td extends Ta{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function wa(){let i=0,e=0,t=0,n=0;function r(s,o,a,u){i=s,e=a,t=-3*s+3*o-2*a-u,n=2*s-2*o+a+u}return{initCatmullRom:function(s,o,a,u,l){r(o,a,l*(a-s),l*(u-o))},initNonuniformCatmullRom:function(s,o,a,u,l,c,h){let f=(o-s)/l-(a-s)/(l+c)+(a-o)/c,d=(a-o)/c-(u-o)/(c+h)+(u-a)/h;f*=c,d*=c,r(o,a,f,d)},calc:function(s){const o=s*s,a=o*s;return i+e*s+t*o+n*a}}}const Zr=new L,$s=new wa,Zs=new wa,Ks=new wa;class nd extends gn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new L){const n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),u=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:u===0&&a===s-1&&(a=s-2,u=1);let l,c;this.closed||a>0?l=r[(a-1)%s]:(Zr.subVectors(r[0],r[1]).add(r[0]),l=Zr);const h=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?c=r[(a+2)%s]:(Zr.subVectors(r[s-1],r[s-2]).add(r[s-1]),c=Zr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let _=Math.pow(l.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(c),d);v<1e-4&&(v=1),_<1e-4&&(_=v),m<1e-4&&(m=v),$s.initNonuniformCatmullRom(l.x,h.x,f.x,c.x,_,v,m),Zs.initNonuniformCatmullRom(l.y,h.y,f.y,c.y,_,v,m),Ks.initNonuniformCatmullRom(l.z,h.z,f.z,c.z,_,v,m)}else this.curveType==="catmullrom"&&($s.initCatmullRom(l.x,h.x,f.x,c.x,this.tension),Zs.initCatmullRom(l.y,h.y,f.y,c.y,this.tension),Ks.initCatmullRom(l.z,h.z,f.z,c.z,this.tension));return n.set($s.calc(u),Zs.calc(u),Ks.calc(u)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new L().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function gl(i,e,t,n,r){const s=(n-e)*.5,o=(r-t)*.5,a=i*i,u=i*a;return(2*t-2*n+s+o)*u+(-3*t+3*n-2*s-o)*a+s*i+t}function id(i,e){const t=1-i;return t*t*e}function rd(i,e){return 2*(1-i)*i*e}function sd(i,e){return i*i*e}function hr(i,e,t,n){return id(i,e)+rd(i,t)+sd(i,n)}function od(i,e){const t=1-i;return t*t*t*e}function ad(i,e){const t=1-i;return 3*t*t*i*e}function ld(i,e){return 3*(1-i)*i*i*e}function cd(i,e){return i*i*i*e}function dr(i,e,t,n,r){return od(i,e)+ad(i,t)+ld(i,n)+cd(i,r)}class zc extends gn{constructor(e=new ce,t=new ce,n=new ce,r=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ce){const n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(dr(e,r.x,s.x,o.x,a.x),dr(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ud extends gn{constructor(e=new L,t=new L,n=new L,r=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new L){const n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(dr(e,r.x,s.x,o.x,a.x),dr(e,r.y,s.y,o.y,a.y),dr(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Bc extends gn{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class hd extends gn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Vc extends gn{constructor(e=new ce,t=new ce,n=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ce){const n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(hr(e,r.x,s.x,o.x),hr(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class dd extends gn{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){const n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(hr(e,r.x,s.x,o.x),hr(e,r.y,s.y,o.y),hr(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class kc extends gn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){const n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,u=r[o===0?o:o-1],l=r[o],c=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return n.set(gl(a,u.x,l.x,c.x,h.x),gl(a,u.y,l.y,c.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new ce().fromArray(r))}return this}}var vl=Object.freeze({__proto__:null,ArcCurve:td,CatmullRomCurve3:nd,CubicBezierCurve:zc,CubicBezierCurve3:ud,EllipseCurve:Ta,LineCurve:Bc,LineCurve3:hd,QuadraticBezierCurve:Vc,QuadraticBezierCurve3:dd,SplineCurve:kc});class fd extends gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vl[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=n){const o=r[s]-n,a=this.curves[s],u=a.getLength(),l=u===0?0:1-o/u;return a.getPointAt(l,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,u=o.getPoints(a);for(let l=0;l<u.length;l++){const c=u[l];n&&n.equals(c)||(t.push(c),n=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(new vl[r.type]().fromJSON(r))}return this}}class xl extends fd{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Bc(this.currentPoint.clone(),new ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){const s=new Vc(this.currentPoint.clone(),new ce(e,t),new ce(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){const a=new zc(this.currentPoint.clone(),new ce(e,t),new ce(n,r),new ce(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new kc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){const a=this.currentPoint.x,u=this.currentPoint.y;return this.absarc(e+a,t+u,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,u){const l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+l,t+c,n,r,s,o,a,u),this}absellipse(e,t,n,r,s,o,a,u){const l=new Ta(e,t,n,r,s,o,a,u);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Hc extends xl{constructor(e){super(e),this.uuid=fi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(new xl().fromJSON(r))}return this}}function pd(i,e,t=2){const n=e&&e.length,r=n?e[0]*t:i.length;let s=Gc(i,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,u,l;if(n&&(s=xd(i,e,s,t)),i.length>80*t){a=1/0,u=1/0;let c=-1/0,h=-1/0;for(let f=t;f<r;f+=t){const d=i[f],_=i[f+1];d<a&&(a=d),_<u&&(u=_),d>c&&(c=d),_>h&&(h=_)}l=Math.max(c-a,h-u),l=l!==0?32767/l:0}return yr(s,o,t,a,u,l,0),o}function Gc(i,e,t,n,r){let s;if(r===Pd(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=Ml(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=Ml(o/n|0,i[o],i[o+1],s);return s&&Xi(s,s.next)&&(Sr(s),s=s.next),s}function ui(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Xi(t,t.next)||ft(t.prev,t,t.next)===0)){if(Sr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function yr(i,e,t,n,r,s,o){if(!i)return;!o&&s&&Ed(i,n,r,s);let a=i;for(;i.prev!==i.next;){const u=i.prev,l=i.next;if(s?_d(i,n,r,s):md(i)){e.push(u.i,i.i,l.i),Sr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=gd(ui(i),e),yr(i,e,t,n,r,s,2)):o===2&&vd(i,e,t,n,r,s):yr(ui(i),e,t,n,r,s,1);break}}}function md(i){const e=i.prev,t=i,n=i.next;if(ft(e,t,n)>=0)return!1;const r=e.x,s=t.x,o=n.x,a=e.y,u=t.y,l=n.y,c=Math.min(r,s,o),h=Math.min(a,u,l),f=Math.max(r,s,o),d=Math.max(a,u,l);let _=n.next;for(;_!==e;){if(_.x>=c&&_.x<=f&&_.y>=h&&_.y<=d&&or(r,a,s,u,o,l,_.x,_.y)&&ft(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function _d(i,e,t,n){const r=i.prev,s=i,o=i.next;if(ft(r,s,o)>=0)return!1;const a=r.x,u=s.x,l=o.x,c=r.y,h=s.y,f=o.y,d=Math.min(a,u,l),_=Math.min(c,h,f),v=Math.max(a,u,l),m=Math.max(c,h,f),p=ta(d,_,e,t,n),g=ta(v,m,e,t,n);let M=i.prevZ,x=i.nextZ;for(;M&&M.z>=p&&x&&x.z<=g;){if(M.x>=d&&M.x<=v&&M.y>=_&&M.y<=m&&M!==r&&M!==o&&or(a,c,u,h,l,f,M.x,M.y)&&ft(M.prev,M,M.next)>=0||(M=M.prevZ,x.x>=d&&x.x<=v&&x.y>=_&&x.y<=m&&x!==r&&x!==o&&or(a,c,u,h,l,f,x.x,x.y)&&ft(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;M&&M.z>=p;){if(M.x>=d&&M.x<=v&&M.y>=_&&M.y<=m&&M!==r&&M!==o&&or(a,c,u,h,l,f,M.x,M.y)&&ft(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;x&&x.z<=g;){if(x.x>=d&&x.x<=v&&x.y>=_&&x.y<=m&&x!==r&&x!==o&&or(a,c,u,h,l,f,x.x,x.y)&&ft(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function gd(i,e){let t=i;do{const n=t.prev,r=t.next.next;!Xi(n,r)&&Xc(n,t,t.next,r)&&br(n,r)&&br(r,n)&&(e.push(n.i,t.i,r.i),Sr(t),Sr(t.next),t=i=r),t=t.next}while(t!==i);return ui(t)}function vd(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&wd(o,a)){let u=jc(o,a);o=ui(o,o.next),u=ui(u,u.next),yr(o,e,t,n,r,s,0),yr(u,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function xd(i,e,t,n){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*n,u=s<o-1?e[s+1]*n:i.length,l=Gc(i,a,u,n,!1);l===l.next&&(l.steiner=!0),r.push(Td(l))}r.sort(Md);for(let s=0;s<r.length;s++)t=yd(r[s],t);return t}function Md(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function yd(i,e){const t=bd(i,e);if(!t)return e;const n=jc(t,i);return ui(n,n.next),ui(t,t.next)}function bd(i,e){let t=e;const n=i.x,r=i.y;let s=-1/0,o;if(Xi(i,t))return t;do{if(Xi(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>s&&(s=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,u=o.x,l=o.y;let c=1/0;t=o;do{if(n>=t.x&&t.x>=u&&n!==t.x&&Wc(r<l?n:s,r,u,l,r<l?s:n,r,t.x,t.y)){const h=Math.abs(r-t.y)/(n-t.x);br(t,i)&&(h<c||h===c&&(t.x>o.x||t.x===o.x&&Sd(o,t)))&&(o=t,c=h)}t=t.next}while(t!==a);return o}function Sd(i,e){return ft(i.prev,i,e.prev)<0&&ft(e.next,i,i.next)<0}function Ed(i,e,t,n){let r=i;do r.z===0&&(r.z=ta(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Ad(r)}function Ad(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let u=t;for(;a>0||u>0&&o;)a!==0&&(u===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,u--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function ta(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Td(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Wc(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function or(i,e,t,n,r,s,o,a){return!(i===o&&e===a)&&Wc(i,e,t,n,r,s,o,a)}function wd(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Cd(i,e)&&(br(i,e)&&br(e,i)&&Rd(i,e)&&(ft(i.prev,i,e.prev)||ft(i,e.prev,e))||Xi(i,e)&&ft(i.prev,i,i.next)>0&&ft(e.prev,e,e.next)>0)}function ft(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Xi(i,e){return i.x===e.x&&i.y===e.y}function Xc(i,e,t,n){const r=Jr(ft(i,e,t)),s=Jr(ft(i,e,n)),o=Jr(ft(t,n,i)),a=Jr(ft(t,n,e));return!!(r!==s&&o!==a||r===0&&Kr(i,t,e)||s===0&&Kr(i,n,e)||o===0&&Kr(t,i,n)||a===0&&Kr(t,e,n))}function Kr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Jr(i){return i>0?1:i<0?-1:0}function Cd(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Xc(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function br(i,e){return ft(i.prev,i,i.next)<0?ft(i,e,i.next)>=0&&ft(i,i.prev,e)>=0:ft(i,e,i.prev)<0||ft(i,i.next,e)<0}function Rd(i,e){let t=i,n=!1;const r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function jc(i,e){const t=na(i.i,i.x,i.y),n=na(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Ml(i,e,t,n){const r=na(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Sr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function na(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Pd(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}class Id{static triangulate(e,t,n=2){return pd(e,t,n)}}class fr{static area(e){const t=e.length;let n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return fr.area(e)<0}static triangulateShape(e,t){const n=[],r=[],s=[];yl(e),bl(n,e);let o=e.length;t.forEach(yl);for(let u=0;u<t.length;u++)r.push(o),o+=t[u].length,bl(n,t[u]);const a=Id.triangulate(n,r);for(let u=0;u<a.length;u+=3)s.push(a.slice(u,u+3));return s}}function yl(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function bl(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class ps extends Aa{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ps(e.radius,e.detail)}}class Ca extends Tt{constructor(e=[new ce(0,-.5),new ce(.5,0),new ce(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=He(r,0,Math.PI*2);const s=[],o=[],a=[],u=[],l=[],c=1/t,h=new L,f=new ce,d=new L,_=new L,v=new L;let m=0,p=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:m=e[g+1].x-e[g].x,p=e[g+1].y-e[g].y,d.x=p*1,d.y=-m,d.z=p*0,v.copy(d),d.normalize(),u.push(d.x,d.y,d.z);break;case e.length-1:u.push(v.x,v.y,v.z);break;default:m=e[g+1].x-e[g].x,p=e[g+1].y-e[g].y,d.x=p*1,d.y=-m,d.z=p*0,_.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),u.push(d.x,d.y,d.z),v.copy(_)}for(let g=0;g<=t;g++){const M=n+g*c*r,x=Math.sin(M),b=Math.cos(M);for(let A=0;A<=e.length-1;A++){h.x=e[A].x*x,h.y=e[A].y,h.z=e[A].x*b,o.push(h.x,h.y,h.z),f.x=g/t,f.y=A/(e.length-1),a.push(f.x,f.y);const T=u[3*A+0]*x,R=u[3*A+1],y=u[3*A+0]*b;l.push(T,R,y)}}for(let g=0;g<t;g++)for(let M=0;M<e.length-1;M++){const x=M+g*e.length,b=x,A=x+e.length,T=x+e.length+1,R=x+1;s.push(b,A,R),s.push(T,R,A)}this.setIndex(s),this.setAttribute("position",new rt(o,3)),this.setAttribute("uv",new rt(a,2)),this.setAttribute("normal",new rt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ca(e.points,e.segments,e.phiStart,e.phiLength)}}class Cr extends Tt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(n),u=Math.floor(r),l=a+1,c=u+1,h=e/a,f=t/u,d=[],_=[],v=[],m=[];for(let p=0;p<c;p++){const g=p*f-o;for(let M=0;M<l;M++){const x=M*h-s;_.push(x,-g,0),v.push(0,0,1),m.push(M/a),m.push(1-p/u)}}for(let p=0;p<u;p++)for(let g=0;g<a;g++){const M=g+l*p,x=g+l*(p+1),b=g+1+l*(p+1),A=g+1+l*p;d.push(M,x,A),d.push(x,b,A)}this.setIndex(d),this.setAttribute("position",new rt(_,3)),this.setAttribute("normal",new rt(v,3)),this.setAttribute("uv",new rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cr(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ra extends Tt{constructor(e=new Hc([new ce(0,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],r=[],s=[],o=[];let a=0,u=0;if(Array.isArray(e)===!1)l(e);else for(let c=0;c<e.length;c++)l(e[c]),this.addGroup(a,u,c),a+=u,u=0;this.setIndex(n),this.setAttribute("position",new rt(r,3)),this.setAttribute("normal",new rt(s,3)),this.setAttribute("uv",new rt(o,2));function l(c){const h=r.length/3,f=c.extractPoints(t);let d=f.shape;const _=f.holes;fr.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=_.length;m<p;m++){const g=_[m];fr.isClockWise(g)===!0&&(_[m]=g.reverse())}const v=fr.triangulateShape(d,_);for(let m=0,p=_.length;m<p;m++){const g=_[m];d=d.concat(g)}for(let m=0,p=d.length;m<p;m++){const g=d[m];r.push(g.x,g.y,0),s.push(0,0,1),o.push(g.x,g.y)}for(let m=0,p=v.length;m<p;m++){const g=v[m],M=g[0]+h,x=g[1]+h,b=g[2]+h;n.push(M,x,b),u+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Dd(t,e)}static fromJSON(e,t){const n=[];for(let r=0,s=e.shapes.length;r<s;r++){const o=t[e.shapes[r]];n.push(o)}return new Ra(n,e.curveSegments)}}function Dd(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}class Pa extends Tt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const u=Math.min(o+a,Math.PI);let l=0;const c=[],h=new L,f=new L,d=[],_=[],v=[],m=[];for(let p=0;p<=n;p++){const g=[],M=p/n;let x=0;p===0&&o===0?x=.5/t:p===n&&u===Math.PI&&(x=-.5/t);for(let b=0;b<=t;b++){const A=b/t;h.x=-e*Math.cos(r+A*s)*Math.sin(o+M*a),h.y=e*Math.cos(o+M*a),h.z=e*Math.sin(r+A*s)*Math.sin(o+M*a),_.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),m.push(A+x,1-M),g.push(l++)}c.push(g)}for(let p=0;p<n;p++)for(let g=0;g<t;g++){const M=c[p][g+1],x=c[p][g],b=c[p+1][g],A=c[p+1][g+1];(p!==0||o>0)&&d.push(M,x,A),(p!==n-1||u<Math.PI)&&d.push(x,b,A)}this.setIndex(d),this.setAttribute("position",new rt(_,3)),this.setAttribute("normal",new rt(v,3)),this.setAttribute("uv",new rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pa(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class hi extends qi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=va,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ld extends hi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ce(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return He(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Ud extends qi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=va,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=ha,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Nd extends qi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Fd extends qi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Ia extends vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Od extends Ia{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Js=new Qe,Sl=new L,El=new L;class Yc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=ln,this.map=null,this.mapPass=null,this.matrix=new Qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ea,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new Je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Sl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Sl),El.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(El),t.updateMatrixWorld(),Js.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Js,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Js)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Al=new Qe,rr=new L,Qs=new L;class zd extends Yc{constructor(){super(new Ft(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ce(4,2),this._viewportCount=6,this._viewports=[new Je(2,1,1,1),new Je(0,1,1,1),new Je(3,1,1,1),new Je(1,1,1,1),new Je(3,0,1,1),new Je(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),rr.setFromMatrixPosition(e.matrixWorld),n.position.copy(rr),Qs.copy(n.position),Qs.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Qs),n.updateMatrixWorld(),r.makeTranslation(-rr.x,-rr.y,-rr.z),Al.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Al,n.coordinateSystem,n.reversedDepth)}}class qc extends Ia{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new zd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class $c extends Dc{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,o=n+e,a=r+t,u=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=c*this.view.offsetY,u=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Bd extends Yc{constructor(){super(new $c(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Vd extends Ia{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.shadow=new Bd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class kd extends Ft{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Tl=new Qe;class Hd{constructor(e,t,n=0,r=1/0){this.ray=new ya(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new ba,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Tl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Tl),this}intersectObject(e,t=!0,n=[]){return ia(e,this,n,t),n.sort(wl),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)ia(e[r],this,n,t);return n.sort(wl),n}}function wl(i,e){return i.distance-e.distance}function ia(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){const s=i.children;for(let o=0,a=s.length;o<a;o++)ia(s[o],e,t,!0)}}class Cl{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=He(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(He(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Gd extends di{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function Rl(i,e,t,n){const r=Wd(n);switch(t){case yc:return i*e;case gs:return i*e/r.components*r.byteLength;case ma:return i*e/r.components*r.byteLength;case Sc:return i*e*2/r.components*r.byteLength;case _a:return i*e*2/r.components*r.byteLength;case bc:return i*e*3/r.components*r.byteLength;case tn:return i*e*4/r.components*r.byteLength;case ga:return i*e*4/r.components*r.byteLength;case ss:case os:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case as:case ls:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Co:case Po:return Math.max(i,16)*Math.max(e,8)/4;case wo:case Ro:return Math.max(i,8)*Math.max(e,8)/2;case Io:case Do:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Lo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case No:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Fo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Oo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case zo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Bo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Vo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ko:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ho:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Go:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Wo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Xo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case jo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Yo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case qo:case $o:case Zo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ko:case Jo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Qo:case ea:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Wd(i){switch(i){case ln:case gc:return{byteLength:1,components:1};case mr:case vc:case Yi:return{byteLength:2,components:1};case fa:case pa:return{byteLength:2,components:4};case ci:case da:case dn:return{byteLength:4,components:1};case xc:case Mc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ua}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ua);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Zc(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Xd(i){const e=new WeakMap;function t(a,u){const l=a.array,c=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(u,f),i.bufferData(u,l,c),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,u,l){const c=u.array,h=u.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,c);else{h.sort((d,_)=>d.start-_.start);let f=0;for(let d=1;d<h.length;d++){const _=h[f],v=h[d];v.start<=_.start+_.count+1?_.count=Math.max(_.count,v.start+v.count-_.start):(++f,h[f]=v)}h.length=f+1;for(let d=0,_=h.length;d<_;d++){const v=h[d];i.bufferSubData(l,v.start*c.BYTES_PER_ELEMENT,c,v.start,v.count)}u.clearUpdateRanges()}u.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const u=e.get(a);u&&(i.deleteBuffer(u.buffer),e.delete(a))}function o(a,u){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,u));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,u),l.version=a.version}}return{get:r,remove:s,update:o}}var jd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yd=`#ifdef USE_ALPHAHASH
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
#endif`,qd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$d=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jd=`#ifdef USE_AOMAP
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
#endif`,Qd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ef=`#ifdef USE_BATCHING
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
#endif`,tf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,of=`#ifdef USE_IRIDESCENCE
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
#endif`,af=`#ifdef USE_BUMPMAP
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
#endif`,lf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,uf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,df=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ff=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,pf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,mf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,_f=`#define PI 3.141592653589793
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
} // validated`,gf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,vf=`vec3 transformedNormal = objectNormal;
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
#endif`,xf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ef=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Af=`#ifdef USE_ENVMAP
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
#endif`,Tf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,wf=`#ifdef USE_ENVMAP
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
#endif`,Cf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rf=`#ifdef USE_ENVMAP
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
#endif`,Pf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,If=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Df=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Uf=`#ifdef USE_GRADIENTMAP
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
}`,Nf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ff=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Of=`varying vec3 vViewPosition;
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
#endif`,Bf=`#ifdef USE_ENVMAP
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
#endif`,Vf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wf=`PhysicalMaterial material;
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
#endif`,Xf=`struct PhysicalMaterial {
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
}`,jf=`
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
#endif`,Yf=`#if defined( RE_IndirectDiffuse )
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
#endif`,qf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$f=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ep=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,np=`#if defined( USE_POINTS_UV )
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
#endif`,ip=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,op=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ap=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lp=`#ifdef USE_MORPHTARGETS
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
#endif`,cp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,up=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,mp=`#ifdef USE_NORMALMAP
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
#endif`,_p=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ep=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ap=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ip=`float getShadowMask() {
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
}`,Dp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lp=`#ifdef USE_SKINNING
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
#endif`,Up=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Np=`#ifdef USE_SKINNING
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
#endif`,Fp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Op=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vp=`#ifdef USE_TRANSMISSION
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
#endif`,kp=`#ifdef USE_TRANSMISSION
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
#endif`,Hp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const jp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yp=`uniform sampler2D t2D;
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
}`,qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$p=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Zp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jp=`#include <common>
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
}`,Qp=`#if DEPTH_PACKING == 3200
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
}`,e0=`#define DISTANCE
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
}`,t0=`#define DISTANCE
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
}`,n0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,i0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r0=`uniform float scale;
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
}`,s0=`uniform vec3 diffuse;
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
}`,o0=`#include <common>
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
}`,a0=`uniform vec3 diffuse;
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
}`,l0=`#define LAMBERT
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
}`,c0=`#define LAMBERT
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
}`,u0=`#define MATCAP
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
}`,h0=`#define MATCAP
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
}`,d0=`#define NORMAL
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
}`,f0=`#define NORMAL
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
}`,p0=`#define PHONG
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
}`,m0=`#define PHONG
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
}`,_0=`#define STANDARD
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
}`,g0=`#define STANDARD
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
}`,v0=`#define TOON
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
}`,x0=`#define TOON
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
}`,M0=`uniform float size;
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
}`,y0=`uniform vec3 diffuse;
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
}`,b0=`#include <common>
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
}`,S0=`uniform vec3 color;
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
}`,E0=`uniform float rotation;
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
}`,A0=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:jd,alphahash_pars_fragment:Yd,alphamap_fragment:qd,alphamap_pars_fragment:$d,alphatest_fragment:Zd,alphatest_pars_fragment:Kd,aomap_fragment:Jd,aomap_pars_fragment:Qd,batching_pars_vertex:ef,batching_vertex:tf,begin_vertex:nf,beginnormal_vertex:rf,bsdfs:sf,iridescence_fragment:of,bumpmap_pars_fragment:af,clipping_planes_fragment:lf,clipping_planes_pars_fragment:cf,clipping_planes_pars_vertex:uf,clipping_planes_vertex:hf,color_fragment:df,color_pars_fragment:ff,color_pars_vertex:pf,color_vertex:mf,common:_f,cube_uv_reflection_fragment:gf,defaultnormal_vertex:vf,displacementmap_pars_vertex:xf,displacementmap_vertex:Mf,emissivemap_fragment:yf,emissivemap_pars_fragment:bf,colorspace_fragment:Sf,colorspace_pars_fragment:Ef,envmap_fragment:Af,envmap_common_pars_fragment:Tf,envmap_pars_fragment:wf,envmap_pars_vertex:Cf,envmap_physical_pars_fragment:Bf,envmap_vertex:Rf,fog_vertex:Pf,fog_pars_vertex:If,fog_fragment:Df,fog_pars_fragment:Lf,gradientmap_pars_fragment:Uf,lightmap_pars_fragment:Nf,lights_lambert_fragment:Ff,lights_lambert_pars_fragment:Of,lights_pars_begin:zf,lights_toon_fragment:Vf,lights_toon_pars_fragment:kf,lights_phong_fragment:Hf,lights_phong_pars_fragment:Gf,lights_physical_fragment:Wf,lights_physical_pars_fragment:Xf,lights_fragment_begin:jf,lights_fragment_maps:Yf,lights_fragment_end:qf,logdepthbuf_fragment:$f,logdepthbuf_pars_fragment:Zf,logdepthbuf_pars_vertex:Kf,logdepthbuf_vertex:Jf,map_fragment:Qf,map_pars_fragment:ep,map_particle_fragment:tp,map_particle_pars_fragment:np,metalnessmap_fragment:ip,metalnessmap_pars_fragment:rp,morphinstance_vertex:sp,morphcolor_vertex:op,morphnormal_vertex:ap,morphtarget_pars_vertex:lp,morphtarget_vertex:cp,normal_fragment_begin:up,normal_fragment_maps:hp,normal_pars_fragment:dp,normal_pars_vertex:fp,normal_vertex:pp,normalmap_pars_fragment:mp,clearcoat_normal_fragment_begin:_p,clearcoat_normal_fragment_maps:gp,clearcoat_pars_fragment:vp,iridescence_pars_fragment:xp,opaque_fragment:Mp,packing:yp,premultiplied_alpha_fragment:bp,project_vertex:Sp,dithering_fragment:Ep,dithering_pars_fragment:Ap,roughnessmap_fragment:Tp,roughnessmap_pars_fragment:wp,shadowmap_pars_fragment:Cp,shadowmap_pars_vertex:Rp,shadowmap_vertex:Pp,shadowmask_pars_fragment:Ip,skinbase_vertex:Dp,skinning_pars_vertex:Lp,skinning_vertex:Up,skinnormal_vertex:Np,specularmap_fragment:Fp,specularmap_pars_fragment:Op,tonemapping_fragment:zp,tonemapping_pars_fragment:Bp,transmission_fragment:Vp,transmission_pars_fragment:kp,uv_pars_fragment:Hp,uv_pars_vertex:Gp,uv_vertex:Wp,worldpos_vertex:Xp,background_vert:jp,background_frag:Yp,backgroundCube_vert:qp,backgroundCube_frag:$p,cube_vert:Zp,cube_frag:Kp,depth_vert:Jp,depth_frag:Qp,distanceRGBA_vert:e0,distanceRGBA_frag:t0,equirect_vert:n0,equirect_frag:i0,linedashed_vert:r0,linedashed_frag:s0,meshbasic_vert:o0,meshbasic_frag:a0,meshlambert_vert:l0,meshlambert_frag:c0,meshmatcap_vert:u0,meshmatcap_frag:h0,meshnormal_vert:d0,meshnormal_frag:f0,meshphong_vert:p0,meshphong_frag:m0,meshphysical_vert:_0,meshphysical_frag:g0,meshtoon_vert:v0,meshtoon_frag:x0,points_vert:M0,points_frag:y0,shadow_vert:b0,shadow_frag:S0,sprite_vert:E0,sprite_frag:A0},he={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},hn={basic:{uniforms:Rt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:Rt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Be(0)}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:Rt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:Rt([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:Rt([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new Be(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:Rt([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:Rt([he.points,he.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:Rt([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:Rt([he.common,he.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:Rt([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:Rt([he.sprite,he.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distanceRGBA:{uniforms:Rt([he.common,he.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distanceRGBA_vert,fragmentShader:Xe.distanceRGBA_frag},shadow:{uniforms:Rt([he.lights,he.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};hn.physical={uniforms:Rt([hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};const Qr={r:0,b:0,g:0},ti=new cn,T0=new Qe;function w0(i,e,t,n,r,s,o){const a=new Be(0);let u=s===!0?0:1,l,c,h=null,f=0,d=null;function _(M){let x=M.isScene===!0?M.background:null;return x&&x.isTexture&&(x=(M.backgroundBlurriness>0?t:e).get(x)),x}function v(M){let x=!1;const b=_(M);b===null?p(a,u):b&&b.isColor&&(p(b,1),x=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,x){const b=_(x);b&&(b.isCubeTexture||b.mapping===_s)?(c===void 0&&(c=new ct(new qn(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:Wi(hn.backgroundCube.uniforms),vertexShader:hn.backgroundCube.vertexShader,fragmentShader:hn.backgroundCube.fragmentShader,side:Dt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),ti.copy(x.backgroundRotation),ti.x*=-1,ti.y*=-1,ti.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ti.y*=-1,ti.z*=-1),c.material.uniforms.envMap.value=b,c.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(T0.makeRotationFromEuler(ti)),c.material.toneMapped=$e.getTransfer(b.colorSpace)!==nt,(h!==b||f!==b.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=b,f=b.version,d=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new ct(new Cr(2,2),new _n({name:"BackgroundMaterial",uniforms:Wi(hn.background.uniforms),vertexShader:hn.background.vertexShader,fragmentShader:hn.background.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=$e.getTransfer(b.colorSpace)!==nt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,f=b.version,d=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,x){M.getRGB(Qr,Pc(i)),n.buffers.color.setClear(Qr.r,Qr.g,Qr.b,x,o)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,x=1){a.set(M),u=x,p(a,u)},getClearAlpha:function(){return u},setClearAlpha:function(M){u=M,p(a,u)},render:v,addToRenderList:m,dispose:g}}function C0(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null);let s=r,o=!1;function a(S,C,I,U,z){let F=!1;const O=h(U,I,C);s!==O&&(s=O,l(s.object)),F=d(S,U,I,z),F&&_(S,U,I,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,x(S,C,I,U),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function u(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function c(S){return i.deleteVertexArray(S)}function h(S,C,I){const U=I.wireframe===!0;let z=n[S.id];z===void 0&&(z={},n[S.id]=z);let F=z[C.id];F===void 0&&(F={},z[C.id]=F);let O=F[U];return O===void 0&&(O=f(u()),F[U]=O),O}function f(S){const C=[],I=[],U=[];for(let z=0;z<t;z++)C[z]=0,I[z]=0,U[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:I,attributeDivisors:U,object:S,attributes:{},index:null}}function d(S,C,I,U){const z=s.attributes,F=C.attributes;let O=0;const X=I.getAttributes();for(const G in X)if(X[G].location>=0){const te=z[G];let oe=F[G];if(oe===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(oe=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(oe=S.instanceColor)),te===void 0||te.attribute!==oe||oe&&te.data!==oe.data)return!0;O++}return s.attributesNum!==O||s.index!==U}function _(S,C,I,U){const z={},F=C.attributes;let O=0;const X=I.getAttributes();for(const G in X)if(X[G].location>=0){let te=F[G];te===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(te=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(te=S.instanceColor));const oe={};oe.attribute=te,te&&te.data&&(oe.data=te.data),z[G]=oe,O++}s.attributes=z,s.attributesNum=O,s.index=U}function v(){const S=s.newAttributes;for(let C=0,I=S.length;C<I;C++)S[C]=0}function m(S){p(S,0)}function p(S,C){const I=s.newAttributes,U=s.enabledAttributes,z=s.attributeDivisors;I[S]=1,U[S]===0&&(i.enableVertexAttribArray(S),U[S]=1),z[S]!==C&&(i.vertexAttribDivisor(S,C),z[S]=C)}function g(){const S=s.newAttributes,C=s.enabledAttributes;for(let I=0,U=C.length;I<U;I++)C[I]!==S[I]&&(i.disableVertexAttribArray(I),C[I]=0)}function M(S,C,I,U,z,F,O){O===!0?i.vertexAttribIPointer(S,C,I,z,F):i.vertexAttribPointer(S,C,I,U,z,F)}function x(S,C,I,U){v();const z=U.attributes,F=I.getAttributes(),O=C.defaultAttributeValues;for(const X in F){const G=F[X];if(G.location>=0){let Q=z[X];if(Q===void 0&&(X==="instanceMatrix"&&S.instanceMatrix&&(Q=S.instanceMatrix),X==="instanceColor"&&S.instanceColor&&(Q=S.instanceColor)),Q!==void 0){const te=Q.normalized,oe=Q.itemSize,W=e.get(Q);if(W===void 0)continue;const Z=W.buffer,de=W.type,pe=W.bytesPerElement,H=de===i.INT||de===i.UNSIGNED_INT||Q.gpuType===da;if(Q.isInterleavedBufferAttribute){const q=Q.data,ae=q.stride,xe=Q.offset;if(q.isInstancedInterleavedBuffer){for(let Se=0;Se<G.locationSize;Se++)p(G.location+Se,q.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let Se=0;Se<G.locationSize;Se++)m(G.location+Se);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Se=0;Se<G.locationSize;Se++)M(G.location+Se,oe/G.locationSize,de,te,ae*pe,(xe+oe/G.locationSize*Se)*pe,H)}else{if(Q.isInstancedBufferAttribute){for(let q=0;q<G.locationSize;q++)p(G.location+q,Q.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let q=0;q<G.locationSize;q++)m(G.location+q);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let q=0;q<G.locationSize;q++)M(G.location+q,oe/G.locationSize,de,te,oe*pe,oe/G.locationSize*q*pe,H)}}else if(O!==void 0){const te=O[X];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(G.location,te);break;case 3:i.vertexAttrib3fv(G.location,te);break;case 4:i.vertexAttrib4fv(G.location,te);break;default:i.vertexAttrib1fv(G.location,te)}}}}g()}function b(){R();for(const S in n){const C=n[S];for(const I in C){const U=C[I];for(const z in U)c(U[z].object),delete U[z];delete C[I]}delete n[S]}}function A(S){if(n[S.id]===void 0)return;const C=n[S.id];for(const I in C){const U=C[I];for(const z in U)c(U[z].object),delete U[z];delete C[I]}delete n[S.id]}function T(S){for(const C in n){const I=n[C];if(I[S.id]===void 0)continue;const U=I[S.id];for(const z in U)c(U[z].object),delete U[z];delete I[S.id]}}function R(){y(),o=!0,s!==r&&(s=r,l(s.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:y,dispose:b,releaseStatesOfGeometry:A,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:m,disableUnusedAttributes:g}}function R0(i,e,t){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let _=0;_<h;_++)d+=c[_];t.update(d,n,1)}function u(l,c,h,f){if(h===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let _=0;_<l.length;_++)o(l[_],c[_],f[_]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,c,0,f,0,h);let _=0;for(let v=0;v<h;v++)_+=c[v]*f[v];t.update(_,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=u}function P0(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(T){return!(T!==tn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const R=T===Yi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==ln&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==dn&&!R)}function u(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const c=u(l);c!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);const h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),g=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=_>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:u,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:g,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:b,maxSamples:A}}function I0(i){const e=this;let t=null,n=0,r=!1,s=!1;const o=new An,a=new We,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||n!==0||r;return r=f,n=h.length,d},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=c(h,f,0)},this.setState=function(h,f,d){const _=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!r||_===null||_.length===0||s&&!m)s?c(null):l();else{const g=s?0:n,M=g*4;let x=p.clippingState||null;u.value=x,x=c(_,f,M,d);for(let b=0;b!==M;++b)x[b]=t[b];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=g}};function l(){u.value!==t&&(u.value=t,u.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function c(h,f,d,_){const v=h!==null?h.length:0;let m=null;if(v!==0){if(m=u.value,_!==!0||m===null){const p=d+v*4,g=f.matrixWorldInverse;a.getNormalMatrix(g),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,x=d;M!==v;++M,x+=4)o.copy(h[M]).applyMatrix4(g,a),o.normal.toArray(m,x),m[x+3]=o.constant}u.value=m,u.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function D0(i){let e=new WeakMap;function t(o,a){return a===Eo?o.mapping=ki:a===Ao&&(o.mapping=Hi),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Eo||a===Ao)if(e.has(o)){const u=e.get(o).texture;return t(u,o.mapping)}else{const u=o.image;if(u&&u.height>0){const l=new qh(u.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const u=e.get(a);u!==void 0&&(e.delete(a),u.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const Ui=4,Pl=[.125,.215,.35,.446,.526,.582],si=20,eo=new $c,Il=new Be;let to=null,no=0,io=0,ro=!1;const ii=(1+Math.sqrt(5))/2,Pi=1/ii,Dl=[new L(-ii,Pi,0),new L(ii,Pi,0),new L(-Pi,0,ii),new L(Pi,0,ii),new L(0,ii,-Pi),new L(0,ii,Pi),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],L0=new L;class ra{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){const{size:o=256,position:a=L0}=s;to=this._renderer.getRenderTarget(),no=this._renderer.getActiveCubeFace(),io=this._renderer.getActiveMipmapLevel(),ro=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const u=this._allocateTargets();return u.depthBuffer=!0,this._sceneToCubeUV(e,n,r,u,a),t>0&&this._blur(u,0,0,t),this._applyPMREM(u),this._cleanup(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ul(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(to,no,io),this._renderer.xr.enabled=ro,e.scissorTest=!1,es(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ki||e.mapping===Hi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),to=this._renderer.getRenderTarget(),no=this._renderer.getActiveCubeFace(),io=this._renderer.getActiveMipmapLevel(),ro=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Gt,minFilter:Gt,generateMipmaps:!1,type:Yi,format:tn,colorSpace:Gi,depthBuffer:!1},r=Ll(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ll(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=U0(s)),this._blurMaterial=N0(s,e,t)}return r}_compileMaterial(e){const t=new ct(this._lodPlanes[0],e);this._renderer.compile(t,eo)}_sceneToCubeUV(e,t,n,r,s){const u=new Ft(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Il),h.toneMapping=Xn,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));const v=new vs({name:"PMREM.Background",side:Dt,depthWrite:!1,depthTest:!1}),m=new ct(new qn,v);let p=!1;const g=e.background;g?g.isColor&&(v.color.copy(g),e.background=null,p=!0):(v.color.copy(Il),p=!0);for(let M=0;M<6;M++){const x=M%3;x===0?(u.up.set(0,l[M],0),u.position.set(s.x,s.y,s.z),u.lookAt(s.x+c[M],s.y,s.z)):x===1?(u.up.set(0,0,l[M]),u.position.set(s.x,s.y,s.z),u.lookAt(s.x,s.y+c[M],s.z)):(u.up.set(0,l[M],0),u.position.set(s.x,s.y,s.z),u.lookAt(s.x,s.y,s.z+c[M]));const b=this._cubeSize;es(r,x*b,M>2?b:0,b,b),h.setRenderTarget(r),p&&h.render(m,u),h.render(e,u)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=g}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===ki||e.mapping===Hi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ul());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new ct(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const u=this._cubeSize;es(t,0,0,3*u,2*u),n.setRenderTarget(t),n.render(o,eo)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Dl[(r-s-1)%Dl.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){const u=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=3,h=new ct(this._lodPlanes[r],l),f=l.uniforms,d=this._sizeLods[n]-1,_=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*si-1),v=s/_,m=isFinite(s)?1+Math.floor(c*v):si;m>si&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${si}`);const p=[];let g=0;for(let T=0;T<si;++T){const R=T/v,y=Math.exp(-R*R/2);p.push(y),T===0?g+=y:T<m&&(g+=2*y)}for(let T=0;T<p.length;T++)p[T]=p[T]/g;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:M}=this;f.dTheta.value=_,f.mipInt.value=M-n;const x=this._sizeLods[r],b=3*x*(r>M-Ui?r-M+Ui:0),A=4*(this._cubeSize-x);es(t,b,A,3*x,2*x),u.setRenderTarget(t),u.render(h,eo)}}function U0(i){const e=[],t=[],n=[];let r=i;const s=i-Ui+1+Pl.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let u=1/a;o>i-Ui?u=Pl[o-i+Ui-1]:o===0&&(u=0),n.push(u);const l=1/(a-2),c=-l,h=1+l,f=[c,c,h,c,h,h,c,c,h,h,c,h],d=6,_=6,v=3,m=2,p=1,g=new Float32Array(v*_*d),M=new Float32Array(m*_*d),x=new Float32Array(p*_*d);for(let A=0;A<d;A++){const T=A%3*2/3-1,R=A>2?0:-1,y=[T,R,0,T+2/3,R,0,T+2/3,R+1,0,T,R,0,T+2/3,R+1,0,T,R+1,0];g.set(y,v*_*A),M.set(f,m*_*A);const S=[A,A,A,A,A,A];x.set(S,p*_*A)}const b=new Tt;b.setAttribute("position",new on(g,v)),b.setAttribute("uv",new on(M,m)),b.setAttribute("faceIndex",new on(x,p)),e.push(b),r>Ui&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ll(i,e,t){const n=new Yn(i,e,t);return n.texture.mapping=_s,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function es(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function N0(i,e,t){const n=new Float32Array(si),r=new L(0,1,0);return new _n({name:"SphericalGaussianBlur",defines:{n:si,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Da(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Ul(){return new _n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Da(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Nl(){return new _n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Da(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Da(){return`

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
	`}function F0(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const u=a.mapping,l=u===Eo||u===Ao,c=u===ki||u===Hi;if(l||c){let h=e.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new ra(i)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{const d=a.image;return l&&d&&d.height>0||c&&d&&r(d)?(t===null&&(t=new ra(i)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let u=0;const l=6;for(let c=0;c<l;c++)a[c]!==void 0&&u++;return u===l}function s(a){const u=a.target;u.removeEventListener("dispose",s);const l=e.get(u);l!==void 0&&(e.delete(u),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function O0(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&Mr("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function z0(i,e,t,n){const r={},s=new WeakMap;function o(h){const f=h.target;f.index!==null&&e.remove(f.index);for(const _ in f.attributes)e.remove(f.attributes[_]);f.removeEventListener("dispose",o),delete r[f.id];const d=s.get(f);d&&(e.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function u(h){const f=h.attributes;for(const d in f)e.update(f[d],i.ARRAY_BUFFER)}function l(h){const f=[],d=h.index,_=h.attributes.position;let v=0;if(d!==null){const g=d.array;v=d.version;for(let M=0,x=g.length;M<x;M+=3){const b=g[M+0],A=g[M+1],T=g[M+2];f.push(b,A,A,T,T,b)}}else if(_!==void 0){const g=_.array;v=_.version;for(let M=0,x=g.length/3-1;M<x;M+=3){const b=M+0,A=M+1,T=M+2;f.push(b,A,A,T,T,b)}}else return;const m=new(Ac(f)?Rc:Cc)(f,1);m.version=v;const p=s.get(h);p&&e.remove(p),s.set(h,m)}function c(h){const f=s.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return s.get(h)}return{get:a,update:u,getWireframeAttribute:c}}function B0(i,e,t){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function u(f,d){i.drawElements(n,d,s,f*o),t.update(d,n,1)}function l(f,d,_){_!==0&&(i.drawElementsInstanced(n,d,s,f*o,_),t.update(d,n,_))}function c(f,d,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,_);let m=0;for(let p=0;p<_;p++)m+=d[p];t.update(m,n,1)}function h(f,d,_,v){if(_===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,v,0,_);let p=0;for(let g=0;g<_;g++)p+=d[g]*v[g];t.update(p,n,1)}}this.setMode=r,this.setIndex=a,this.render=u,this.renderInstances=l,this.renderMultiDraw=c,this.renderMultiDrawInstances=h}function V0(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function k0(i,e,t){const n=new WeakMap,r=new Je;function s(o,a,u){const l=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0;let f=n.get(a);if(f===void 0||f.count!==h){let S=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",S)};var d=S;f!==void 0&&f.texture.dispose();const _=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let x=0;_===!0&&(x=1),v===!0&&(x=2),m===!0&&(x=3);let b=a.attributes.position.count*x,A=1;b>e.maxTextureSize&&(A=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const T=new Float32Array(b*A*4*h),R=new Tc(T,b,A,h);R.type=dn,R.needsUpdate=!0;const y=x*4;for(let C=0;C<h;C++){const I=p[C],U=g[C],z=M[C],F=b*A*4*C;for(let O=0;O<I.count;O++){const X=O*y;_===!0&&(r.fromBufferAttribute(I,O),T[F+X+0]=r.x,T[F+X+1]=r.y,T[F+X+2]=r.z,T[F+X+3]=0),v===!0&&(r.fromBufferAttribute(U,O),T[F+X+4]=r.x,T[F+X+5]=r.y,T[F+X+6]=r.z,T[F+X+7]=0),m===!0&&(r.fromBufferAttribute(z,O),T[F+X+8]=r.x,T[F+X+9]=r.y,T[F+X+10]=r.z,T[F+X+11]=z.itemSize===4?r.w:1)}}f={count:h,texture:R,size:new ce(b,A)},n.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)u.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let _=0;for(let m=0;m<l.length;m++)_+=l[m];const v=a.morphTargetsRelative?1:1-_;u.getUniforms().setValue(i,"morphTargetBaseInfluence",v),u.getUniforms().setValue(i,"morphTargetInfluences",l)}u.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function H0(i,e,t,n){let r=new WeakMap;function s(u){const l=n.render.frame,c=u.geometry,h=e.get(u,c);if(r.get(h)!==l&&(e.update(h),r.set(h,l)),u.isInstancedMesh&&(u.hasEventListener("dispose",a)===!1&&u.addEventListener("dispose",a),r.get(u)!==l&&(t.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,i.ARRAY_BUFFER),r.set(u,l))),u.isSkinnedMesh){const f=u.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return h}function o(){r=new WeakMap}function a(u){const l=u.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}const Kc=new At,Fl=new Fc(1,1),Jc=new Tc,Qc=new Dh,eu=new Lc,Ol=[],zl=[],Bl=new Float32Array(16),Vl=new Float32Array(9),kl=new Float32Array(4);function Zi(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=Ol[r];if(s===void 0&&(s=new Float32Array(r),Ol[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function xt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Mt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ms(i,e){let t=zl[e];t===void 0&&(t=new Int32Array(e),zl[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function G0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function W0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;i.uniform2fv(this.addr,e),Mt(t,e)}}function X0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xt(t,e))return;i.uniform3fv(this.addr,e),Mt(t,e)}}function j0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;i.uniform4fv(this.addr,e),Mt(t,e)}}function Y0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Mt(t,e)}else{if(xt(t,n))return;kl.set(n),i.uniformMatrix2fv(this.addr,!1,kl),Mt(t,n)}}function q0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Mt(t,e)}else{if(xt(t,n))return;Vl.set(n),i.uniformMatrix3fv(this.addr,!1,Vl),Mt(t,n)}}function $0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Mt(t,e)}else{if(xt(t,n))return;Bl.set(n),i.uniformMatrix4fv(this.addr,!1,Bl),Mt(t,n)}}function Z0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function K0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;i.uniform2iv(this.addr,e),Mt(t,e)}}function J0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xt(t,e))return;i.uniform3iv(this.addr,e),Mt(t,e)}}function Q0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;i.uniform4iv(this.addr,e),Mt(t,e)}}function em(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function tm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;i.uniform2uiv(this.addr,e),Mt(t,e)}}function nm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xt(t,e))return;i.uniform3uiv(this.addr,e),Mt(t,e)}}function im(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;i.uniform4uiv(this.addr,e),Mt(t,e)}}function rm(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Fl.compareFunction=Ec,s=Fl):s=Kc,t.setTexture2D(e||s,r)}function sm(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Qc,r)}function om(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||eu,r)}function am(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Jc,r)}function lm(i){switch(i){case 5126:return G0;case 35664:return W0;case 35665:return X0;case 35666:return j0;case 35674:return Y0;case 35675:return q0;case 35676:return $0;case 5124:case 35670:return Z0;case 35667:case 35671:return K0;case 35668:case 35672:return J0;case 35669:case 35673:return Q0;case 5125:return em;case 36294:return tm;case 36295:return nm;case 36296:return im;case 35678:case 36198:case 36298:case 36306:case 35682:return rm;case 35679:case 36299:case 36307:return sm;case 35680:case 36300:case 36308:case 36293:return om;case 36289:case 36303:case 36311:case 36292:return am}}function cm(i,e){i.uniform1fv(this.addr,e)}function um(i,e){const t=Zi(e,this.size,2);i.uniform2fv(this.addr,t)}function hm(i,e){const t=Zi(e,this.size,3);i.uniform3fv(this.addr,t)}function dm(i,e){const t=Zi(e,this.size,4);i.uniform4fv(this.addr,t)}function fm(i,e){const t=Zi(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function pm(i,e){const t=Zi(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function mm(i,e){const t=Zi(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function _m(i,e){i.uniform1iv(this.addr,e)}function gm(i,e){i.uniform2iv(this.addr,e)}function vm(i,e){i.uniform3iv(this.addr,e)}function xm(i,e){i.uniform4iv(this.addr,e)}function Mm(i,e){i.uniform1uiv(this.addr,e)}function ym(i,e){i.uniform2uiv(this.addr,e)}function bm(i,e){i.uniform3uiv(this.addr,e)}function Sm(i,e){i.uniform4uiv(this.addr,e)}function Em(i,e,t){const n=this.cache,r=e.length,s=Ms(t,r);xt(n,s)||(i.uniform1iv(this.addr,s),Mt(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Kc,s[o])}function Am(i,e,t){const n=this.cache,r=e.length,s=Ms(t,r);xt(n,s)||(i.uniform1iv(this.addr,s),Mt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Qc,s[o])}function Tm(i,e,t){const n=this.cache,r=e.length,s=Ms(t,r);xt(n,s)||(i.uniform1iv(this.addr,s),Mt(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||eu,s[o])}function wm(i,e,t){const n=this.cache,r=e.length,s=Ms(t,r);xt(n,s)||(i.uniform1iv(this.addr,s),Mt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Jc,s[o])}function Cm(i){switch(i){case 5126:return cm;case 35664:return um;case 35665:return hm;case 35666:return dm;case 35674:return fm;case 35675:return pm;case 35676:return mm;case 5124:case 35670:return _m;case 35667:case 35671:return gm;case 35668:case 35672:return vm;case 35669:case 35673:return xm;case 5125:return Mm;case 36294:return ym;case 36295:return bm;case 36296:return Sm;case 35678:case 36198:case 36298:case 36306:case 35682:return Em;case 35679:case 36299:case 36307:return Am;case 35680:case 36300:case 36308:case 36293:return Tm;case 36289:case 36303:case 36311:case 36292:return wm}}class Rm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=lm(t.type)}}class Pm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Cm(t.type)}}class Im{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],n)}}}const so=/(\w+)(\])?(\[|\.)?/g;function Hl(i,e){i.seq.push(e),i.map[e.id]=e}function Dm(i,e,t){const n=i.name,r=n.length;for(so.lastIndex=0;;){const s=so.exec(n),o=so.lastIndex;let a=s[1];const u=s[2]==="]",l=s[3];if(u&&(a=a|0),l===void 0||l==="["&&o+2===r){Hl(t,l===void 0?new Rm(a,i,e):new Pm(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Im(a),Hl(t,h)),t=h}}}class cs{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Dm(s,o,this)}}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],u=n[a.id];u.needsUpdate!==!1&&a.setValue(e,u.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&n.push(o)}return n}}function Gl(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Lm=37297;let Um=0;function Nm(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Wl=new We;function Fm(i){$e._getMatrix(Wl,$e.workingColorSpace,i);const e=`mat3( ${Wl.elements.map(t=>t.toFixed(4))} )`;switch($e.getTransfer(i)){case hs:return[e,"LinearTransferOETF"];case nt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Xl(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Nm(i.getShaderSource(e),a)}else return s}function Om(i,e){const t=Fm(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function zm(i,e){let t;switch(e){case Xu:t="Linear";break;case ju:t="Reinhard";break;case Yu:t="Cineon";break;case qu:t="ACESFilmic";break;case Zu:t="AgX";break;case Ku:t="Neutral";break;case $u:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ts=new L;function Bm(){$e.getLuminanceCoefficients(ts);const i=ts.x.toFixed(4),e=ts.y.toFixed(4),t=ts.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ar).join(`
`)}function km(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Hm(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ar(i){return i!==""}function jl(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Yl(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Gm=/^[ \t]*#include +<([\w\d./]+)>/gm;function sa(i){return i.replace(Gm,Xm)}const Wm=new Map;function Xm(i,e){let t=Xe[e];if(t===void 0){const n=Wm.get(e);if(n!==void 0)t=Xe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return sa(t)}const jm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ql(i){return i.replace(jm,Ym)}function Ym(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function $l(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function qm(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===pc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===mc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===En&&(e="SHADOWMAP_TYPE_VSM"),e}function $m(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ki:case Hi:e="ENVMAP_TYPE_CUBE";break;case _s:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Zm(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Hi:e="ENVMAP_MODE_REFRACTION";break}return e}function Km(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ha:e="ENVMAP_BLENDING_MULTIPLY";break;case Gu:e="ENVMAP_BLENDING_MIX";break;case Wu:e="ENVMAP_BLENDING_ADD";break}return e}function Jm(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Qm(i,e,t,n){const r=i.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const u=qm(t),l=$m(t),c=Zm(t),h=Km(t),f=Jm(t),d=Vm(t),_=km(s),v=r.createProgram();let m,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ar).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ar).join(`
`),p.length>0&&(p+=`
`)):(m=[$l(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ar).join(`
`),p=[$l(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xn?"#define TONE_MAPPING":"",t.toneMapping!==Xn?Xe.tonemapping_pars_fragment:"",t.toneMapping!==Xn?zm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,Om("linearToOutputTexel",t.outputColorSpace),Bm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ar).join(`
`)),o=sa(o),o=jl(o,t),o=Yl(o,t),a=sa(a),a=jl(a,t),a=Yl(a,t),o=ql(o),a=ql(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===$a?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===$a?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=g+m+o,x=g+p+a,b=Gl(r,r.VERTEX_SHADER,M),A=Gl(r,r.FRAGMENT_SHADER,x);r.attachShader(v,b),r.attachShader(v,A),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function T(C){if(i.debug.checkShaderErrors){const I=r.getProgramInfoLog(v)||"",U=r.getShaderInfoLog(b)||"",z=r.getShaderInfoLog(A)||"",F=I.trim(),O=U.trim(),X=z.trim();let G=!0,Q=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,b,A);else{const te=Xl(r,b,"vertex"),oe=Xl(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+F+`
`+te+`
`+oe)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(O===""||X==="")&&(Q=!1);Q&&(C.diagnostics={runnable:G,programLog:F,vertexShader:{log:O,prefix:m},fragmentShader:{log:X,prefix:p}})}r.deleteShader(b),r.deleteShader(A),R=new cs(r,v),y=Hm(r,v)}let R;this.getUniforms=function(){return R===void 0&&T(this),R};let y;this.getAttributes=function(){return y===void 0&&T(this),y};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(v,Lm)),S},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Um++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=A,this}let e_=0;class t_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new n_(e),t.set(e,n)),n}}class n_{constructor(e){this.id=e_++,this.code=e,this.usedTimes=0}}function i_(i,e,t,n,r,s,o){const a=new ba,u=new t_,l=new Set,c=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures;let d=r.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,S,C,I,U){const z=I.fog,F=U.geometry,O=y.isMeshStandardMaterial?I.environment:null,X=(y.isMeshStandardMaterial?t:e).get(y.envMap||O),G=X&&X.mapping===_s?X.image.height:null,Q=_[y.type];y.precision!==null&&(d=r.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));const te=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,oe=te!==void 0?te.length:0;let W=0;F.morphAttributes.position!==void 0&&(W=1),F.morphAttributes.normal!==void 0&&(W=2),F.morphAttributes.color!==void 0&&(W=3);let Z,de,pe,H;if(Q){const Ke=hn[Q];Z=Ke.vertexShader,de=Ke.fragmentShader}else Z=y.vertexShader,de=y.fragmentShader,u.update(y),pe=u.getVertexShaderID(y),H=u.getFragmentShaderID(y);const q=i.getRenderTarget(),ae=i.state.buffers.depth.getReversed(),xe=U.isInstancedMesh===!0,Se=U.isBatchedMesh===!0,Ve=!!y.map,et=!!y.matcap,D=!!X,De=!!y.aoMap,fe=!!y.lightMap,Ee=!!y.bumpMap,Me=!!y.normalMap,Ze=!!y.displacementMap,ve=!!y.emissiveMap,ye=!!y.metalnessMap,je=!!y.roughnessMap,ut=y.anisotropy>0,P=y.clearcoat>0,E=y.dispersion>0,V=y.iridescence>0,K=y.sheen>0,ee=y.transmission>0,$=ut&&!!y.anisotropyMap,Re=P&&!!y.clearcoatMap,le=P&&!!y.clearcoatNormalMap,Ce=P&&!!y.clearcoatRoughnessMap,Pe=V&&!!y.iridescenceMap,re=V&&!!y.iridescenceThicknessMap,ge=K&&!!y.sheenColorMap,Oe=K&&!!y.sheenRoughnessMap,Ie=!!y.specularMap,me=!!y.specularColorMap,Ge=!!y.specularIntensityMap,N=ee&&!!y.transmissionMap,se=ee&&!!y.thicknessMap,ue=!!y.gradientMap,Ae=!!y.alphaMap,ne=y.alphaTest>0,J=!!y.alphaHash,we=!!y.extensions;let ke=Xn;y.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(ke=i.toneMapping);const at={shaderID:Q,shaderType:y.type,shaderName:y.name,vertexShader:Z,fragmentShader:de,defines:y.defines,customVertexShaderID:pe,customFragmentShaderID:H,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:Se,batchingColor:Se&&U._colorsTexture!==null,instancing:xe,instancingColor:xe&&U.instanceColor!==null,instancingMorph:xe&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:q===null?i.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Gi,alphaToCoverage:!!y.alphaToCoverage,map:Ve,matcap:et,envMap:D,envMapMode:D&&X.mapping,envMapCubeUVHeight:G,aoMap:De,lightMap:fe,bumpMap:Ee,normalMap:Me,displacementMap:f&&Ze,emissiveMap:ve,normalMapObjectSpace:Me&&y.normalMapType===th,normalMapTangentSpace:Me&&y.normalMapType===va,metalnessMap:ye,roughnessMap:je,anisotropy:ut,anisotropyMap:$,clearcoat:P,clearcoatMap:Re,clearcoatNormalMap:le,clearcoatRoughnessMap:Ce,dispersion:E,iridescence:V,iridescenceMap:Pe,iridescenceThicknessMap:re,sheen:K,sheenColorMap:ge,sheenRoughnessMap:Oe,specularMap:Ie,specularColorMap:me,specularIntensityMap:Ge,transmission:ee,transmissionMap:N,thicknessMap:se,gradientMap:ue,opaque:y.transparent===!1&&y.blending===Fi&&y.alphaToCoverage===!1,alphaMap:Ae,alphaTest:ne,alphaHash:J,combine:y.combine,mapUv:Ve&&v(y.map.channel),aoMapUv:De&&v(y.aoMap.channel),lightMapUv:fe&&v(y.lightMap.channel),bumpMapUv:Ee&&v(y.bumpMap.channel),normalMapUv:Me&&v(y.normalMap.channel),displacementMapUv:Ze&&v(y.displacementMap.channel),emissiveMapUv:ve&&v(y.emissiveMap.channel),metalnessMapUv:ye&&v(y.metalnessMap.channel),roughnessMapUv:je&&v(y.roughnessMap.channel),anisotropyMapUv:$&&v(y.anisotropyMap.channel),clearcoatMapUv:Re&&v(y.clearcoatMap.channel),clearcoatNormalMapUv:le&&v(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&v(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&v(y.iridescenceMap.channel),iridescenceThicknessMapUv:re&&v(y.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&v(y.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&v(y.sheenRoughnessMap.channel),specularMapUv:Ie&&v(y.specularMap.channel),specularColorMapUv:me&&v(y.specularColorMap.channel),specularIntensityMapUv:Ge&&v(y.specularIntensityMap.channel),transmissionMapUv:N&&v(y.transmissionMap.channel),thicknessMapUv:se&&v(y.thicknessMap.channel),alphaMapUv:Ae&&v(y.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Me||ut),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!F.attributes.uv&&(Ve||Ae),fog:!!z,useFog:y.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ae,skinning:U.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:W,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ke,decodeVideoTexture:Ve&&y.map.isVideoTexture===!0&&$e.getTransfer(y.map.colorSpace)===nt,decodeVideoTextureEmissive:ve&&y.emissiveMap.isVideoTexture===!0&&$e.getTransfer(y.emissiveMap.colorSpace)===nt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===It,flipSided:y.side===Dt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:we&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&y.extensions.multiDraw===!0||Se)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return at.vertexUv1s=l.has(1),at.vertexUv2s=l.has(2),at.vertexUv3s=l.has(3),l.clear(),at}function p(y){const S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(const C in y.defines)S.push(C),S.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(g(S,y),M(S,y),S.push(i.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function g(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function M(y,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),y.push(a.mask)}function x(y){const S=_[y.type];let C;if(S){const I=hn[S];C=Ic.clone(I.uniforms)}else C=y.uniforms;return C}function b(y,S){let C;for(let I=0,U=c.length;I<U;I++){const z=c[I];if(z.cacheKey===S){C=z,++C.usedTimes;break}}return C===void 0&&(C=new Qm(i,S,y,s),c.push(C)),C}function A(y){if(--y.usedTimes===0){const S=c.indexOf(y);c[S]=c[c.length-1],c.pop(),y.destroy()}}function T(y){u.remove(y)}function R(){u.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:b,releaseProgram:A,releaseShaderCache:T,programs:c,dispose:R}}function r_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,u){i.get(o)[a]=u}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function s_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Zl(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Kl(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(h,f,d,_,v,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:_,renderOrder:h.renderOrder,z:v,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=_,p.renderOrder=h.renderOrder,p.z=v,p.group=m),e++,p}function a(h,f,d,_,v,m){const p=o(h,f,d,_,v,m);d.transmission>0?n.push(p):d.transparent===!0?r.push(p):t.push(p)}function u(h,f,d,_,v,m){const p=o(h,f,d,_,v,m);d.transmission>0?n.unshift(p):d.transparent===!0?r.unshift(p):t.unshift(p)}function l(h,f){t.length>1&&t.sort(h||s_),n.length>1&&n.sort(f||Zl),r.length>1&&r.sort(f||Zl)}function c(){for(let h=e,f=i.length;h<f;h++){const d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:u,finish:c,sort:l}}function o_(){let i=new WeakMap;function e(n,r){const s=i.get(n);let o;return s===void 0?(o=new Kl,i.set(n,[o])):r>=s.length?(o=new Kl,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function a_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Be};break;case"SpotLight":t={position:new L,direction:new L,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function l_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let c_=0;function u_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function h_(i){const e=new a_,t=l_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);const r=new L,s=new Qe,o=new Qe;function a(l){let c=0,h=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let d=0,_=0,v=0,m=0,p=0,g=0,M=0,x=0,b=0,A=0,T=0;l.sort(u_);for(let y=0,S=l.length;y<S;y++){const C=l[y],I=C.color,U=C.intensity,z=C.distance,F=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)c+=I.r*U,h+=I.g*U,f+=I.b*U;else if(C.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(C.sh.coefficients[O],U);T++}else if(C.isDirectionalLight){const O=e.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const X=C.shadow,G=t.get(C);G.shadowIntensity=X.intensity,G.shadowBias=X.bias,G.shadowNormalBias=X.normalBias,G.shadowRadius=X.radius,G.shadowMapSize=X.mapSize,n.directionalShadow[d]=G,n.directionalShadowMap[d]=F,n.directionalShadowMatrix[d]=C.shadow.matrix,g++}n.directional[d]=O,d++}else if(C.isSpotLight){const O=e.get(C);O.position.setFromMatrixPosition(C.matrixWorld),O.color.copy(I).multiplyScalar(U),O.distance=z,O.coneCos=Math.cos(C.angle),O.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),O.decay=C.decay,n.spot[v]=O;const X=C.shadow;if(C.map&&(n.spotLightMap[b]=C.map,b++,X.updateMatrices(C),C.castShadow&&A++),n.spotLightMatrix[v]=X.matrix,C.castShadow){const G=t.get(C);G.shadowIntensity=X.intensity,G.shadowBias=X.bias,G.shadowNormalBias=X.normalBias,G.shadowRadius=X.radius,G.shadowMapSize=X.mapSize,n.spotShadow[v]=G,n.spotShadowMap[v]=F,x++}v++}else if(C.isRectAreaLight){const O=e.get(C);O.color.copy(I).multiplyScalar(U),O.halfWidth.set(C.width*.5,0,0),O.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=O,m++}else if(C.isPointLight){const O=e.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),O.distance=C.distance,O.decay=C.decay,C.castShadow){const X=C.shadow,G=t.get(C);G.shadowIntensity=X.intensity,G.shadowBias=X.bias,G.shadowNormalBias=X.normalBias,G.shadowRadius=X.radius,G.shadowMapSize=X.mapSize,G.shadowCameraNear=X.camera.near,G.shadowCameraFar=X.camera.far,n.pointShadow[_]=G,n.pointShadowMap[_]=F,n.pointShadowMatrix[_]=C.shadow.matrix,M++}n.point[_]=O,_++}else if(C.isHemisphereLight){const O=e.get(C);O.skyColor.copy(C.color).multiplyScalar(U),O.groundColor.copy(C.groundColor).multiplyScalar(U),n.hemi[p]=O,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=he.LTC_FLOAT_1,n.rectAreaLTC2=he.LTC_FLOAT_2):(n.rectAreaLTC1=he.LTC_HALF_1,n.rectAreaLTC2=he.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=h,n.ambient[2]=f;const R=n.hash;(R.directionalLength!==d||R.pointLength!==_||R.spotLength!==v||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==g||R.numPointShadows!==M||R.numSpotShadows!==x||R.numSpotMaps!==b||R.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=_,n.hemi.length=p,n.directionalShadow.length=g,n.directionalShadowMap.length=g,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=g,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=x+b-A,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=T,R.directionalLength=d,R.pointLength=_,R.spotLength=v,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=g,R.numPointShadows=M,R.numSpotShadows=x,R.numSpotMaps=b,R.numLightProbes=T,n.version=c_++)}function u(l,c){let h=0,f=0,d=0,_=0,v=0;const m=c.matrixWorldInverse;for(let p=0,g=l.length;p<g;p++){const M=l[p];if(M.isDirectionalLight){const x=n.directional[h];x.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),h++}else if(M.isSpotLight){const x=n.spot[d];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),d++}else if(M.isRectAreaLight){const x=n.rectArea[_];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),o.identity(),s.copy(M.matrixWorld),s.premultiply(m),o.extractRotation(s),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){const x=n.point[f];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:a,setupView:u,state:n}}function Jl(i){const e=new h_(i),t=[],n=[];function r(c){l.camera=c,t.length=0,n.length=0}function s(c){t.push(c)}function o(c){n.push(c)}function a(){e.setup(t)}function u(c){e.setupView(t,c)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:u,pushLight:s,pushShadow:o}}function d_(i){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Jl(i),e.set(r,[a])):s>=o.length?(a=new Jl(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const f_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,p_=`uniform sampler2D shadow_pass;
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
}`;function m_(i,e,t){let n=new Ea;const r=new ce,s=new ce,o=new Je,a=new Nd({depthPacking:eh}),u=new Fd,l={},c=t.maxTextureSize,h={[jn]:Dt,[Dt]:jn,[It]:It},f=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:f_,fragmentShader:p_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const _=new Tt;_.setAttribute("position",new on(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ct(_,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pc;let p=this.type;this.render=function(A,T,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const y=i.getRenderTarget(),S=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Wn),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const U=p!==En&&this.type===En,z=p===En&&this.type!==En;for(let F=0,O=A.length;F<O;F++){const X=A[F],G=X.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;r.copy(G.mapSize);const Q=G.getFrameExtents();if(r.multiply(Q),s.copy(G.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(s.x=Math.floor(c/Q.x),r.x=s.x*Q.x,G.mapSize.x=s.x),r.y>c&&(s.y=Math.floor(c/Q.y),r.y=s.y*Q.y,G.mapSize.y=s.y)),G.map===null||U===!0||z===!0){const oe=this.type!==En?{minFilter:Wt,magFilter:Wt}:{};G.map!==null&&G.map.dispose(),G.map=new Yn(r.x,r.y,oe),G.map.texture.name=X.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();const te=G.getViewportCount();for(let oe=0;oe<te;oe++){const W=G.getViewport(oe);o.set(s.x*W.x,s.y*W.y,s.x*W.z,s.y*W.w),I.viewport(o),G.updateMatrices(X,oe),n=G.getFrustum(),x(T,R,G.camera,X,this.type)}G.isPointLightShadow!==!0&&this.type===En&&g(G,R),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(y,S,C)};function g(A,T){const R=e.update(v);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Yn(r.x,r.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(T,null,R,f,v,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(T,null,R,d,v,null)}function M(A,T,R,y){let S=null;const C=R.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(C!==void 0)S=C;else if(S=R.isPointLight===!0?u:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const I=S.uuid,U=T.uuid;let z=l[I];z===void 0&&(z={},l[I]=z);let F=z[U];F===void 0&&(F=S.clone(),z[U]=F,T.addEventListener("dispose",b)),S=F}if(S.visible=T.visible,S.wireframe=T.wireframe,y===En?S.side=T.shadowSide!==null?T.shadowSide:T.side:S.side=T.shadowSide!==null?T.shadowSide:h[T.side],S.alphaMap=T.alphaMap,S.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,S.map=T.map,S.clipShadows=T.clipShadows,S.clippingPlanes=T.clippingPlanes,S.clipIntersection=T.clipIntersection,S.displacementMap=T.displacementMap,S.displacementScale=T.displacementScale,S.displacementBias=T.displacementBias,S.wireframeLinewidth=T.wireframeLinewidth,S.linewidth=T.linewidth,R.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const I=i.properties.get(S);I.light=R}return S}function x(A,T,R,y,S){if(A.visible===!1)return;if(A.layers.test(T.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===En)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,A.matrixWorld);const U=e.update(A),z=A.material;if(Array.isArray(z)){const F=U.groups;for(let O=0,X=F.length;O<X;O++){const G=F[O],Q=z[G.materialIndex];if(Q&&Q.visible){const te=M(A,Q,y,S);A.onBeforeShadow(i,A,T,R,U,te,G),i.renderBufferDirect(R,null,U,te,A,G),A.onAfterShadow(i,A,T,R,U,te,G)}}}else if(z.visible){const F=M(A,z,y,S);A.onBeforeShadow(i,A,T,R,U,F,null),i.renderBufferDirect(R,null,U,F,A,null),A.onAfterShadow(i,A,T,R,U,F,null)}}const I=A.children;for(let U=0,z=I.length;U<z;U++)x(I[U],T,R,y,S)}function b(A){A.target.removeEventListener("dispose",b);for(const R in l){const y=l[R],S=A.target.uuid;S in y&&(y[S].dispose(),delete y[S])}}}const __={[go]:vo,[xo]:bo,[Mo]:So,[Vi]:yo,[vo]:go,[bo]:xo,[So]:Mo,[yo]:Vi};function g_(i,e){function t(){let N=!1;const se=new Je;let ue=null;const Ae=new Je(0,0,0,0);return{setMask:function(ne){ue!==ne&&!N&&(i.colorMask(ne,ne,ne,ne),ue=ne)},setLocked:function(ne){N=ne},setClear:function(ne,J,we,ke,at){at===!0&&(ne*=ke,J*=ke,we*=ke),se.set(ne,J,we,ke),Ae.equals(se)===!1&&(i.clearColor(ne,J,we,ke),Ae.copy(se))},reset:function(){N=!1,ue=null,Ae.set(-1,0,0,0)}}}function n(){let N=!1,se=!1,ue=null,Ae=null,ne=null;return{setReversed:function(J){if(se!==J){const we=e.get("EXT_clip_control");J?we.clipControlEXT(we.LOWER_LEFT_EXT,we.ZERO_TO_ONE_EXT):we.clipControlEXT(we.LOWER_LEFT_EXT,we.NEGATIVE_ONE_TO_ONE_EXT),se=J;const ke=ne;ne=null,this.setClear(ke)}},getReversed:function(){return se},setTest:function(J){J?q(i.DEPTH_TEST):ae(i.DEPTH_TEST)},setMask:function(J){ue!==J&&!N&&(i.depthMask(J),ue=J)},setFunc:function(J){if(se&&(J=__[J]),Ae!==J){switch(J){case go:i.depthFunc(i.NEVER);break;case vo:i.depthFunc(i.ALWAYS);break;case xo:i.depthFunc(i.LESS);break;case Vi:i.depthFunc(i.LEQUAL);break;case Mo:i.depthFunc(i.EQUAL);break;case yo:i.depthFunc(i.GEQUAL);break;case bo:i.depthFunc(i.GREATER);break;case So:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ae=J}},setLocked:function(J){N=J},setClear:function(J){ne!==J&&(se&&(J=1-J),i.clearDepth(J),ne=J)},reset:function(){N=!1,ue=null,Ae=null,ne=null,se=!1}}}function r(){let N=!1,se=null,ue=null,Ae=null,ne=null,J=null,we=null,ke=null,at=null;return{setTest:function(Ke){N||(Ke?q(i.STENCIL_TEST):ae(i.STENCIL_TEST))},setMask:function(Ke){se!==Ke&&!N&&(i.stencilMask(Ke),se=Ke)},setFunc:function(Ke,vn,un){(ue!==Ke||Ae!==vn||ne!==un)&&(i.stencilFunc(Ke,vn,un),ue=Ke,Ae=vn,ne=un)},setOp:function(Ke,vn,un){(J!==Ke||we!==vn||ke!==un)&&(i.stencilOp(Ke,vn,un),J=Ke,we=vn,ke=un)},setLocked:function(Ke){N=Ke},setClear:function(Ke){at!==Ke&&(i.clearStencil(Ke),at=Ke)},reset:function(){N=!1,se=null,ue=null,Ae=null,ne=null,J=null,we=null,ke=null,at=null}}}const s=new t,o=new n,a=new r,u=new WeakMap,l=new WeakMap;let c={},h={},f=new WeakMap,d=[],_=null,v=!1,m=null,p=null,g=null,M=null,x=null,b=null,A=null,T=new Be(0,0,0),R=0,y=!1,S=null,C=null,I=null,U=null,z=null;const F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,X=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(G)[1]),O=X>=1):G.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),O=X>=2);let Q=null,te={};const oe=i.getParameter(i.SCISSOR_BOX),W=i.getParameter(i.VIEWPORT),Z=new Je().fromArray(oe),de=new Je().fromArray(W);function pe(N,se,ue,Ae){const ne=new Uint8Array(4),J=i.createTexture();i.bindTexture(N,J),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let we=0;we<ue;we++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,Ae,0,i.RGBA,i.UNSIGNED_BYTE,ne):i.texImage2D(se+we,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ne);return J}const H={};H[i.TEXTURE_2D]=pe(i.TEXTURE_2D,i.TEXTURE_2D,1),H[i.TEXTURE_CUBE_MAP]=pe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[i.TEXTURE_2D_ARRAY]=pe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),H[i.TEXTURE_3D]=pe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),q(i.DEPTH_TEST),o.setFunc(Vi),Ee(!1),Me(Wa),q(i.CULL_FACE),De(Wn);function q(N){c[N]!==!0&&(i.enable(N),c[N]=!0)}function ae(N){c[N]!==!1&&(i.disable(N),c[N]=!1)}function xe(N,se){return h[N]!==se?(i.bindFramebuffer(N,se),h[N]=se,N===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=se),N===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=se),!0):!1}function Se(N,se){let ue=d,Ae=!1;if(N){ue=f.get(se),ue===void 0&&(ue=[],f.set(se,ue));const ne=N.textures;if(ue.length!==ne.length||ue[0]!==i.COLOR_ATTACHMENT0){for(let J=0,we=ne.length;J<we;J++)ue[J]=i.COLOR_ATTACHMENT0+J;ue.length=ne.length,Ae=!0}}else ue[0]!==i.BACK&&(ue[0]=i.BACK,Ae=!0);Ae&&i.drawBuffers(ue)}function Ve(N){return _!==N?(i.useProgram(N),_=N,!0):!1}const et={[ri]:i.FUNC_ADD,[Tu]:i.FUNC_SUBTRACT,[wu]:i.FUNC_REVERSE_SUBTRACT};et[Cu]=i.MIN,et[Ru]=i.MAX;const D={[Pu]:i.ZERO,[Iu]:i.ONE,[Du]:i.SRC_COLOR,[mo]:i.SRC_ALPHA,[zu]:i.SRC_ALPHA_SATURATE,[Fu]:i.DST_COLOR,[Uu]:i.DST_ALPHA,[Lu]:i.ONE_MINUS_SRC_COLOR,[_o]:i.ONE_MINUS_SRC_ALPHA,[Ou]:i.ONE_MINUS_DST_COLOR,[Nu]:i.ONE_MINUS_DST_ALPHA,[Bu]:i.CONSTANT_COLOR,[Vu]:i.ONE_MINUS_CONSTANT_COLOR,[ku]:i.CONSTANT_ALPHA,[Hu]:i.ONE_MINUS_CONSTANT_ALPHA};function De(N,se,ue,Ae,ne,J,we,ke,at,Ke){if(N===Wn){v===!0&&(ae(i.BLEND),v=!1);return}if(v===!1&&(q(i.BLEND),v=!0),N!==Au){if(N!==m||Ke!==y){if((p!==ri||x!==ri)&&(i.blendEquation(i.FUNC_ADD),p=ri,x=ri),Ke)switch(N){case Fi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case po:i.blendFunc(i.ONE,i.ONE);break;case Xa:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ja:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Fi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case po:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Xa:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ja:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}g=null,M=null,b=null,A=null,T.set(0,0,0),R=0,m=N,y=Ke}return}ne=ne||se,J=J||ue,we=we||Ae,(se!==p||ne!==x)&&(i.blendEquationSeparate(et[se],et[ne]),p=se,x=ne),(ue!==g||Ae!==M||J!==b||we!==A)&&(i.blendFuncSeparate(D[ue],D[Ae],D[J],D[we]),g=ue,M=Ae,b=J,A=we),(ke.equals(T)===!1||at!==R)&&(i.blendColor(ke.r,ke.g,ke.b,at),T.copy(ke),R=at),m=N,y=!1}function fe(N,se){N.side===It?ae(i.CULL_FACE):q(i.CULL_FACE);let ue=N.side===Dt;se&&(ue=!ue),Ee(ue),N.blending===Fi&&N.transparent===!1?De(Wn):De(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);const Ae=N.stencilWrite;a.setTest(Ae),Ae&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ve(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?q(i.SAMPLE_ALPHA_TO_COVERAGE):ae(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(N){S!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),S=N)}function Me(N){N!==Su?(q(i.CULL_FACE),N!==C&&(N===Wa?i.cullFace(i.BACK):N===Eu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ae(i.CULL_FACE),C=N}function Ze(N){N!==I&&(O&&i.lineWidth(N),I=N)}function ve(N,se,ue){N?(q(i.POLYGON_OFFSET_FILL),(U!==se||z!==ue)&&(i.polygonOffset(se,ue),U=se,z=ue)):ae(i.POLYGON_OFFSET_FILL)}function ye(N){N?q(i.SCISSOR_TEST):ae(i.SCISSOR_TEST)}function je(N){N===void 0&&(N=i.TEXTURE0+F-1),Q!==N&&(i.activeTexture(N),Q=N)}function ut(N,se,ue){ue===void 0&&(Q===null?ue=i.TEXTURE0+F-1:ue=Q);let Ae=te[ue];Ae===void 0&&(Ae={type:void 0,texture:void 0},te[ue]=Ae),(Ae.type!==N||Ae.texture!==se)&&(Q!==ue&&(i.activeTexture(ue),Q=ue),i.bindTexture(N,se||H[N]),Ae.type=N,Ae.texture=se)}function P(){const N=te[Q];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function E(){try{i.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function K(){try{i.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ee(){try{i.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $(){try{i.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Re(){try{i.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function le(){try{i.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ce(){try{i.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Pe(){try{i.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function re(){try{i.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ge(N){Z.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Z.copy(N))}function Oe(N){de.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),de.copy(N))}function Ie(N,se){let ue=l.get(se);ue===void 0&&(ue=new WeakMap,l.set(se,ue));let Ae=ue.get(N);Ae===void 0&&(Ae=i.getUniformBlockIndex(se,N.name),ue.set(N,Ae))}function me(N,se){const Ae=l.get(se).get(N);u.get(se)!==Ae&&(i.uniformBlockBinding(se,Ae,N.__bindingPointIndex),u.set(se,Ae))}function Ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},Q=null,te={},h={},f=new WeakMap,d=[],_=null,v=!1,m=null,p=null,g=null,M=null,x=null,b=null,A=null,T=new Be(0,0,0),R=0,y=!1,S=null,C=null,I=null,U=null,z=null,Z.set(0,0,i.canvas.width,i.canvas.height),de.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:q,disable:ae,bindFramebuffer:xe,drawBuffers:Se,useProgram:Ve,setBlending:De,setMaterial:fe,setFlipSided:Ee,setCullFace:Me,setLineWidth:Ze,setPolygonOffset:ve,setScissorTest:ye,activeTexture:je,bindTexture:ut,unbindTexture:P,compressedTexImage2D:E,compressedTexImage3D:V,texImage2D:Pe,texImage3D:re,updateUBOMapping:Ie,uniformBlockBinding:me,texStorage2D:le,texStorage3D:Ce,texSubImage2D:K,texSubImage3D:ee,compressedTexSubImage2D:$,compressedTexSubImage3D:Re,scissor:ge,viewport:Oe,reset:Ge}}function v_(i,e,t,n,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ce,c=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(P,E){return d?new OffscreenCanvas(P,E):fs("canvas")}function v(P,E,V){let K=1;const ee=ut(P);if((ee.width>V||ee.height>V)&&(K=V/Math.max(ee.width,ee.height)),K<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const $=Math.floor(K*ee.width),Re=Math.floor(K*ee.height);h===void 0&&(h=_($,Re));const le=E?_($,Re):h;return le.width=$,le.height=Re,le.getContext("2d").drawImage(P,0,0,$,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+$+"x"+Re+")."),le}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function g(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(P,E,V,K,ee=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let $=E;if(E===i.RED&&(V===i.FLOAT&&($=i.R32F),V===i.HALF_FLOAT&&($=i.R16F),V===i.UNSIGNED_BYTE&&($=i.R8)),E===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&($=i.R8UI),V===i.UNSIGNED_SHORT&&($=i.R16UI),V===i.UNSIGNED_INT&&($=i.R32UI),V===i.BYTE&&($=i.R8I),V===i.SHORT&&($=i.R16I),V===i.INT&&($=i.R32I)),E===i.RG&&(V===i.FLOAT&&($=i.RG32F),V===i.HALF_FLOAT&&($=i.RG16F),V===i.UNSIGNED_BYTE&&($=i.RG8)),E===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&($=i.RG8UI),V===i.UNSIGNED_SHORT&&($=i.RG16UI),V===i.UNSIGNED_INT&&($=i.RG32UI),V===i.BYTE&&($=i.RG8I),V===i.SHORT&&($=i.RG16I),V===i.INT&&($=i.RG32I)),E===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&($=i.RGB8UI),V===i.UNSIGNED_SHORT&&($=i.RGB16UI),V===i.UNSIGNED_INT&&($=i.RGB32UI),V===i.BYTE&&($=i.RGB8I),V===i.SHORT&&($=i.RGB16I),V===i.INT&&($=i.RGB32I)),E===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&($=i.RGBA8UI),V===i.UNSIGNED_SHORT&&($=i.RGBA16UI),V===i.UNSIGNED_INT&&($=i.RGBA32UI),V===i.BYTE&&($=i.RGBA8I),V===i.SHORT&&($=i.RGBA16I),V===i.INT&&($=i.RGBA32I)),E===i.RGB&&(V===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),E===i.RGBA){const Re=ee?hs:$e.getTransfer(K);V===i.FLOAT&&($=i.RGBA32F),V===i.HALF_FLOAT&&($=i.RGBA16F),V===i.UNSIGNED_BYTE&&($=Re===nt?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function x(P,E){let V;return P?E===null||E===ci||E===_r?V=i.DEPTH24_STENCIL8:E===dn?V=i.DEPTH32F_STENCIL8:E===mr&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ci||E===_r?V=i.DEPTH_COMPONENT24:E===dn?V=i.DEPTH_COMPONENT32F:E===mr&&(V=i.DEPTH_COMPONENT16),V}function b(P,E){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Wt&&P.minFilter!==Gt?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function A(P){const E=P.target;E.removeEventListener("dispose",A),R(E),E.isVideoTexture&&c.delete(E)}function T(P){const E=P.target;E.removeEventListener("dispose",T),S(E)}function R(P){const E=n.get(P);if(E.__webglInit===void 0)return;const V=P.source,K=f.get(V);if(K){const ee=K[E.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&y(P),Object.keys(K).length===0&&f.delete(V)}n.remove(P)}function y(P){const E=n.get(P);i.deleteTexture(E.__webglTexture);const V=P.source,K=f.get(V);delete K[E.__cacheKey],o.memory.textures--}function S(P){const E=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(E.__webglFramebuffer[K]))for(let ee=0;ee<E.__webglFramebuffer[K].length;ee++)i.deleteFramebuffer(E.__webglFramebuffer[K][ee]);else i.deleteFramebuffer(E.__webglFramebuffer[K]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[K])}else{if(Array.isArray(E.__webglFramebuffer))for(let K=0;K<E.__webglFramebuffer.length;K++)i.deleteFramebuffer(E.__webglFramebuffer[K]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let K=0;K<E.__webglColorRenderbuffer.length;K++)E.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[K]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const V=P.textures;for(let K=0,ee=V.length;K<ee;K++){const $=n.get(V[K]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),o.memory.textures--),n.remove(V[K])}n.remove(P)}let C=0;function I(){C=0}function U(){const P=C;return P>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),C+=1,P}function z(P){const E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function F(P,E){const V=n.get(P);if(P.isVideoTexture&&ye(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&V.__version!==P.version){const K=P.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(V,P,E);return}}else P.isExternalTexture&&(V.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+E)}function O(P,E){const V=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){H(V,P,E);return}t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+E)}function X(P,E){const V=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){H(V,P,E);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+E)}function G(P,E){const V=n.get(P);if(P.version>0&&V.__version!==P.version){q(V,P,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+E)}const Q={[pr]:i.REPEAT,[oi]:i.CLAMP_TO_EDGE,[To]:i.MIRRORED_REPEAT},te={[Wt]:i.NEAREST,[Ju]:i.NEAREST_MIPMAP_NEAREST,[Ir]:i.NEAREST_MIPMAP_LINEAR,[Gt]:i.LINEAR,[Ts]:i.LINEAR_MIPMAP_NEAREST,[wn]:i.LINEAR_MIPMAP_LINEAR},oe={[nh]:i.NEVER,[lh]:i.ALWAYS,[ih]:i.LESS,[Ec]:i.LEQUAL,[rh]:i.EQUAL,[ah]:i.GEQUAL,[sh]:i.GREATER,[oh]:i.NOTEQUAL};function W(P,E){if(E.type===dn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Gt||E.magFilter===Ts||E.magFilter===Ir||E.magFilter===wn||E.minFilter===Gt||E.minFilter===Ts||E.minFilter===Ir||E.minFilter===wn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Q[E.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Q[E.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Q[E.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,te[E.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,te[E.minFilter]),E.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,oe[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Wt||E.minFilter!==Ir&&E.minFilter!==wn||E.type===dn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Z(P,E){let V=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",A));const K=E.source;let ee=f.get(K);ee===void 0&&(ee={},f.set(K,ee));const $=z(E);if($!==P.__cacheKey){ee[$]===void 0&&(ee[$]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),ee[$].usedTimes++;const Re=ee[P.__cacheKey];Re!==void 0&&(ee[P.__cacheKey].usedTimes--,Re.usedTimes===0&&y(E)),P.__cacheKey=$,P.__webglTexture=ee[$].texture}return V}function de(P,E,V){return Math.floor(Math.floor(P/V)/E)}function pe(P,E,V,K){const $=P.updateRanges;if($.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,V,K,E.data);else{$.sort((re,ge)=>re.start-ge.start);let Re=0;for(let re=1;re<$.length;re++){const ge=$[Re],Oe=$[re],Ie=ge.start+ge.count,me=de(Oe.start,E.width,4),Ge=de(ge.start,E.width,4);Oe.start<=Ie+1&&me===Ge&&de(Oe.start+Oe.count-1,E.width,4)===me?ge.count=Math.max(ge.count,Oe.start+Oe.count-ge.start):(++Re,$[Re]=Oe)}$.length=Re+1;const le=i.getParameter(i.UNPACK_ROW_LENGTH),Ce=i.getParameter(i.UNPACK_SKIP_PIXELS),Pe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let re=0,ge=$.length;re<ge;re++){const Oe=$[re],Ie=Math.floor(Oe.start/4),me=Math.ceil(Oe.count/4),Ge=Ie%E.width,N=Math.floor(Ie/E.width),se=me,ue=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ge),i.pixelStorei(i.UNPACK_SKIP_ROWS,N),t.texSubImage2D(i.TEXTURE_2D,0,Ge,N,se,ue,V,K,E.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,le),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ce),i.pixelStorei(i.UNPACK_SKIP_ROWS,Pe)}}function H(P,E,V){let K=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(K=i.TEXTURE_3D);const ee=Z(P,E),$=E.source;t.bindTexture(K,P.__webglTexture,i.TEXTURE0+V);const Re=n.get($);if($.version!==Re.__version||ee===!0){t.activeTexture(i.TEXTURE0+V);const le=$e.getPrimaries($e.workingColorSpace),Ce=E.colorSpace===Vn?null:$e.getPrimaries(E.colorSpace),Pe=E.colorSpace===Vn||le===Ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let re=v(E.image,!1,r.maxTextureSize);re=je(E,re);const ge=s.convert(E.format,E.colorSpace),Oe=s.convert(E.type);let Ie=M(E.internalFormat,ge,Oe,E.colorSpace,E.isVideoTexture);W(K,E);let me;const Ge=E.mipmaps,N=E.isVideoTexture!==!0,se=Re.__version===void 0||ee===!0,ue=$.dataReady,Ae=b(E,re);if(E.isDepthTexture)Ie=x(E.format===vr,E.type),se&&(N?t.texStorage2D(i.TEXTURE_2D,1,Ie,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,Ie,re.width,re.height,0,ge,Oe,null));else if(E.isDataTexture)if(Ge.length>0){N&&se&&t.texStorage2D(i.TEXTURE_2D,Ae,Ie,Ge[0].width,Ge[0].height);for(let ne=0,J=Ge.length;ne<J;ne++)me=Ge[ne],N?ue&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,me.width,me.height,ge,Oe,me.data):t.texImage2D(i.TEXTURE_2D,ne,Ie,me.width,me.height,0,ge,Oe,me.data);E.generateMipmaps=!1}else N?(se&&t.texStorage2D(i.TEXTURE_2D,Ae,Ie,re.width,re.height),ue&&pe(E,re,ge,Oe)):t.texImage2D(i.TEXTURE_2D,0,Ie,re.width,re.height,0,ge,Oe,re.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){N&&se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ae,Ie,Ge[0].width,Ge[0].height,re.depth);for(let ne=0,J=Ge.length;ne<J;ne++)if(me=Ge[ne],E.format!==tn)if(ge!==null)if(N){if(ue)if(E.layerUpdates.size>0){const we=Rl(me.width,me.height,E.format,E.type);for(const ke of E.layerUpdates){const at=me.data.subarray(ke*we/me.data.BYTES_PER_ELEMENT,(ke+1)*we/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,ke,me.width,me.height,1,ge,at)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,me.width,me.height,re.depth,ge,me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,Ie,me.width,me.height,re.depth,0,me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?ue&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,me.width,me.height,re.depth,ge,Oe,me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,Ie,me.width,me.height,re.depth,0,ge,Oe,me.data)}else{N&&se&&t.texStorage2D(i.TEXTURE_2D,Ae,Ie,Ge[0].width,Ge[0].height);for(let ne=0,J=Ge.length;ne<J;ne++)me=Ge[ne],E.format!==tn?ge!==null?N?ue&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,me.width,me.height,ge,me.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,Ie,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?ue&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,me.width,me.height,ge,Oe,me.data):t.texImage2D(i.TEXTURE_2D,ne,Ie,me.width,me.height,0,ge,Oe,me.data)}else if(E.isDataArrayTexture)if(N){if(se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ae,Ie,re.width,re.height,re.depth),ue)if(E.layerUpdates.size>0){const ne=Rl(re.width,re.height,E.format,E.type);for(const J of E.layerUpdates){const we=re.data.subarray(J*ne/re.data.BYTES_PER_ELEMENT,(J+1)*ne/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,re.width,re.height,1,ge,Oe,we)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,ge,Oe,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ie,re.width,re.height,re.depth,0,ge,Oe,re.data);else if(E.isData3DTexture)N?(se&&t.texStorage3D(i.TEXTURE_3D,Ae,Ie,re.width,re.height,re.depth),ue&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,ge,Oe,re.data)):t.texImage3D(i.TEXTURE_3D,0,Ie,re.width,re.height,re.depth,0,ge,Oe,re.data);else if(E.isFramebufferTexture){if(se)if(N)t.texStorage2D(i.TEXTURE_2D,Ae,Ie,re.width,re.height);else{let ne=re.width,J=re.height;for(let we=0;we<Ae;we++)t.texImage2D(i.TEXTURE_2D,we,Ie,ne,J,0,ge,Oe,null),ne>>=1,J>>=1}}else if(Ge.length>0){if(N&&se){const ne=ut(Ge[0]);t.texStorage2D(i.TEXTURE_2D,Ae,Ie,ne.width,ne.height)}for(let ne=0,J=Ge.length;ne<J;ne++)me=Ge[ne],N?ue&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,ge,Oe,me):t.texImage2D(i.TEXTURE_2D,ne,Ie,ge,Oe,me);E.generateMipmaps=!1}else if(N){if(se){const ne=ut(re);t.texStorage2D(i.TEXTURE_2D,Ae,Ie,ne.width,ne.height)}ue&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ge,Oe,re)}else t.texImage2D(i.TEXTURE_2D,0,Ie,ge,Oe,re);m(E)&&p(K),Re.__version=$.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function q(P,E,V){if(E.image.length!==6)return;const K=Z(P,E),ee=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+V);const $=n.get(ee);if(ee.version!==$.__version||K===!0){t.activeTexture(i.TEXTURE0+V);const Re=$e.getPrimaries($e.workingColorSpace),le=E.colorSpace===Vn?null:$e.getPrimaries(E.colorSpace),Ce=E.colorSpace===Vn||Re===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);const Pe=E.isCompressedTexture||E.image[0].isCompressedTexture,re=E.image[0]&&E.image[0].isDataTexture,ge=[];for(let J=0;J<6;J++)!Pe&&!re?ge[J]=v(E.image[J],!0,r.maxCubemapSize):ge[J]=re?E.image[J].image:E.image[J],ge[J]=je(E,ge[J]);const Oe=ge[0],Ie=s.convert(E.format,E.colorSpace),me=s.convert(E.type),Ge=M(E.internalFormat,Ie,me,E.colorSpace),N=E.isVideoTexture!==!0,se=$.__version===void 0||K===!0,ue=ee.dataReady;let Ae=b(E,Oe);W(i.TEXTURE_CUBE_MAP,E);let ne;if(Pe){N&&se&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ae,Ge,Oe.width,Oe.height);for(let J=0;J<6;J++){ne=ge[J].mipmaps;for(let we=0;we<ne.length;we++){const ke=ne[we];E.format!==tn?Ie!==null?N?ue&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,we,0,0,ke.width,ke.height,Ie,ke.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,we,Ge,ke.width,ke.height,0,ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,we,0,0,ke.width,ke.height,Ie,me,ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,we,Ge,ke.width,ke.height,0,Ie,me,ke.data)}}}else{if(ne=E.mipmaps,N&&se){ne.length>0&&Ae++;const J=ut(ge[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ae,Ge,J.width,J.height)}for(let J=0;J<6;J++)if(re){N?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,ge[J].width,ge[J].height,Ie,me,ge[J].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ge,ge[J].width,ge[J].height,0,Ie,me,ge[J].data);for(let we=0;we<ne.length;we++){const at=ne[we].image[J].image;N?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,we+1,0,0,at.width,at.height,Ie,me,at.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,we+1,Ge,at.width,at.height,0,Ie,me,at.data)}}else{N?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ie,me,ge[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ge,Ie,me,ge[J]);for(let we=0;we<ne.length;we++){const ke=ne[we];N?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,we+1,0,0,Ie,me,ke.image[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,we+1,Ge,Ie,me,ke.image[J])}}}m(E)&&p(i.TEXTURE_CUBE_MAP),$.__version=ee.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function ae(P,E,V,K,ee,$){const Re=s.convert(V.format,V.colorSpace),le=s.convert(V.type),Ce=M(V.internalFormat,Re,le,V.colorSpace),Pe=n.get(E),re=n.get(V);if(re.__renderTarget=E,!Pe.__hasExternalTextures){const ge=Math.max(1,E.width>>$),Oe=Math.max(1,E.height>>$);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,$,Ce,ge,Oe,E.depth,0,Re,le,null):t.texImage2D(ee,$,Ce,ge,Oe,0,Re,le,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),ve(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,ee,re.__webglTexture,0,Ze(E)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,ee,re.__webglTexture,$),t.bindFramebuffer(i.FRAMEBUFFER,null)}function xe(P,E,V){if(i.bindRenderbuffer(i.RENDERBUFFER,P),E.depthBuffer){const K=E.depthTexture,ee=K&&K.isDepthTexture?K.type:null,$=x(E.stencilBuffer,ee),Re=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=Ze(E);ve(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le,$,E.width,E.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,le,$,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,$,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Re,i.RENDERBUFFER,P)}else{const K=E.textures;for(let ee=0;ee<K.length;ee++){const $=K[ee],Re=s.convert($.format,$.colorSpace),le=s.convert($.type),Ce=M($.internalFormat,Re,le,$.colorSpace),Pe=Ze(E);V&&ve(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe,Ce,E.width,E.height):ve(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pe,Ce,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Ce,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Se(P,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(E.depthTexture);K.__renderTarget=E,(!K.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),F(E.depthTexture,0);const ee=K.__webglTexture,$=Ze(E);if(E.depthTexture.format===gr)ve(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0);else if(E.depthTexture.format===vr)ve(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function Ve(P){const E=n.get(P),V=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){const K=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),K){const ee=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,K.removeEventListener("dispose",ee)};K.addEventListener("dispose",ee),E.__depthDisposeCallback=ee}E.__boundDepthTexture=K}if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");const K=P.texture.mipmaps;K&&K.length>0?Se(E.__webglFramebuffer[0],P):Se(E.__webglFramebuffer,P)}else if(V){E.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[K]),E.__webglDepthbuffer[K]===void 0)E.__webglDepthbuffer[K]=i.createRenderbuffer(),xe(E.__webglDepthbuffer[K],P,!1);else{const ee=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=E.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,$)}}else{const K=P.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),xe(E.__webglDepthbuffer,P,!1);else{const ee=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,$)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function et(P,E,V){const K=n.get(P);E!==void 0&&ae(K.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Ve(P)}function D(P){const E=P.texture,V=n.get(P),K=n.get(E);P.addEventListener("dispose",T);const ee=P.textures,$=P.isWebGLCubeRenderTarget===!0,Re=ee.length>1;if(Re||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=E.version,o.memory.textures++),$){V.__webglFramebuffer=[];for(let le=0;le<6;le++)if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer[le]=[];for(let Ce=0;Ce<E.mipmaps.length;Ce++)V.__webglFramebuffer[le][Ce]=i.createFramebuffer()}else V.__webglFramebuffer[le]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer=[];for(let le=0;le<E.mipmaps.length;le++)V.__webglFramebuffer[le]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Re)for(let le=0,Ce=ee.length;le<Ce;le++){const Pe=n.get(ee[le]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&ve(P)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let le=0;le<ee.length;le++){const Ce=ee[le];V.__webglColorRenderbuffer[le]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[le]);const Pe=s.convert(Ce.format,Ce.colorSpace),re=s.convert(Ce.type),ge=M(Ce.internalFormat,Pe,re,Ce.colorSpace,P.isXRRenderTarget===!0),Oe=Ze(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe,ge,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,V.__webglColorRenderbuffer[le])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),xe(V.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),W(i.TEXTURE_CUBE_MAP,E);for(let le=0;le<6;le++)if(E.mipmaps&&E.mipmaps.length>0)for(let Ce=0;Ce<E.mipmaps.length;Ce++)ae(V.__webglFramebuffer[le][Ce],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ce);else ae(V.__webglFramebuffer[le],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);m(E)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let le=0,Ce=ee.length;le<Ce;le++){const Pe=ee[le],re=n.get(Pe);let ge=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ge=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,re.__webglTexture),W(ge,Pe),ae(V.__webglFramebuffer,P,Pe,i.COLOR_ATTACHMENT0+le,ge,0),m(Pe)&&p(ge)}t.unbindTexture()}else{let le=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(le=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,K.__webglTexture),W(le,E),E.mipmaps&&E.mipmaps.length>0)for(let Ce=0;Ce<E.mipmaps.length;Ce++)ae(V.__webglFramebuffer[Ce],P,E,i.COLOR_ATTACHMENT0,le,Ce);else ae(V.__webglFramebuffer,P,E,i.COLOR_ATTACHMENT0,le,0);m(E)&&p(le),t.unbindTexture()}P.depthBuffer&&Ve(P)}function De(P){const E=P.textures;for(let V=0,K=E.length;V<K;V++){const ee=E[V];if(m(ee)){const $=g(P),Re=n.get(ee).__webglTexture;t.bindTexture($,Re),p($),t.unbindTexture()}}}const fe=[],Ee=[];function Me(P){if(P.samples>0){if(ve(P)===!1){const E=P.textures,V=P.width,K=P.height;let ee=i.COLOR_BUFFER_BIT;const $=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=n.get(P),le=E.length>1;if(le)for(let Pe=0;Pe<E.length;Pe++)t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer);const Ce=P.texture.mipmaps;Ce&&Ce.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Pe=0;Pe<E.length;Pe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),le){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Re.__webglColorRenderbuffer[Pe]);const re=n.get(E[Pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,re,0)}i.blitFramebuffer(0,0,V,K,0,0,V,K,ee,i.NEAREST),u===!0&&(fe.length=0,Ee.length=0,fe.push(i.COLOR_ATTACHMENT0+Pe),P.depthBuffer&&P.resolveDepthBuffer===!1&&(fe.push($),Ee.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ee)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,fe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),le)for(let Pe=0;Pe<E.length;Pe++){t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,Re.__webglColorRenderbuffer[Pe]);const re=n.get(E[Pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,re,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&u){const E=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Ze(P){return Math.min(r.maxSamples,P.samples)}function ve(P){const E=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ye(P){const E=o.render.frame;c.get(P)!==E&&(c.set(P,E),P.update())}function je(P,E){const V=P.colorSpace,K=P.format,ee=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||V!==Gi&&V!==Vn&&($e.getTransfer(V)===nt?(K!==tn||ee!==ln)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),E}function ut(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=I,this.setTexture2D=F,this.setTexture2DArray=O,this.setTexture3D=X,this.setTextureCube=G,this.rebindTextures=et,this.setupRenderTarget=D,this.updateRenderTargetMipmap=De,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=Ve,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=ve}function x_(i,e){function t(n,r=Vn){let s;const o=$e.getTransfer(r);if(n===ln)return i.UNSIGNED_BYTE;if(n===fa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===pa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===xc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Mc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===gc)return i.BYTE;if(n===vc)return i.SHORT;if(n===mr)return i.UNSIGNED_SHORT;if(n===da)return i.INT;if(n===ci)return i.UNSIGNED_INT;if(n===dn)return i.FLOAT;if(n===Yi)return i.HALF_FLOAT;if(n===yc)return i.ALPHA;if(n===bc)return i.RGB;if(n===tn)return i.RGBA;if(n===gr)return i.DEPTH_COMPONENT;if(n===vr)return i.DEPTH_STENCIL;if(n===gs)return i.RED;if(n===ma)return i.RED_INTEGER;if(n===Sc)return i.RG;if(n===_a)return i.RG_INTEGER;if(n===ga)return i.RGBA_INTEGER;if(n===ss||n===os||n===as||n===ls)if(o===nt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ss)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===os)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===as)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ls)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ss)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===os)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===as)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ls)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wo||n===Co||n===Ro||n===Po)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===wo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Co)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ro)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Po)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Io||n===Do||n===Lo)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Io||n===Do)return o===nt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Lo)return o===nt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Uo||n===No||n===Fo||n===Oo||n===zo||n===Bo||n===Vo||n===ko||n===Ho||n===Go||n===Wo||n===Xo||n===jo||n===Yo)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Uo)return o===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===No)return o===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fo)return o===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Oo)return o===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zo)return o===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Bo)return o===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vo)return o===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ko)return o===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ho)return o===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Go)return o===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wo)return o===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xo)return o===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===jo)return o===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Yo)return o===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qo||n===$o||n===Zo)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===qo)return o===nt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$o)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ko||n===Jo||n===Qo||n===ea)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ko)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Jo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ea)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_r?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const M_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,y_=`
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

}`;class b_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Oc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new _n({vertexShader:M_,fragmentShader:y_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ct(new Cr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class S_ extends di{constructor(e,t){super();const n=this;let r=null,s=1,o=null,a="local-floor",u=1,l=null,c=null,h=null,f=null,d=null,_=null;const v=typeof XRWebGLBinding<"u",m=new b_,p={},g=t.getContextAttributes();let M=null,x=null;const b=[],A=[],T=new ce;let R=null;const y=new Ft;y.viewport=new Je;const S=new Ft;S.viewport=new Je;const C=[y,S],I=new kd;let U=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let q=b[H];return q===void 0&&(q=new Ys,b[H]=q),q.getTargetRaySpace()},this.getControllerGrip=function(H){let q=b[H];return q===void 0&&(q=new Ys,b[H]=q),q.getGripSpace()},this.getHand=function(H){let q=b[H];return q===void 0&&(q=new Ys,b[H]=q),q.getHandSpace()};function F(H){const q=A.indexOf(H.inputSource);if(q===-1)return;const ae=b[q];ae!==void 0&&(ae.update(H.inputSource,H.frame,l||o),ae.dispatchEvent({type:H.type,data:H.inputSource}))}function O(){r.removeEventListener("select",F),r.removeEventListener("selectstart",F),r.removeEventListener("selectend",F),r.removeEventListener("squeeze",F),r.removeEventListener("squeezestart",F),r.removeEventListener("squeezeend",F),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",X);for(let H=0;H<b.length;H++){const q=A[H];q!==null&&(A[H]=null,b[H].disconnect(q))}U=null,z=null,m.reset();for(const H in p)delete p[H];e.setRenderTarget(M),d=null,f=null,h=null,r=null,x=null,pe.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){s=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(H){if(r=H,r!==null){if(M=e.getRenderTarget(),r.addEventListener("select",F),r.addEventListener("selectstart",F),r.addEventListener("selectend",F),r.addEventListener("squeeze",F),r.addEventListener("squeezestart",F),r.addEventListener("squeezeend",F),r.addEventListener("end",O),r.addEventListener("inputsourceschange",X),g.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(T),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,xe=null,Se=null;g.depth&&(Se=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=g.stencil?vr:gr,xe=g.stencil?_r:ci);const Ve={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(Ve),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new Yn(f.textureWidth,f.textureHeight,{format:tn,type:ln,depthTexture:new Fc(f.textureWidth,f.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const ae={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,ae),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Yn(d.framebufferWidth,d.framebufferHeight,{format:tn,type:ln,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(u),l=null,o=await r.requestReferenceSpace(a),pe.setContext(r),pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(H){for(let q=0;q<H.removed.length;q++){const ae=H.removed[q],xe=A.indexOf(ae);xe>=0&&(A[xe]=null,b[xe].disconnect(ae))}for(let q=0;q<H.added.length;q++){const ae=H.added[q];let xe=A.indexOf(ae);if(xe===-1){for(let Ve=0;Ve<b.length;Ve++)if(Ve>=A.length){A.push(ae),xe=Ve;break}else if(A[Ve]===null){A[Ve]=ae,xe=Ve;break}if(xe===-1)break}const Se=b[xe];Se&&Se.connect(ae)}}const G=new L,Q=new L;function te(H,q,ae){G.setFromMatrixPosition(q.matrixWorld),Q.setFromMatrixPosition(ae.matrixWorld);const xe=G.distanceTo(Q),Se=q.projectionMatrix.elements,Ve=ae.projectionMatrix.elements,et=Se[14]/(Se[10]-1),D=Se[14]/(Se[10]+1),De=(Se[9]+1)/Se[5],fe=(Se[9]-1)/Se[5],Ee=(Se[8]-1)/Se[0],Me=(Ve[8]+1)/Ve[0],Ze=et*Ee,ve=et*Me,ye=xe/(-Ee+Me),je=ye*-Ee;if(q.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(je),H.translateZ(ye),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),Se[10]===-1)H.projectionMatrix.copy(q.projectionMatrix),H.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{const ut=et+ye,P=D+ye,E=Ze-je,V=ve+(xe-je),K=De*D/P*ut,ee=fe*D/P*ut;H.projectionMatrix.makePerspective(E,V,K,ee,ut,P),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function oe(H,q){q===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(q.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(r===null)return;let q=H.near,ae=H.far;m.texture!==null&&(m.depthNear>0&&(q=m.depthNear),m.depthFar>0&&(ae=m.depthFar)),I.near=S.near=y.near=q,I.far=S.far=y.far=ae,(U!==I.near||z!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),U=I.near,z=I.far),I.layers.mask=H.layers.mask|6,y.layers.mask=I.layers.mask&3,S.layers.mask=I.layers.mask&5;const xe=H.parent,Se=I.cameras;oe(I,xe);for(let Ve=0;Ve<Se.length;Ve++)oe(Se[Ve],xe);Se.length===2?te(I,y,S):I.projectionMatrix.copy(y.projectionMatrix),W(H,I,xe)};function W(H,q,ae){ae===null?H.matrix.copy(q.matrixWorld):(H.matrix.copy(ae.matrixWorld),H.matrix.invert(),H.matrix.multiply(q.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(q.projectionMatrix),H.projectionMatrixInverse.copy(q.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=xr*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&d===null))return u},this.setFoveation=function(H){u=H,f!==null&&(f.fixedFoveation=H),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=H)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(H){return p[H]};let Z=null;function de(H,q){if(c=q.getViewerPose(l||o),_=q,c!==null){const ae=c.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let xe=!1;ae.length!==I.cameras.length&&(I.cameras.length=0,xe=!0);for(let D=0;D<ae.length;D++){const De=ae[D];let fe=null;if(d!==null)fe=d.getViewport(De);else{const Me=h.getViewSubImage(f,De);fe=Me.viewport,D===0&&(e.setRenderTargetTextures(x,Me.colorTexture,Me.depthStencilTexture),e.setRenderTarget(x))}let Ee=C[D];Ee===void 0&&(Ee=new Ft,Ee.layers.enable(D),Ee.viewport=new Je,C[D]=Ee),Ee.matrix.fromArray(De.transform.matrix),Ee.matrix.decompose(Ee.position,Ee.quaternion,Ee.scale),Ee.projectionMatrix.fromArray(De.projectionMatrix),Ee.projectionMatrixInverse.copy(Ee.projectionMatrix).invert(),Ee.viewport.set(fe.x,fe.y,fe.width,fe.height),D===0&&(I.matrix.copy(Ee.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),xe===!0&&I.cameras.push(Ee)}const Se=r.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){h=n.getBinding();const D=h.getDepthInformation(ae[0]);D&&D.isValid&&D.texture&&m.init(D,r.renderState)}if(Se&&Se.includes("camera-access")&&v){e.state.unbindTexture(),h=n.getBinding();for(let D=0;D<ae.length;D++){const De=ae[D].camera;if(De){let fe=p[De];fe||(fe=new Oc,p[De]=fe);const Ee=h.getCameraImage(De);fe.sourceTexture=Ee}}}}for(let ae=0;ae<b.length;ae++){const xe=A[ae],Se=b[ae];xe!==null&&Se!==void 0&&Se.update(xe,q,l||o)}Z&&Z(H,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),_=null}const pe=new Zc;pe.setAnimationLoop(de),this.setAnimationLoop=function(H){Z=H},this.dispose=function(){}}}const ni=new cn,E_=new Qe;function A_(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Pc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,g,M,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),h(m,p)):p.isMeshPhongMaterial?(s(m,p),c(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,x)):p.isMeshMatcapMaterial?(s(m,p),_(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?u(m,p,g,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Dt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Dt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const g=e.get(p),M=g.envMap,x=g.envMapRotation;M&&(m.envMap.value=M,ni.copy(x),ni.x*=-1,ni.y*=-1,ni.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ni.y*=-1,ni.z*=-1),m.envMapRotation.value.setFromMatrix4(E_.makeRotationFromEuler(ni)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function u(m,p,g,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*g,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,g){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Dt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=g.texture,m.transmissionSamplerSize.value.set(g.width,g.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const g=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(g.matrixWorld),m.nearDistance.value=g.shadow.camera.near,m.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function T_(i,e,t,n){let r={},s={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function u(g,M){const x=M.program;n.uniformBlockBinding(g,x)}function l(g,M){let x=r[g.id];x===void 0&&(_(g),x=c(g),r[g.id]=x,g.addEventListener("dispose",m));const b=M.program;n.updateUBOMapping(g,b);const A=e.render.frame;s[g.id]!==A&&(f(g),s[g.id]=A)}function c(g){const M=h();g.__bindingPointIndex=M;const x=i.createBuffer(),b=g.__size,A=g.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,b,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,x),x}function h(){for(let g=0;g<a;g++)if(o.indexOf(g)===-1)return o.push(g),g;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(g){const M=r[g.id],x=g.uniforms,b=g.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let A=0,T=x.length;A<T;A++){const R=Array.isArray(x[A])?x[A]:[x[A]];for(let y=0,S=R.length;y<S;y++){const C=R[y];if(d(C,A,y,b)===!0){const I=C.__offset,U=Array.isArray(C.value)?C.value:[C.value];let z=0;for(let F=0;F<U.length;F++){const O=U[F],X=v(O);typeof O=="number"||typeof O=="boolean"?(C.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,I+z,C.__data)):O.isMatrix3?(C.__data[0]=O.elements[0],C.__data[1]=O.elements[1],C.__data[2]=O.elements[2],C.__data[3]=0,C.__data[4]=O.elements[3],C.__data[5]=O.elements[4],C.__data[6]=O.elements[5],C.__data[7]=0,C.__data[8]=O.elements[6],C.__data[9]=O.elements[7],C.__data[10]=O.elements[8],C.__data[11]=0):(O.toArray(C.__data,z),z+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(g,M,x,b){const A=g.value,T=M+"_"+x;if(b[T]===void 0)return typeof A=="number"||typeof A=="boolean"?b[T]=A:b[T]=A.clone(),!0;{const R=b[T];if(typeof A=="number"||typeof A=="boolean"){if(R!==A)return b[T]=A,!0}else if(R.equals(A)===!1)return R.copy(A),!0}return!1}function _(g){const M=g.uniforms;let x=0;const b=16;for(let T=0,R=M.length;T<R;T++){const y=Array.isArray(M[T])?M[T]:[M[T]];for(let S=0,C=y.length;S<C;S++){const I=y[S],U=Array.isArray(I.value)?I.value:[I.value];for(let z=0,F=U.length;z<F;z++){const O=U[z],X=v(O),G=x%b,Q=G%X.boundary,te=G+Q;x+=Q,te!==0&&b-te<X.storage&&(x+=b-te),I.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=x,x+=X.storage}}}const A=x%b;return A>0&&(x+=b-A),g.__size=x,g.__cache={},this}function v(g){const M={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(M.boundary=4,M.storage=4):g.isVector2?(M.boundary=8,M.storage=8):g.isVector3||g.isColor?(M.boundary=16,M.storage=12):g.isVector4?(M.boundary=16,M.storage=16):g.isMatrix3?(M.boundary=48,M.storage=48):g.isMatrix4?(M.boundary=64,M.storage=64):g.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",g),M}function m(g){const M=g.target;M.removeEventListener("dispose",m);const x=o.indexOf(M.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function p(){for(const g in r)i.deleteBuffer(r[g]);o=[],r={},s={}}return{bind:u,update:l,dispose:p}}class w_{constructor(e={}){const{canvas:t=Ah(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const _=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const g=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let b=!1;this._outputColorSpace=Nt;let A=0,T=0,R=null,y=-1,S=null;const C=new Je,I=new Je;let U=null;const z=new Be(0);let F=0,O=t.width,X=t.height,G=1,Q=null,te=null;const oe=new Je(0,0,O,X),W=new Je(0,0,O,X);let Z=!1;const de=new Ea;let pe=!1,H=!1;const q=new Qe,ae=new L,xe=new Je,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ve=!1;function et(){return R===null?G:1}let D=n;function De(w,B){return t.getContext(w,B)}try{const w={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:u,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ua}`),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",Ae,!1),t.addEventListener("webglcontextcreationerror",ne,!1),D===null){const B="webgl2";if(D=De(B,w),D===null)throw De(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let fe,Ee,Me,Ze,ve,ye,je,ut,P,E,V,K,ee,$,Re,le,Ce,Pe,re,ge,Oe,Ie,me,Ge;function N(){fe=new O0(D),fe.init(),Ie=new x_(D,fe),Ee=new P0(D,fe,e,Ie),Me=new g_(D,fe),Ee.reversedDepthBuffer&&f&&Me.buffers.depth.setReversed(!0),Ze=new V0(D),ve=new r_,ye=new v_(D,fe,Me,ve,Ee,Ie,Ze),je=new D0(x),ut=new F0(x),P=new Xd(D),me=new C0(D,P),E=new z0(D,P,Ze,me),V=new H0(D,E,P,Ze),re=new k0(D,Ee,ye),le=new I0(ve),K=new i_(x,je,ut,fe,Ee,me,le),ee=new A_(x,ve),$=new o_,Re=new d_(fe),Pe=new w0(x,je,ut,Me,V,d,u),Ce=new m_(x,V,Ee),Ge=new T_(D,Ze,Ee,Me),ge=new R0(D,fe,Ze),Oe=new B0(D,fe,Ze),Ze.programs=K.programs,x.capabilities=Ee,x.extensions=fe,x.properties=ve,x.renderLists=$,x.shadowMap=Ce,x.state=Me,x.info=Ze}N();const se=new S_(x,D);this.xr=se,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const w=fe.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=fe.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(w){w!==void 0&&(G=w,this.setSize(O,X,!1))},this.getSize=function(w){return w.set(O,X)},this.setSize=function(w,B,j=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=w,X=B,t.width=Math.floor(w*G),t.height=Math.floor(B*G),j===!0&&(t.style.width=w+"px",t.style.height=B+"px"),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(O*G,X*G).floor()},this.setDrawingBufferSize=function(w,B,j){O=w,X=B,G=j,t.width=Math.floor(w*j),t.height=Math.floor(B*j),this.setViewport(0,0,w,B)},this.getCurrentViewport=function(w){return w.copy(C)},this.getViewport=function(w){return w.copy(oe)},this.setViewport=function(w,B,j,Y){w.isVector4?oe.set(w.x,w.y,w.z,w.w):oe.set(w,B,j,Y),Me.viewport(C.copy(oe).multiplyScalar(G).round())},this.getScissor=function(w){return w.copy(W)},this.setScissor=function(w,B,j,Y){w.isVector4?W.set(w.x,w.y,w.z,w.w):W.set(w,B,j,Y),Me.scissor(I.copy(W).multiplyScalar(G).round())},this.getScissorTest=function(){return Z},this.setScissorTest=function(w){Me.setScissorTest(Z=w)},this.setOpaqueSort=function(w){Q=w},this.setTransparentSort=function(w){te=w},this.getClearColor=function(w){return w.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(w=!0,B=!0,j=!0){let Y=0;if(w){let k=!1;if(R!==null){const ie=R.texture.format;k=ie===ga||ie===_a||ie===ma}if(k){const ie=R.texture.type,_e=ie===ln||ie===ci||ie===mr||ie===_r||ie===fa||ie===pa,Te=Pe.getClearColor(),be=Pe.getClearAlpha(),Ne=Te.r,ze=Te.g,Le=Te.b;_e?(_[0]=Ne,_[1]=ze,_[2]=Le,_[3]=be,D.clearBufferuiv(D.COLOR,0,_)):(v[0]=Ne,v[1]=ze,v[2]=Le,v[3]=be,D.clearBufferiv(D.COLOR,0,v))}else Y|=D.COLOR_BUFFER_BIT}B&&(Y|=D.DEPTH_BUFFER_BIT),j&&(Y|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",ne,!1),Pe.dispose(),$.dispose(),Re.dispose(),ve.dispose(),je.dispose(),ut.dispose(),V.dispose(),me.dispose(),Ge.dispose(),K.dispose(),se.dispose(),se.removeEventListener("sessionstart",un),se.removeEventListener("sessionend",za),$n.stop()};function ue(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Ae(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const w=Ze.autoReset,B=Ce.enabled,j=Ce.autoUpdate,Y=Ce.needsUpdate,k=Ce.type;N(),Ze.autoReset=w,Ce.enabled=B,Ce.autoUpdate=j,Ce.needsUpdate=Y,Ce.type=k}function ne(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function J(w){const B=w.target;B.removeEventListener("dispose",J),we(B)}function we(w){ke(w),ve.remove(w)}function ke(w){const B=ve.get(w).programs;B!==void 0&&(B.forEach(function(j){K.releaseProgram(j)}),w.isShaderMaterial&&K.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,j,Y,k,ie){B===null&&(B=Se);const _e=k.isMesh&&k.matrixWorld.determinant()<0,Te=gu(w,B,j,Y,k);Me.setMaterial(Y,_e);let be=j.index,Ne=1;if(Y.wireframe===!0){if(be=E.getWireframeAttribute(j),be===void 0)return;Ne=2}const ze=j.drawRange,Le=j.attributes.position;let Ye=ze.start*Ne,tt=(ze.start+ze.count)*Ne;ie!==null&&(Ye=Math.max(Ye,ie.start*Ne),tt=Math.min(tt,(ie.start+ie.count)*Ne)),be!==null?(Ye=Math.max(Ye,0),tt=Math.min(tt,be.count)):Le!=null&&(Ye=Math.max(Ye,0),tt=Math.min(tt,Le.count));const pt=tt-Ye;if(pt<0||pt===1/0)return;me.setup(k,Y,Te,j,be);let lt,st=ge;if(be!==null&&(lt=P.get(be),st=Oe,st.setIndex(lt)),k.isMesh)Y.wireframe===!0?(Me.setLineWidth(Y.wireframeLinewidth*et()),st.setMode(D.LINES)):st.setMode(D.TRIANGLES);else if(k.isLine){let Ue=Y.linewidth;Ue===void 0&&(Ue=1),Me.setLineWidth(Ue*et()),k.isLineSegments?st.setMode(D.LINES):k.isLineLoop?st.setMode(D.LINE_LOOP):st.setMode(D.LINE_STRIP)}else k.isPoints?st.setMode(D.POINTS):k.isSprite&&st.setMode(D.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Mr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),st.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(fe.get("WEBGL_multi_draw"))st.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Ue=k._multiDrawStarts,ht=k._multiDrawCounts,qe=k._multiDrawCount,Ot=be?P.get(be).bytesPerElement:1,mi=ve.get(Y).currentProgram.getUniforms();for(let zt=0;zt<qe;zt++)mi.setValue(D,"_gl_DrawID",zt),st.render(Ue[zt]/Ot,ht[zt])}else if(k.isInstancedMesh)st.renderInstances(Ye,pt,k.count);else if(j.isInstancedBufferGeometry){const Ue=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,ht=Math.min(j.instanceCount,Ue);st.renderInstances(Ye,pt,ht)}else st.render(Ye,pt)};function at(w,B,j){w.transparent===!0&&w.side===It&&w.forceSinglePass===!1?(w.side=Dt,w.needsUpdate=!0,Pr(w,B,j),w.side=jn,w.needsUpdate=!0,Pr(w,B,j),w.side=It):Pr(w,B,j)}this.compile=function(w,B,j=null){j===null&&(j=w),p=Re.get(j),p.init(B),M.push(p),j.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),w!==j&&w.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();const Y=new Set;return w.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const ie=k.material;if(ie)if(Array.isArray(ie))for(let _e=0;_e<ie.length;_e++){const Te=ie[_e];at(Te,j,k),Y.add(Te)}else at(ie,j,k),Y.add(ie)}),p=M.pop(),Y},this.compileAsync=function(w,B,j=null){const Y=this.compile(w,B,j);return new Promise(k=>{function ie(){if(Y.forEach(function(_e){ve.get(_e).currentProgram.isReady()&&Y.delete(_e)}),Y.size===0){k(w);return}setTimeout(ie,10)}fe.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let Ke=null;function vn(w){Ke&&Ke(w)}function un(){$n.stop()}function za(){$n.start()}const $n=new Zc;$n.setAnimationLoop(vn),typeof self<"u"&&$n.setContext(self),this.setAnimationLoop=function(w){Ke=w,se.setAnimationLoop(w),w===null?$n.stop():$n.start()},se.addEventListener("sessionstart",un),se.addEventListener("sessionend",za),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(B),B=se.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,B,R),p=Re.get(w,M.length),p.init(B),M.push(p),q.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),de.setFromProjectionMatrix(q,fn,B.reversedDepth),H=this.localClippingEnabled,pe=le.init(this.clippingPlanes,H),m=$.get(w,g.length),m.init(),g.push(m),se.enabled===!0&&se.isPresenting===!0){const ie=x.xr.getDepthSensingMesh();ie!==null&&Es(ie,B,-1/0,x.sortObjects)}Es(w,B,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(Q,te),Ve=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Ve&&Pe.addToRenderList(m,w),this.info.render.frame++,pe===!0&&le.beginShadows();const j=p.state.shadowsArray;Ce.render(j,w,B),pe===!0&&le.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=m.opaque,k=m.transmissive;if(p.setupLights(),B.isArrayCamera){const ie=B.cameras;if(k.length>0)for(let _e=0,Te=ie.length;_e<Te;_e++){const be=ie[_e];Va(Y,k,w,be)}Ve&&Pe.render(w);for(let _e=0,Te=ie.length;_e<Te;_e++){const be=ie[_e];Ba(m,w,be,be.viewport)}}else k.length>0&&Va(Y,k,w,B),Ve&&Pe.render(w),Ba(m,w,B);R!==null&&T===0&&(ye.updateMultisampleRenderTarget(R),ye.updateRenderTargetMipmap(R)),w.isScene===!0&&w.onAfterRender(x,w,B),me.resetDefaultState(),y=-1,S=null,M.pop(),M.length>0?(p=M[M.length-1],pe===!0&&le.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,g.pop(),g.length>0?m=g[g.length-1]:m=null};function Es(w,B,j,Y){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)j=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||de.intersectsSprite(w)){Y&&xe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(q);const _e=V.update(w),Te=w.material;Te.visible&&m.push(w,_e,Te,j,xe.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||de.intersectsObject(w))){const _e=V.update(w),Te=w.material;if(Y&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),xe.copy(w.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),xe.copy(_e.boundingSphere.center)),xe.applyMatrix4(w.matrixWorld).applyMatrix4(q)),Array.isArray(Te)){const be=_e.groups;for(let Ne=0,ze=be.length;Ne<ze;Ne++){const Le=be[Ne],Ye=Te[Le.materialIndex];Ye&&Ye.visible&&m.push(w,_e,Ye,j,xe.z,Le)}}else Te.visible&&m.push(w,_e,Te,j,xe.z,null)}}const ie=w.children;for(let _e=0,Te=ie.length;_e<Te;_e++)Es(ie[_e],B,j,Y)}function Ba(w,B,j,Y){const k=w.opaque,ie=w.transmissive,_e=w.transparent;p.setupLightsView(j),pe===!0&&le.setGlobalState(x.clippingPlanes,j),Y&&Me.viewport(C.copy(Y)),k.length>0&&Rr(k,B,j),ie.length>0&&Rr(ie,B,j),_e.length>0&&Rr(_e,B,j),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function Va(w,B,j,Y){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new Yn(1,1,{generateMipmaps:!0,type:fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float")?Yi:ln,minFilter:wn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$e.workingColorSpace}));const ie=p.state.transmissionRenderTarget[Y.id],_e=Y.viewport||C;ie.setSize(_e.z*x.transmissionResolutionScale,_e.w*x.transmissionResolutionScale);const Te=x.getRenderTarget(),be=x.getActiveCubeFace(),Ne=x.getActiveMipmapLevel();x.setRenderTarget(ie),x.getClearColor(z),F=x.getClearAlpha(),F<1&&x.setClearColor(16777215,.5),x.clear(),Ve&&Pe.render(j);const ze=x.toneMapping;x.toneMapping=Xn;const Le=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),pe===!0&&le.setGlobalState(x.clippingPlanes,Y),Rr(w,j,Y),ye.updateMultisampleRenderTarget(ie),ye.updateRenderTargetMipmap(ie),fe.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let tt=0,pt=B.length;tt<pt;tt++){const lt=B[tt],st=lt.object,Ue=lt.geometry,ht=lt.material,qe=lt.group;if(ht.side===It&&st.layers.test(Y.layers)){const Ot=ht.side;ht.side=Dt,ht.needsUpdate=!0,ka(st,j,Y,Ue,ht,qe),ht.side=Ot,ht.needsUpdate=!0,Ye=!0}}Ye===!0&&(ye.updateMultisampleRenderTarget(ie),ye.updateRenderTargetMipmap(ie))}x.setRenderTarget(Te,be,Ne),x.setClearColor(z,F),Le!==void 0&&(Y.viewport=Le),x.toneMapping=ze}function Rr(w,B,j){const Y=B.isScene===!0?B.overrideMaterial:null;for(let k=0,ie=w.length;k<ie;k++){const _e=w[k],Te=_e.object,be=_e.geometry,Ne=_e.group;let ze=_e.material;ze.allowOverride===!0&&Y!==null&&(ze=Y),Te.layers.test(j.layers)&&ka(Te,B,j,be,ze,Ne)}}function ka(w,B,j,Y,k,ie){w.onBeforeRender(x,B,j,Y,k,ie),w.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),k.onBeforeRender(x,B,j,Y,w,ie),k.transparent===!0&&k.side===It&&k.forceSinglePass===!1?(k.side=Dt,k.needsUpdate=!0,x.renderBufferDirect(j,B,Y,k,w,ie),k.side=jn,k.needsUpdate=!0,x.renderBufferDirect(j,B,Y,k,w,ie),k.side=It):x.renderBufferDirect(j,B,Y,k,w,ie),w.onAfterRender(x,B,j,Y,k,ie)}function Pr(w,B,j){B.isScene!==!0&&(B=Se);const Y=ve.get(w),k=p.state.lights,ie=p.state.shadowsArray,_e=k.state.version,Te=K.getParameters(w,k.state,ie,B,j),be=K.getProgramCacheKey(Te);let Ne=Y.programs;Y.environment=w.isMeshStandardMaterial?B.environment:null,Y.fog=B.fog,Y.envMap=(w.isMeshStandardMaterial?ut:je).get(w.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,Ne===void 0&&(w.addEventListener("dispose",J),Ne=new Map,Y.programs=Ne);let ze=Ne.get(be);if(ze!==void 0){if(Y.currentProgram===ze&&Y.lightsStateVersion===_e)return Ga(w,Te),ze}else Te.uniforms=K.getUniforms(w),w.onBeforeCompile(Te,x),ze=K.acquireProgram(Te,be),Ne.set(be,ze),Y.uniforms=Te.uniforms;const Le=Y.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Le.clippingPlanes=le.uniform),Ga(w,Te),Y.needsLights=xu(w),Y.lightsStateVersion=_e,Y.needsLights&&(Le.ambientLightColor.value=k.state.ambient,Le.lightProbe.value=k.state.probe,Le.directionalLights.value=k.state.directional,Le.directionalLightShadows.value=k.state.directionalShadow,Le.spotLights.value=k.state.spot,Le.spotLightShadows.value=k.state.spotShadow,Le.rectAreaLights.value=k.state.rectArea,Le.ltc_1.value=k.state.rectAreaLTC1,Le.ltc_2.value=k.state.rectAreaLTC2,Le.pointLights.value=k.state.point,Le.pointLightShadows.value=k.state.pointShadow,Le.hemisphereLights.value=k.state.hemi,Le.directionalShadowMap.value=k.state.directionalShadowMap,Le.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Le.spotShadowMap.value=k.state.spotShadowMap,Le.spotLightMatrix.value=k.state.spotLightMatrix,Le.spotLightMap.value=k.state.spotLightMap,Le.pointShadowMap.value=k.state.pointShadowMap,Le.pointShadowMatrix.value=k.state.pointShadowMatrix),Y.currentProgram=ze,Y.uniformsList=null,ze}function Ha(w){if(w.uniformsList===null){const B=w.currentProgram.getUniforms();w.uniformsList=cs.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function Ga(w,B){const j=ve.get(w);j.outputColorSpace=B.outputColorSpace,j.batching=B.batching,j.batchingColor=B.batchingColor,j.instancing=B.instancing,j.instancingColor=B.instancingColor,j.instancingMorph=B.instancingMorph,j.skinning=B.skinning,j.morphTargets=B.morphTargets,j.morphNormals=B.morphNormals,j.morphColors=B.morphColors,j.morphTargetsCount=B.morphTargetsCount,j.numClippingPlanes=B.numClippingPlanes,j.numIntersection=B.numClipIntersection,j.vertexAlphas=B.vertexAlphas,j.vertexTangents=B.vertexTangents,j.toneMapping=B.toneMapping}function gu(w,B,j,Y,k){B.isScene!==!0&&(B=Se),ye.resetTextureUnits();const ie=B.fog,_e=Y.isMeshStandardMaterial?B.environment:null,Te=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Gi,be=(Y.isMeshStandardMaterial?ut:je).get(Y.envMap||_e),Ne=Y.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,ze=!!j.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Le=!!j.morphAttributes.position,Ye=!!j.morphAttributes.normal,tt=!!j.morphAttributes.color;let pt=Xn;Y.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(pt=x.toneMapping);const lt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,st=lt!==void 0?lt.length:0,Ue=ve.get(Y),ht=p.state.lights;if(pe===!0&&(H===!0||w!==S)){const wt=w===S&&Y.id===y;le.setState(Y,w,wt)}let qe=!1;Y.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==ht.state.version||Ue.outputColorSpace!==Te||k.isBatchedMesh&&Ue.batching===!1||!k.isBatchedMesh&&Ue.batching===!0||k.isBatchedMesh&&Ue.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Ue.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Ue.instancing===!1||!k.isInstancedMesh&&Ue.instancing===!0||k.isSkinnedMesh&&Ue.skinning===!1||!k.isSkinnedMesh&&Ue.skinning===!0||k.isInstancedMesh&&Ue.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ue.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ue.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ue.instancingMorph===!1&&k.morphTexture!==null||Ue.envMap!==be||Y.fog===!0&&Ue.fog!==ie||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==le.numPlanes||Ue.numIntersection!==le.numIntersection)||Ue.vertexAlphas!==Ne||Ue.vertexTangents!==ze||Ue.morphTargets!==Le||Ue.morphNormals!==Ye||Ue.morphColors!==tt||Ue.toneMapping!==pt||Ue.morphTargetsCount!==st)&&(qe=!0):(qe=!0,Ue.__version=Y.version);let Ot=Ue.currentProgram;qe===!0&&(Ot=Pr(Y,B,k));let mi=!1,zt=!1,Ki=!1;const dt=Ot.getUniforms(),Xt=Ue.uniforms;if(Me.useProgram(Ot.program)&&(mi=!0,zt=!0,Ki=!0),Y.id!==y&&(y=Y.id,zt=!0),mi||S!==w){Me.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),dt.setValue(D,"projectionMatrix",w.projectionMatrix),dt.setValue(D,"viewMatrix",w.matrixWorldInverse);const Lt=dt.map.cameraPosition;Lt!==void 0&&Lt.setValue(D,ae.setFromMatrixPosition(w.matrixWorld)),Ee.logarithmicDepthBuffer&&dt.setValue(D,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&dt.setValue(D,"isOrthographic",w.isOrthographicCamera===!0),S!==w&&(S=w,zt=!0,Ki=!0)}if(k.isSkinnedMesh){dt.setOptional(D,k,"bindMatrix"),dt.setOptional(D,k,"bindMatrixInverse");const wt=k.skeleton;wt&&(wt.boneTexture===null&&wt.computeBoneTexture(),dt.setValue(D,"boneTexture",wt.boneTexture,ye))}k.isBatchedMesh&&(dt.setOptional(D,k,"batchingTexture"),dt.setValue(D,"batchingTexture",k._matricesTexture,ye),dt.setOptional(D,k,"batchingIdTexture"),dt.setValue(D,"batchingIdTexture",k._indirectTexture,ye),dt.setOptional(D,k,"batchingColorTexture"),k._colorsTexture!==null&&dt.setValue(D,"batchingColorTexture",k._colorsTexture,ye));const jt=j.morphAttributes;if((jt.position!==void 0||jt.normal!==void 0||jt.color!==void 0)&&re.update(k,j,Ot),(zt||Ue.receiveShadow!==k.receiveShadow)&&(Ue.receiveShadow=k.receiveShadow,dt.setValue(D,"receiveShadow",k.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Xt.envMap.value=be,Xt.flipEnvMap.value=be.isCubeTexture&&be.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&B.environment!==null&&(Xt.envMapIntensity.value=B.environmentIntensity),zt&&(dt.setValue(D,"toneMappingExposure",x.toneMappingExposure),Ue.needsLights&&vu(Xt,Ki),ie&&Y.fog===!0&&ee.refreshFogUniforms(Xt,ie),ee.refreshMaterialUniforms(Xt,Y,G,X,p.state.transmissionRenderTarget[w.id]),cs.upload(D,Ha(Ue),Xt,ye)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(cs.upload(D,Ha(Ue),Xt,ye),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&dt.setValue(D,"center",k.center),dt.setValue(D,"modelViewMatrix",k.modelViewMatrix),dt.setValue(D,"normalMatrix",k.normalMatrix),dt.setValue(D,"modelMatrix",k.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const wt=Y.uniformsGroups;for(let Lt=0,As=wt.length;Lt<As;Lt++){const Zn=wt[Lt];Ge.update(Zn,Ot),Ge.bind(Zn,Ot)}}return Ot}function vu(w,B){w.ambientLightColor.needsUpdate=B,w.lightProbe.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function xu(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(w,B,j){const Y=ve.get(w);Y.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),ve.get(w.texture).__webglTexture=B,ve.get(w.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:j,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,B){const j=ve.get(w);j.__webglFramebuffer=B,j.__useDefaultFramebuffer=B===void 0};const Mu=D.createFramebuffer();this.setRenderTarget=function(w,B=0,j=0){R=w,A=B,T=j;let Y=!0,k=null,ie=!1,_e=!1;if(w){const be=ve.get(w);if(be.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(D.FRAMEBUFFER,null),Y=!1;else if(be.__webglFramebuffer===void 0)ye.setupRenderTarget(w);else if(be.__hasExternalTextures)ye.rebindTextures(w,ve.get(w.texture).__webglTexture,ve.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Le=w.depthTexture;if(be.__boundDepthTexture!==Le){if(Le!==null&&ve.has(Le)&&(w.width!==Le.image.width||w.height!==Le.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ye.setupDepthRenderbuffer(w)}}const Ne=w.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(_e=!0);const ze=ve.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(ze[B])?k=ze[B][j]:k=ze[B],ie=!0):w.samples>0&&ye.useMultisampledRTT(w)===!1?k=ve.get(w).__webglMultisampledFramebuffer:Array.isArray(ze)?k=ze[j]:k=ze,C.copy(w.viewport),I.copy(w.scissor),U=w.scissorTest}else C.copy(oe).multiplyScalar(G).floor(),I.copy(W).multiplyScalar(G).floor(),U=Z;if(j!==0&&(k=Mu),Me.bindFramebuffer(D.FRAMEBUFFER,k)&&Y&&Me.drawBuffers(w,k),Me.viewport(C),Me.scissor(I),Me.setScissorTest(U),ie){const be=ve.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+B,be.__webglTexture,j)}else if(_e){const be=B;for(let Ne=0;Ne<w.textures.length;Ne++){const ze=ve.get(w.textures[Ne]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ne,ze.__webglTexture,j,be)}}else if(w!==null&&j!==0){const be=ve.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,be.__webglTexture,j)}y=-1},this.readRenderTargetPixels=function(w,B,j,Y,k,ie,_e,Te=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=ve.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&_e!==void 0&&(be=be[_e]),be){Me.bindFramebuffer(D.FRAMEBUFFER,be);try{const Ne=w.textures[Te],ze=Ne.format,Le=Ne.type;if(!Ee.textureFormatReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ee.textureTypeReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-Y&&j>=0&&j<=w.height-k&&(w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Te),D.readPixels(B,j,Y,k,Ie.convert(ze),Ie.convert(Le),ie))}finally{const Ne=R!==null?ve.get(R).__webglFramebuffer:null;Me.bindFramebuffer(D.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(w,B,j,Y,k,ie,_e,Te=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=ve.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&_e!==void 0&&(be=be[_e]),be)if(B>=0&&B<=w.width-Y&&j>=0&&j<=w.height-k){Me.bindFramebuffer(D.FRAMEBUFFER,be);const Ne=w.textures[Te],ze=Ne.format,Le=Ne.type;if(!Ee.textureFormatReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ee.textureTypeReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ye=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ye),D.bufferData(D.PIXEL_PACK_BUFFER,ie.byteLength,D.STREAM_READ),w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Te),D.readPixels(B,j,Y,k,Ie.convert(ze),Ie.convert(Le),0);const tt=R!==null?ve.get(R).__webglFramebuffer:null;Me.bindFramebuffer(D.FRAMEBUFFER,tt);const pt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Th(D,pt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ye),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ie),D.deleteBuffer(Ye),D.deleteSync(pt),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,B=null,j=0){const Y=Math.pow(2,-j),k=Math.floor(w.image.width*Y),ie=Math.floor(w.image.height*Y),_e=B!==null?B.x:0,Te=B!==null?B.y:0;ye.setTexture2D(w,0),D.copyTexSubImage2D(D.TEXTURE_2D,j,0,0,_e,Te,k,ie),Me.unbindTexture()};const yu=D.createFramebuffer(),bu=D.createFramebuffer();this.copyTextureToTexture=function(w,B,j=null,Y=null,k=0,ie=null){ie===null&&(k!==0?(Mr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ie=k,k=0):ie=0);let _e,Te,be,Ne,ze,Le,Ye,tt,pt;const lt=w.isCompressedTexture?w.mipmaps[ie]:w.image;if(j!==null)_e=j.max.x-j.min.x,Te=j.max.y-j.min.y,be=j.isBox3?j.max.z-j.min.z:1,Ne=j.min.x,ze=j.min.y,Le=j.isBox3?j.min.z:0;else{const jt=Math.pow(2,-k);_e=Math.floor(lt.width*jt),Te=Math.floor(lt.height*jt),w.isDataArrayTexture?be=lt.depth:w.isData3DTexture?be=Math.floor(lt.depth*jt):be=1,Ne=0,ze=0,Le=0}Y!==null?(Ye=Y.x,tt=Y.y,pt=Y.z):(Ye=0,tt=0,pt=0);const st=Ie.convert(B.format),Ue=Ie.convert(B.type);let ht;B.isData3DTexture?(ye.setTexture3D(B,0),ht=D.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(ye.setTexture2DArray(B,0),ht=D.TEXTURE_2D_ARRAY):(ye.setTexture2D(B,0),ht=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,B.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,B.unpackAlignment);const qe=D.getParameter(D.UNPACK_ROW_LENGTH),Ot=D.getParameter(D.UNPACK_IMAGE_HEIGHT),mi=D.getParameter(D.UNPACK_SKIP_PIXELS),zt=D.getParameter(D.UNPACK_SKIP_ROWS),Ki=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,lt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,lt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ne),D.pixelStorei(D.UNPACK_SKIP_ROWS,ze),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Le);const dt=w.isDataArrayTexture||w.isData3DTexture,Xt=B.isDataArrayTexture||B.isData3DTexture;if(w.isDepthTexture){const jt=ve.get(w),wt=ve.get(B),Lt=ve.get(jt.__renderTarget),As=ve.get(wt.__renderTarget);Me.bindFramebuffer(D.READ_FRAMEBUFFER,Lt.__webglFramebuffer),Me.bindFramebuffer(D.DRAW_FRAMEBUFFER,As.__webglFramebuffer);for(let Zn=0;Zn<be;Zn++)dt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ve.get(w).__webglTexture,k,Le+Zn),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ve.get(B).__webglTexture,ie,pt+Zn)),D.blitFramebuffer(Ne,ze,_e,Te,Ye,tt,_e,Te,D.DEPTH_BUFFER_BIT,D.NEAREST);Me.bindFramebuffer(D.READ_FRAMEBUFFER,null),Me.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(k!==0||w.isRenderTargetTexture||ve.has(w)){const jt=ve.get(w),wt=ve.get(B);Me.bindFramebuffer(D.READ_FRAMEBUFFER,yu),Me.bindFramebuffer(D.DRAW_FRAMEBUFFER,bu);for(let Lt=0;Lt<be;Lt++)dt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,jt.__webglTexture,k,Le+Lt):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,jt.__webglTexture,k),Xt?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,wt.__webglTexture,ie,pt+Lt):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,wt.__webglTexture,ie),k!==0?D.blitFramebuffer(Ne,ze,_e,Te,Ye,tt,_e,Te,D.COLOR_BUFFER_BIT,D.NEAREST):Xt?D.copyTexSubImage3D(ht,ie,Ye,tt,pt+Lt,Ne,ze,_e,Te):D.copyTexSubImage2D(ht,ie,Ye,tt,Ne,ze,_e,Te);Me.bindFramebuffer(D.READ_FRAMEBUFFER,null),Me.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Xt?w.isDataTexture||w.isData3DTexture?D.texSubImage3D(ht,ie,Ye,tt,pt,_e,Te,be,st,Ue,lt.data):B.isCompressedArrayTexture?D.compressedTexSubImage3D(ht,ie,Ye,tt,pt,_e,Te,be,st,lt.data):D.texSubImage3D(ht,ie,Ye,tt,pt,_e,Te,be,st,Ue,lt):w.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ie,Ye,tt,_e,Te,st,Ue,lt.data):w.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ie,Ye,tt,lt.width,lt.height,st,lt.data):D.texSubImage2D(D.TEXTURE_2D,ie,Ye,tt,_e,Te,st,Ue,lt);D.pixelStorei(D.UNPACK_ROW_LENGTH,qe),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ot),D.pixelStorei(D.UNPACK_SKIP_PIXELS,mi),D.pixelStorei(D.UNPACK_SKIP_ROWS,zt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ki),ie===0&&B.generateMipmaps&&D.generateMipmap(ht),Me.unbindTexture()},this.initRenderTarget=function(w){ve.get(w).__webglFramebuffer===void 0&&ye.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?ye.setTextureCube(w,0):w.isData3DTexture?ye.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?ye.setTexture2DArray(w,0):ye.setTexture2D(w,0),Me.unbindTexture()},this.resetState=function(){A=0,T=0,R=null,Me.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=$e._getDrawingBufferColorSpace(e),t.unpackColorSpace=$e._getUnpackColorSpace()}}const C_={version:"4.0.0",fecha:"2026-12-22",uso:"Maqueta visual del levantamiento conversacional. Sin verificación en sitio.",unidad:"m",niveles:1,origen:[0,0,0],referencia:"Esquina frontal izquierda del terreno a ras del suelo. Vista desde la calle.",ejes:{X:"derecha, calle ascendente",Y:"arriba",Z:"fondo"},marco:{estimado:!0,nombre:"local de la casa",origen:"Esquina frontal izquierda del porche principal al nivel de piso terminado",traslacion_a_global:[1.9,1.15,2],regla:"Sumar la traslación una sola vez a cada posición local. En XZ sumar [1.90,2.00]. No trasladar tamaños, alturas relativas ni vectores. Toda la geometría, terreno y cámaras se expresan en local salvo indicación global. Para escena dextrógira con Y arriba invertir Z global y ajustar el orden de caras."},dimensiones_totales:{estimado:!0,frente_referencia_confirmado:12.35,cuerpo_con_porche_sin_extension_xz:[12.35,9.6],envolvente_con_extension_xz:[13.9,9.6],altura_sobre_porche:3.6,terreno_visual_xz:[17.75,19],area_nominal_sin_extension_m2:100.62,area_extension_m2:10.695,terreno_real_xz:null,area_con_extension_m2:111.315},plano:{archivo:"image.webp",frente:12.35,tramos:[3.7,8.6],profundidades:[6.9,2.7],cota_en_revision:8.1},ajustes:{estimado:!0,cierre:"3.70 + 8.60 = 12.30. Se asignan 0.05 al segundo tramo para cerrar en 12.35. Fondo provisional 6.90 + 2.70 = 9.60. Retiro 9.60 − 8.10 = 1.50.",ambiguedad:"La cota de frente incluye rejas y parte del muro blanco. El croquis no ubica la extensión respecto a sus extremos. Se preservan los ejes aprobados y se añade el corredor hacia X negativo. El tramo visible de referencia de 12.35 va de X local −1.55 a 10.80. El ancho físico total del lote queda desconocido. La envolvente visual incluye franjas laterales estimadas."},convenciones:["estimado se hereda por todos los valores descendientes salvo hechos explícitos confirmados. Todas las cotas de modelado son hipótesis salvo medidas documentadas. Precisión de escritura 0.001 m.","Límites nominales XZ. Muros interiores centrados y exteriores desde cara exterior hacia el vector interior XZ. Unir esquinas, recortar cruces y sustraer vanos una vez. Pisos bajo muros, sin caras internas coincidentes.","Cajas por dos esquinas XYZ mínimas y máximas. Alturas Y absolutas locales salvo antepechos y alturas relativas. Cubiertas por vértices XYZ de la cara inferior. Interpolar linealmente.","Fotografías identificadas en orden de recepción, las tres primeras separadas. No se incrustan archivos. HEX sRGB y parámetros PBR normalizados.","En iluminación, lista vacía significa ausencia de luminaria documentada. No equivale a ausencia de luz natural. Valores null indican información pendiente."],confirmado:["Una planta. Porche y sala al mismo nivel. Se sube un escalón hacia el pasillo. Desde cocina el principal queda a la izquierda.","Porche extendido hasta patio. Circulación exterior por ambos lados. Ventanas principales hacia patio frontal.","Pisos lisos de cemento, pintados rojos en porche y sala. Gris sin pintar en cuartos, cocina y pasillo. Misma pintura verde dentro y fuera. Paneles de anime.","Zinc verde y zinc gris de cocina. Composición de láminas antiguas claras desconocida. Mesón reforzado con cabillas. Conducto de campana antigua.","Puertas interiores de madera. Puerta posterior metálica desmontada. Mamón y cactus. Garaje y construcciones independientes excluidos."],fuentes:{"F01-A":"Fachada central","F01-B":"Frente derecho","F01-C":"Frente izquierdo","IMG-01":"Porche hacia patio frontal","IMG-02":"Portón interior","IMG-03":"Extensión","IMG-04":"Corredor a patio","IMG-05":"Sala hacia acceso","IMG-06":"Sala lateral","IMG-07":"Espacio sin uso","IMG-08":"Calle en subida","IMG-09":"Fachada posterior","IMG-10":"Árbol y patio","IMG-11":"Terraza y garaje excluido","IMG-12":"Salida cocina oblicua","IMG-13":"Salida cocina frontal","IMG-14":"Patio frontal hacia porche","IMG-15":"Lateral cocina","IMG-16":"Escalera superior","IMG-17":"Principal desde puerta","IMG-18":"Principal lateral","IMG-19":"Cocina hacia pasillo","IMG-20":"Cocina izquierda","IMG-21":"Cocina derecha","IMG-22":"Puertas enfrentadas","IMG-23":"Lavaplatos","IMG-24":"Cocina hacia patio","IMG-25":"Cocina desde patio","IMG-26":"Acceso baño","IMG-27":"Vano hacia sala","IMG-28":"Secundario","IMG-29":"Tabique residual","IMG-30":"Puerta desmontada y terraza"},criterio_terreno:"La envolvente 17.75 × 19.00 es una ventana de modelado estimada que incluye la terraza y el paso lateral. No sustituye la referencia de frente de 12.35 m."},R_={inicial:"actual",opciones:{estimado:!0,mostrar_electrodomesticos:!0,mostrar_mobiliario:!1,mostrar_objetos_temporales:!1,mostrar_vegetacion:!0,mostrar_cubiertas:!0,mostrar_cielos_rasos:!0,mostrar_cerramientos:!0,mostrar_instalaciones:!0},excluir:["garaje","construcciones independientes"],regla:"Las variantes se aplican antes de los controles de visibilidad. Mantener mesón, lavaplatos y grifería al ocultar electrodomésticos. P-07 tiene una única hoja maciza con dos posiciones alternativas.",actual:{desgaste:!0,tabique_closet:!0,hoja_P07:"apoyada en terraza",paneles:"usar huecos y desplazamientos",suelo_exterior:"mezcla irregular",tuberias:!0},restaurado:{desgaste:!1,tabique_closet:!1,remate:"Continuar cemento, pared y cielo raso en huella de ARQ-001",hoja_P07:{estimado:!0,posicion:"reinstalada cerrada",apertura:"hacia cocina"},paneles:"reponer y alinear",suelo_exterior:"MAT-059",tuberias:!0,conservar:["verde y rojo originales","mamón","cactus","rejas","pendientes","mesón abierto"],reparar:["pintura","óxido","escaleras","pañete","cubiertas","cableado superficial"],objetos_temporales:!1}},P_={estimado:!0,fotos:["F01-A","F01-B","F01-C","IMG-03","IMG-04","IMG-08","IMG-09","IMG-10","IMG-11","IMG-12","IMG-13","IMG-14","IMG-15","IMG-16","IMG-30"],dominio_visual:[[-1.9,-2],[15.85,-2],[15.85,17],[-1.9,17]],nota:"La terraza alta queda dentro del ámbito visual. Límites legales desconocidos. Los cierres no medidos se pueden ocultar.",calle:{estimado:!0,limites:[[-4,-7],[17,-7],[17,-2],[-4,-2]],perfil_xy:[[-4,-1.25],[-1.9,-1.15],[2.2,-.95],[7.05,-.65],[13.95,-.15],[17,.08]],material:"MAT-055"},terreno:{estimado:!0,instruccion:"Interpolación lineal por paño. Recortar huella de casa, escalones y pisos. Conectar borde de calle con frente. Interrumpir en desniveles. No desplazar encuentros rígidos. Recortar caja de la escalera superior en el desnivel, cerrar cantos. No cubrir tubo, paso de cocina ni el umbral del porche.",patio_frontal:[[7.05,0],[12.35,0],[12.35,1.5],[7.05,1.5]],lateral_derecho:[[12.35,0],[15.85,0],[15.85,9.6],[12.35,9.6]],patio_posterior:[[-1.9,9.6],[14.21,9.6],[14.21,17],[-1.9,17]],retorno_izquierdo:[[-1.9,6.9],[3.7,6.9],[3.7,9.6],[-1.9,9.6]],y_patio:0,terraza_alta:[[14.21,9.6],[15.85,9.6],[15.85,17],[14.21,17]],y_terraza:.85,relieve_max:.06,pesos_actual:{"MAT-042":.4,"MAT-045":.25,"MAT-047":.15,"MAT-044":.1,"MAT-056":.07,"MAT-046":.03},restaurado:"MAT-059",excepciones:"Mantener raíces, árboles, cactus, escaleras, cerramientos, tubos y pavimentos.",franja_lateral_izquierda:[[-1.9,0],[-1.55,0],[-1.55,6.9],[-1.9,6.9]],franja_frontal:[[-1.9,-2],[15.85,-2],[15.85,0],[-1.9,0]],borde_desnivel_terraza:[[14.21,9.6],[15.85,9.6]]},cerramientos:[{estimado:!0,id:"CER-001",desde:[7.05,0],hasta:[15.85,0],alto:2,espesor:.15,material_interior:"MAT-013",material_exterior:"MAT-002",base:"terreno local por tramos",tipo:"cerramiento con coronación escalonada",modulo:2.5},{estimado:!0,id:"CER-002",desde:[-1.85,0],hasta:[-1.85,17],alto:2,espesor:.15,material_interior:"MAT-013",material_exterior:null,base:"terreno local por tramos",tipo:"cerramiento con coronación escalonada",modulo:2.5},{estimado:!0,id:"CER-003",desde:[-1.85,17],hasta:[15.85,17],alto:2,espesor:.15,material_interior:"MAT-013",material_exterior:null,base:"terreno local por tramos",tipo:"cerramiento con coronación escalonada",modulo:2.5},{estimado:!0,id:"CER-004",desde:[14.21,9.6],hasta:[14.21,12.3],alto:.85,espesor:.2,material_interior:"MAT-054",material_exterior:null,base:"Y=0",tipo:"contención",modulo:2.5},{estimado:!0,id:"CER-005",desde:[14.21,13.5],hasta:[14.21,17],alto:.85,espesor:.2,material_interior:"MAT-054",material_exterior:null,base:"Y=0",tipo:"contención",modulo:2.5},{estimado:!0,id:"CER-006",desde:[15.85,0],hasta:[15.85,17],alto:2,espesor:.15,material_interior:"MAT-013",material_exterior:null,base:"terreno local por tramos",tipo:"cerramiento con coronación escalonada",modulo:2.5},{estimado:!0,id:"CER-007",desde:[14.21,9.6],hasta:[15.85,9.6],espesor:.2,alto:.85,base:"Y=0",tipo:"retorno provisional de contención",material_interior:"MAT-054"},{estimado:!0,id:"CER-008",desde:[-1.85,0],hasta:[-1.55,0],espesor:.15,alto:2,base:"terreno local",tipo:"cierre frontal lateral",material_interior:"MAT-013"}],escaleras:[{estimado:!0,id:"ESC-EXT-001",origen_centro_primer_frente_xyz:[2.2,-.8,-1.5],direccion_xz:[0,1],contrahuellas:5,altura:.16,huella:.3,ancho:3.9,y_llegada:0,materiales:["MAT-005","MAT-006","MAT-008"],fotos:["F01-A","F01-B","F01-C"],regla:"Primera contrahuella en origen. Última a (n−1) huellas, seguida por descanso."},{estimado:!0,id:"ESC-IZQ",origen_centro_primer_frente_xyz:[-.65,-1.04,-1.5],direccion_xz:[0,1],contrahuellas:2,altura:.16,huella:.3,ancho:1.8,y_llegada:-.72,materiales:["MAT-005","MAT-006","MAT-008"],fotos:["F01-A","F01-B","F01-C"],regla:"Primera contrahuella en origen. Última a (n−1) huellas, seguida por descanso."},{estimado:!0,id:"ESC-DER",origen_centro_primer_frente_xyz:[5.6,-.64,-1.2],direccion_xz:[0,1],contrahuellas:2,altura:.16,huella:.3,ancho:2.9,y_llegada:-.32,materiales:["MAT-005","MAT-006","MAT-008"],fotos:["F01-A","F01-B","F01-C"],regla:"Primera contrahuella en origen. Última a (n−1) huellas, seguida por descanso."},{estimado:!0,id:"ESC-EXT-002",origen_centro_primer_frente_xyz:[13.05,0,12.9],direccion_xz:[1,0],contrahuellas:5,altura:.17,huella:.29,ancho:1.2,y_llegada:.85,materiales:["MAT-009"],fotos:["IMG-11","IMG-16","IMG-30"],regla:"Primera contrahuella en origen. Última a (n−1) huellas, seguida por descanso."}],plataformas:{estimado:!0,material:"MAT-005",cajas:[[[-1.55,-.87,-.9],[.25,-.72,0]],[[4.15,-.47,-.6],[7.05,-.32,0]],[[.25,-.95,-2],[4.15,-.8,-1.5]],[[.25,-.15,-.3],[4.15,0,0]]],basamento_izquierdo:{estimado:!0,material:"MAT-007",caja:[[-1.55,-.72,-.1],[.25,0,0]]},nota:"Frente central unido al descanso del porche. Laterales bajos junto al basamento. Ajustar terreno en los encuentros con calle."},vegetacion:[{estimado:!0,id:"VEG-001",nombre:"Mamón (Melicoccus bijugatus)",anclaje_xz:[5.2,13.5],base:"terreno",altura:9,diametro:8,materiales:["MAT-048","MAT-049","MAT-050","MAT-051"],detalle:"Tronco irregular de 0.55, ramificar desde 2.20 m, copa asimétrica densa",estados:["actual","restaurado"]},{estimado:!0,id:"VEG-002",nombre:"Cactus, especie sin identificar",anclaje_xz:[4.9,10.18],base:"terreno",altura:2.4,diametro:.65,materiales:["MAT-050","MAT-051"],detalle:"Conservar contorno aproximado",estados:["actual","restaurado"]},{estimado:!0,id:"VEG-003",nombre:"Arbusto frontal",anclaje_xz:[7.85,-.36],base:"terreno",altura:.8,diametro:.85,materiales:["MAT-050","MAT-051"],detalle:"Conservar contorno aproximado",estados:["actual","restaurado"]},{estimado:!0,id:"VEG-004",nombre:"Vegetación sobre contención",anclaje_xz:[14.35,11.4],base:"terreno",altura:.45,diametro:1,materiales:["MAT-050","MAT-051"],detalle:"Conservar contorno aproximado",estados:["actual","restaurado"]},{estimado:!0,id:"VEG-005",nombre:"Maleza frontal",anclaje_xz:[9.4,.75],base:"terreno",altura:.25,diametro:1.5,materiales:["MAT-050","MAT-051"],detalle:"Conservar contorno aproximado",estados:["actual"]},{estimado:!0,id:"VEG-006",nombre:"Vegetación lateral",anclaje_xz:[13.66,5.4],base:"terreno",altura:.5,diametro:.9,materiales:["MAT-050","MAT-051"],detalle:"Conservar contorno aproximado",estados:["actual","restaurado"]},{estimado:!0,id:"VEG-007",nombre:"Tocón",anclaje_xz:[8.15,14.7],base:"terreno",altura:.6,diametro:.52,materiales:["MAT-048"],detalle:"Conservar contorno aproximado",estados:["actual","restaurado"]}],instalaciones:[{estimado:!0,id:"HID-001",nombre:"Tubo posterior",diametro:.05,recorrido_xyz:[[4,.04,9.96],[12.68,.04,9.96]],material:"MAT-038",funcion:null},{estimado:!0,id:"HID-002",nombre:"Tubo lateral",diametro:.05,recorrido_xyz:[[12.68,.04,9.96],[12.68,.04,1.8]],material:"MAT-038",funcion:null},{estimado:!0,id:"HID-003",nombre:"Manguera",diametro:.02,recorrido_xyz:[[5,.03,10.1],[9.7,.03,10.16],[12.73,.03,10.05],[12.8,.03,4]],material:"MAT-057",funcion:null},{estimado:!0,id:"HID-004",nombre:"Codo",diametro:.05,recorrido_xyz:[[12.63,.04,9.96],[12.68,.04,9.96],[12.68,.04,9.91]],material:"MAT-038",funcion:null},{estimado:!0,id:"HID-005",nombre:"Salida de muro",diametro:.02,recorrido_xyz:[[12.35,.44,6.3],[12.49,.44,6.3]],material:"MAT-038",funcion:null}],contexto_opcional:{estimado:!0,tendido_aereo:"Hilos paralelos a la calle, sin reproducción de edificios vecinos",temporales:["andamio","carretilla","cubetas","herramientas","colchón","perfiles y residuos"]}},I_=JSON.parse('[{"id":"N-01","muros":[{"estimado":true,"id":"MEX-01","desde":[0,1.5],"hasta":[0,6.9],"y_base":0,"y_coronacion_extremos":[3.6,3.6],"espesor":0.15,"material":"MAT-002","normal_interior":[1,0],"material_interior":"MAT-018"},{"estimado":true,"id":"MEX-02","desde":[0,6.9],"hasta":[3.7,6.9],"y_base":0,"y_coronacion_extremos":[3.6,3.3],"espesor":0.15,"material":"MAT-002","normal_interior":[0,-1],"material_interior":"MAT-001"},{"estimado":true,"id":"MEX-03","desde":[3.7,6.9],"hasta":[3.7,9.6],"y_base":0,"y_coronacion_extremos":[3.3,3.3],"espesor":0.15,"material":"MAT-053","normal_interior":[1,0],"material_interior":"MAT-018"},{"estimado":true,"id":"MEX-04","desde":[3.7,9.6],"hasta":[6,9.6],"y_base":0,"y_coronacion_extremos":[3.3,3],"espesor":0.15,"material":"MAT-053","normal_interior":[0,-1],"material_interior":"MAT-018"},{"estimado":true,"id":"MEX-05","desde":[6,9.6],"hasta":[9.3,9.6],"y_base":0,"y_coronacion_extremos":[3,3],"espesor":0.15,"material":"MAT-053","normal_interior":[0,-1],"material_interior":"MAT-018"},{"estimado":true,"id":"MEX-06","desde":[9.3,9.6],"hasta":[12.35,9.6],"y_base":0,"y_coronacion_extremos":[3,2.5],"espesor":0.15,"material":"MAT-027","normal_interior":[0,-1],"material_interior":"MAT-018"},{"estimado":true,"id":"MEX-07","desde":[12.35,9.6],"hasta":[12.35,1.5],"y_base":0,"y_coronacion_extremos":[2.5,2.5],"espesor":0.15,"material":"MAT-027","normal_interior":[-1,0],"material_interior":"MAT-018","tramos_acabado_exterior_z":[[1.5,4.85,"MAT-013"],[4.85,9.6,"MAT-027"]]},{"estimado":true,"id":"MEX-08","desde":[12.35,1.5],"hasta":[9.3,1.5],"y_base":0,"y_coronacion_extremos":[2.5,3],"espesor":0.15,"material":"MAT-027","normal_interior":[0,1],"material_interior":"MAT-018"},{"estimado":true,"id":"MEX-09","desde":[9.3,1.5],"hasta":[6,1.5],"y_base":0,"y_coronacion_extremos":[3,3.3],"espesor":0.15,"material":"MAT-002","normal_interior":[0,1],"material_interior":"MAT-018"},{"estimado":true,"id":"MEX-10","desde":[6,1.5],"hasta":[3.7,1.5],"y_base":0,"y_coronacion_extremos":[3.3,3.6],"espesor":0.15,"material":"MAT-002","normal_interior":[0,1],"material_interior":"MAT-018"},{"estimado":true,"id":"MEX-11","desde":[3.7,1.5],"hasta":[0,1.5],"y_base":0,"y_coronacion_extremos":[3.6,3.6],"espesor":0.15,"material":"MAT-002","normal_interior":[0,1],"material_interior":"MAT-018"},{"estimado":true,"id":"MIN-01","desde":[3.7,1.5],"hasta":[3.7,6.9],"y_base":0,"y_coronacion_extremos":[3.6,3.6],"espesor":0.12,"material":"MAT-018","normal_interior":null},{"estimado":true,"id":"MIN-02","desde":[6,1.5],"hasta":[6,5.78],"y_base":0,"y_coronacion_extremos":[3.3,3.3],"espesor":0.12,"material":"MAT-018","normal_interior":null},{"estimado":true,"id":"MIN-03","desde":[3.7,6.9],"hasta":[6,6.9],"y_base":0,"y_coronacion_extremos":[3.6,3.3],"espesor":0.12,"material":"MAT-018","normal_interior":null},{"estimado":true,"id":"MIN-04","desde":[6,6.9],"hasta":[6,9.6],"y_base":0,"y_coronacion_extremos":[3,3],"espesor":0.12,"material":"MAT-018","normal_interior":null},{"estimado":true,"id":"MIN-05","desde":[6,5.78],"hasta":[9.3,5.78],"y_base":0,"y_coronacion_extremos":[3.3,3],"espesor":0.12,"material":"MAT-018","normal_interior":null},{"estimado":true,"id":"MIN-06","desde":[6,6.9],"hasta":[9.3,6.9],"y_base":0,"y_coronacion_extremos":[3.3,3],"espesor":0.12,"material":"MAT-018","normal_interior":null,"nota":"Cerrar la diferencia de altura sobre el lado del baño con un remate junto a la cubierta verde, desde X=6."},{"estimado":true,"id":"MIN-07","desde":[9.3,1.5],"hasta":[9.3,9.6],"y_base":0,"y_coronacion_extremos":[2.9,2.9],"espesor":0.12,"material":"MAT-018","normal_interior":null,"nota":"Abertura superior de luz estimada entre dintel longitudinal y zinc, IMG-20."},{"estimado":true,"id":"MIN-08","desde":[6,5.78],"hasta":[6,6.9],"y_base":0,"y_coronacion_extremos":[3.3,3.3],"espesor":0.12,"material":"MAT-018","normal_interior":null},{"estimado":true,"id":"POR-D","desde":[7.05,0],"hasta":[7.05,1.5],"y_base":0,"y_coronacion_extremos":[2.5,2.5],"espesor":0.1,"material":"MAT-002","normal_interior":null},{"estimado":true,"id":"REJ-C","desde":[0.25,0],"hasta":[4.15,0],"y_base":0,"y_coronacion_extremos":[2.15,2.15],"espesor":0.04,"material":"MAT-003","normal_interior":null,"tipo":"reja fija con portón","patrones":["ORN-001","ORN-002"]}],"aberturas":[{"estimado":true,"id":"P-01","muro":"MEX-11","desde_inicio":1.2,"segmento_xz":[[2.5,1.5],[1.6,1.5]],"ancho":0.9,"alto":2.1,"y_piso_referencia":0,"antepecho":0,"y_inferior":0,"tipo":"abatible hacia sala","material":"MAT-024","fotos":["IMG-05","IMG-01"],"diagonales":true,"zonas":["HAB-01","HAB-02"]},{"estimado":true,"id":"P-02","muro":"MIN-01","desde_inicio":4.4,"segmento_xz":[[3.7,5.9],[3.7,6.8]],"ancho":0.9,"alto":2.1,"y_piso_referencia":0,"antepecho":0,"y_inferior":0,"tipo":"marco sin hoja","material":"MAT-018","fotos":["IMG-27"],"zonas":["HAB-02","HAB-03"]},{"estimado":true,"id":"P-03","muro":"MIN-03","desde_inicio":0.6,"segmento_xz":[[4.3,6.9],[5,6.9]],"ancho":0.7,"alto":2.05,"y_piso_referencia":0.15,"antepecho":0,"y_inferior":0.15,"tipo":"abatible, umbral sobre espacio sin uso","material":"MAT-023","fotos":["IMG-26"],"pomo":"MAT-025","zonas":["HAB-03","HAB-05"]},{"estimado":true,"id":"P-04","muro":"MIN-05","desde_inicio":0.35,"segmento_xz":[[6.35,5.78],[7.15,5.78]],"ancho":0.8,"alto":2.1,"y_piso_referencia":0.15,"antepecho":0,"y_inferior":0.15,"tipo":"abatible hacia cuarto","material":"MAT-029","fotos":["IMG-22","IMG-17"],"marco":"MAT-028","pomo":"MAT-025","zonas":["HAB-04","HAB-07"]},{"estimado":true,"id":"P-05","muro":"MIN-06","desde_inicio":0.35,"segmento_xz":[[6.35,6.9],[7.15,6.9]],"ancho":0.8,"alto":2.1,"y_piso_referencia":0.15,"antepecho":0,"y_inferior":0.15,"tipo":"abatible hacia cuarto","material":"MAT-029","fotos":["IMG-22","IMG-29"],"marco":"MAT-028","pomo":"MAT-025","zonas":["HAB-06","HAB-07"]},{"estimado":true,"id":"P-06","muro":"MIN-07","desde_inicio":4.365,"segmento_xz":[[9.3,5.865],[9.3,6.815]],"ancho":0.95,"alto":2.15,"y_piso_referencia":0.15,"antepecho":0,"y_inferior":0.15,"tipo":"vano libre","material":"MAT-018","fotos":["IMG-19","IMG-21"],"zonas":["HAB-07","HAB-08"]},{"estimado":true,"id":"P-07","muro":"MEX-06","desde_inicio":0.35,"segmento_xz":[[9.65,9.6],[10.55,9.6]],"ancho":0.9,"alto":2.1,"y_piso_referencia":0.15,"antepecho":0,"y_inferior":0.15,"tipo":"reja exterior abatible y hoja metálica independiente","material":"MAT-041","fotos":["IMG-09","IMG-12","IMG-24","IMG-30"],"reja":"MAT-003","hoja":"MAT-058","actual":{"estimado":true,"centro_xyz":[14,1.04,11.6],"normal_xz":[-1,0],"inclinacion_grados":10},"restaurado":{"estimado":true,"reinstalada":true,"material":"MAT-024"},"zonas":["HAB-08"]},{"estimado":true,"id":"P-08","muro":"MIN-08","desde_inicio":0.06,"segmento_xz":[[6,5.84],[6,6.84]],"ancho":1,"alto":2.15,"y_piso_referencia":0.15,"antepecho":0,"y_inferior":0.15,"tipo":"vano sobre escalón ESC-01","material":"MAT-018","fotos":["IMG-22","IMG-27"],"zonas":["HAB-03","HAB-07"]},{"estimado":true,"id":"P-09","muro":"POR-D","desde_inicio":0.38,"segmento_xz":[[7.05,0.38],[7.05,1.23]],"ancho":0.85,"alto":2.1,"y_piso_referencia":0,"antepecho":0,"y_inferior":0,"tipo":"paso al patio frontal","material":"MAT-002","fotos":["IMG-01","IMG-14"],"zonas":["HAB-01"]},{"estimado":true,"id":"P-10","muro":"REJ-C","desde_inicio":1.425,"segmento_xz":[[1.675,0],[2.725,0]],"ancho":1.05,"alto":2.15,"y_piso_referencia":0,"antepecho":0,"y_inferior":0,"tipo":"portón hacia dentro","material":"MAT-003","fotos":["F01-A","F01-B","F01-C","IMG-02"],"angulo_max_grados":90,"zonas":["HAB-01"]},{"estimado":true,"id":"V-01","muro":"MEX-01","desde_inicio":1.95,"segmento_xz":[[0,3.45],[0,4.95]],"ancho":1.5,"alto":1,"y_piso_referencia":0,"antepecho":0.9,"y_inferior":0.9,"tipo":"solo reja","material":"MAT-003","fotos":["IMG-05","IMG-06"],"vidrio":false,"protector":true,"detalle":{},"zonas":["HAB-02"]},{"estimado":true,"id":"V-02","muro":"MEX-10","desde_inicio":0.75,"segmento_xz":[[5.25,1.5],[4.45,1.5]],"ancho":0.8,"alto":1,"y_piso_referencia":0,"antepecho":1,"y_inferior":1,"tipo":"solo reja","material":"MAT-003","fotos":["IMG-01","IMG-07"],"vidrio":false,"protector":true,"detalle":{},"zonas":["HAB-01","HAB-03"]},{"estimado":true,"id":"V-03","muro":"MEX-09","desde_inicio":0.5,"segmento_xz":[[8.8,1.5],[8.4,1.5]],"ancho":0.4,"alto":0.4,"y_piso_referencia":0.15,"antepecho":1.6,"y_inferior":1.75,"tipo":"solo protector","material":"MAT-003","fotos":["IMG-17"],"vidrio":false,"protector":true,"detalle":{},"zonas":["HAB-04"]},{"estimado":true,"id":"V-04","muro":"MEX-09","desde_inicio":1.3,"segmento_xz":[[8,1.5],[7.1,1.5]],"ancho":0.9,"alto":1,"y_piso_referencia":0.15,"antepecho":1,"y_inferior":1.15,"tipo":"solo protector","material":"MAT-003","fotos":["IMG-17"],"vidrio":false,"protector":true,"detalle":{},"zonas":["HAB-04"]},{"estimado":true,"id":"V-05","muro":"MEX-04","desde_inicio":0.9,"segmento_xz":[[4.6,9.6],[5.1,9.6]],"ancho":0.5,"alto":0.4,"y_piso_referencia":0.15,"antepecho":1.7,"y_inferior":1.85,"tipo":"ventana alta probable","material":"MAT-003","fotos":["IMG-09"],"vidrio":null,"protector":true,"detalle":{},"zonas":["HAB-05"]},{"estimado":true,"id":"V-06","muro":"MEX-05","desde_inicio":1.15,"segmento_xz":[[7.15,9.6],[8.15,9.6]],"ancho":1,"alto":1,"y_piso_referencia":0.15,"antepecho":0.95,"y_inferior":1.1,"tipo":"panorámica y protector","material":"MAT-003","fotos":["IMG-09","IMG-28","IMG-29"],"vidrio":true,"protector":true,"detalle":{"patron":"ORN-004","vidrio":"MAT-030","marco_estimado":"MAT-031","mecanismo":null},"zonas":["HAB-06"]},{"estimado":true,"id":"V-07","muro":"MEX-07","desde_inicio":5.7,"segmento_xz":[[12.35,3.9],[12.35,3.3]],"ancho":0.6,"alto":0.55,"y_piso_referencia":0.15,"antepecho":1.15,"y_inferior":1.3,"tipo":"hoja hacia afuera","material":"MAT-003","fotos":["IMG-15","IMG-23"],"vidrio":null,"protector":true,"detalle":{"conjunto":"cocina","marco":"MAT-031"},"zonas":["HAB-08"]},{"estimado":true,"id":"V-08","muro":"MEX-07","desde_inicio":6.3,"segmento_xz":[[12.35,3.3],[12.35,2.7]],"ancho":0.6,"alto":0.55,"y_piso_referencia":0.15,"antepecho":1.15,"y_inferior":1.3,"tipo":"hoja hacia afuera","material":"MAT-003","fotos":["IMG-15","IMG-23"],"vidrio":null,"protector":true,"detalle":{"conjunto":"cocina","marco":"MAT-031"},"zonas":["HAB-08"]}],"pisos":[{"estimado":true,"id":"PIS-01","limites":[[0,0],[7.05,0],[7.05,1.5],[0,1.5]],"y":0,"espesor":0.1,"material":"MAT-004"},{"estimado":true,"id":"PIS-02","limites":[[0,1.5],[3.7,1.5],[3.7,6.9],[0,6.9]],"y":0,"espesor":0.1,"material":"MAT-004"},{"estimado":true,"id":"PIS-03","limites":[[3.7,1.5],[6,1.5],[6,6.9],[3.7,6.9]],"y":0,"espesor":0.1,"material":"MAT-022"},{"estimado":true,"id":"PIS-04","limites":[[6,1.5],[9.3,1.5],[9.3,5.78],[6,5.78]],"y":0.15,"espesor":0.1,"material":"MAT-022"},{"estimado":true,"id":"PIS-05","limites":[[3.7,6.9],[6,6.9],[6,9.6],[3.7,9.6]],"y":0.15,"espesor":0.1,"material":"MAT-022"},{"estimado":true,"id":"PIS-06","limites":[[6,6.9],[9.3,6.9],[9.3,9.6],[6,9.6]],"y":0.15,"espesor":0.1,"material":"MAT-022"},{"estimado":true,"id":"PIS-07","limites":[[6,5.78],[9.3,5.78],[9.3,6.9],[6,6.9]],"y":0.15,"espesor":0.1,"material":"MAT-022"},{"estimado":true,"id":"PIS-08","limites":[[9.3,1.5],[12.35,1.5],[12.35,9.6],[9.3,9.6]],"y":0.15,"espesor":0.1,"material":"MAT-022"},{"estimado":true,"id":"PIS-09","nombre":"Extensión cubierta hasta patio","limites":[[-1.55,0],[0,0],[0,6.9],[-1.55,6.9]],"y":0,"espesor":0.12,"material":"MAT-004"}],"techos":[{"estimado":true,"id":"CUB-001","vertices":[[0,2.67,-0.2],[7.1,2.67,-0.2],[7.1,2.67,1.5],[0,2.67,1.5]],"material":"MAT-002","zonas":["HAB-01"],"fotos":["F01-A","F01-B","F01-C"],"espesor":0.12,"nota":"Volumen de referencia, sistema superior desconocido"},{"estimado":true,"id":"CUB-002","vertices":[[-1.69,2.27,-0.15],[0,2.57,-0.15],[0,2.57,7.05],[-1.69,2.27,7.05]],"material":"MAT-011","zonas":["PIS-09"],"fotos":["IMG-03","IMG-04"],"paso":0.15,"onda_pico_valle":0.035,"espesor":0.006},{"estimado":true,"id":"CUB-003","vertices":[[3.7,3.6,1.5],[6,3.3,1.5],[6,3.3,6.9],[3.7,3.6,6.9]],"material":"MAT-017","zonas":["HAB-03"],"fotos":["IMG-07","IMG-26","IMG-27"],"paso":0.076,"onda_pico_valle":0.018,"espesor":0.0005},{"estimado":true,"id":"CUB-004","vertices":[[9.3,3,1.35],[12.5,2.475,1.35],[12.5,2.475,9.75],[9.3,3,9.75]],"material":"MAT-032","zonas":["HAB-08"],"fotos":["IMG-20","IMG-21","IMG-23","IMG-24","IMG-25"],"entrada_luz":"Separación provisional de 0.10 sobre MIN-07, cerramiento desconocido","paso":0.076,"onda_pico_valle":0.018,"espesor":0.0005},{"estimado":true,"id":"CUB-005","vertices":[[0,3.6,1.5],[3.7,3.6,1.5],[3.7,3.6,7],[0,3.6,7]],"material":"MAT-017","zonas":["HAB-02"],"fotos":["IMG-05","IMG-06"],"nota":"Cubierta oculta, plano auxiliar","paso":0.076,"onda_pico_valle":0.018,"espesor":0.0005},{"estimado":true,"id":"CUB-006","vertices":[[6,3.3,1.35],[9.3,3,1.35],[9.3,3,9.75],[6,3.3,9.75]],"material":"MAT-017","zonas":["HAB-04","HAB-07","HAB-06"],"fotos":["IMG-17","IMG-22","IMG-28"],"nota":"Continuidad sobre secundario estimada","paso":0.076,"onda_pico_valle":0.018,"espesor":0.0005},{"estimado":true,"id":"CUB-007","vertices":[[3.7,3.3,6.9],[6,3,6.9],[6,3,9.75],[3.7,3.3,9.75]],"material":"MAT-017","zonas":["HAB-05"],"fotos":["IMG-09"],"nota":"Forma y material de baño estimados","paso":0.076,"onda_pico_valle":0.018,"espesor":0.0005}],"cielos_rasos":[{"estimado":true,"id":"CR-01","zona":"HAB-01","y":2.5,"material":"MAT-010","modulo_xz":[0.25,1.5],"espesor":0.015,"perfil":null,"ancho_perfil":0.024,"indice":"Desde mínimos X,Z comenzando en cero. Recortar módulos de borde a caras interiores.","huecos_actuales":[],"inclinado_actual":null},{"estimado":true,"id":"CR-02","zona":"HAB-02","y":2.6,"material":"MAT-020","modulo_xz":[0.6,1.2],"espesor":0.015,"perfil":"MAT-021","ancho_perfil":0.024,"indice":"Desde mínimos X,Z comenzando en cero. Recortar módulos de borde a caras interiores.","huecos_actuales":[[0,0],[1,0],[0,1]],"inclinado_actual":null},{"estimado":true,"id":"CR-04","zona":"HAB-04","y":2.75,"material":"MAT-020","modulo_xz":[0.6,1.2],"espesor":0.015,"perfil":"MAT-021","ancho_perfil":0.024,"indice":"Desde mínimos X,Z comenzando en cero. Recortar módulos de borde a caras interiores.","huecos_actuales":[[0,1],[4,0],[4,1],[5,1]],"inclinado_actual":[4,2]},{"estimado":true,"id":"CR-06","zona":"HAB-06","y":2.75,"material":"MAT-020","modulo_xz":[0.6,1.2],"espesor":0.015,"perfil":"MAT-021","ancho_perfil":0.024,"indice":"Desde mínimos X,Z comenzando en cero. Recortar módulos de borde a caras interiores.","huecos_actuales":[],"inclinado_actual":null}],"elementos_estructurales":[{"estimado":true,"id":"COL-001","eje_xyz":[[0.125,0,0.125],[0.125,2.5,0.125]],"seccion":[0.25,0.25],"material":"MAT-001"},{"estimado":true,"id":"COL-002","eje_xyz":[[4.3,0,0.125],[4.3,2.5,0.125]],"seccion":[0.3,0.25],"material":"MAT-001"},{"estimado":true,"id":"COL-003","eje_xyz":[[6.925,0,0.125],[6.925,2.5,0.125]],"seccion":[0.25,0.25],"material":"MAT-001"},{"estimado":true,"id":"VIG-001","eje_xyz":[[0,2.36,0.125],[7.05,2.36,0.125]],"seccion":[0.25,0.28],"material":"MAT-001"},{"estimado":true,"id":"VIG-002","eje_xyz":[[0.125,2.375,0.25],[0.125,2.375,1.5]],"seccion":[0.2,0.25],"material":"MAT-001"},{"estimado":true,"id":"VIG-003","eje_xyz":[[4.3,2.375,0.25],[4.3,2.375,1.5]],"seccion":[0.2,0.25],"material":"MAT-001"},{"estimado":true,"id":"POSTE-1","eje_xyz":[[-1.5,0,0.05],[-1.5,2.3,0.05]],"seccion":[0.065,0.065],"material":"MAT-012"},{"estimado":true,"id":"POSTE-2","eje_xyz":[[-1.5,0,2.3],[-1.5,2.3,2.3]],"seccion":[0.065,0.065],"material":"MAT-012"},{"estimado":true,"id":"POSTE-3","eje_xyz":[[-1.5,0,4.6],[-1.5,2.3,4.6]],"seccion":[0.065,0.065],"material":"MAT-012"},{"estimado":true,"id":"POSTE-4","eje_xyz":[[-1.5,0,6.85],[-1.5,2.3,6.85]],"seccion":[0.065,0.065],"material":"MAT-012"},{"estimado":true,"id":"PERFIL-1","eje_xyz":[[9.55,2.919,1.5],[9.55,2.919,9.6]],"seccion":[0.05,0.08],"material":"MAT-033"},{"estimado":true,"id":"PERFIL-2","eje_xyz":[[10.85,2.706,1.5],[10.85,2.706,9.6]],"seccion":[0.05,0.08],"material":"MAT-033"},{"estimado":true,"id":"PERFIL-3","eje_xyz":[[12.15,2.492,1.5],[12.15,2.492,9.6]],"seccion":[0.05,0.08],"material":"MAT-033"},{"estimado":true,"id":"ARQ-001","eje_xyz":[[6.06,0.15,8.12],[6.61,0.15,8.12]],"seccion":[0.12,2.6],"material":"MAT-018","nota":"Tabique residual de clóset. Eje de base, extruir hacia arriba, sin puertas ni estantes.","solo":"actual","fotos":["IMG-29"]},{"estimado":true,"id":"ESC-01","frente_xz":[[6,5.84],[6,6.84]],"desde_y":0,"hasta_y":0.15,"sentido":"+X","material":"MAT-022","regla":"Remate de piso elevado en P-08. Sin peldaño adicional."},{"estimado":true,"id":"REM-01","eje_xyz":[[6,3,6.96],[6,3,9.6]],"seccion":[0.12,0.3],"material":"MAT-018","nota":"Eje inferior. Cerrar hasta CUB-006 en el encuentro de faldones."},{"estimado":true,"id":"REM-02","vertices":[[3.7,3.3,6.9],[6,3,6.9],[6,3.3,6.9],[3.7,3.6,6.9]],"material":"MAT-018","nota":"Pañete sobre el desnivel de cubiertas. Parte de MIN-03, no duplicar caras."}],"herreria":{"estimado":true,"material":"MAT-003","marco":0.04,"barrote":0.018,"separacion_ejes":0.15,"diametro_ornamento":0.01,"patrones":[{"estimado":true,"id":"ORN-001","forma":"Volutas inferiores enfrentadas","paso":0.3,"centro_y_rel":0.35,"alto":0.18},{"estimado":true,"id":"ORN-002","forma":"Rombo con extremos enrollados","paso":1.2,"ancho":0.3,"alto":0.65,"centro_y_rel":1.1},{"estimado":true,"id":"ORN-003","forma":"Remate trapezoidal bajo cubierta lateral, barrotes ajustados a pendiente"},{"estimado":true,"id":"ORN-004","forma":"Cuatro cuadrantes con radios diagonales convergentes en cada centro","reticula":[2,2],"diametro":0.01}],"paños":[{"estimado":true,"id":"frontal derecho","desde":[4.45,0],"hasta":[6.8,0],"alturas":[2.15,2.15],"ornamentos":[1,2]},{"estimado":true,"id":"extensión","desde":[-1.55,0],"hasta":[0,0],"alturas":[2.22,2.48],"ornamentos":[1,3]},{"estimado":true,"id":"lateral","desde":[-1.55,0],"hasta":[-1.55,2.3],"alturas":[2.22,2.22],"ornamentos":[]}],"nota":"Frontal central en REJ-C. Marco compartido en V-07 y V-08."},"cocina":{"estimado":true,"fotos":["IMG-15","IMG-20","IMG-21","IMG-23","IMG-24","IMG-25"],"meson":{"estimado":true,"id":"MOB-001","material":"MAT-034","armado":"Cabillas interiores ocultas, cuantía desconocida","encimera_union":[[[11.6,0.985,1.65],[12.2,1.05,5.05]],[[9.9,0.985,1.65],[11.6,1.05,2.25]]],"divisiones_z":[2.25,3.25,4.35,5.01],"divisiones_x":[9.94,10.75,11.56],"espesor":0.08,"alto":0.835,"base_y":0.15,"gabinetes":"abiertos","salpicadero":{"estimado":true,"material":"MAT-035","alto":0.65,"espesor":0.015,"criterio":"Seguir ambos muros, recortar ventanas"},"hueco_libre_xz":[[11.68,4.45],[12.12,4.45],[12.12,4.92],[11.68,4.92]]},"lavaplatos":{"estimado":true,"id":"SAN-001","centro":[11.9,1.05,3.6],"tamano_xz":[0.5,1],"cubeta_xyz":[0.4,0.18,0.45],"material":"MAT-036","recortar_encimera":true,"grifo":{"estimado":true,"material":"MAT-037","altura":0.32},"sifon":"MAT-038"},"conducto":{"estimado":true,"id":"INS-001","funcion":"Antigua campana extractora","material":"MAT-039","diametro":0.15,"recorrido":[[12.2,2.33,4.85],[11.98,2.33,4.85],[11.98,2.14,4.85]],"codo_grados":90},"nevera":{"estimado":true,"id":"MOB-002","grupo":"electrodomesticos","caja":[[9.38,0.15,2.32],[10.06,1.8,2.97]],"material":"MAT-040","puertas":2,"frente":"+X"}},"luces":[{"estimado":true,"id":"LUZ-001","posicion":[2.2,2.48,0.79],"tipo":"plafón","material":"MAT-016","normal":[0,-1,0],"diametro":0.18,"flujo_lm":900,"kelvin":6000,"encendida_inicial":true,"identificacion_dudosa":false},{"estimado":true,"id":"LUZ-002","posicion":[5.58,2.48,0.79],"tipo":"plafón","material":"MAT-016","normal":[0,-1,0],"diametro":0.18,"flujo_lm":900,"kelvin":6000,"encendida_inicial":true,"identificacion_dudosa":false},{"estimado":true,"id":"LUZ-003","posicion":[0.125,2,-0.03],"tipo":"aplique","material":"MAT-016","normal":[0,0,-1],"diametro":0.18,"flujo_lm":400,"kelvin":4000,"encendida_inicial":false,"identificacion_dudosa":true},{"estimado":true,"id":"LUZ-004","posicion":[4.3,2,-0.03],"tipo":"aplique","material":"MAT-016","normal":[0,0,-1],"diametro":0.18,"flujo_lm":400,"kelvin":4000,"encendida_inicial":false,"identificacion_dudosa":true},{"estimado":true,"id":"LUZ-005","posicion":[1.85,2.58,4.2],"tipo":"plafón","material":"MAT-016","normal":[0,-1,0],"diametro":0.18,"flujo_lm":1000,"kelvin":6000,"encendida_inicial":false,"identificacion_dudosa":false},{"estimado":true,"id":"LUZ-006","posicion":[7.65,2.73,3.64],"tipo":"plafón","material":"MAT-016","normal":[0,-1,0],"diametro":0.18,"flujo_lm":1000,"kelvin":6000,"encendida_inicial":false,"identificacion_dudosa":false},{"estimado":true,"id":"LUZ-007","posicion":[7.65,2.73,8.25],"tipo":"plafón","material":"MAT-016","normal":[0,-1,0],"diametro":0.18,"flujo_lm":900,"kelvin":6000,"encendida_inicial":false,"identificacion_dudosa":false},{"estimado":true,"id":"LUZ-008","posicion":[12.17,2.13,7.8],"tipo":"aplique","material":"MAT-016","normal":[-1,0,0],"diametro":0.18,"flujo_lm":null,"kelvin":null,"encendida_inicial":false,"identificacion_dudosa":true},{"estimado":true,"id":"LUZ-009","posicion":[12.17,2.13,3.99],"tipo":"aplique","material":"MAT-016","normal":[-1,0,0],"diametro":0.18,"flujo_lm":null,"kelvin":null,"encendida_inicial":false,"identificacion_dudosa":true},{"estimado":true,"id":"LUZ-010","posicion":[12.39,2.26,6.25],"tipo":"reflector exterior","material":"MAT-016","normal":[1,0,0],"diametro":null,"flujo_lm":1200,"kelvin":6000,"encendida_inicial":true,"identificacion_dudosa":false}],"electricidad":[{"estimado":true,"id":"ELE-001","detalle":"Cable de sala","posicion":[0.17,1.2,6.3]},{"estimado":true,"id":"ELE-002","detalle":"Punto cerca del acceso","posicion":[3.62,1.3,2]},{"estimado":true,"id":"ELE-003","detalle":"Cable sobre cielo raso","posicion":[1.4,2.7,1.8]},{"estimado":true,"id":"ELE-004","detalle":"Cable suspendido","posicion":[4.1,3,4]},{"estimado":true,"id":"ELE-005","detalle":"Cable junto a baño","posicion":[5.92,1.3,6.3]},{"estimado":true,"id":"ELE-006","detalle":"Interruptor principal","posicion":[6.27,1.35,5.71]},{"estimado":true,"id":"ELE-007","detalle":"Toma principal","posicion":[9.23,0.6,3.5]},{"estimado":true,"id":"ELE-008","detalle":"Toma cerca de ventana","posicion":[8.9,0.6,1.66]},{"estimado":true,"id":"ELE-009","detalle":"Cable superficial","posicion":[9.22,0.3,4]},{"estimado":true,"id":"ELE-010","detalle":"Punto alto secundario","posicion":[6.07,2.67,7.2]},{"estimado":true,"id":"ELE-011","detalle":"Interruptor de cocina","posicion":[9.37,1.37,5.6]},{"estimado":true,"id":"ELE-012","detalle":"Toma salpicadero","posicion":[10.8,1.43,1.67]},{"estimado":true,"id":"ELE-013","detalle":"Toma lavaplatos","posicion":[12.17,1.41,2.65]},{"estimado":true,"id":"ELE-014","detalle":"Punto nevera","posicion":[9.38,1.45,2.5]},{"estimado":true,"id":"ELE-015","detalle":"Interruptor salida","posicion":[10.8,1.32,9.44]},{"estimado":true,"id":"ELE-016","detalle":"Punto superior","posicion":[12.17,2.14,5.9]}],"material_cable":"MAT-026","luz_natural":{"estimado":true,"norte":null,"solar":"Iluminación diurna configurable, sombras de rejas, copa y aleros. Sin orientación solar medida."},"reglas_acabado":{"estimado":true,"actual":"Desgaste fotográfico por manchas localizadas, mortero y oxidación. Preservar sombras de barrotes. Sin vidrio en V-01 a V-04.","restaurado":"Resanar y repintar sin cambiar tonos. Retirar ARQ-001. Mantener rejas y tuberías. Reponer anime solo donde existe cielo raso.","ventana_desconocida":"Omitir superficies de vidrio cuando falte confirmación. No borrar los marcos ni la protección."}}]'),D_=[{estimado:!0,id:"HAB-01",nombre:"Porche",limites:[[0,0],[7.05,0],[7.05,1.5],[0,1.5]],piso:"PIS-01",y:0,camara:"CAM-016",iluminacion:["LUZ-001","LUZ-002","LUZ-003","LUZ-004"],acabados:{piso:"MAT-004",pared:"MAT-002",cielo_raso:"MAT-010"},fotos:["F01-A","F01-B","F01-C","IMG-01","IMG-02"],aberturas:["P-01","P-09","P-10","V-02"],otras_camaras:[],area_nominal_m2:10.575,muros:["MEX-09","MEX-10","MEX-11","POR-D","REJ-C"],luz_natural:"rejas y patio"},{estimado:!0,id:"HAB-02",nombre:"Sala",limites:[[0,1.5],[3.7,1.5],[3.7,6.9],[0,6.9]],piso:"PIS-02",y:0,camara:"CAM-001",iluminacion:["LUZ-005"],acabados:{piso:"MAT-004",pared:"MAT-018",cielo_raso:"MAT-020"},fotos:["IMG-05","IMG-06","IMG-27"],otras_camaras:["CAM-002","CAM-003"],aberturas:["P-01","P-02","V-01"],area_nominal_m2:19.98,muros:["MEX-01","MEX-02","MEX-11","MIN-01"],luz_natural:"V-01 y P-01"},{estimado:!0,id:"HAB-03",nombre:"Espacio sin uso",limites:[[3.7,1.5],[6,1.5],[6,6.9],[3.7,6.9]],piso:"PIS-03",y:0,camara:"CAM-004",iluminacion:[],acabados:{piso:"MAT-022",pared:"MAT-018",cielo_raso:null},fotos:["IMG-07","IMG-26","IMG-27"],otras_camaras:["CAM-005"],aberturas:["P-02","P-03","P-08","V-02"],area_nominal_m2:12.42,muros:["MEX-10","MIN-01","MIN-02","MIN-03","MIN-08"],luz_natural:"V-02 y vanos"},{estimado:!0,id:"HAB-04",nombre:"Cuarto principal",limites:[[6,1.5],[9.3,1.5],[9.3,5.78],[6,5.78]],piso:"PIS-04",y:.15,camara:"CAM-006",iluminacion:["LUZ-006"],acabados:{piso:"MAT-022",pared:"MAT-018",cielo_raso:"MAT-020"},fotos:["IMG-17","IMG-18"],otras_camaras:["CAM-007"],aberturas:["P-04","V-03","V-04"],area_nominal_m2:14.124,muros:["MEX-09","MIN-02","MIN-05","MIN-07"],luz_natural:"V-03 y V-04"},{estimado:!0,id:"HAB-05",nombre:"Baño",limites:[[3.7,6.9],[6,6.9],[6,9.6],[3.7,9.6]],piso:"PIS-05",y:.15,camara:"CAM-017",iluminacion:[],acabados:{piso:"MAT-022",pared:"MAT-018",cielo_raso:null},fotos:["IMG-09","IMG-26"],interior_documentado:!1,criterio:"Solo envolvente provisional. Sin asignar sanitarios, luminarias, revestimientos ni cielo raso.",aberturas:["P-03","V-05"],otras_camaras:[],area_nominal_m2:6.21,muros:["MEX-03","MEX-04","MIN-03","MIN-04"],luz_natural:"V-05 provisional"},{estimado:!0,id:"HAB-06",nombre:"Cuarto secundario",limites:[[6,6.9],[9.3,6.9],[9.3,9.6],[6,9.6]],piso:"PIS-06",y:.15,camara:"CAM-008",iluminacion:["LUZ-007"],acabados:{piso:"MAT-022",pared:"MAT-018",cielo_raso:"MAT-020"},fotos:["IMG-09","IMG-28","IMG-29"],otras_camaras:["CAM-009"],aberturas:["P-05","V-06"],area_nominal_m2:8.91,muros:["MEX-05","MIN-04","MIN-06","MIN-07"],luz_natural:"V-06"},{estimado:!0,id:"HAB-07",nombre:"Pasillo",limites:[[6,5.78],[9.3,5.78],[9.3,6.9],[6,6.9]],piso:"PIS-07",y:.15,camara:"CAM-010",iluminacion:[],acabados:{piso:"MAT-022",pared:"MAT-018",cielo_raso:null},fotos:["IMG-19","IMG-22","IMG-27"],otras_camaras:["CAM-011"],aberturas:["P-04","P-05","P-06","P-08"],area_nominal_m2:3.696,muros:["MIN-05","MIN-06","MIN-07","MIN-08"],luz_natural:"luz indirecta por vanos"},{estimado:!0,id:"HAB-08",nombre:"Cocina",limites:[[9.3,1.5],[12.35,1.5],[12.35,9.6],[9.3,9.6]],piso:"PIS-08",y:.15,camara:"CAM-012",iluminacion:["LUZ-008","LUZ-009"],acabados:{piso:"MAT-022",pared:"MAT-018",cielo_raso:null},fotos:["IMG-15","IMG-20","IMG-21","IMG-23","IMG-24","IMG-25","IMG-30"],otras_camaras:["CAM-013","CAM-014","CAM-015"],aberturas:["P-06","P-07","V-07","V-08"],area_nominal_m2:24.705,muros:["MEX-06","MEX-07","MEX-08","MIN-07"],luz_natural:"V-07, V-08, P-07 y franja alta"}],L_={"MAT-001":{estimado:!0,nombre:"Pintura verde",color_hex:"#B5BD54",rugosidad:.82,metalicidad:0,textura_procedural:"Pañete mate, grano 1.5 mm, tono ±4 %"},"MAT-002":{estimado:!0,nombre:"Pañete blanco exterior",color_hex:"#E9E9E3",rugosidad:.88,metalicidad:0,textura_procedural:"Grano fino, manchas bajas"},"MAT-003":{estimado:!0,nombre:"Hierro pintado blanco",color_hex:"#EAECE9",rugosidad:.45,metalicidad:0,textura_procedural:"Esmalte, desgaste revela acero y óxido"},"MAT-004":{estimado:!0,nombre:"Cemento pintado rojo",color_hex:"#804E46",rugosidad:.62,metalicidad:0,textura_procedural:"Máscara de desgaste sobre MAT-022, manchas de 0.8 m, fisuras de 1 a 3 mm"},"MAT-005":{estimado:!0,nombre:"Baldosa roja",color_hex:"#A34B3B",rugosidad:.68,metalicidad:0,textura_procedural:"Piezas de 0.30 m, junta de 8 mm y bisel de 2 mm"},"MAT-006":{estimado:!0,nombre:"Contrahuella roja",color_hex:"#812F26",rugosidad:.65,metalicidad:0,textura_procedural:"Juntas alineadas a huellas"},"MAT-007":{estimado:!0,nombre:"Revestimiento ladrillo",color_hex:"#94452F",rugosidad:.89,metalicidad:0,textura_procedural:"Hiladas alternas, mortero gris"},"MAT-008":{estimado:!0,nombre:"Mortero",color_hex:"#9A9184",rugosidad:.96,metalicidad:0,textura_procedural:"Árido fino y juntas hundidas"},"MAT-009":{estimado:!0,nombre:"Concreto exterior",color_hex:"#A49F94",rugosidad:.94,metalicidad:0,textura_procedural:"Poros y árido descubierto"},"MAT-010":{estimado:!0,nombre:"Cielo raso lineal",color_hex:"#E3E1D8",rugosidad:.71,metalicidad:0,textura_procedural:"Estrías y juntas paralelas"},"MAT-011":{estimado:!0,nombre:"Lámina antigua clara",color_hex:"#C2BBAE",rugosidad:.87,metalicidad:0,textura_procedural:"Ondas físicas y pátina, composición desconocida"},"MAT-012":{estimado:!0,nombre:"Perfil gris",color_hex:"#90918B",rugosidad:.53,metalicidad:.75,textura_procedural:"Metal satinado irregular"},"MAT-013":{estimado:!0,nombre:"Bloque gris",color_hex:"#777976",rugosidad:.96,metalicidad:0,textura_procedural:"Hiladas trabadas de 0.40 × 0.20 m, juntas de 0.01 m"},"MAT-014":{estimado:!0,nombre:"Óxido",color_hex:"#81432C",rugosidad:.94,metalicidad:0,textura_procedural:"Picaduras en bordes y uniones"},"MAT-015":{estimado:!0,nombre:"Acero",color_hex:"#777A7C",rugosidad:.42,metalicidad:1,textura_procedural:"Rayas finas"},"MAT-016":{estimado:!0,nombre:"Difusor",color_hex:"#F4F5EF",rugosidad:.35,metalicidad:0,textura_procedural:"Opalino, emisión según luz"},"MAT-017":{estimado:!0,nombre:"Zinc verde",color_hex:"#176649",rugosidad:.48,metalicidad:0,textura_procedural:"Ondulado opaco, reverso #155541, pintura sobre metal"},"MAT-018":{estimado:!0,nombre:"Pañete interior",color_hex:"#E5E3DA",rugosidad:.86,metalicidad:0,textura_procedural:"Ondulación leve y mate"},"MAT-019":{estimado:!0,nombre:"Verde interior",color_hex:"#B5BD54",rugosidad:.82,metalicidad:0,textura_procedural:"Referencia única a MAT-001",alias_de:"MAT-001"},"MAT-020":{estimado:!0,nombre:"Anime EPS",color_hex:"#E8E5DB",rugosidad:.94,metalicidad:0,textura_procedural:"Rombos y cuadrados concéntricos con ondas de 2 mm y microgránulos"},"MAT-021":{estimado:!0,nombre:"Retícula",color_hex:"#A8A69D",rugosidad:.48,metalicidad:.7,textura_procedural:"Metal gris satinado"},"MAT-022":{estimado:!0,nombre:"Cemento liso",color_hex:"#918E85",rugosidad:.88,metalicidad:0,textura_procedural:"Nubes de 0.65 m, grano fino y marcas de alisado"},"MAT-023":{estimado:!0,nombre:"Madera barnizada",color_hex:"#A56537",rugosidad:.38,metalicidad:0,textura_procedural:"Veta vertical miel y marrón"},"MAT-024":{estimado:!0,nombre:"Puerta blanca",color_hex:"#E1E1D9",rugosidad:.51,metalicidad:0,textura_procedural:"Esmalte y diagonales en relieve"},"MAT-025":{estimado:!0,nombre:"Pomo",color_hex:"#AAA497",rugosidad:.3,metalicidad:.95,textura_procedural:"Metal pulido con microrrayas"},"MAT-026":{estimado:!0,nombre:"Aislante negro",color_hex:"#252525",rugosidad:.65,metalicidad:0,textura_procedural:"Caucho liso"},"MAT-027":{estimado:!0,nombre:"Mortero visto",color_hex:"#807C73",rugosidad:.95,metalicidad:0,textura_procedural:"Paños irregulares y porosos"},"MAT-028":{estimado:!0,nombre:"Marco madera",color_hex:"#A75F35",rugosidad:.45,metalicidad:0,textura_procedural:"Veta longitudinal por jamba y dintel"},"MAT-029":{estimado:!0,nombre:"Puerta interior",color_hex:"#98552F",rugosidad:.42,metalicidad:0,textura_procedural:"Veta vertical satinada"},"MAT-030":{estimado:!0,nombre:"Vidrio",color_hex:"#F2FAF8",rugosidad:.05,metalicidad:0,textura_procedural:"Transparente con leve tinte",transmision:.98,ior:1.52,espesor:.004},"MAT-031":{estimado:!0,nombre:"Marco panorámico",color_hex:"#B7B9B8",rugosidad:.3,metalicidad:.9,textura_procedural:"Aluminio satinado supuesto"},"MAT-032":{estimado:!0,nombre:"Zinc gris",color_hex:"#A6A69D",rugosidad:.67,metalicidad:.85,textura_procedural:"Ondas físicas opacas con envejecimiento"},"MAT-033":{estimado:!0,nombre:"Perfil blanco",color_hex:"#DEDCD2",rugosidad:.52,metalicidad:0,textura_procedural:"Pintura semimate y uniones"},"MAT-034":{estimado:!0,nombre:"Mesón armado",color_hex:"#85847C",rugosidad:.79,metalicidad:0,textura_procedural:"Cemento alisado y cantos porosos"},"MAT-035":{estimado:!0,nombre:"Salpicadero",color_hex:"#72736E",rugosidad:.9,metalicidad:0,textura_procedural:"Gris irregular de llana"},"MAT-036":{estimado:!0,nombre:"Lavaplatos",color_hex:"#BABFBD",rugosidad:.28,metalicidad:1,textura_procedural:"Acero cepillado lineal"},"MAT-037":{estimado:!0,nombre:"Grifería",color_hex:"#CBD0CE",rugosidad:.16,metalicidad:1,textura_procedural:"Cromo pulido"},"MAT-038":{estimado:!0,nombre:"Tubería blanca",color_hex:"#DBDCD5",rugosidad:.48,metalicidad:0,textura_procedural:"Superficie lisa, uniones anulares"},"MAT-039":{estimado:!0,nombre:"Conducto",color_hex:"#747675",rugosidad:.55,metalicidad:.85,textura_procedural:"Anillos corrugados"},"MAT-040":{estimado:!0,nombre:"Nevera",color_hex:"#E1E2DC",rugosidad:.29,metalicidad:0,textura_procedural:"Esmalte brillante"},"MAT-041":{estimado:!0,nombre:"Marco posterior",color_hex:"#214C3F",rugosidad:.57,metalicidad:0,textura_procedural:"Pintura verde oscura"},"MAT-042":{estimado:!0,nombre:"Tierra compactada",color_hex:"#81634B",rugosidad:.98,metalicidad:0,textura_procedural:"Grano y manchas secas"},"MAT-043":{estimado:!0,nombre:"Tierra rojiza",color_hex:"#955A3D",rugosidad:.97,metalicidad:0,textura_procedural:"Taludes terrosos"},"MAT-044":{estimado:!0,nombre:"Tierra oscura",color_hex:"#504337",rugosidad:.91,metalicidad:0,textura_procedural:"Parches bajo copa"},"MAT-045":{estimado:!0,nombre:"Pasto irregular",color_hex:"#627D37",rugosidad:.92,metalicidad:0,textura_procedural:"Mechones dispersos"},"MAT-046":{estimado:!0,nombre:"Hierba seca",color_hex:"#AC915E",rugosidad:.94,metalicidad:0,textura_procedural:"Fibras ocres"},"MAT-047":{estimado:!0,nombre:"Hojarasca",color_hex:"#69513A",rugosidad:.96,metalicidad:0,textura_procedural:"Hojas de 4 a 20 cm"},"MAT-048":{estimado:!0,nombre:"Corteza",color_hex:"#625342",rugosidad:.96,metalicidad:0,textura_procedural:"Surcos verticales"},"MAT-049":{estimado:!0,nombre:"Follaje oscuro",color_hex:"#254625",rugosidad:.82,metalicidad:0,textura_procedural:"Hojas interiores nervadas"},"MAT-050":{estimado:!0,nombre:"Follaje medio",color_hex:"#487331",rugosidad:.79,metalicidad:0,textura_procedural:"Hojas asimétricas"},"MAT-051":{estimado:!0,nombre:"Follaje claro",color_hex:"#779642",rugosidad:.76,metalicidad:0,textura_procedural:"Brotes y bordes iluminados"},"MAT-052":{estimado:!0,nombre:"Mampostería antigua",color_hex:"#887561",rugosidad:.96,metalicidad:0,textura_procedural:"Manchas ocres por hilada"},"MAT-053":{estimado:!0,nombre:"Pañete posterior",color_hex:"#B1A28B",rugosidad:.94,metalicidad:0,textura_procedural:"Relieve rugoso beige"},"MAT-054":{estimado:!0,nombre:"Concreto envejecido",color_hex:"#756A56",rugosidad:.93,metalicidad:0,textura_procedural:"Manchas inferiores difusas"},"MAT-055":{estimado:!0,nombre:"Calle",color_hex:"#77746B",rugosidad:.95,metalicidad:0,textura_procedural:"Pavimento con agregado visto"},"MAT-056":{estimado:!0,nombre:"Grava",color_hex:"#998B77",rugosidad:.96,metalicidad:0,textura_procedural:"Cantos angulosos de 1 a 12 cm"},"MAT-057":{estimado:!0,nombre:"Manguera",color_hex:"#376458",rugosidad:.6,metalicidad:0,textura_procedural:"Verde flexible liso"},"MAT-058":{estimado:!0,nombre:"Puerta metálica",color_hex:"#B99B8D",rugosidad:.81,metalicidad:0,textura_procedural:"Pintura gastada sobre metal con diagonales"},"MAT-059":{estimado:!0,nombre:"Césped uniforme",color_hex:"#52843B",rugosidad:.89,metalicidad:0,textura_procedural:"Altura 0.05 m, variación tonal ±8 %"}},U_=[{estimado:!0,id:"CAM-001",posicion:[2.8,1.6,6.2],objetivo:[1.7,1.3,1.5],fov_vertical_grados:62},{estimado:!0,id:"CAM-002",posicion:[3.2,1.6,4.2],objetivo:[0,1.4,4.2],fov_vertical_grados:62},{estimado:!0,id:"CAM-003",posicion:[.55,1.6,2.05],objetivo:[3.1,1.35,6.2],fov_vertical_grados:62},{estimado:!0,id:"CAM-004",posicion:[4.85,1.6,6.3],objetivo:[4.85,1.4,1.5],fov_vertical_grados:62},{estimado:!0,id:"CAM-005",posicion:[4.85,1.6,2.1],objetivo:[4.85,1.2,6.9],fov_vertical_grados:62},{estimado:!0,id:"CAM-006",posicion:[6.75,1.75,5.4],objetivo:[7.65,1.4,1.5],fov_vertical_grados:62},{estimado:!0,id:"CAM-007",posicion:[8.8,1.75,2],objetivo:[6.75,1.4,5.78],fov_vertical_grados:62},{estimado:!0,id:"CAM-008",posicion:[6.75,1.75,7.2],objetivo:[7.65,1.4,9.6],fov_vertical_grados:62},{estimado:!0,id:"CAM-009",posicion:[8.85,1.75,9.1],objetivo:[6.35,1.4,7.6],fov_vertical_grados:62},{estimado:!0,id:"CAM-010",posicion:[9,1.75,6.34],objetivo:[3.7,1.45,6.34],fov_vertical_grados:62},{estimado:!0,id:"CAM-011",posicion:[6.2,1.75,6.34],objetivo:[10.8,1.45,6.34],fov_vertical_grados:62},{estimado:!0,id:"CAM-012",posicion:[10.2,1.75,9.2],objetivo:[10.9,1.4,2],fov_vertical_grados:62},{estimado:!0,id:"CAM-013",posicion:[10.6,1.75,2.8],objetivo:[10.1,1.4,9.6],fov_vertical_grados:62},{estimado:!0,id:"CAM-014",posicion:[10.1,1.75,3.5],objetivo:[12.1,1.2,3.5],fov_vertical_grados:62},{estimado:!0,id:"CAM-015",posicion:[11.8,1.75,6.34],objetivo:[5,1.4,6.34],fov_vertical_grados:62},{estimado:!0,id:"CAM-016",posicion:[.45,1.6,.72],objetivo:[6,.95,.7],fov_vertical_grados:62},{estimado:!0,id:"CAM-017",posicion:[4.85,1.75,7.32],objetivo:[4.85,1.4,9.6],fov_vertical_grados:62},{estimado:!0,id:"CAM-018",posicion:[3.3,.75,-5],objetivo:[3.3,1.1,.5],fov_vertical_grados:62},{estimado:!0,id:"CAM-019",posicion:[8,1.65,15],objetivo:[8,1.3,9.6],fov_vertical_grados:62},{estimado:!0,id:"CAM-020",posicion:[11.7,1.7,.75],objetivo:[7,1.35,.8],fov_vertical_grados:62},{estimado:!0,id:"CAM-021",posicion:[-1,1.6,.55],objetivo:[-1,1.2,7],fov_vertical_grados:62},{estimado:!0,id:"CAM-022",posicion:[10.1,1.75,10],objetivo:[6,1.5,14],fov_vertical_grados:62}],N_=["Verificar ancho total, extensión y ubicación de linderos antes de usar como levantamiento métrico.","Revisar cota 8.10, espesores, alturas, caídas, escalones y geometría de cubierta oculta.","Baño sin fotos interiores. Ventana alta probable. Sin datos de instalaciones sanitarias.","Sistema de apertura de V-06 y vidrio de V-07 y V-08 desconocidos. No asumir hoja de vidrio donde vidrio sea null.","Calibrar colores, intensidad de luz y posiciones con mediciones. Láminas claras antiguas sin identificar.","Posiciones de objetos desmontados, vegetación, huecos del cielo raso y puntos eléctricos aproximadas.","Reinstalar la puerta maciza en restaurado es propuesta. Dirección de giro sin confirmar. Luz superior de cocina y continuidad de techos inferidas."],F_={alcance:"Comprobación numérica de la especificación, sin ensayo de montaje 3D.",comprobaciones:["JSON leído de vuelta, sin números no finitos","Identificadores de objetos únicos y materiales resueltos","Perímetro exterior cerrado, polígonos de piso sin superposición de área","Segmentos de aberturas dentro del muro y de los recintos asociados, sin cruce de vanos en un mismo muro","Cámaras interiores dentro de límites nominales XZ","Desniveles de escaleras coherentes con número de contrahuellas","33 referencias de imagen utilizadas"]},Hn={metadata:C_,configuracion:R_,terreno_y_exterior:P_,niveles:I_,habitaciones:D_,materiales:L_,camaras:U_,pendientes:N_,control:F_},O_=[{id:"HAB-01",nombre:"Porche",limites:[[0,0],[7.05,0],[7.05,1.5],[0,1.5]],aberturas:["P-01","P-09","P-10","V-02"]},{id:"HAB-02",nombre:"Sala",limites:[[0,1.5],[3.7,1.5],[3.7,6.9],[0,6.9]],aberturas:["P-01","P-02","V-01"]},{id:"HAB-03",nombre:"Espacio sin uso",limites:[[3.7,1.5],[6,1.5],[6,6.9],[3.7,6.9]],aberturas:["P-02","P-03","P-08","V-02"]},{id:"HAB-04",nombre:"Cuarto principal",limites:[[6,1.5],[9.3,1.5],[9.3,5.78],[6,5.78]],aberturas:["P-04","V-03","V-04"]},{id:"HAB-05",nombre:"Baño",limites:[[3.7,6.9],[6,6.9],[6,9.6],[3.7,9.6]],aberturas:["P-03","V-05"]},{id:"HAB-06",nombre:"Cuarto secundario",limites:[[6,6.9],[9.3,6.9],[9.3,9.6],[6,9.6]],aberturas:["P-05","V-06"]},{id:"HAB-07",nombre:"Pasillo",limites:[[6,5.78],[9.3,5.78],[9.3,6.9],[6,6.9]],aberturas:["P-04","P-05","P-06","P-08"]},{id:"HAB-08",nombre:"Cocina",limites:[[9.3,1.5],[12.35,1.5],[12.35,9.6],[9.3,9.6]],aberturas:["P-06","P-07","V-07","V-08"]}],z_=[{id:"P-01",muro:"MEX-11",segmento_xz:[[2.5,1.5],[1.6,1.5]]},{id:"P-02",muro:"MIN-01",segmento_xz:[[3.7,5.9],[3.7,6.8]]},{id:"P-03",muro:"MIN-03",segmento_xz:[[4.3,6.9],[5,6.9]]},{id:"P-04",muro:"MIN-05",segmento_xz:[[6.35,5.78],[7.15,5.78]]},{id:"P-05",muro:"MIN-06",segmento_xz:[[6.35,6.9],[7.15,6.9]]},{id:"P-06",muro:"MIN-07",segmento_xz:[[9.3,5.865],[9.3,6.815]]},{id:"P-07",muro:"MEX-06",segmento_xz:[[9.65,9.6],[10.55,9.6]]},{id:"P-08",muro:"MIN-08",segmento_xz:[[6,5.84],[6,6.84]]},{id:"P-09",muro:"POR-D",segmento_xz:[[7.05,.38],[7.05,1.23]]},{id:"P-10",muro:"REJ-C",segmento_xz:[[1.675,0],[2.725,0]]},{id:"V-01",muro:"MEX-01",segmento_xz:[[0,3.45],[0,4.95]]},{id:"V-02",muro:"MEX-10",segmento_xz:[[5.25,1.5],[4.45,1.5]]},{id:"V-03",muro:"MEX-09",segmento_xz:[[8.8,1.5],[8.4,1.5]]},{id:"V-04",muro:"MEX-09",segmento_xz:[[8,1.5],[7.1,1.5]]},{id:"V-05",muro:"MEX-04",segmento_xz:[[4.6,9.6],[5.1,9.6]]},{id:"V-06",muro:"MEX-05",segmento_xz:[[7.15,9.6],[8.15,9.6]]},{id:"V-07",muro:"MEX-07",segmento_xz:[[12.35,3.9],[12.35,3.3]]},{id:"V-08",muro:"MEX-07",segmento_xz:[[12.35,3.3],[12.35,2.7]]}],B_={blanco:"#F5F1E8",arena:"#C9AE8E",madera:"#B17A48",oliva:"#74794E"},V_=[{zona:"frente",estado:"diseño A aprobado",cierre_en_z:0,vanos:["puerta amplia","ventana panorámica privada"],lado_izquierdo:"ciego desde calle",rampa:"desde derecha, cotas pendientes",revisar:["P-10","REJ-C","P-09"]},{zona:"HAB-01",estado:"aprobado con interferencia pendiente en P-09",mantener:["profundidad","P-01","V-02"]},{zona:"lateral izquierdo",cubierta:"independiente",hamacas:2,ancho_base:1.55,ancho_final:null},{zona:"HAB-04",cama_m:[1.5,2],armario_estimado_ancho_fondo_alto:[1.95,.6,2.6],tv:!0,climatizacion:["ventana actual","split futuro por resolver"],ventanas_afectadas:["V-03","V-04"]},{zona:"suite nueva",estado:"programa aprobado, implantación tentativa",ejecutar_automaticamente:!1,rectangulo_xz_hipotesis:[[7.05,0],[10.65,1.5]],acceso_solo:"HAB-04",revisar:["MEX-09","MEX-08","P-09","POR-D","ventilación","altura de piso","paso útil","instalaciones"],piezas:["ducha","sanitario","lavamanos","gabinetes compartidos"]},{zona:"HAB-06",cama_m:[1.35,1.9],armario_estimado_m:[1.2,.5],retirar:["ARQ-001"],conservar:["V-06"]},{zona:"HAB-08",meson:"L con península",puestos_barra:2,puestos_comedor:4,mesa_estimada_m:[1.25,.78],mantener:["P-06","P-07","orientación V-07 y V-08"],electrodomesticos_conmutables:!0},{zona:"HAB-07",conservar:["P-04","P-05","P-06","P-08","escalón ascendente desde HAB-03"]},{zona:"cubierta",propuesta:"platabanda",excluir:["corredor lateral"],estructura_calculada:!1}],k_={estado:"bloqueado para rediseño",usar_render_rechazado:!1,fuentes:["evidencia/IMG-09.webp","evidencia/IMG-10.webp","evidencia/IMG-11.webp","evidencia/IMG-12.webp","evidencia/IMG-13.webp","evidencia/IMG-14.webp","evidencia/IMG-15.webp","evidencia/IMG-16.webp","evidencia/IMG-30.webp"],anclajes_estimados_base:[{estimado:!0,id:"VEG-001",nombre:"Mamón (Melicoccus bijugatus)",anclaje_xz:[5.2,13.5],base:"terreno",altura:9,diametro:8,materiales:["MAT-048","MAT-049","MAT-050","MAT-051"],detalle:"Tronco irregular de 0.55, ramificar desde 2.20 m, copa asimétrica densa",estados:["actual","restaurado"]},{estimado:!0,id:"VEG-002",nombre:"Cactus, especie sin identificar",anclaje_xz:[4.9,10.18],base:"terreno",altura:2.4,diametro:.65,materiales:["MAT-050","MAT-051"],detalle:"Conservar contorno aproximado",estados:["actual","restaurado"]},{estimado:!0,id:"ESC-EXT-002",origen_centro_primer_frente_xyz:[13.05,0,12.9],direccion_xz:[1,0],contrahuellas:5,altura:.17,huella:.29,ancho:1.2,y_llegada:.85,materiales:["MAT-009"],fotos:["IMG-11","IMG-16","IMG-30"],regla:"Primera contrahuella en origen. Última a (n−1) huellas, seguida por descanso."}],programa_sin_posiciones:["grama","caminería","corredor","muro iluminado","parrillera","comedor exterior"]},tu={zonas_base:O_,vanos_base:z_,paleta_srgb_sugerida:B_,cambios:V_,patio:k_};function H_(i,e){const t=i.niveles[0],n=i.terreno_y_exterior,[[r,s],[o,a]]=e.cambios.find(h=>h.zona==="suite nueva").rectangulo_xz_hipotesis,u=["P-09","V-03","V-04"];t.aberturas=t.aberturas.filter(h=>!u.includes(h.id));for(const h of i.habitaciones)h.aberturas=h.aberturas.filter(f=>!u.includes(f));t.aberturas.push({id:"P-11",tipo:"Corredera empotrada",muro:"MEX-09",segmento_xz:[[8.87,a],[8.01,a]],ancho:.86,alto:2.14,y_inferior:.15,zonas:["HAB-04","SUITE"]}),i.habitaciones.find(h=>h.id==="HAB-04").aberturas.push("P-11");const l=[[r,s],[o,s],[o,a],[r,a]];i.habitaciones.push({id:"SUITE",nombre:"Baño privado",limites:l,aberturas:["P-11"],piso:"PIS-S",y:.15,otras_camaras:[]}),t.pisos.push({id:"PIS-S",limites:l,espesor:.15,y:.15,material:"travertino"});const c=(h,f,d,_)=>({id:h,desde:f,hasta:d,normal_interior:_,espesor:.12,y_base:0,y_coronacion_extremos:[3.05,3.05],material:"cal",material_interior:"travertino"});t.muros.push(c("SUITE-F",[r,s],[o,s],[0,1]),c("SUITE-D",[o,s],[o,a],[-1,0])),t.muros.find(h=>h.id==="POR-D").material="travertino",n.cerramientos.find(h=>h.id==="CER-001").desde=[o,s],n.terreno.patio_frontal[0][0]=o,n.terreno.patio_frontal[3][0]=o}const an=(i,e,t)=>[i,e,-t],en=(i,e,t)=>i+(e-i)*t,zi=i=>[...new Set(i.map(e=>+e.toFixed(8)))].sort((e,t)=>e-t),La=i=>[Math.min(...i),Math.max(...i)];function bt(i){return[0,1].map(e=>La(i.map(t=>t[e])))}const ys=(i,e)=>i.every(([t,n],r)=>e[r]>=t&&e[r]<=n);function gt(i,e,t,n,r){const s=n.map(c=>an(...c)),[o,a,u]=an(...r),l=s[0];for(let c=2;c<s.length;c++){const h=s[c-1],f=s[c],[d,_,v]=h.map((x,b)=>x-l[b]),[m,p,g]=f.map((x,b)=>x-l[b]),M=o*(_*g-v*p)+a*(v*m-d*g)+u*(d*p-_*m);Math.abs(M)<1e-12||i.push({id:e,mat:t,xyz:M>0?[...l,...h,...f]:[...l,...f,...h]})}}function ji(i,e,t,n,r,s=t,o=[!0,!0,!0,!0]){const a=n.map(([l,,c],h)=>[l,Array.isArray(r)?r[h]:r,c]);gt(i,e,t,n,[0,1,0]),gt(i,e,t,a,[0,-1,0]),[[0,0,-1],[1,0,0],[0,0,1],[-1,0,0]].forEach((l,c)=>{const h=(c+1)%4;o[c]&&gt(i,e,Array.isArray(s)?s[c]:s,[n[c],n[h],a[h],a[c]],l)})}function Ht(i,e,t,[[n,r,s],[o,a,u]],l,c){ji(i,e,t,[[n,a,s],[o,a,s],[o,a,u],[n,a,u]],r,l,c)}function oo(i,e,t,[n,r],[s,o],a){gt(i,e,t,[[n,s],[r,s],[r,o],[n,o]].map(([l,c])=>[l,a(l,c),c]),[0,1,0])}function Tn(i){const[e,,t]=i.origen_centro_primer_frente_xyz;return[e,t].map((n,r)=>i.direccion_xz[r]?[n,n+i.huella*i.contrahuellas]:[n-i.ancho/2,n+i.ancho/2])}function G_(i){const e=[],{calle:t,terreno:n,escaleras:r,plataformas:s}=i,o=Object.entries(n.pesos_actual).sort((y,S)=>S[1]-y[1])[0][0],a=t.perfil_xy,u=y=>{const S=a.findIndex(([F],O)=>O>0&&F>=y),[C,I]=a[S-1],[U,z]=a[S];return en(I,z,(y-C)/(U-C))};for(let y=1;y<a.length;y++)oo(e,"Calle",t.material,[a[y-1][0],a[y][0]],bt(t.limites)[1],u);const l=r.filter(y=>y.direccion_xz[1]),[[c,h],[f,d]]=bt(n.franja_frontal),_=zi([c,h,...a.map(y=>y[0]),...l.flatMap(y=>Tn(y)[0])]).filter(y=>y>=c&&y<=h);for(let y=1;y<_.length;y++){const S=_[y-1],C=_[y],I=l.find(O=>{const[[X,G]]=Tn(O);return(S+C)/2>X&&(S+C)/2<G}),U=s.cajas.find(([[O,,X],[G]])=>X===f&&S>=O&&C<=G),[,,z]=(I==null?void 0:I.origen_centro_primer_frente_xyz)??[0,0,d],F=(I==null?void 0:I.origen_centro_primer_frente_xyz[1])??n.y_patio;if(U){const O=U[1][1];gt(e,"Franja frontal",s.material,[[S,u(S),f],[C,u(C),f],[C,O,f],[S,O,f]],[0,0,-1])}else oo(e,"Franja frontal",o,[S,C],[f,z],(O,X)=>X===f?u(O):F)}for(const y of zi(l.flatMap(S=>Tn(S)[0]))){const S=[1,0].map(I=>{const U=l.find(te=>Math.abs(Tn(te)[0][I]-y)<1e-6),z=U==null?void 0:U.origen_centro_primer_frente_xyz[0],F=U&&s.cajas.find(([[te,,oe],[W]])=>oe===f&&z>=te&&z<=W),[,O,X]=(U==null?void 0:U.origen_centro_primer_frente_xyz)??[y,n.y_patio,d],G=U?Tn(U)[1][1]:d,Q=U&&s.cajas.find(([[te,,oe],[W]])=>Math.abs(oe-G)<1e-6&&z>=te&&z<=W);return{z:X,end:G,base:te=>F?F[1][1]:en(u(y),O,(te-f)/(X-f)),middle:O,last:(Q==null?void 0:Q[0][1])??O}}),C=zi([f,d,...S.flatMap(I=>[I.z,I.end])]);for(let I=1;I<C.length;I++){const U=C[I-1],z=C[I],F=(U+z)/2,[O,X]=S.map(oe=>F<oe.z?oe.base:()=>F<oe.end?oe.middle:oe.last),G=O(U)-X(U),Q=O(z)-X(z),te=G*Q<0?[U,en(U,z,G/(G-Q)),z]:[U,z];for(let oe=1;oe<te.length;oe++){const W=te[oe-1],Z=te[oe],de=(W+Z)/2;gt(e,"Franja frontal",o,[[y,O(W),W],[y,O(Z),Z],[y,X(Z),Z],[y,X(W),W]],[O(de)>X(de)?1:-1,0,0])}}}const v=r.find(y=>y.direccion_xz[0]),[[m,p],[g,M]]=Tn(v);for(const[y,S]of Object.entries(n)){if(!Array.isArray(S)||S.length!==4||y==="franja_frontal")continue;const[[C,I],[U,z]]=bt(S),F=y==="terraza_alta",O=F?n.y_terraza:n.y_patio,X=I<=m||C>=p||z<=g||U>=M?[[[C,I],[U,z]]]:[[[C,I],[U,g]],[[C,I],[M,z]],[F?[p,I]:[C,m],[g,M]]];for(const[G,Q]of X)oo(e,y,o,G,Q,()=>O)}const[[x,b],[A,T]]=bt(n.terraza_alta),R=([y,S],[C,I],U)=>gt(e,"Terraza",o,[[y,n.y_patio,S],[C,n.y_patio,I],[C,n.y_terraza,I],[y,n.y_terraza,S]],U);return R([x,A],[b,A],[0,0,-1]),R([x,A],[x,g],[-1,0,0]),R([x,M],[x,T],[-1,0,0]),R([b,A],[b,T],[1,0,0]),R([x,T],[b,T],[0,0,1]),e}function W_(i,e){const t=[],{plataformas:n}=i;for(const o of i.escaleras){const a=Tn(o),u=o.direccion_xz[0]?0:1,[l,c=l]=o.materiales,h=o.origen_centro_primer_frente_xyz[1];for(let f=0;f<o.contrahuellas;f++){const d=a[u][0]+f*o.huella,_=d+o.huella,v=h+o.altura*(f+1),[[m,p],[g,M]]=a.map((R,y)=>y===u?[d,_]:R);if(n.cajas.some(([[R,,y],[S,C,I]])=>Math.abs(R-m)+Math.abs(S-p)+Math.abs(y-g)+Math.abs(I-M)+Math.abs(C-v)<1e-7))continue;const b=u===0?[!0,!1,!0,!1]:[!1,!0,!1,!0];Ht(t,o.id,l,[[m,h,g],[p,v,M]],c,b);const A=u===0?m:p,T=u===0?M:g;gt(t,o.id,c,[[m,v,g],[A,v,T],[A,v-o.altura,T],[m,v-o.altura,g]],u===0?[-1,0,0]:[0,0,-1])}}const r=bt(i.calle.limites)[1][1];for(const o of n.cajas){const a=o[0][2];if(a===r)Ht(t,"Plataformas",n.material,o,n.material,[!1,!1,!0,!1]);else if(i.escaleras.some(u=>Math.abs(Tn(u)[1][1]-a)<1e-7))Ht(t,"Plataformas",n.material,o);else{const[[u,,l],[c,h,f]]=o,d=i.escaleras.find(_=>Math.abs(Tn(_)[0][0]-u)<1e-7);Ht(t,"Plataformas",n.material,o,n.material,[!1,!0,!0,!0]),gt(t,d.id,d.materiales[1],[[u,h,l],[c,h,l],[c,h-d.altura,l],[u,h-d.altura,l]],[0,0,-1])}}const s=n.basamento_izquierdo;Ht(t,"Basamento",s.material,s.caja);for(const[[o],[a,u,l]]of n.cajas){const c=e.find(f=>bt(f.limites)[1][0]===l&&bt(f.limites)[0][0]<=o&&bt(f.limites)[0][1]>=a);if(!c||o===s.caja[0][0])continue;const h=c.y-c.espesor;u<h&&gt(t,"Basamento",n.material,[[o,u,l],[a,u,l],[a,h,l],[o,h,l]],[0,0,-1])}return t}function X_(i){const e=[],t=i.terreno,[[n],[r]]=bt(t.terraza_alta);for(const s of i.cerramientos){const{desde:o,hasta:a,espesor:u,material_interior:l,material_exterior:c}=s,h=o[0]===a[0]?1:0,f=o[h],d=a[h],_=o[1-h],v=[f,d,h?r:n];if(s.modulo)for(let p=f+s.modulo;p<d;p+=s.modulo)v.push(p);const m=zi(v).filter(p=>p>=f&&p<=d);for(let p=1;p<m.length;p++){const g=m[p-1],M=m[p],[x,b]=h?[_,g]:[g,_],T=x>=n&&b>=r&&s.base!=="Y=0"?t.y_terraza:t.y_patio,R=u/2,y=h?[_-R,T,g]:[g,T,_-R],S=h?[_+R,T+s.alto,M]:[M,T+s.alto,_+R];Ht(e,s.id,l,[y,S],[c??l,l,l,l])}}return e}function j_(i,e){const{desde:t,hasta:n,espesor:r,normal_interior:s,y_coronacion_extremos:[o,a]}=i,u=t[0]===n[0]?1:0,l=1-u,c=bt([t,n]);c[l]=s?La([t[l],t[l]+s[l]*r]):[t[l]-r/2,t[l]+r/2];const h=e.aberturas.filter(f=>f.muro===i.id).map(f=>({span:bt(f.segmento_xz)[u],low:f.y_inferior,high:f.y_inferior+f.alto}));return{w:i,axis:u,rect:c,holes:h,top:f=>en(o,a,(f[u]-t[u])/(n[u]-t[u]))}}const Y_=([i,e],[t,n])=>[[i,t],[e,t],[e,n],[i,n]],Pt=([i,e],t)=>[i,t,e],nu=[[0,0,-1],[1,0,0],[0,0,1],[-1,0,0]];function q_(i){const e=[],t=new Map,n=i.muros.map(o=>j_(o,i)),[r,s]=[0,1].map(o=>zi(n.flatMap(({rect:a,axis:u,holes:l,w:c})=>[...a[o],...o===u?l.flatMap(h=>h.span):[],...(o===1?c.tramos_acabado_exterior_z??[]:[]).flatMap(([h,f])=>[h,f])])));for(let o=1;o<r.length;o++)for(let a=1;a<s.length;a++){const u=Y_(r.slice(o-1,o+1),s.slice(a-1,a+1)),l=u[0].map((g,M)=>(u[2][M]+g)/2),c=n.filter(g=>ys(g.rect,l));if(!c.length)continue;const h=g=>g.holes.find(({span:[M,x]})=>M<l[g.axis]&&l[g.axis]<x),f=c.find(h)??c[0],{w:d,top:_}=f,v=h(f),m=()=>d.y_base;let p=v?[[m,()=>v.low],[()=>v.high,_]]:[[m,_]];if(d.patrones){const g=i.herreria.marco;p=v?[]:[[m,()=>m()+g],[M=>_(M)-g,_]]}p=p.filter(([g,M])=>M(l)>g(l)+1e-8),t.set([o,a].join(),{i:o,j:a,points:u,mid:l,w:d,bands:p})}for(const{i:o,j:a,points:u,mid:l,w:c,bands:h}of t.values())for(const[f,d]of h)gt(e,c.id,c.material,u.map(_=>Pt(_,d(_))),[0,1,0]),gt(e,c.id,c.material,u.map(_=>Pt(_,f(_))),[0,-1,0]),nu.forEach(([_,v,m],p)=>{var C;const g=t.get([o+_,a+m].join()),M=u[p],x=u[(p+1)%4],b=c.normal_interior,A=b&&b[0]*_+b[1]*m>0,T=(C=c.tramos_acabado_exterior_z)==null?void 0:C.find(([I,U])=>I<=l[1]&&l[1]<U),R=(A?c.material_interior:T==null?void 0:T[2])??c.material;let y=f;function S(I){const U=F=>y(F),z=F=>Math.max(U(F),Math.min(d(F),I(F)));gt(e,c.id,R,[Pt(M,U(M)),Pt(x,U(x)),Pt(x,z(x)),Pt(M,z(M))],[_,v,m])}for(const[I,U]of(g==null?void 0:g.bands)??[]){S(I);const z=y;y=F=>Math.max(z(F),U(F))}S(d)});return e}function $_(i){const e=[];for(const t of i.pisos){const n=t.limites.map(r=>Pt(r,t.y));ji(e,t.id,t.material,n,t.y-t.espesor,t.material,[]),nu.forEach((r,s)=>{const o=t.limites[s],a=t.limites[(s+1)%4],u=s%2,l=1-u,[c,h]=La([o[u],a[u]]),f=i.pisos.filter(_=>_!==t&&_.y===t.y&&bt(_.limites)[l].includes(o[l])),d=zi([c,h,...f.flatMap(_=>bt(_.limites)[u])]).filter(_=>_>=c&&_<=h);for(let _=1;_<d.length;_++){const v=b=>u?[o[0],b]:[b,o[1]],m=v(d[_-1]),p=v(d[_]),g=f.find(b=>ys(bt(b.limites),v((d[_-1]+d[_])/2))),M=t.y-t.espesor,x=t.y-((g==null?void 0:g.espesor)??0);x>M&&gt(e,t.id,t.material,[Pt(m,M),Pt(p,M),Pt(p,x),Pt(m,x)],r)}})}return e}function Z_(i){const e=[];for(const t of i.elementos_estructurales){const{id:n,material:r}=t;if(t.vertices)continue;if(t.frente_xz){const[p,g]=t.frente_xz,M=i.pisos.find(b=>b.y===t.hasta_y&&ys(bt(b.limites),p)),x=t.hasta_y-M.espesor;gt(e,n,r,[Pt(p,t.desde_y),Pt(g,t.desde_y),Pt(g,x),Pt(p,x)],[-1,0,0]);continue}const[[s,o,a],[u,l,c]]=t.eje_xyz,[h,f]=t.seccion,d=o!==l,_=s===u?h/2:0,v=a===c?(d?f:h)/2:0,m=d||n.startsWith("ARQ")||n.startsWith("REM")?o:o-f/2;Ht(e,n,r,[[s-_,m,a-v],[u+_,d?l:m+f,c+v]])}return e}function K_(i){const e=[];for(const n of i){let v=function(m,p,g){const M=m.map((x,b)=>en(x,p[b],g));return h&&(M[1]+=f/2*(1-Math.cos(2*Math.PI*d*g/h))),M};var t=v;const{id:r,vertices:[s,o,a,u],espesor:l,material:c,paso:h,onda_pico_valle:f}=n,d=u[2]-s[2],_=h?Math.ceil(d/h*12):1;for(let m=0;m<_;m++){const p=m/_,g=(m+1)/_,M=[v(s,u,p),v(o,a,p),v(o,a,g),v(s,u,g)];ji(e,r,c,M.map(([x,b,A])=>[x,b+l,A]),M.map(x=>x[1]),c,[m===0,!0,m===_-1,!0])}}return e}function iu(i){function e(r,s){if(!r)throw new Error("Especificación inválida en "+s)}const t=i.niveles[0];e(i.metadata.unidad==="m","unidad");const n=new Set;for(const r of[...t.muros,...t.aberturas,...t.pisos,...t.techos,...t.elementos_estructurales,...i.camaras,...i.terreno_y_exterior.escaleras,...i.terreno_y_exterior.cerramientos])e(r.id&&!n.has(r.id),r.id),n.add(r.id),r.material&&e(i.materiales[r.material],r.id);for(const r of t.muros)e(r.desde.filter((s,o)=>s!==r.hasta[o]).length===1&&r.espesor>0&&r.y_coronacion_extremos.every(s=>s>r.y_base),r.id);for(const r of t.aberturas){const s=t.muros.find(u=>u.id===r.muro),[o,a]=r.segmento_xz;e(s&&r.segmento_xz.every(u=>ys(bt([s.desde,s.hasta]),u))&&Math.abs(Math.hypot(o[0]-a[0],o[1]-a[1])-r.ancho)<1e-6&&r.y_inferior>=s.y_base&&r.alto>0,r.id)}for(const r of i.camaras)e([r.posicion,r.objetivo].every(s=>s.length===3&&s.every(Number.isFinite))&&r.fov_vertical_grados>0&&r.fov_vertical_grados<180,r.id);for(const r of i.terreno_y_exterior.escaleras)e(Math.abs(r.origen_centro_primer_frente_xyz[1]+r.contrahuellas*r.altura-r.y_llegada)<1e-6,r.id)}function ru(i){iu(i);const e=i.niveles[0],t=i.terreno_y_exterior,n={terreno:G_(t),escaleras:W_(t,e.pisos),cerramientos:X_(t),pisos:$_(e),muros:q_(e),estructura:Z_(e),cubiertas:K_(e.techos)};for(const r of Object.values(n))for(const{id:s,xyz:o,mat:a}of r)if(!o.every(Number.isFinite)||!i.materiales[a])throw Error("Geometría inválida en "+s);return n}function J_(i){const e=["Fachada","Patio posterior","Patio frontal","Corredor lateral","Terraza posterior"];return i.camaras.map(t=>{const n=i.habitaciones.find(r=>[r.camara,...r.otras_camaras].includes(t.id));return{id:t.id,name:(n==null?void 0:n.nombre)??e[Number(t.id.slice(4))-18]??"Exterior",eye:an(...t.posicion),target:an(...t.objetivo),fov:t.fov_vertical_grados}})}function pi(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}const Jt=i=>Math.max(0,Math.min(1,i)),Ql=i=>i*i*(3-2*i),us=(i,e,t)=>i+(e-i)*t,oa=i=>i.slice(1).match(/../g).map(e=>parseInt(e,16)),ao=new Map;function Gn(i,e){const t=i+"/"+e;if(ao.has(t))return ao.get(t);const n=pi(e+728),r=e,s=Float32Array.from({length:r*r},()=>n()*2-1),o=new Float32Array(i*i);for(let a=0;a<i;a++){const u=a*r/i,l=Math.floor(u),c=l*r,h=(l+1)%r*r,f=Ql(u-l);for(let d=0;d<i;d++){const _=d*r/i,v=Math.floor(_),m=(v+1)%r,p=Ql(_-v);o[a*i+d]=us(us(s[c+v],s[c+m],p),us(s[h+v],s[h+m],p),f)}}return ao.set(t,o),o}function Q_(i,e,t){const n=t.slice().sort();let r=0;return Object.entries(i).map(([s,o])=>(r+=o,{id:s,color:oa(e[s].color_hex),limit:n[Math.min(n.length-1,Math.floor(r*n.length))]}))}function eg(i,e,t,n,r=!1){var pe;const s=e[i],o=s.textura_procedural,a=Number(i.slice(4)),u=!!n,l=/Hiladas trabadas/.test(o),c=/Hiladas alternas|por hilada/.test(o),h=/Piezas|Juntas alineadas/.test(o),f=/Veta|Surcos/.test(o),d=/Pañete|Grano fino|Ondulación leve|Relieve rugoso|Manchas inferiores|Referencia única/.test(o),_=/Ondas físicas|Ondulado/.test(o),v=/Nubes|Paños irregulares|Cemento|llana|árido/i.test(o),m=a===59||a===45||a===46,p=u||a===4||l||m?1024:512,g=u?9.6:h||a===20?1.2:c?1.6:l?4:a===10?1:f?1.6:m?3.2:4.8,M=oa(r?((pe=o.match(/#[0-9A-Fa-f]{6}/))==null?void 0:pe[0])??s.color_hex:s.color_hex),x=H=>oa(e[H].color_hex),b=x("MAT-008"),A=x("MAT-022"),T=x("MAT-014"),R=Gn(p,3),y=Gn(p,7),S=Gn(p,29),C=Gn(p,113),I=pi(173+a),U=new Uint8ClampedArray(p*p*4),z=new Uint8Array(p*p),F=u?R.map((H,q)=>H*.48+y[q]*.43+S[q]*.27+C[q]*.16):null,O=(n==null?void 0:n["MAT-056"])??0,X=(n==null?void 0:n["MAT-047"])??0,G=(n==null?void 0:n["MAT-046"])??0,Q=x("MAT-056"),te=x("MAT-047"),oe=x("MAT-046"),W=u?Object.fromEntries(Object.entries(n).filter(([H])=>!["MAT-056","MAT-047","MAT-046"].includes(H)).map(([H,q])=>[H,q/(1-O-X-G)])):null,Z=u?Q_(W,e,F):null,de=Math.PI*2;for(let H=0;H<p;H++){const q=(H+.5)*g/p;for(let ae=0;ae<p;ae++){const xe=H*p+ae,Se=(ae+.5)*g/p,Ve=R[xe],et=y[xe],D=S[xe],De=C[xe],fe=I()*2-1,Ee=.45*Ve+.32*et+.17*D+.06*De;let Me=M,Ze=M,ve=0,ye=1+.046*Ee+.025*fe,je=.5+.09*fe+.065*D;if(u){let P=0;for(;P<Z.length-1&&F[xe]>Z[P].limit;)P++;Me=Z[P].color;const E=Z[P].id;ye=1+.28*fe+.23*D+.15*De+.12*et,je=.5+.24*De+.19*fe+.11*D;const V=(fe+1)/2;V<O?(Me=Q,je+=.2,ye=1+.26*De):V<O+X?(Me=te,ye=1+.3*De+.29*D,je+=.12):V<O+X+G&&(Me=oe,ye=.93+.12*D),E==="MAT-045"&&(ye+=.14*Math.sin(ae*2+De*3))}else if(m){const P=Math.sin(ae*2.53+De*4+H*.32);ye=1+.08*(.55*et+.45*Ve)+.19*fe+.13*P+.08*D,je=.5+.27*P+.2*fe}else if(h||l||c){const P=h?.3:l?.4:.2,E=h?.3:l?.2:.08,V=Se+(h?0:Math.floor(q/E)%2*P/2),K=Math.min(V%P,P-V%P,a===6?E:Math.min(q%E,E-q%E)),$=Jt((K-(h?.004:.005))/.002);ye=1+Math.sin(Math.floor(V/P)*37+Math.floor(q/E)*53)*(h?.045:.12)+.09*et+.06*De+fe*(h?.045:.14),t&&(ye-=.19*Jt((Ee+.15)*2)),Ze=b,ve=(1-$)*(h?.62:.92),je=.19+.49*$+.06*fe+.04*De,ye*=.74+.26*$}else if(a===4||v||a===55){const P=a===55,E=Math.sin(q*40+D*2+Ve*5);ye=1+.19*Ee+.055*De+.06*D+.024*E+fe*(P?.26:.085),je=.5+.16*fe+.09*De+.06*et,P&&(ye=1+.09*Ee+.1*De+.26*fe),(P||a===9)&&(fe>.78&&(ye+=.23),fe<-.83&&(ye-=.23),je+=.16*fe),t&&(ye-=.24*Jt((et+.38*D+.18*De)*1.8),a===4&&(Ze=A,ve=Jt((.25*Ve+.55*et+.24*D+.22*De+.12*fe-.21)*3),fe>.976&&D>.05&&(ve=1),je-=ve*.13))}else if(d){if(ye=1+(a===1||a===19?.04:.075)*Ee+.035*fe+.02*De,je=.5+.14*fe+.06*De+.08*D,t){const E=Jt(1-q/(.49+.24*et+.12*D+.06*De)),V=Jt((Ee+.07*De-.19)*2);Ze=A,ve=.42*E+.23*V+.11*Jt((D+De-1)*3),ye-=.17*E+.055*V}}else if(a===20){const P=Math.abs(Se%.3-.15),E=Math.abs(q%.3-.15),V=Math.cos(2*de*Math.max(P,E)/.15)+Math.cos(de*(P+E)/.075);je=.48+.18*V+.08*fe,ye=1+.047*V+.025*fe}else if(a===10||a===39){const P=a===10?Se/.25:q/.04,E=P%1<.029;ye=E?.68:1+.034*Math.cos(P*de*5)+.026*fe,je=E?.13:.57+.12*Math.cos(P*de*5)}else if(f){const P=Math.sin(88*de*Se/g+6*Ee+1.8*D+De);ye=1+.2*Ee+.115*P+.05*fe,je=.5+.17*P+.05*fe}else if(a===24||a===58){const P=(Se+q)%.24;je=P<.018?.25:.64,ye=P<.018?.83:1+.04*Ee,t&&(Ze=T,ve=Jt((Ee+.18*De-.39)*3))}else _||/Metal|Esmalte|Acero|Pintura|Rayas|Aluminio|Picaduras/.test(o)?(ye=1+.065*Ee+.03*fe+.02*Math.sin(H*3),je=.5+.065*fe+.04*De,t&&(Ze=T,ve=Jt((.32*Ve+.44*et+.26*De+.17*fe-(_?.36:.48))*3),ye-=.17*Jt((Ee+.35)*1.4),je+=.12*ve)):a>=42&&a<=56&&(ye=1+.19*Ee+.21*fe+.14*De,je=.5+.19*De+.19*fe);const ut=xe*4;for(let P=0;P<3;P++)U[ut+P]=us(Me[P],Ze[P],ve)*ye;U[ut+3]=255,z[xe]=255*Jt(je)}}return{size:p,meters:g,data:U,height:z}}function su(i){const e=i.paleta_srgb_sugerida;return{cal:e.blanco,arena:e.arena,roble:e.madera,oliva:e.oliva,nogal:"#815334",yute:"#C6A574",terracota:"#B56643",ceramica:"#FFF9EE",tierra:"#493629",salvia:"#708746",ocre:"#F5A133",arcilla:"#CE5720",pergamino:"#E9D4AF",espiga:"#A8AE65",lino:"#EDE1C9",algodon:"#FFF9EE",tapiz:"#DBBA92",cuarzo:"#F1E7D9",travertino:"#E4CEAF",gres:"#D6B894",porcelana:"#DAC2A4",bronce:"#443327",carbon:"#332b29",negro:"#242425",acero:"#9DABA9",espejo:"#a2b7b3",cristal:"#739594",visillo:"#BDA98B",luz:"#FFDF9E",tarea:"#FFF8E5",hoja:"#546D37",palma:"#829443",barro:"#BF7044",estudio:"#E35A2D",eje:"#278EBA"}}function tg(i){const t=new Uint8ClampedArray(1048576),n=pi(157),r=i==="roble"||i==="nogal",s=i==="porcelana"||i==="gres",o=Gn(512,3),a=Gn(512,7),u=Gn(512,113),l=Gn(512,29);for(let h=0;h<512;h++)for(let f=0;f<512;f++){const d=h*512+f,_=f*2*Math.PI/512,v=h*2*Math.PI/512,m=o[d]*.48+a[d]*.29+l[d]*.16+u[d]*.07,p=n()-.5;let g=247+m*12+p*8,M=0;if(r){const x=21*_+.56*Math.sin(3*v+2*_)+1.28*Math.sin(6*_)+m*3.4;g=233+Math.sin(x)*8+Math.sin(x*3+m)*6+p*14+19*m-16*Math.pow(Math.abs(Math.sin(x*.5)),14),M=5+4*m}else if(i==="cloth"||i==="visillo"){const x=Math.cos(86*_+.5*Math.sin(62*v))*Math.sin(74*v)+.52*Math.sin(5*_+7*v);g=i==="visillo"?h%6===0?169:240:234+x*19+p*26+m*14}else if(i!=="plaster"){const x=i==="travertino"?7*v+m*2:3*_+2*v+m*6,b=Math.pow(Math.max(0,Math.cos(x)),14);g=242+m*19+u[d]*6-b*8+p*11-10*Math.exp(-Math.abs(a[d]*8+3*l[d]+u[d])),i==="travertino"&&u[d]>.69&&(g-=32),s&&(f<2||h<2)&&(g=192),M=b*3}t[4*d]=g+M,t[4*d+1]=g,t[4*d+2]=g-M,t[4*d+3]=255}const c=new xs(new Uint8Array(t.buffer),512,512);return c.wrapS=c.wrapT=pr,c.colorSpace=Nt,c.magFilter=Gt,c.minFilter=wn,c.generateMipmaps=!0,c.anisotropy=4,c.repeat.set(r?1.4:1/1.2,r?.42:1/1.2),i==="cloth"&&c.repeat.set(2.3,2.3),i==="plaster"&&c.repeat.set(.43,.43),c.needsUpdate=!0,c}function ng(i){const e={},t=new Map;for(const[n,r]of Object.entries(su(i))){const s=["bronce","acero"].includes(n),o=n==="cristal",a=n==="estudio"||n==="eje",u=new hi({name:n,color:r,roughness:o?.15:s?.32:.74,metalness:s?.52:0,transparent:o||a,opacity:o?.32:a?.68:1,depthWrite:!(o||a)});["visillo","lino","tapiz","algodon","oliva","terracota","hoja","salvia","palma","ocre","arcilla","cristal","yute","roble"].includes(n)&&(u.side=It);const l=["algodon","tapiz","oliva","lino","terracota","yute"].includes(n)?"cloth":["cal","arena"].includes(n)?"plaster":n;["cloth","plaster","roble","nogal","porcelana","gres","cuarzo","travertino","visillo"].includes(l)&&(t.has(l)||t.set(l,tg(l)),u.map=u.bumpMap=t.get(l),u.bumpScale=l==="cloth"?.011:l==="plaster"?.006:.007,["cuarzo","porcelana"].includes(l)&&(u.roughness=.47)),n==="cristal"&&(u.metalness=.24,u.envMapIntensity=.77),n==="ceramica"&&(u.roughness=.235),n==="negro"&&(u.roughness=.188),n==="espejo"&&(u.roughness=.14,u.metalness=.24),(["luz","tarea"].includes(n)||a)&&u.emissive.set(r),e[n]=u}return e}const sr=new L;function qt(i,e,t,n,r,s){const o=2*Math.PI*r/4,a=Math.max(s-2*r,0),u=Math.PI/4;sr.copy(e),sr[n]=0,sr.normalize();const l=.5*o/(o+a),c=1-sr.angleTo(i)/u;return Math.sign(sr[t])===1?c*l:a/(o+a)+l+l*(1-c)}class Ua extends qn{constructor(e=1,t=1,n=1,r=2,s=.1){const o=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const u=new L,l=new L,c=new L(e,t,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,_=h.length/6,v=new L,m=.5/o;for(let p=0,g=0;p<h.length;p+=3,g+=2)switch(u.fromArray(h,p),l.copy(u),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),h[p+0]=c.x*Math.sign(u.x)+l.x*s,h[p+1]=c.y*Math.sign(u.y)+l.y*s,h[p+2]=c.z*Math.sign(u.z)+l.z*s,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/_)){case 0:v.set(1,0,0),d[g+0]=qt(v,l,"z","y",s,n),d[g+1]=1-qt(v,l,"y","z",s,t);break;case 1:v.set(-1,0,0),d[g+0]=1-qt(v,l,"z","y",s,n),d[g+1]=1-qt(v,l,"y","z",s,t);break;case 2:v.set(0,1,0),d[g+0]=1-qt(v,l,"x","z",s,e),d[g+1]=qt(v,l,"z","x",s,n);break;case 3:v.set(0,-1,0),d[g+0]=1-qt(v,l,"x","z",s,e),d[g+1]=1-qt(v,l,"z","x",s,n);break;case 4:v.set(0,0,1),d[g+0]=1-qt(v,l,"x","y",s,e),d[g+1]=1-qt(v,l,"y","x",s,t);break;case 5:v.set(0,0,-1),d[g+0]=qt(v,l,"x","y",s,e),d[g+1]=1-qt(v,l,"y","x",s,t);break}}static fromJSON(e){return new Ua(e.width,e.height,e.depth,e.segments,e.radius)}}const ec=new $i(.5,.5,1,24),ig=new $i(.5,.5,1,8),rg=new $i(.5,.31,1,10),sg=new L(0,1,0),lo=new Map,co=Math.PI;function ot(i,e){function t(c,h,f=0,d=0,_=0,v=1,m=1,p=1,g){var R,y;const{position:M,normal:x}=c.attributes,b=new L,A=new L(v,m,p),T=((R=c.index)==null?void 0:R.count)??M.count;for(let S=0;S<T;S+=3){const C=[],I=[];for(let U=S;U<S+3;U++){const z=((y=c.index)==null?void 0:y.getX(U))??U;b.fromBufferAttribute(M,z).multiply(A),g&&b.applyQuaternion(g),C.push(b.x+f,b.y+d,b.z-_),b.fromBufferAttribute(x,z).divide(A).normalize(),g&&b.applyQuaternion(g),I.push(b.x,b.y,b.z)}i.push({id:e,mat:h,xyz:C,normals:I})}}function n(c,h,f,d,_,v,m,p=.46*Math.min(_,v,m),g){const M=Math.min(p,.49*Math.min(_,v,m)),x=[_,v,m,M].join("/");lo.has(x)||lo.set(x,new Ua(_,v,m,M>.018?2:1,M)),t(lo.get(x),c,h,f,d,1,1,1,g)}function r(c,h,f,d,_,v,m){Math.min(_,v,m)>.031&&Math.max(_,v,m)<2.7&&!["luz","tarea","cristal"].includes(c)?n(c,h,f+v/2,d,_,v,m,.008):Ht(i,e,c,[[h-_/2,f,d-m/2],[h+_/2,f+v,d+m/2]])}const s=(c,h,f,d,_,v,m)=>t(ec,c,h,f,d,_,v,m);function o(c,h,f,d,_=!1){const v=new L(...an(...f)).sub(new L(...an(...h))),m=v.length();t(_?rg:c.startsWith("MAT-")?ec:ig,c,...h.map((p,g)=>(p+f[g])/2),d,m,d,new Rn().setFromUnitVectors(sg,v.normalize()))}function a(c,h,f,d,_,v,m,p,g=24){const M=new Ca(p.map(([x,b])=>new ce(x,b)),g);t(M,c,h,f,d,_,v,m)}function u(c,h,f,d){const _=[],v=[];for(let p=0;p<=f;p++)for(let g=0;g<=h;g++){_.push(...an(...d(g/h,p/f)));const M=p*(h+1)+g,x=M+h+1;g<h&&p<f&&v.push(M,M+1,x,x,M+1,x+1)}const m=new Tt;m.setAttribute("position",new rt(_,3)),m.setIndex(v),m.computeVertexNormals(),t(m,c)}function l(c,h,f,d,_="pot"){const v=_==="bed",m=h+(v?0:.26*d);v||(a(_==="pot"?"ceramica":"barro",c,h,f,d,.27*d,d,[[.1,0],[.143,.14],[.174,.5],[.165,.83],[.14,1],[.122,.98],[.12,.9]],16),s("tierra",c,m-.01*d,f,.26*d,.018*d,.26*d));const p=c*31+f*17;for(let g=0;g<14;g++){const M=g*2.4+p,x=Math.cos(M),b=Math.sin(M),A=g%7/6,T=d*(.42-.29*A),R=d*((v?.36:.24)+.48*A);u(["palma","hoja","salvia"][g%3],2,6,(y,S)=>{const C=(y-.5)*d*.155*(.045+Math.sin(co*S)**.76),I=T*(.045+S**1.38);return[c+x*I-b*C,m+R*S+d*(1-A)*.21*Math.sin(co*S)-Math.abs(C)*.36,f+b*I+x*C]})}if(_==="flower"||v&&d>1){o("hoja",[c,m,f],[c,m+.71*d,f],.015*d);for(let g=0;g<5;g++){const M=p+g*2.4;u(g%2?"ocre":"arcilla",2,4,(x,b)=>{const A=(x-.5)*.06*d*(.08+Math.sin(co*b)),T=d*b*(.18-.027*g);return[c+Math.cos(M)*T-Math.sin(M)*A,m+d*(.61+.024*g+b*(.11+.027*g)),f+Math.sin(M)*T+Math.cos(M)*A]})}}}return{block:r,soft:n,round:s,rod:o,plant:l,patch:u,vessel:a}}function Er(i,e,t,n,r){for(let s=0;s<2;s++){const o=a=>[e+.027*Math.sin(7*a+s),t-r*a*(1-.34*s),n+.061*s+.018*Math.cos(11*a)];for(let a=0;a<8;a++){const u=o(a/8);i.rod("hoja",u,o((a+1)/8),.004),i.patch(a%3?"salvia":"hoja",2,4,(l,c)=>{const h=.058*(l-.5)*(.037+Math.sin(c*Math.PI));return[u[0]-.042*c+h,u[1]-.071*c-.009*Math.sin(c*Math.PI),u[2]+(a%2?1:-1)*(.056*c+h)]})}}}function ai({block:i,rod:e,patch:t},n,r,s,o,a,u="rama",l=!1){const c=(_,v,m)=>l?[n+_*o,r+v*a,s-m]:[n-m,r+v*a,s+_*o],h=(_,v,m,p,g)=>i(_,...c(0,-m/2,p),l?v*o:g,m*a,l?g:v*o);h("nogal",1,1,.017,.034),h("algodon",.925,.95,.035,.004),h("pergamino",.74,.81,.039,.004);const f=u==="ave",d=u==="monstera";e("hoja",c(-.065,-.35,.044),c(.05,.29,.044),.008);for(let _=0;_<10;_++){const v=_%2?1:-1,m=_/10,p=d?-.15+.43*m:-.32+.53*m,g=(d?.27:.22)*(.72+.34*Math.sin(m*4)),M=(d?.014:-.054)+.095*m,x=d?-.16+.24*m:f?.29-.12*m:.16,b=(A,T)=>{const R=(A-.5)*(d?.17:.09)*(.03+Math.sin(Math.PI*T)**.65);return c(M+v*(g*T-R*.43),p+T*x+R+.036*Math.sin(Math.PI*T),.046+_*7e-4)};t(["hoja","salvia","palma"][_%3],2,7,b),e("espiga",b(.5,0),b(.5,.82),.002)}if(f)for(let _=0;_<5;_++)t(_%2?"arcilla":"ocre",2,6,(v,m)=>c(.025+(_-2)*.086*m+(_===2?(v-.5)*(.004+.045*Math.sin(Math.PI*m)):0),.18+m*(.17-.045*Math.abs(_))+(v-.5)*(.004+.053*Math.sin(Math.PI*m)),.056+_*6e-4))}function aa({patch:i},e,t,n,r,s,o,a,u=0){for(const l of[-1,1])i(e,10,12,(c,h)=>{const f=(c-.5)*2,d=(h-.5)*2,_=Math.pow(Math.max(0,(1-f*f)*(1-d*d)),.4);return[t+u*f+l*s*.5*_*(1+.045*Math.cos(13*d)*f*f),n+o*.5*f*(1-.08*d*d),r+a*.5*d*(1-.09*f*f)]})}function tc(i,e,t){const n=ot(i.mobiliario,e.zona),{block:r,soft:s,rod:o,plant:a,vessel:u,patch:l}=n,[c,h]=e.cama_m,[f,d,_=2.45]=e.armario_estimado_ancho_fondo_alto??e.armario_estimado_m,v=t?3.33:8.25,m=9.12-h/2,p=t?"tapiz":"terracota";t&&r("yute",m-.23,.151,v,h+.62,.014,c+.71);for(const x of[-1,1])for(const b of[-1,1])r("nogal",m+b*(h/2-.09),.165,v+x*(c/2-.09),.086,.14,.086);r("roble",m,.29,v,h,.13,c+.035),s("algodon",m,.55,v,h,.29,c);function g(x,b,A=!1){const T=2*b-1,R=Math.max(0,Math.abs(T)-.77)/.23,y=A?0:Math.max(0,.14-x)/.14,S=A?.3+x*.51:(x-.14)*(h-.38)/.86,C=.007*Math.cos(49*S+4*T)+.01*Math.sin(16*T+3*S)+.006*Math.cos(37*T-2*S);return[9.12-h+Math.max(0,S)-.084*Math.sin(y*1.5)+R*C,.756+C-(.374*R**1.7+.33*y**1.7)/(1+y*R)+(A?.022:0),v+Math.sign(T)*(Math.min(.77,Math.abs(T))*c/1.54+.077*Math.sin(R*1.6)+R*C+(A?.017*R:0))]}l("algodon",36,32,(x,b)=>g(x,b)),l(p,18,36,(x,b)=>g(x,b,!0));for(const x of[0,1])for(let b=0;b<28;b++){const A=g((b+.5)/28,x,!0);o(p,A,[A[0]+.006*Math.sin(b),A[1]-.084-.013*Math.cos(b*4),A[2]+(x-.5)*.014],.009)}if(s("lino",8.58,.757,v,.28,.079,c+.085),t){r("nogal",9.194,.16,v,.076,1.31,c+1.04);for(let x=-21;x<=21;x++)r("roble",9.14,.19,v+x*.059,.038,1.279,.051);r("luz",9.166,1.476,v,.039,.015,c+1);for(const x of[-1,1])ai(n,9.237,1.98,v+x*.35,.56,.74,x<0?"rama":"monstera")}else ai(n,9.237,1.99,v,.69,.81,"monstera");s("tapiz",9.046,.89,v,.144,1.046,c+.09,.067);for(const x of[-1,1]){aa(n,"algodon",8.852,.965,v+x*c*.24,.27,.57,c*.474,.102),aa(n,"oliva",8.581,.916,v+x*.201,.233,.425,.425,.079);const b=v+x*(c/2+.262);r("roble",8.904,.477,b,.422,.197,.436),r("roble",8.681,.493,b,.026,.164,.41),a(8.87,.675,b,.322),(x===1||!t)&&(o("hoja",[8.87,.764,b],[8.659,.729,b],.006),Er(n,8.659,.729,b,.284)),o("bronce",[9.176,1.28,b],[8.927,1.28,b],.023),o("bronce",[9.106,1.28,b],[9.238,1.28,b],.13),o("bronce",[8.928,1.28,b],[8.928,1.21,b],.022),u("bronce",8.928,1.078,b,.202,.164,.202,[[.5,0],[.461,.45],[.334,.83],[.19,.98],[.053,1]]),n.round("luz",8.928,1.079,b,.197,.011,.197)}const M=t?3:2;for(let x=0;x<M;x++){const b=(x+.5)*f/M,A=x===0?"arena":"roble";t?(r(A,7.23+b,.15,5.71-d/2,f/M-.008,_,d),r("bronce",7.23+b-.24,1,5.7-d,.017,.23,.022)):(r(A,6.07+d/2,.15,7.53+b,d,_,f/M-.008),r("bronce",6.08+d,1,7.53+b-.21,.022,.23,.017))}for(const x of[.15,.15+_-.052])t?r("nogal",8.205,x,5.405,f+.031,.052,d+.028):r("nogal",6.323,x,8.13,d+.025,.052,f+.023);t?(s("bronce",6.105,1.501,v,.076,.818,1.418,.019),ot(i.mobiliario,"Televisor").block("negro",6.149,1.109,v,.014,.784,1.38),a(6.502,.15,2.12,1.15,"clay"),s("ceramica",7.17,2.462,1.773,.9,.278,.224,.04),r("acero",7.17,2.363,1.888,.803,.02,.011)):(r("travertino",7.652,1.067,9.412,1.113,.033,.187),a(7.28,1.1,9.369,.258),Er(n,7.305,1.182,9.297,.343))}function og(i,e){const t=ot(i.mobiliario,"HAB-08"),{block:n,round:r,rod:s,soft:o,plant:a,vessel:u}=t;n("nogal",11.89,.15,3.46,.55,.662,2.36);for(const[g,M]of[[2.58,.6],[4.08,1.12]])n("nogal",11.89,.812,g,.55,.178,M);n("roble",11.28,.15,1.97,1.76,.84,.62),n("cuarzo",11.28,.99,1.97,1.83,.065,.66);for(let g=0;g<4;g++)n("roble",11.594,.235,2.595+g*.58,.038,.75,.568),n("cal",11.27+g*.264,1.79,1.86,.256,.96,.396);for(const[g,M]of[[2.59,.58],[4.08,1.12]])n("cuarzo",11.885,.99,g,.622,.065,M);for(const g of[11.625,12.145])n("cuarzo",g,.99,3.2,.102,.065,.64);n("acero",11.885,.816,3.2,.418,.021,.64);for(const g of[-1,1])n("acero",11.885+.202*g,.831,3.2,.015,.227,.64),n("acero",11.885,.831,3.2+.313*g,.414,.227,.015);s("bronce",[12.132,1.055,3.21],[12.132,1.351,3.21],.032);const l=g=>[12.012+.12*Math.cos(Math.PI*g),1.351+.12*Math.sin(Math.PI*g),3.21];for(let g=0;g<12;g++)s("bronce",l(g/12),l((g+1)/12),.032);s("bronce",l(1),[11.892,1.282,3.21],.039),s("bronce",[12.132,1.122,3.21],[12.132,1.122,3.291],.027),s("bronce",[12.132,1.122,3.291],[12.098,1.248,3.291],.014),n("tarea",11.52,1.769,2.03,1.25,.019,.038),n("roble",11.36,.15,4.99,1.51,.92,.64);for(let g=0;g<29;g++)n("nogal",10.65+g*.051,.19,5.324,.023,.86,.028);n("cuarzo",11.34,1.07,5.063,1.69,.068,.84),n("luz",11.35,1.045,5.35,1.49,.021,.02),n("roble",12,1.138,4.84,.355,1.697,.044),n("roble",12.154,1.138,5.039,.035,1.697,.38),n("roble",11.846,1.138,4.855,.035,1.697,.061);for(let g=0;g<4;g++){const M=1.138+g*.415;n("roble",12,M,5.056,.301,.031,.38),n("luz",12,M+.39,4.91,.286,.014,.014),g%2?a(12,M+.031,5.077,.317):u("ceramica",12,M+.031,5.077,.179,.227,.179,[[.26,0],[.47,.25],[.41,.56],[.22,.76],[.21,1],[.17,1]])}for(let g=0;g<3;g++){const M=11.35+g*.179;r("ceramica",M,1.157,1.836,.117,.204,.117),r("roble",M,1.263,1.836,.121,.019,.121)}o("roble",11.952,1.301,1.736,.234,.49,.042,.02),r("bronce",11.884,.839,3.175,.074,.007,.074);for(let g=0;g<3;g++)n("nogal",11.554,.4+g*.19,3.912,.017,.009,.539);const c=ot(i.electrodomesticos,"Equipos"),{block:h,round:f}=c;h("acero",9.89,.15,2.04,.82,1.97,.73),h("negro",9.89,.86,2.411,.816,.019,.015),h("bronce",10.246,1.02,2.43,.031,.8,.04),h("negro",10.81,1.055,1.99,.72,.025,.49);for(const g of[10.63,10.97])for(const M of[1.88,2.1])f("acero",g,1.084,M,.17,.009,.17);h("acero",10.77,1.83,1.956,.72,.1,.58),h("acero",10.77,1.93,1.85,.31,.97,.27),h("negro",10.82,.36,2.29,.66,.49,.025),h("bronce",10.82,.849,2.291,.668,.102,.046),h("acero",10.82,.764,2.331,.58,.028,.039);for(const g of[10.57,10.664,10.982,11.076])c.rod("acero",[g,.9,2.311],[g,.9,2.358],.046);Er(t,11.804,2.568,5.223,.429),s("hoja",[12,2.51,5.041],[11.804,2.568,5.223],.007);const d=ot(i.cielos_rasos,"Barra");d.block("roble",11.31,2.835,5.05,1.73,.103,.76);for(let g=0;g<e.puestos_barra;g++){const M=10.84+g*.623;for(const x of[-.15,.15]){for(const b of[-.14,.14])s("roble",[M+x*1.22,.15,5.71+b*1.22],[M+x,.846,5.71+b],.046,!0);s("roble",[M+x*1.12,.42,5.55],[M+x*1.12,.42,5.87],.028)}s("roble",[M-.17,.42,5.55],[M+.17,.42,5.55],.033),o("tapiz",M,.875,5.71,.435,.107,.412),o("tapiz",M,1.019,5.885,.424,.307,.085),d.round("bronce",M,2.625,5.04,.013,.42,.013),d.round("bronce",M,2.819,5.04,.108,.031,.108),d.round("luz",M,2.268,5.04,.118,.167,.118);for(let x=0;x<24;x++){const b=Math.PI*x/12,A=(T,R)=>[M+T*Math.cos(b),R,5.04+T*Math.sin(b)];d.rod("yute",A(.187,2.147),A(.133,2.327),.012),d.rod("yute",A(.133,2.327),A(.022,2.438),.012)}for(let x=0;x<10;x++){const b=.187-.008*x-.015*Math.max(0,x-6);d.vessel("roble",M,2.149+x*.03,5.04,b,.009,b,[[1,0],[1,1]],24)}}const[_,v]=e.mesa_estimada_m,m=11.24,p=7.83;u("roble",m,.15,p,.43,.7,.47,[[.49,0],[.48,.06],[.34,.83],[.46,1]]),u("roble",m,.842,p,v,.078,_,[[.005,0],[.474,0],[.5,.4],[.5,.87],[.482,1],[.005,1]],48),a(m,.92,p,.353,"flower"),a(11.816,.15,9.093,1.106,"clay"),c.plant(9.878,2.122,2.045,.453),a(11.878,1.055,4.293,.436,"flower");for(const g of[7.42,8.22])ai(t,12.198,1.816,g,.621,.868,"ave");for(let g=0;g<e.puestos_comedor;g++){const M=g%2?1:-1,x=m+M*.59,b=p+(g<2?-.294:.294);for(const T of[-.15,.15])for(const R of[-.145,.145])s("nogal",[x+T*1.15,.15,b+R*1.15],[x+T,.58,b+R],.046,!0);o("oliva",x,.61,b,.43,.11,.455),t.patch("oliva",20,8,(T,R)=>{const y=T*2*Math.PI,S=Math.cos(y);return[x+M*(.161+.067*R-.089*S*S+.056*Math.sin(y)),.577+R*(.504-.047*S**4),b+S*(.233-.022*R)]}),o("oliva",x+M*.184,1.039,b,.11,.084,.405);const A=m+M*.205;r("yute",A,.924,b,.305,.008,.305),u("ceramica",A,.928,b,.242,.026,.242,[[.31,0],[.5,.89],[.497,1],[.454,1],[.33,.27],[.004,.26]]),s("acero",[A-.086,.959,b],[A+.086,.959,b],.012),r("cristal",m+M*.086,.999,b+(g<2?.111:-.111),.071,.155,.071)}}function ag(i,e){const{block:t,round:n}=ot(i.muros,"Fachada");t("roble",2.76,2.76,-.133,8.58,.129,.26),t("cal",2.76,2.89,-.155,8.62,.21,.307);for(const l of[-1.37,6.91])t("roble",l,0,-.077,.24,2.76,.15);for(const l of[.67,6.795,8.5,11.4]){const c=l<1||e&&l===8.5?-.064:l<7?-.208:-.139;t("bronce",l,1.45,c,.155,.28,.129);for(const h of[1.44,1.74])t("luz",l,h,c,.119,.02,.109)}for(let l=0;l<6;l++)n("luz",-.96+l*1.465,2.749,-.14,.095,.018,.095);const r=ot(i.vegetacion,"Jardineras");r.block("travertino",-.25,-1.08,-.46,2.28,1.22,.87),r.block("tierra",-.25,.14,-.465,2.172,.019,.756);for(let l=0;l<10;l++)r.plant(-1.19+l*.21,.157,-.473+.19*Math.cos(3*l),l%2?.459:.694+.235*Math.cos(l)+.234,"bed");for(let l=0;l<17;l++)r.plant(-1.619,.145,2.51+l*.251,.554+.523*Math.cos(l*3.15)+.32,"bed");for(let l=0;l<11;l++){const c=11.951+.288*l,h=-.462-.394*Math.abs(Math.sin(l)),f=(.65-.5*(c-7.05)/6.9)*h*.5;r.plant(c,f-.038,h,.643+.412*Math.cos(l*2.35),"bed")}for(let l=0;l<15;l++)r.plant(-1.489,0,7.221+l*.62,.61+.314*Math.sin(l*8),"bed");for(const l of[11.03,12.652]){const c=ot(i.vegetacion,"Enredadera");c.block("barro",l,1.594,.178,.388,.26,.203),c.plant(l,1.854,.174,.333,"bed");for(const h of[l,l+.124])c.rod("hoja",[l,1.998,.174],[h,2.011,-.16],.013);Er(c,l,2.011,-.153,.682),Er(c,l+.124,2.011,-.149,.404)}const s=ot(i.cubiertas,"Listones de corredor");for(let l=.2;l<7.05;l+=.157)s.rod("cal",[-1.55,2.249,l],[0,2.549,l],.032);const o=ot(i.cerramientos,"Corredor");for(let l=0;l<3;l++)o.block("travertino",-1.76,0,2.51+l*1.93,.05,2,.43),o.block("bronce",-1.67,1.47,2.51+l*1.93,.16,.25,.13),o.block("luz",-1.67,1.45,2.51+l*1.93,.115,.025,.09);const a=ot(i.mobiliario,"Hamacas"),u=[2.3,4.6,6.85];for(const l of u)a.block("roble",-1.484,0,l,.146,2.285,.143),a.block("bronce",-1.484,0,l,.153,.067,.15),a.rod("bronce",[-1.48,1.558,l],[-1.35,1.558,l],.052);a.block("roble",-1.479,2.185,4.56,.137,.106,4.79),r.block("travertino",-1.566,0,4.59,.058,.178,4.61),r.block("tierra",-1.675,0,4.59,.168,.145,4.61);for(let l=0;l<2;l++){const c=u[l],h=u[l+1]-c,f=(d,_)=>{const v=.125+.75*_,m=Math.sin(Math.PI*v),p=2*d-1;return[-1.35+(.205+.276*p)*m,1.555-(.986-.151*p*p)*m+.017*Math.sin(26*d+4*_)*m,c+h*v]};a.patch("lino",16,32,f);for(const d of[0,1])for(let _=0;_<=10;_++)a.rod("lino",[-1.35,1.555,c+h*d],f(_/10,d),.011);for(let d=0;d<32;d++){const _=f(1,d/32),v=f(1,(d+1)/32),m=[_[0]+.018,_[1]-.104,(_[2]+v[2])/2];a.rod("yute",_,v,.019);for(const p of[_,v])a.rod("lino",p,m,.009);a.rod("lino",m,[m[0],m[1]-.108-.023*Math.sin(d),m[2]],.016,!0)}}}function lg(i,e){const t=ot(i.mobiliario,"Sala"),{block:n,soft:r,round:s,plant:o,patch:a}=t;n("yute",1.319,.003,4.4,2.102,.018,2.83);for(const c of[.366,.903])for(const h of[3.358,5.396])n("nogal",c,.021,h,.076,.119,.076);r("lino",.633,.231,4.38,.859,.245,2.334,.082),r("lino",.348,.587,4.38,.26,.717,2.336,.093);for(const c of[3.301,5.459])r("lino",.676,.439,c,.87,.557,.186,.08);for(let c=0;c<3;c++){const h=3.726+c*.655;r("algodon",.758,.425,h,.653,.198,.648,.068),r("lino",.497,.696,h,.278,.637,.638,.106),c!==1&&aa(t,c?"oliva":"tapiz",.746,.701,h,.211,.435,.414,-.104)}s("nogal",1.639,.206,4.399,.382,.369,.452),r("travertino",1.639,.412,4.399,.661,.095,1.113,.044),n("oliva",1.636,.461,4.125,.293,.034,.221),n("pergamino",1.649,.495,4.115,.284,.026,.215),o(1.608,.461,4.65,.317);for(const c of[1.15,2.205])ai(t,c,1.624,6.745,.833,1.072,c<2?"ave":"monstera",!0);o(.568,0,6.164,1.388,"clay"),n("roble",3.453,.383,4.437,.352,.279,1.929);for(const c of[3.842,4.437,5.032])n("roble",3.262,.401,c,.026,.239,.581);ai(t,3.639,1.529,4.44,.827,.92),o(3.431,.664,5.021,.362);for(const c of[3.321,5.073])a("lino",28,6,(h,f)=>[.208+.047*Math.sin(h*32),.053+2.496*f,c+(h-.5)*.371]);n("roble",.228,2.547,4.193,.105,.09,2.17);const u=ot(i.mobiliario,"Distribuidor");u.plant(4.219,0,2.182,.999,"clay"),ai(u,5.936,1.562,3.145,.676,.91,"rama");const l=ot(i.mobiliario,"Porche");ai(l,3.463,1.578,1.499,.799,.963,"ave",!0),e?l.plant(6.684,0,1.079,1.187,"clay"):l.plant(5.914,0,1.25,.689,"clay");for(const[c,h,f,d,_=0]of[[.013,.16,1.248,.16],[3.157,.16,6.991,.16],[.013,1.489,1.598,1.489],[2.505,1.489,7,1.489],[.16,1.66,.16,6.741],[.16,6.741,3.633,6.741],[3.63,1.66,3.63,5.891],[3.77,1.66,3.77,5.891],[5.93,1.66,5.93,5.77],[3.77,1.66,5.93,1.66],[6.07,1.66,6.07,5.71,.15],[6.07,1.66,8.004,1.66,.15],[8.88,1.66,9.23,1.66,.15],[7.16,5.85,9.226,5.85,.15],[7.16,6.83,9.226,6.83,.15],[6.072,9.44,9.227,9.44,.15],[9.37,1.67,9.37,5.85,.15],[9.37,6.82,9.37,9.44,.15],[10.56,9.44,12.19,9.44,.15],[12.19,5.48,12.19,9.44,.15],[-.01,1.5,-.01,6.898]])l.block("arena",(c+f)/2,_,(h+d)/2,f-c||.019,.082,d-h||.019)}function cg(i,e,t){for(const l of["mobiliario","electrodomesticos","vegetacion","anclajes"])i[l]=[];const n=l=>e.cambios.find(c=>c.zona===l);og(i,n("HAB-08")),tc(i,n("HAB-04"),!0),tc(i,n("HAB-06"),!1),ag(i,t),lg(i,t),t&&ug(i),hg(i);const r=ot(i.cielos_rasos,"Iluminación");for(const[l,c]of[[1.11,3.2],[2.776,3.2],[1.11,5.53],[2.776,5.53],[4.85,2.853],[4.85,5.513],[4.85,8.18],[6.757,2.79],[8.682,2.79],[6.757,4.556],[8.682,4.556],[7.014,8.18],[8.697,8.18],[10.303,8.608],[11.7,8.608],[10.301,6.421],[11.756,6.421],[10.6,3.25],[11.2,7.86],[1,.74],[3.5,.74],[6,.74],[7.69,6.35]])r.round("luz",l,2.929,c,.14,.02,.14);for(const l of[.264,1.386])r.block("roble",3.5,2.832,l,6.95,.108,.112);for(const l of[.193,1.454])r.block("luz",3.5,2.851,l,6.75,.03,.044);const[s,o,a]=e.patio.anclajes_estimados_base;for(const l of[s,o]){const[c,h]=l.anclaje_xz;ot(i.anclajes,l.id).round("estudio",c,.95,h,.28,1.9,.28)}const u=ot(i.anclajes,"Ejes P-07");for(const[l,c]of[s.anclaje_xz,[10.1,16.5],a.origen_centro_primer_frente_xyz.filter((h,f)=>f!==1)])u.rod("eje",[10.1,.2,9.6],[l,.2,c],.047)}function ug(i){const{block:e,soft:t,round:n,rod:r,plant:s,vessel:o,patch:a}=ot(i.mobiliario,"SUITE");e("travertino",10.01,.151,.81,1.02,.042,1.35),e("cristal",9.49,.19,.47,.017,2.14,.69),e("bronce",9.49,.19,.806,.026,2.15,.024),e("bronce",9.49,2.31,.81,.034,.033,1.36),r("bronce",[10.46,2.33,.78],[10.025,2.33,.78],.034),r("bronce",[10.46,2.33,.78],[10.46,1.11,.78],.032),n("bronce",10.025,2.3,.78,.27,.035,.27),r("bronce",[10.52,1.089,.78],[10.406,1.089,.78],.126),r("bronce",[10.404,1.089,.78],[10.404,1.229,.78],.022),r("bronce",[10.45,1.361,1.031],[10.45,1.954,1.031],.026),r("bronce",[10.45,1.627,1.031],[10.382,1.889,1.031],.046);const u=c=>[10.407-.068*Math.sin(c*Math.PI),1.086+.55*c-.671*Math.sin(c*Math.PI),.78+.25*c];for(let c=0;c<20;c++)r("bronce",u(c/20),u((c+1)/20),.014);for(const c of[1.024,1.344])r("bronce",[9.49,c,.726],[9.435,c,.726],.017);r("bronce",[9.435,1.024,.726],[9.435,1.344,.726],.021),e("acero",10,.193,.332,.704,.004,.055),e("negro",10,.197,.332,.655,.003,.012),e("arena",9.99,1.122,.13,.62,.41,.018),e("tarea",9.99,1.52,.182,.62,.014,.104);for(let c=0;c<3;c++)n("bronce",9.86+c*.13,1.366,.19,.034,.05,.034);e("travertino",9.99,1.06,.2,.62,.063,.155);for(let c=0;c<3;c++)n(c===1?"nogal":"lino",9.86+c*.13,1.22,.19,.084,.25,.084);for(const c of[8.47,9.15])for(const h of[.47,.72])e("roble",c,h,.366,.672,.24,.46);e("cuarzo",8.81,.965,.36,1.39,.056,.48),o("ceramica",8.81,1.019,.406,.609,.081,.317,[[.39,0],[.492,.79],[.5,.95],[.486,1],[.451,.982],[.398,.34],[.293,.114],[.006,.108]],40),n("acero",8.81,1.031,.406,.043,.009,.043),n("ceramica",9.277,1.114,.369,.084,.183,.084),n("bronce",9.277,1.223,.369,.027,.043,.027),r("bronce",[9.277,1.244,.369],[9.208,1.244,.369],.013),r("bronce",[8.81,1.28,.37],[8.81,1.236,.37],.026),r("bronce",[8.048,1.709,.125],[8.048,1.709,.231],.048),a("oliva",16,9,(c,h)=>[8.048+(c-.5)*(.058+.193*h),1.712-h*(.46+.04*Math.sin(8*c)),.221+.022*Math.sin(18*c+h)]),r("bronce",[8.81,1.01,.21],[8.81,1.28,.21],.028),r("bronce",[8.81,1.28,.21],[8.81,1.28,.37],.028),e("luz",8.81,.455,.36,1.22,.02,.34),s(8.3,1.022,.38,.36),t("ceramica",7.62,.618,.244,.414,.911,.226,.047),n("acero",7.62,1.077,.235,.069,.012,.069),o("ceramica",7.62,.15,.552,.427,.437,.601,[[.34,0],[.35,.21],[.422,.58],[.495,.868],[.5,1],[.005,1]],32),o("ceramica",7.62,.594,.552,.43,.044,.603,[[.472,0],[.499,.44],[.487,.9],[.39,1],[.005,1]],32);for(const c of[7.431,7.808])e("roble",c,1.49,.27,.371,.91,.29);e("travertino",7.996,.15,.142,.033,1.075,.044),e("travertino",7.614,1.202,.162,.793,.033,.078);const l=ot(i.cielos_rasos,"Luz de baño");for(const c of[7.65,8.81,9.94])l.round("tarea",c,2.925,.8,.132,.024,.132)}function hg(i){const{block:e,round:t,rod:n,plant:r,soft:s}=ot(i.mobiliario,"Patio"),o=10.91,a=14.83;for(let c=-3;c<=3;c++)e("roble",o,.746,a+.13*c,2.02,.078,.125);for(const c of[-1,1]){for(const h of[-1,1])e("bronce",o+c*.78,0,a+h*.34,.066,.75,.066);for(let h=-1;h<=1;h++){const f=o+h*.67,d=a+c*.766;for(const _ of[-.17,.17])for(const v of[-.17,.17])n("nogal",[f+_*1.149,0,d+v*1.14],[f+_,.45,d+v],.04,!0);s("oliva",f,.466,d,.466,.084,.455);for(const _ of[-.192,.192])n("roble",[f+_,.448,d+.18*c],[f+_,.876,d+.24*c],.035);for(let _=0;_<3;_++)s("roble",f,.674+_*.084,d+(.21+_*.012)*c,.445,.069,.036,.014);t("yute",f,.828,a+c*.259,.313,.008,.313),t("ceramica",f,.843,a+c*.259,.238,.019,.238)}}r(o,.824,a,.39,"flower"),e("travertino",12.72,.01,16.52,2.12,.87,.65),e("negro",12.72,.88,16.51,2.18,.074,.7),e("bronce",12.46,.96,16.5,1.06,.23,.55),ot(i.mobiliario,"Brasas").block("carbon",12.46,1.19,16.5,.97,.012,.46);for(let c=0;c<13;c++)e("acero",12.01+c*.076,1.192,16.5,.019,.021,.485);e("roble",13.305,.956,16.509,.325,.032,.393);for(let c=0;c<3;c++)n("bronce",[12.156+c*.29,1.053,16.247],[12.156+c*.29,1.053,16.154],.071);for(let c=.65;c<9.72;c+=.435)ot(i.vegetacion,"Fondo").plant(c,0,16.476,.95+.382*Math.cos(5.713*c),"bed");const u=ot(i.cerramientos,"Apliques de patio");for(const c of[2,5.9,9.8,13.39])u.block("travertino",c,0,16.89,.67,2,.06),u.block("bronce",c,1.48,16.81,.18,.26,.125),u.block("luz",c,1.46,16.81,.144,.02,.117);for(const c of[11,13.92,7.27])r(c,0,16.46,.87);const l=ot(i.pisos,"Camino exterior");for(let c=0;c<6;c++)l.block("travertino",10.1,.003,10.03+c*.574,1.09,.013,.461);for(let c=0;c<6;c++)l.block("travertino",9.14-c*.84,.003,11.65,.744,.013,.59)}function dg(i,e,t=!0){const n=structuredClone(i),r=n.niveles[0];for(const[c,h]of[[n.habitaciones,e.zonas_base],[r.aberturas,e.vanos_base]])for(const f of h){const d=c.find(_=>_.id===f.id);if(!d||Object.keys(f).some(_=>JSON.stringify(f[_])!==JSON.stringify(d[_])))throw Error("Revisar referencia de Moderno "+f.id)}for(const[c,h]of Object.entries(su(e)))n.materiales[c]={color_hex:h};const o=e.cambios.find(c=>c.zona==="frente").cierre_en_z,a=r.muros.find(c=>c.id==="REJ-C");delete a.patrones,Object.assign(a,{desde:[-1.55,o],hasta:[7.05,o],espesor:.15,normal_interior:[0,1]}),r.muros.push({id:"LAT-M",desde:[-1.55,.15],hasta:[-1.55,2.3],espesor:.12,normal_interior:[1,0],y_base:0});for(const c of r.muros)c.y_coronacion_extremos=c.id==="LAT-M"?[2.32,2.32]:[3.05,3.05],c.material=c.material_interior="cal",delete c.tramos_acabado_exterior_z;const u=r.aberturas.find(c=>c.id==="P-10");Object.assign(u,{segmento_xz:[[1.25,o],[3.15,o]],ancho:1.9,alto:2.35}),r.aberturas.push({id:"V-M",muro:a.id,segmento_xz:[[3.53,o],[6.61,o]],ancho:3.08,alto:1.44,y_inferior:.78,zonas:["HAB-01"]}),n.habitaciones.find(c=>c.id==="HAB-01").aberturas.push("V-M"),r.herreria.paños=[],r.elementos_estructurales=r.elementos_estructurales.filter(c=>c.id==="ESC-01"||c.id.startsWith("POSTE-")&&+c.id.slice(-1)>2);for(const c of r.elementos_estructurales)c.material="roble";for(const c of r.pisos)c.id!=="PIS-05"&&(c.material=["PIS-01","PIS-09"].includes(c.id)?"gres":"porcelana");t&&H_(n,e);const l=r.techos.find(c=>c.id==="CUB-002");l.material="arena";for(const c of l.vertices.slice(0,2))c[2]=.15;for(const c of[l.vertices[0],l.vertices[3]])c[0]=-1.55;r.techos=[l,...r.pisos.filter(c=>c.id!=="PIS-09").map(c=>({id:"LOSA-"+c.id,material:"cal",espesor:.19,vertices:c.limites.map(([h,f])=>[h,3.05,f])}))];for(const c of n.terreno_y_exterior.cerramientos)["CER-001","CER-002","CER-008"].includes(c.id)&&(c.material_interior=c.material_exterior="arena");return iu(n),n}function fg(i,e){for(const{id:n,segmento_xz:[[r,s],[o,a]],alto:u,y_inferior:l,ancho:c}of i.aberturas){let m=function(M,x,b,A,T,R,y){const S=(C,I,U)=>r===o?[d+v+U,l+I,_+C]:[d+C,l+I,_+v+U];Ht(e,n,M,[S(x,b,A),S(T,R,y)])};var t=m;if(["P-02","P-06","P-08","P-09"].includes(n))continue;const h=n.startsWith("V"),f=n==="P-10",d=Math.min(r,o),_=Math.min(s,a),v=["P-03","P-04","P-05"].includes(n)?0:["V-05","V-06","V-07","V-08","P-07"].includes(n)?-.075:.075,p=ot(e,n),g=h?"bronce":"nogal";for(const M of[0,c-.045])m(g,M,0,-.049,M+.045,u,.049);if(m(g,.045,u-.045,-.049,c-.045,u,.049),h){m(g,.045,0,-.049,c-.045,.045,.049);const M=n==="V-M"?3:c>1?2:1;for(let x=1;x<M;x++)m(g,x*c/M-.018,.045,-.04,x*c/M+.018,u-.045,.04);if(m("cristal",.045,.045,-.006,c-.045,u-.045,.006),(n==="V-M"||n==="V-05"||n==="V-06")&&m("visillo",.045,n==="V-06"?u*.68:.045,n==="V-M"?.052:-.06,c-.045,u-.045,n==="V-M"?.06:-.052),n==="V-06"||n==="V-M"){const x=_+v+(n==="V-M"?.063:-.063),b=l+(n==="V-06"?u*.68:.045),A=n==="V-06"?4:13;for(let T=0;T<A;T++){const R=(l+u-.045-b)/A;p.patch("visillo",5,5,(y,S)=>[d+.044+(c-.088)*y,b+(T+S)*R-.008*Math.sin(Math.PI*y),x+(n==="V-M"?1:-1)*(.008+.02*Math.sin(S*Math.PI))])}}}else{const M=f?2:1;for(let x=0;x<M;x++){const b=.045+(c-.09)*x/M,A=b+(c-.09)/M,T=e.length;m("roble",b+.003,.008,-.032,A-.003,u-.045,.032);for(const R of[-1,1]){const y=(C,I,U)=>[d+C,l+I,_+v+R*U];if(n==="P-07")for(let C=-.6;C<1.97;C+=.295){const I=Math.max(b+.016,b+.016-C),U=Math.min(A-.016,b+u-.061-C);U>I&&p.rod("nogal",y(I,C+I-b,.032),y(U,C+U-b,.032),.008)}else if(f)for(let C=b+.129;C<A-.022;C+=.129)p.rod("nogal",y(C,.015,.032),y(C,u-.049,.032),.008);const S=x||n==="P-05"?b+.09:A-.09;if(f){for(const C of[.933,1.664])p.rod("bronce",y(S,C,.032),y(S,C,.102),.027);p.rod("bronce",y(S,.846,.102),y(S,1.76,.102),.038)}else n==="P-11"?p.block("bronce",...y(S,.854,.033),.037,.181,.008):(p.rod("bronce",y(S,.98,.031),y(S,.98,.049),.073),p.rod("bronce",y(S,.98,.043),y(S,.98,.098),.028),p.rod("bronce",y(S,.98,.095),y(S+(n==="P-05"?.117:-.117),.98,.095),.024))}for(let R=T;R<e.length;R++)e[R].leaf=x?n+"/right":n}}}}function pg(i,e){const t=e.escaleras,n=i.calle.perfil_xy,r=4.8,s=r+6.8*2/3,o=d=>{const _=n.findIndex(([M])=>M>=d),[v,m]=n[_-1],[p,g]=n[_];return en(m,g,(d-v)/(p-v))},a=d=>o(s)*(d-r)/(s-r),u=(d,_,v,m,p,g,M,x="gres")=>ji(t,d,x,[[_,g,m],[v,M,m],[v,M,p],[_,g,p]],-1.28);u("Descanso",.94,3.36,-.65,0,0,0),u("Giro",3.36,r,-2,0,0,0);for(let d=0;d<5;d++){const _=-2+d*.27,v=o(2.2)*(4-d)/5;u("ESC-EXT-001",.94,3.36,_,_+.27,v,v),Ht(t,"Peldaños","luz",[[1,v-.038,_-.009],[3.3,v-.023,_]])}const l=s-1.35;u("Rampa",r,l,-2,0,0,a(l)),u("Rampa",l,s,-1.45,0,a(l),a(s)),ji(t,"Rampa","gres",[[l,o(l),-2],[s,o(s),-2],[s,a(s),-1.45],[l,a(l),-1.45]],-1.28),gt(t,"Rampa","gres",[[l,o(l),-2],[l,a(l),-2],[l,a(l),-1.45]],[1,0,0]),gt(e.terreno,"Jardín","MAT-059",[[s,o(s),-2],[s,o(s),0],[s,0,0]],[-1,0,0]),gt(t,"Zócalo de fachada","arena",[[r,0,0],[s,a(s),0],[s,0,0]],[0,0,-1]);const c=ot(t,"Pasamanos");for(const d of[-1.935,-.105]){const _=d<-1?3.523:3.54,v=d<-1?l:s-.104,m=g=>a(Math.max(r,g)),p=(g,M)=>[g,m(g)+M,d];c.rod("bronce",p(_,.871),p(r,.871),.045),c.rod("bronce",p(r,.871),p(v,.871),.045);for(const g of[_,r,(r+v)/2,v])c.rod("bronce",p(g,0),p(g,.877),.036),c.round("bronce",...p(g,.016),.105,.028,.105)}const[[h],[f]]=i.terreno.franja_frontal;for(const[d,_]of[[h,.94],[s,13.95],[13.95,f]])gt(e.terreno,"Jardín","MAT-059",[[d,o(d),-2],[_,o(_),-2],[_,0,0],[d,0,0]],[0,1,0])}function mg(i,e,t=!0){const n=dg(i,e,t),r=n.niveles[0],s=ru(n);s.aberturas=[],fg(r,s.aberturas),s.escaleras=s.escaleras.filter(o=>o.id==="ESC-EXT-002"),s.terreno=s.terreno.filter(o=>o.id!=="Franja frontal"),pg(n.terreno_y_exterior,s),s.cielos_rasos=[];for(const o of r.pisos.filter(a=>a.id!=="PIS-09")){const[[a,u],,[l,c]]=o.limites;Ht(s.cielos_rasos,"Cielo "+o.id,"cal",[[a,2.94,u],[l,3.045,c]])}return cg(s,e,t),s}class _g extends Uc{constructor(){super();const e=new qn;e.deleteAttribute("uv");const t=new hi({side:Dt}),n=new hi,r=new qc(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);const s=new ct(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);const o=new Nc(e,n,6),a=new vt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);const u=new ct(e,Ii(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);const l=new ct(e,Ii(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);const c=new ct(e,Ii(17));c.position.set(14.904,12.198,-1.832),c.scale.set(.15,4.265,6.331),this.add(c);const h=new ct(e,Ii(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);const f=new ct(e,Ii(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);const d=new ct(e,Ii(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Ii(i){return new Ud({color:0,emissive:16777215,emissiveIntensity:i})}function gg(i){const t=new Uint8Array(36864);for(let r=0;r<96;r++)for(let s=0;s<96;s++){const o=Math.abs(2*(s+.5)/96-1),a=Math.abs(2*(r+.5)/96-1),u=i==="aplique"?(1-a)**2*Math.exp(-6*(o/(.22+a))**2):i==="linea"?(1-o**12)*(1-a)**2:Math.max(0,1-o**3-a**3)**2;t.set([255,255,255,Math.round(255*u)],4*(r*96+s))}const n=new xs(t,96,96);return n.magFilter=n.minFilter=Gt,n.needsUpdate=!0,n}function vg(i,e){const t=new nn,n=new nn,r=new nn,s=new nn;t.add(n,r,s),i.add(t);const o=new Cr;function a(d,_,v){const m=new vs({map:gg(d),color:_,transparent:!0,depthWrite:!1,opacity:v,side:It});return d!=="apoyo"&&(m.blending=po),m}const u=a("apoyo",3218704,.37),l=a("aplique",16758865,.54),c=a("linea",16757847,.48);function h(d,_,v,m,p,g,M,x="floor"){const b=new ct(o,_);b.name="Iluminación indirecta",b.position.set(v,m,-p),x==="floor"&&(b.rotation.x=-Math.PI/2),x==="side"&&(b.rotation.y=Math.PI/2),b.scale.set(g,M,1),d.add(b)}for(const[d,_,v,m,p]of[[8.1,.167,3.33,2.62,2.134],[8.19,.152,8.25,2.42,1.967],[11.25,.153,7.83,1.914,1.697],[11.23,.152,5.564,1.766,1.138],[.777,.023,4.408,1.158,2.702],[1.634,.024,4.39,.953,1.344],[6.428,.153,2.02,.71,.694],[11.818,.152,9.076,.69,.68],[10.91,.004,14.83,3.086,2.462]])h(n,u,d,_,v,m,p);for(const[d,_]of[[.67,-.003],[6.795,-.155],[11.4,-.078]])h(r,l,d,1.601,_,.852,2.285,"wall");for(const d of[2.51,4.44,6.37])h(r,l,-1.732,1.606,d,.8,1.88,"side");for(const d of[.238,1.403])h(r,c,3.5,2.937,d,6.978,.394);h(r,c,9.235,1.497,3.33,2.71,.806,"side");for(const d of[2.318,4.342])h(r,l,9.118,1.09,d,.687,1.224,"side");h(r,c,11.346,1.044,5.343,1.604,.829,"wall"),h(s,c,8.807,.154,.431,1.538,.975),h(s,l,8.5,1.601,-.003,.852,2.285,"wall");let f=null;if(e.isWebGLRenderer){const d=new ra(e),_=new _g;f=d.fromScene(_,.04).texture,_.dispose(),d.dispose()}return(d,_,v)=>{i.environment=d?f:null,i.environmentIntensity=_.atardecer?.08:.19,t.visible=d,n.visible=v.mobiliario.visible&&v.pisos.visible,r.visible=_.ambiental&&v.muros.visible&&v.mobiliario.visible,s.visible=r.visible&&_.bath}}class bs extends ct{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Ft;const n=this,r=t.color!==void 0?new Be(t.color):new Be(8355711),s=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,u=t.shader||bs.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,c=new An,h=new L,f=new L,d=new L,_=new Qe,v=new L(0,0,-1),m=new Je,p=new L,g=new L,M=new Je,x=new Qe,b=this.camera,A=new Yn(s,o,{samples:l,type:Yi}),T=new _n({name:u.name!==void 0?u.name:"unspecified",uniforms:Ic.clone(u.uniforms),fragmentShader:u.fragmentShader,vertexShader:u.vertexShader});T.uniforms.tDiffuse.value=A.texture,T.uniforms.color.value=r,T.uniforms.textureMatrix.value=x,this.material=T,this.onBeforeRender=function(R,y,S){if(f.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(S.matrixWorld),_.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(_),p.subVectors(f,d),p.dot(h)>0===!0&&this.forceUpdate===!1)return;p.reflect(h).negate(),p.add(f),_.extractRotation(S.matrixWorld),v.set(0,0,-1),v.applyMatrix4(_),v.add(d),g.subVectors(f,v),g.reflect(h).negate(),g.add(f),b.position.copy(p),b.up.set(0,1,0),b.up.applyMatrix4(_),b.up.reflect(h),b.lookAt(g),b.far=S.far,b.updateMatrixWorld(),b.projectionMatrix.copy(S.projectionMatrix),x.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),x.multiply(b.projectionMatrix),x.multiply(b.matrixWorldInverse),x.multiply(n.matrixWorld),c.setFromNormalAndCoplanarPoint(h,f),c.applyMatrix4(b.matrixWorldInverse),m.set(c.normal.x,c.normal.y,c.normal.z,c.constant);const I=b.projectionMatrix;M.x=(Math.sign(m.x)+I.elements[8])/I.elements[0],M.y=(Math.sign(m.y)+I.elements[9])/I.elements[5],M.z=-1,M.w=(1+I.elements[10])/I.elements[14],m.multiplyScalar(2/m.dot(M)),I.elements[2]=m.x,I.elements[6]=m.y,I.elements[10]=m.z+1-a,I.elements[14]=m.w,n.visible=!1;const U=R.getRenderTarget(),z=R.xr.enabled,F=R.shadowMap.autoUpdate;R.xr.enabled=!1,R.shadowMap.autoUpdate=!1,R.setRenderTarget(A),R.state.buffers.depth.setMask(!0),R.autoClear===!1&&R.clear(),R.render(y,b),R.xr.enabled=z,R.shadowMap.autoUpdate=F,R.setRenderTarget(U);const O=S.viewport;O!==void 0&&R.state.viewport(O),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return A},this.dispose=function(){A.dispose(),n.material.dispose()}}}bs.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function nc(i,e,t){const n=i/2,r=e/2,s=new Hc;return s.moveTo(-n+t,-r),s.lineTo(n-t,-r),s.quadraticCurveTo(n,-r,n,-r+t),s.lineTo(n,r-t),s.quadraticCurveTo(n,r,n-t,r),s.lineTo(-n+t,r),s.quadraticCurveTo(-n,r,-n,r-t),s.lineTo(-n,-r+t),s.quadraticCurveTo(-n,-r,-n+t,-r),new Ra(s)}function xg(i,e){const t=new ct(nc(1.306,.983,.145),e.tarea),n=nc(1.26,.938,.122),r=new ct(n,e.espejo),s=new bs(n,{textureWidth:640,textureHeight:480,multisample:0,color:12368567});s.getRenderTarget().texture.type=ln;for(const[o,a]of[t,r,s].entries())a.position.set(8.8,1.8,-.159-.004*o),a.rotation.y=Math.PI,a.name="Espejo del baño",i.add(a);return(o,a)=>{const{x:u,y:l,z:c}=o.position,h=u>6.05&&u<10.65&&c<-.167&&c>-5.72&&l<3;t.visible=a,s.visible=a&&h,r.visible=a&&!h}}function Mg(i,e){const t=i.habitaciones.find(s=>s.id===e.zona),n=bt(t.limites),r=n.map(s=>s.slice());for(const s of i.niveles[0].muros){if(s.patrones)continue;const o=s.desde[0]===s.hasta[0]?0:1,a=n[o].indexOf(s.desde[o]),[u,l]=bt([s.desde,s.hasta])[1-o];if(a<0||l<=n[1-o][0]||u>=n[1-o][1])continue;const c=a?-1:1;s.normal_interior&&s.normal_interior[o]!==c||(r[o][a]=n[o][a]+c*s.espesor*(s.normal_interior?1:.5))}return r}function yg(i){const e=[];for(const t of i.niveles[0].cielos_rasos){const[[n,r],[s,o]]=Mg(i,t),[a,u]=t.modulo_xz,{y:l,espesor:c,ancho_perfil:h,perfil:f,id:d}=t,_=f?h/2:0,v=(m,p,g)=>(m==null?void 0:m[0])===p&&m[1]===g;for(let m=0;n+m*a<r-1e-6;m++){const p=n+m*a,g=Math.min(p+a,r);f&&Ht(e,d,f,[[p-_,l-c,s],[p+_,l+c,o]]);for(let M=0;s+M*u<o-1e-6;M++){const x=s+M*u,b=Math.min(x+u,o);if(g-p<=2*_||b-x<=2*_||(f&&Ht(e,d,f,[[p+_,l-c,x-_],[g-_,l+c,x+_]]),t.huecos_actuales.some(R=>v(R,m,M))))continue;const A=v(t.inclinado_actual,m,M)?h:0,T=[[p+_,l+c,x+_],[g-_,l+c,x+_],[g-_,l+c-A,b-_],[p+_,l+c-A,b-_]];ji(e,d,t.material,T,T.map(R=>R[1]-c))}}}return e}function bg(i){const e=i.vegetacion.find(a=>a.id==="VEG-005"),[t,n]=e.anclaje_xz,r=i.terreno.y_patio,s=pi(5),o=[];for(let a=0;a<320;a++){const u=2*Math.PI*s(),l=Math.sqrt(s())*e.diametro/2,c=t+l*Math.cos(u),h=n+l*Math.sin(u);for(let f=0;f<4;f++){const d=e.altura*(.35+.65*s()),_=u+f*1.57,v=Math.cos(_)*d*.08,m=Math.sin(_)*d*.08,p=[...an(c-v,r,h-m),...an(c+v,r,h+m),...an(c-5*m,r+d,h+5*v)];o.push({id:e.id,mat:e.materiales[a%e.materiales.length],xyz:p})}}return o}const Sg=new qn().toNonIndexed(),Eg=new L(0,1,0),zn=(i,e,t)=>new L(...an(i,e,t));function Bn(i,e,t,n,r,s,o=s){const a=r.clone().sub(n),u=new L(s,a.length(),o),l=new Rn().setFromUnitVectors(Eg,a.normalize()),c=new Qe().compose(n.clone().lerp(r,.5),l,u),h=Sg.attributes.position;for(let f=0;f<h.count;f+=3){const d=[];for(let _=f;_<f+3;_++)d.push(...new L().fromBufferAttribute(h,_).applyMatrix4(c).toArray());i.push({id:e,mat:t,xyz:d})}}function Ag(i,e){var c;const t=[],n=i.herreria,r=n.marco;function s(h,f,d,_,v,m=[],p=!1){const[[g,M],[x,b]]=f,A=Math.hypot(x-g,b-M),T=(C,I)=>zn(en(g,x,C/A),d+I,en(M,b,C/A)),R=C=>en(..._,C/A),y=(C,I,U,z,F)=>Bn(t,h,v,T(C,I),T(U,z),F);y(0,r/2,A,r/2,r),y(0,_[0]-r/2,A,_[1]-r/2,r);for(const C of[r/2,A-r/2])y(C,r,C,R(C)-r,r);if(m.includes(4)){const[C,I]=n.patrones.find(F=>F.id==="ORN-004").reticula,U=A/C,z=_[0]/I;for(let F=0;F<C;F++)for(let O=0;O<I;O++)F&&y(F*U,O*z,F*U,(O+1)*z,n.barrote),O&&y(F*U,O*z,(F+1)*U,O*z,n.barrote),y(F*U,O*z,(F+1)*U,(O+1)*z,n.diametro_ornamento),y(F*U,(O+1)*z,(F+1)*U,O*z,n.diametro_ornamento);return}const S=Math.round(A/n.separacion_ejes);for(let C=1;C<S;C++){const I=C*A/S;y(I,r,I,R(I)-r,n.barrote)}if(!p)for(const C of m){const I=n.patrones.find(z=>z.id==="ORN-00"+C);if(!(I!=null&&I.paso))continue;const U=Math.max(1,Math.floor(A/I.paso));for(let z=0;z<U;z++){const F=A/2+(z-(U-1)/2)*I.paso,O=I.centro_y_rel;for(const X of[-1,1]){if(C===2){const oe=F+X*I.ancho/2;y(F,O-I.alto/2,oe,O,n.diametro_ornamento),y(oe,O,F,O+I.alto/2,n.diametro_ornamento)}const G=C===1?I.alto/2:n.marco,Q=C===1?O:O+X*I.alto/2;let te=[F,Q];for(let oe=1;oe<=16;oe++){const W=oe/16,Z=G*(1-.82*W),de=[F+X*(G-Z*Math.cos(8*W)),Q+X*Z*Math.sin(8*W)];y(...te,...de,n.diametro_ornamento),te=de}}}}}for(const h of n.paños)s(h.id,[h.desde,h.hasta],0,h.alturas,n.material,h.ornamentos);const o=(h,f)=>{const d=t.length;f();for(let _=d;_<t.length;_++)t[_].leaf=h},a=i.aberturas.find(h=>h.id==="P-10"),u=i.muros.find(h=>h.id===a.muro),l=[u.desde,...a.segmento_xz,u.hasta];for(let h=0;h<3;h++){const f=()=>s(h===1?a.id:u.id,[l[h],l[h+1]],u.y_base,u.y_coronacion_extremos,u.material,[1,2]);h===1?o(a.id,f):f()}for(const h of i.aberturas){const{id:f,segmento_xz:d,ancho:_,alto:v,y_inferior:m}=h,[[p,g],[M,x]]=d,b=(p+M)/2,A=(g+x)/2,T=i.muros.find(C=>C.id===h.muro),[R,y]=T.normal_interior??[0,0],S=(C,I=0)=>zn(b+R*I,C,A+y*I);if(h.protector&&(s(f,d,m,[v,v],h.material,((c=h.detalle)==null?void 0:c.patron)==="ORN-004"?[4]:[],!0),h.vidrio===!0)){const C=T.espesor/2,I=h.detalle.vidrio,U=e[I].espesor;Bn(t,f,I,S(m+r,C),S(m+v-r,C),p===M?U:_-2*r,p===M?_-2*r:U)}if(f==="P-07"){o(f,()=>s(f,d,m,[v,v],h.reja));for(const X of[p+r/2,M-r/2])Bn(t,f,h.material,zn(X,m,g+y*T.espesor/2),zn(X,m+v,g+y*T.espesor/2),r);Bn(t,f,h.material,S(m+v-r,T.espesor/2),S(m+v,T.espesor/2),_-2*r,r);const{centro_xyz:C,normal_xz:I,inclinacion_grados:U}=h.actual,z=zn(...C),F=U*Math.PI/180,O=zn(-I[0]*Math.sin(F),Math.cos(F),-I[1]*Math.sin(F));Bn(t,f,h.hoja,z.clone().addScaledVector(O,-v/2),z.clone().addScaledVector(O,v/2),r,_)}if(["P-01","P-03","P-04","P-05"].includes(f)){const C=T.espesor/2,I=h.material,U=h.marco??h.material;for(const[z,F]of d){const O=en(z,b,r/_)+R*C,X=en(F,A,r/_)+y*C;Bn(t,f,U,zn(O,m,X),zn(O,m+v,X),r)}Bn(t,f,U,S(m+v-r,C),S(m+v,C),_-2*r,r),o(f,()=>Bn(t,f,I,S(m,C),S(m+v-r,C),_-2*r,r))}}return t}function Tg(i){const{position:e,normal:t}=i.attributes,n=new Float32Array(e.count*2);for(let r=0;r<e.count;r++){const s=Math.abs(t.getY(r))>.707,o=!s&&Math.abs(t.getX(r))>Math.abs(t.getZ(r));n[2*r]=o?-e.getZ(r):e.getX(r),n[2*r+1]=s?-e.getZ(r):e.getY(r)}i.setAttribute("uv",new rt(n,2))}function wg(i,e,t){const n=pi(411);i.strokeStyle="rgba(35,25,20,.48)",i.lineWidth=.002*e/t;for(let r=0;r<7;r++){let s=n()*e,o=n()*e,a=n()*2*Math.PI;i.beginPath(),i.moveTo(s,o);for(let u=0;u<34;u++)a+=(n()-.5)*1.5,s+=Math.cos(a)*6,o+=Math.sin(a)*6,i.lineTo(s,o);i.stroke()}}function Cg(i,e,t=4){const n=new Map;return(r,s,o=!1,a=!1)=>{o&&!s&&(r="MAT-059");const u=i[r],l=s&&!/MAT-(010|020|021|030|045|049|050|051|055|059)$/.test(r),c=[r,l,o,a].join("/");if(n.has(c))return n.get(c);const h={name:r,roughness:u.rugosidad,metalness:u.metalicidad};if(u.transmision){const A=new Ld({...h,color:u.color_hex,transmission:u.transmision,ior:u.ior,thickness:u.espesor});return n.set(c,A),A}const{size:f,meters:d,data:_,height:v}=eg(r,i,l,o&&l?e.pesos_actual:null,a),m=document.createElement("canvas");m.width=m.height=f;const p=m.getContext("2d");p.putImageData(new ImageData(_,f,f),0,0),l&&r==="MAT-004"&&wg(p,f,d);const g=new ed(m);g.flipY=!1,g.colorSpace=Nt;const M=new xs(v,f,f,gs);for(const A of[g,M])A.wrapS=A.wrapT=pr,A.repeat.set(1/d,1/d),A.generateMipmaps=!0,A.magFilter=Gt,A.minFilter=wn,A.anisotropy=t,A.needsUpdate=!0;const x=o?.04:/MAT-(005|006|007|013|055)/.test(r)?.026:.009,b=new hi({...h,map:g,bumpMap:M,bumpScale:x});return n.set(c,b),b}}function Rg(i,e,t,n){e.shadowMap.enabled=!0,e.shadowMap.type=mc;const r=new Vd(16774110,2.15);r.target.position.copy(t),r.position.copy(t).addScaledVector({x:-.65,y:1.2,z:.8},n),r.castShadow=!0,r.shadow.mapSize.set(2048,2048);const s=n*.75;Object.assign(r.shadow.camera,{left:-s,right:s,bottom:-s,top:s,near:.1,far:n*3}),r.shadow.camera.updateProjectionMatrix(),r.shadow.normalBias=.012,r.shadow.bias=-12e-5;const o=new Od(15988991,16772052,1.75);i.add(r,r.target,o);const a=[[2.22,2.64,-.51,16761211],[5.26,2.62,-.49,16761211],[10.9,2.35,3.1,16774103],[11.26,2.36,7.84,16764816],[7.55,2.58,3.7,16766884],[7.63,2.54,8.14,16766884],[8.77,2.33,.85,16770493],[11.2,2.1,15.86,16760435],[1.4,2.39,4.21,16772053],[4.92,2.56,.83,16768943]].map(([u,l,c,h])=>{const f=new qc(h,0,3.5,2);return f.position.set(u,l,-c),i.add(f),f});return function(l,c){const h=c.atardecer;r.intensity=h?.38:2.15,r.color.setHex(h?16758138:16774110),o.intensity=l?h?.51:1.29:h?.68:1.75,a.forEach((f,d)=>{const _=l&&(d!==6||c.bath)&&(d===2||d===6?c.tareas:c.ambiental);f.visible=_,f.intensity=_?h?3.28:1.755:0})}}function Pg(){const i=[],e=new Set;function t(s,o){const[a,u]=o.split("/"),l=s.geometry;l.computeBoundingBox();const c=s.userData.mode==="moderno",[h,f,d]={"P-10":c?u==="right"?[3.105,.075,1]:[1.295,.075,-1]:[1.675,0,-1],"P-01":[1.64,1.575,1],"P-03":[4.34,6.9,1],"P-04":[6.39,5.78,-1],"P-05":[7.11,6.9,-1],"P-07":[9.69,c?9.525:9.6,1],"P-11":[8,1.575,0]}[a],_=new L(h,0,-f);l.translate(-h,0,f),s.position.copy(_),s.userData.door=a,i.push({mesh:s,pivot:_,turn:d,id:a,t:0})}function n(s,o){o?e.add(s):e.delete(s)}function r(s,o){let a=!1;for(const u of i){const l=Number(e.has(u.id));if(u.t===l)continue;u.t+=Math.sign(l-u.t)*Math.min(Math.abs(l-u.t),o?1:s/.38);const c=u.t*u.t*(3-2*u.t);u.turn?u.mesh.rotation.y=u.turn*c*Math.PI/2:u.mesh.position.x=u.pivot.x-.88*c,a=!0}return a}return{register:t,set:n,tick:r,isOpen:s=>e.has(s)}}function ic(i,e,t,n,r=!1){const s=new Tt;s.setAttribute("position",new rt(t,3)),s.setAttribute("color",new rt(n,3)),s.computeVertexNormals();const o=r?hi:vs,a=new ct(s,new o({vertexColors:!0,side:It}));a.name=e,a.receiveShadow=r,i.add(a)}function Ig(i){const e=new nn;i.add(e);const t=new ct(new Pa(1,48,24),new _n({side:It,depthWrite:!1,uniforms:{dusk:{value:0}},vertexShader:`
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
      }`}));t.frustumCulled=!1,t.renderOrder=-10,t.name="Cielo",i.add(t),i.fog=new Sa(14873852,24,140);const n=pi(52);for(const a of[0,1]){const u=[],l=[],h=[];for(let f=0;f<240;f++){const d=f*2*Math.PI/240,_=d+a*1.71,v=12+7*a+4.5*Math.sin(4*_)+3.2*Math.cos(7*_)+1.8*Math.sin(12*_)+.77*Math.sin(29*_)+n()*1.15,m=[];for(let p=0;p<=6;p++){const g=p/6,M=32+g*29+a*32+n()*2.6;m.push([6+M*Math.cos(d),-2+(v+2)*g+(1-g)*n()*2,-5+M*Math.sin(d)])}h.push(m)}for(let f=0;f<240;f++)for(let d=0;d<6;d++){const _=h[f],v=h[(f+1)%240],m=new Be(a?"#568097":"#477c6b").multiplyScalar(.84+.18*n()+.13*Math.cos(f*.46));for(const p of[_[d],_[d+1],v[d+1],v[d+1],v[d],_[d]])u.push(...p),l.push(...m.clone().lerp(new Be("#98aea3"),Math.max(0,p[1]/55)).toArray())}ic(e,"Sierra "+a,u,l)}const r=[],s=[];function o(a,u,l,c,h,f,d){const _=new Be(d);for(const[v,m,p]of[[a,l,h],[u,l,h],[u,c,f],[a,l,h],[u,c,f],[a,c,f]])r.push(v,p,-m),s.push(..._.toArray())}o(-74,84,-67,75,-1.44,-1.44,"#94ad70"),o(-53,-4,-7,-2,-1.25,-1.25,"#686e71"),o(17,60,-7,-2,.08,.08,"#686e71"),o(-9,-4,-2,52,-1.25,-1.25,"#616972");for(const a of[-9.37,-4])o(a,a+.37,-2,52,-1.219,-1.219,"#c1baab");for(let a=0;a<50;a+=4)o(-6.54,-6.46,a,a+1.85,-1.238,-1.238,"#ffe5a1");return o(-3.63,-1.9,-2,17,-1.15,.005,"#86a15b"),o(-1.9,15.85,17.01,42,-.01,-1.32,"#8fae68"),o(15.86,45,-1,32,-.1,-1.37,"#88a662"),ic(e,"Carretera lateral",r,s,!0),{group:e,update(a){t.material.uniforms.dusk.value=Number(a),i.fog.color.set(a?16104339:14873852)}}}function Dg(i){const e=new nn,t=pi(124),n=new Map,r=new $i(.74,1,1,10),s=r.attributes.position;for(let b=0;b<s.count;b++){const A=1+.066*Math.sin(7*s.getX(b)+3*s.getZ(b));s.setXYZ(b,s.getX(b)*A,s.getY(b),s.getZ(b)*A)}r.computeVertexNormals();const o=new Tt;o.setAttribute("position",new rt([0,-1,0,-1,.12,0,0,.11,.32,1,.12,0,0,1,-.24],3)),o.setIndex([0,2,1,0,3,2,1,2,4,2,3,4]),o.computeVertexNormals();const a=new ps(1,1),u=new ps(1,0),l=new vt,c=new L(0,1,0);function h(b,A,T,R,y,S){l.position.set(R[0],R[1],-R[2]),l.scale.set(...y),S?l.quaternion.setFromUnitVectors(c,S):l.rotation.set(t()*.8,t()*Math.PI,t()*.7),l.updateMatrix(),n.has(b)||n.set(b,[]),n.get(b).push({name:A,matrix:l.matrix.clone(),color:new Be(T).multiplyScalar(.74+t()*.38)})}function f(b,A,T,R="#76543b"){const y=new L(A[0]-b[0],A[1]-b[1],b[2]-A[2]);h(r,"Ramas",R,b.map((S,C)=>(S+A[C])/2),[T,y.length(),T],y.normalize())}const d=b=>i.vegetacion.find(A=>A.id===b).anclaje_xz,[_,v]=d("VEG-001"),m=[_-.14,2.23,v+.06];f([_,0,v],m,.31);for(let b=0;b<10;b++){const A=b*2.4,T=Math.cos(A),R=Math.sin(A);f([_,.19,v],[_+.8*T,.02,v+.8*R],.092);const y=[_+T*.92,2.82+t(),v+R*.92];f(m,y,.146);for(let S=0;S<4;S++){const C=A+(t()-.5)*1.24,I=.91+t()*2.185,U=[_+Math.cos(C)*I,6.53-I*.936+t()*.83,v+Math.sin(C)*I],z=y.map((F,O)=>(F+U[O])*.5+(t()-.5)*.44);f(y,z,.08),f(z,U,.059);for(let F=0;F<7;F++){const O=C+F*2.3999,X=[U[0]+Math.cos(O)*.645,U[1]+t()*.91-.26,U[2]+Math.sin(O)*.645];f(U,X,.024);for(let G=0;G<5;G++){const Q=O+G*2.4,te=[X[0]+Math.cos(Q)*.414,X[1]+t()*.644-.194,X[2]+Math.sin(Q)*.414];f(X,te,.0095);for(let oe=0;oe<8;oe++){const W=Q+oe*2.4,Z=t()-.34,de=Math.sqrt(1-Z*Z),pe=new L(de*Math.cos(W),Z,de*Math.sin(W)),H=[te[0]+.118*pe.x,te[1]+.118*Z,te[2]-.118*pe.z];h(o,"Follaje",Z>.42?"#87a443":oe%2?"#43672a":"#648434",H,[.086,.187,.082],pe)}}}}}const[p,g]=d("VEG-002");for(let b=0;b<6;b++){const A=p+Math.cos(b*2.4)*.21,T=g+Math.sin(b*2.4)*.21,R=b===0?2.4:.55+t()*1.55;f([p,0,g],[A,.47,T],.079,"#527039"),f([A,.43,T],[A,R,T],.083,"#63884b"),h(a,"Cactus","#83a452",[A,R,T],[.063,.084,.063])}for(const b of["VEG-004","VEG-006"]){const[A,T]=d(b);for(let R=0;R<32;R++)h(u,"Arbustos","#669147",[A+t()-.5,(b==="VEG-004"?.85:0)+t()*.35,T+t()-.5],[.19,.16,.16])}const[M,x]=d("VEG-007");f([M,0,x],[M-.13,.59,x],.26);for(const[b,A]of n){const T=new Nc(b,new hi({roughness:.9,side:It}),A.length);T.name=b===r?"Troncos y cactus":"Follaje",A.forEach(({matrix:R,color:y},S)=>{T.setMatrixAt(S,R),T.setColorAt(S,y)}),T.castShadow=T.receiveShadow=!0,e.add(T)}return e}const rc={type:"change"},Na={type:"start"},ou={type:"end"},ns=new ya,sc=new An,Lg=Math.cos(70*ur.DEG2RAD),_t=new L,Ut=2*Math.PI,it={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},uo=1e-6;class Ug extends Gd{constructor(e,t=null){super(e,t),this.state=it.NONE,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ni.ROTATE,MIDDLE:Ni.DOLLY,RIGHT:Ni.PAN},this.touches={ONE:Li.ROTATE,TWO:Li.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new Rn,this._lastTargetPosition=new L,this._quat=new Rn().setFromUnitVectors(e.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Cl,this._sphericalDelta=new Cl,this._scale=1,this._panOffset=new L,this._rotateStart=new ce,this._rotateEnd=new ce,this._rotateDelta=new ce,this._panStart=new ce,this._panEnd=new ce,this._panDelta=new ce,this._dollyStart=new ce,this._dollyEnd=new ce,this._dollyDelta=new ce,this._dollyDirection=new L,this._mouse=new ce,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Fg.bind(this),this._onPointerDown=Ng.bind(this),this._onPointerUp=Og.bind(this),this._onContextMenu=Wg.bind(this),this._onMouseWheel=Vg.bind(this),this._onKeyDown=kg.bind(this),this._onTouchStart=Hg.bind(this),this._onTouchMove=Gg.bind(this),this._onMouseDown=zg.bind(this),this._onMouseMove=Bg.bind(this),this._interceptControlDown=Xg.bind(this),this._interceptControlUp=jg.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(rc),this.update(),this.state=it.NONE}update(e=null){const t=this.object.position;_t.copy(t).sub(this.target),_t.applyQuaternion(this._quat),this._spherical.setFromVector3(_t),this.autoRotate&&this.state===it.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=Ut:n>Math.PI&&(n-=Ut),r<-Math.PI?r+=Ut:r>Math.PI&&(r-=Ut),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=o!=this._spherical.radius}if(_t.setFromSpherical(this._spherical),_t.applyQuaternion(this._quatInverse),t.copy(this.target).add(_t),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=_t.length();o=this._clampDistance(a*this._scale);const u=a-o;this.object.position.addScaledVector(this._dollyDirection,u),this.object.updateMatrixWorld(),s=!!u}else if(this.object.isOrthographicCamera){const a=new L(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const u=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=u!==this.object.zoom;const l=new L(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=_t.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(ns.origin.copy(this.object.position),ns.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ns.direction))<Lg?this.object.lookAt(this.target):(sc.setFromNormalAndCoplanarPoint(this.object.up,this.target),ns.intersectPlane(sc,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>uo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>uo||this._lastTargetPosition.distanceToSquared(this.target)>uo?(this.dispatchEvent(rc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Ut/60*this.autoRotateSpeed*e:Ut/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){_t.setFromMatrixColumn(t,0),_t.multiplyScalar(-e),this._panOffset.add(_t)}_panUp(e,t){this.screenSpacePanning===!0?_t.setFromMatrixColumn(t,1):(_t.setFromMatrixColumn(t,0),_t.crossVectors(this.object.up,_t)),_t.multiplyScalar(e),this._panOffset.add(_t)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const r=this.object.position;_t.copy(r).sub(this.target);let s=_t.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),r=e-n.left,s=t-n.top,o=n.width,a=n.height;this._mouse.x=r/o*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Ut*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ut*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Ut*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Ut*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Ut*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Ut*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),r=.5*(e.pageX+n.x),s=.5*(e.pageY+n.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Ut*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ut*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ce,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function Ng(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Fg(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Og(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ou),this.state=it.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function zg(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ni.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=it.DOLLY;break;case Ni.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=it.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=it.ROTATE}break;case Ni.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=it.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=it.PAN}break;default:this.state=it.NONE}this.state!==it.NONE&&this.dispatchEvent(Na)}function Bg(i){switch(this.state){case it.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case it.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case it.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Vg(i){this.enabled===!1||this.enableZoom===!1||this.state!==it.NONE||(i.preventDefault(),this.dispatchEvent(Na),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(ou))}function kg(i){this.enabled!==!1&&this._handleKeyDown(i)}function Hg(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Li.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=it.TOUCH_ROTATE;break;case Li.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=it.TOUCH_PAN;break;default:this.state=it.NONE}break;case 2:switch(this.touches.TWO){case Li.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=it.TOUCH_DOLLY_PAN;break;case Li.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=it.TOUCH_DOLLY_ROTATE;break;default:this.state=it.NONE}break;default:this.state=it.NONE}this.state!==it.NONE&&this.dispatchEvent(Na)}function Gg(i){switch(this._trackPointer(i),this.state){case it.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case it.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case it.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case it.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=it.NONE}}function Wg(i){this.enabled!==!1&&i.preventDefault()}function Xg(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function jg(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}/**
 * lil-gui
 * https://lil-gui.georgealways.com
 * @version 0.20.0
 * @author George Michael Brower
 * @license MIT
 */class mn{constructor(e,t,n,r,s="div"){this.parent=e,this.object=t,this.property=n,this._disabled=!1,this._hidden=!1,this.initialValue=this.getValue(),this.domElement=document.createElement(s),this.domElement.classList.add("controller"),this.domElement.classList.add(r),this.$name=document.createElement("div"),this.$name.classList.add("name"),mn.nextNameID=mn.nextNameID||0,this.$name.id=`lil-gui-name-${++mn.nextNameID}`,this.$widget=document.createElement("div"),this.$widget.classList.add("widget"),this.$disable=this.$widget,this.domElement.appendChild(this.$name),this.domElement.appendChild(this.$widget),this.domElement.addEventListener("keydown",o=>o.stopPropagation()),this.domElement.addEventListener("keyup",o=>o.stopPropagation()),this.parent.children.push(this),this.parent.controllers.push(this),this.parent.$children.appendChild(this.domElement),this._listenCallback=this._listenCallback.bind(this),this.name(n)}name(e){return this._name=e,this.$name.textContent=e,this}onChange(e){return this._onChange=e,this}_callOnChange(){this.parent._callOnChange(this),this._onChange!==void 0&&this._onChange.call(this,this.getValue()),this._changed=!0}onFinishChange(e){return this._onFinishChange=e,this}_callOnFinishChange(){this._changed&&(this.parent._callOnFinishChange(this),this._onFinishChange!==void 0&&this._onFinishChange.call(this,this.getValue())),this._changed=!1}reset(){return this.setValue(this.initialValue),this._callOnFinishChange(),this}enable(e=!0){return this.disable(!e)}disable(e=!0){return e===this._disabled?this:(this._disabled=e,this.domElement.classList.toggle("disabled",e),this.$disable.toggleAttribute("disabled",e),this)}show(e=!0){return this._hidden=!e,this.domElement.style.display=this._hidden?"none":"",this}hide(){return this.show(!1)}options(e){const t=this.parent.add(this.object,this.property,e);return t.name(this._name),this.destroy(),t}min(e){return this}max(e){return this}step(e){return this}decimals(e){return this}listen(e=!0){return this._listening=e,this._listenCallbackID!==void 0&&(cancelAnimationFrame(this._listenCallbackID),this._listenCallbackID=void 0),this._listening&&this._listenCallback(),this}_listenCallback(){this._listenCallbackID=requestAnimationFrame(this._listenCallback);const e=this.save();e!==this._listenPrevValue&&this.updateDisplay(),this._listenPrevValue=e}getValue(){return this.object[this.property]}setValue(e){return this.getValue()!==e&&(this.object[this.property]=e,this._callOnChange(),this.updateDisplay()),this}updateDisplay(){return this}load(e){return this.setValue(e),this._callOnFinishChange(),this}save(){return this.getValue()}destroy(){this.listen(!1),this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.controllers.splice(this.parent.controllers.indexOf(this),1),this.parent.$children.removeChild(this.domElement)}}class Yg extends mn{constructor(e,t,n){super(e,t,n,"boolean","label"),this.$input=document.createElement("input"),this.$input.setAttribute("type","checkbox"),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$widget.appendChild(this.$input),this.$input.addEventListener("change",()=>{this.setValue(this.$input.checked),this._callOnFinishChange()}),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.checked=this.getValue(),this}}function la(i){let e,t;return(e=i.match(/(#|0x)?([a-f0-9]{6})/i))?t=e[2]:(e=i.match(/rgb\(\s*(\d*)\s*,\s*(\d*)\s*,\s*(\d*)\s*\)/))?t=parseInt(e[1]).toString(16).padStart(2,0)+parseInt(e[2]).toString(16).padStart(2,0)+parseInt(e[3]).toString(16).padStart(2,0):(e=i.match(/^#?([a-f0-9])([a-f0-9])([a-f0-9])$/i))&&(t=e[1]+e[1]+e[2]+e[2]+e[3]+e[3]),t?"#"+t:!1}const qg={isPrimitive:!0,match:i=>typeof i=="string",fromHexString:la,toHexString:la},Ar={isPrimitive:!0,match:i=>typeof i=="number",fromHexString:i=>parseInt(i.substring(1),16),toHexString:i=>"#"+i.toString(16).padStart(6,0)},$g={isPrimitive:!1,match:i=>Array.isArray(i),fromHexString(i,e,t=1){const n=Ar.fromHexString(i);e[0]=(n>>16&255)/255*t,e[1]=(n>>8&255)/255*t,e[2]=(n&255)/255*t},toHexString([i,e,t],n=1){n=255/n;const r=i*n<<16^e*n<<8^t*n<<0;return Ar.toHexString(r)}},Zg={isPrimitive:!1,match:i=>Object(i)===i,fromHexString(i,e,t=1){const n=Ar.fromHexString(i);e.r=(n>>16&255)/255*t,e.g=(n>>8&255)/255*t,e.b=(n&255)/255*t},toHexString({r:i,g:e,b:t},n=1){n=255/n;const r=i*n<<16^e*n<<8^t*n<<0;return Ar.toHexString(r)}},Kg=[qg,Ar,$g,Zg];function Jg(i){return Kg.find(e=>e.match(i))}class Qg extends mn{constructor(e,t,n,r){super(e,t,n,"color"),this.$input=document.createElement("input"),this.$input.setAttribute("type","color"),this.$input.setAttribute("tabindex",-1),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$text=document.createElement("input"),this.$text.setAttribute("type","text"),this.$text.setAttribute("spellcheck","false"),this.$text.setAttribute("aria-labelledby",this.$name.id),this.$display=document.createElement("div"),this.$display.classList.add("display"),this.$display.appendChild(this.$input),this.$widget.appendChild(this.$display),this.$widget.appendChild(this.$text),this._format=Jg(this.initialValue),this._rgbScale=r,this._initialValueHexString=this.save(),this._textFocused=!1,this.$input.addEventListener("input",()=>{this._setValueFromHexString(this.$input.value)}),this.$input.addEventListener("blur",()=>{this._callOnFinishChange()}),this.$text.addEventListener("input",()=>{const s=la(this.$text.value);s&&this._setValueFromHexString(s)}),this.$text.addEventListener("focus",()=>{this._textFocused=!0,this.$text.select()}),this.$text.addEventListener("blur",()=>{this._textFocused=!1,this.updateDisplay(),this._callOnFinishChange()}),this.$disable=this.$text,this.updateDisplay()}reset(){return this._setValueFromHexString(this._initialValueHexString),this}_setValueFromHexString(e){if(this._format.isPrimitive){const t=this._format.fromHexString(e);this.setValue(t)}else this._format.fromHexString(e,this.getValue(),this._rgbScale),this._callOnChange(),this.updateDisplay()}save(){return this._format.toHexString(this.getValue(),this._rgbScale)}load(e){return this._setValueFromHexString(e),this._callOnFinishChange(),this}updateDisplay(){return this.$input.value=this._format.toHexString(this.getValue(),this._rgbScale),this._textFocused||(this.$text.value=this.$input.value.substring(1)),this.$display.style.backgroundColor=this.$input.value,this}}class ho extends mn{constructor(e,t,n){super(e,t,n,"function"),this.$button=document.createElement("button"),this.$button.appendChild(this.$name),this.$widget.appendChild(this.$button),this.$button.addEventListener("click",r=>{r.preventDefault(),this.getValue().call(this.object),this._callOnChange()}),this.$button.addEventListener("touchstart",()=>{},{passive:!0}),this.$disable=this.$button}}class e1 extends mn{constructor(e,t,n,r,s,o){super(e,t,n,"number"),this._initInput(),this.min(r),this.max(s);const a=o!==void 0;this.step(a?o:this._getImplicitStep(),a),this.updateDisplay()}decimals(e){return this._decimals=e,this.updateDisplay(),this}min(e){return this._min=e,this._onUpdateMinMax(),this}max(e){return this._max=e,this._onUpdateMinMax(),this}step(e,t=!0){return this._step=e,this._stepExplicit=t,this}updateDisplay(){const e=this.getValue();if(this._hasSlider){let t=(e-this._min)/(this._max-this._min);t=Math.max(0,Math.min(t,1)),this.$fill.style.width=t*100+"%"}return this._inputFocused||(this.$input.value=this._decimals===void 0?e:e.toFixed(this._decimals)),this}_initInput(){this.$input=document.createElement("input"),this.$input.setAttribute("type","text"),this.$input.setAttribute("aria-labelledby",this.$name.id),window.matchMedia("(pointer: coarse)").matches&&(this.$input.setAttribute("type","number"),this.$input.setAttribute("step","any")),this.$widget.appendChild(this.$input),this.$disable=this.$input;const t=()=>{let g=parseFloat(this.$input.value);isNaN(g)||(this._stepExplicit&&(g=this._snap(g)),this.setValue(this._clamp(g)))},n=g=>{const M=parseFloat(this.$input.value);isNaN(M)||(this._snapClampSetValue(M+g),this.$input.value=this.getValue())},r=g=>{g.key==="Enter"&&this.$input.blur(),g.code==="ArrowUp"&&(g.preventDefault(),n(this._step*this._arrowKeyMultiplier(g))),g.code==="ArrowDown"&&(g.preventDefault(),n(this._step*this._arrowKeyMultiplier(g)*-1))},s=g=>{this._inputFocused&&(g.preventDefault(),n(this._step*this._normalizeMouseWheel(g)))};let o=!1,a,u,l,c,h;const f=5,d=g=>{a=g.clientX,u=l=g.clientY,o=!0,c=this.getValue(),h=0,window.addEventListener("mousemove",_),window.addEventListener("mouseup",v)},_=g=>{if(o){const M=g.clientX-a,x=g.clientY-u;Math.abs(x)>f?(g.preventDefault(),this.$input.blur(),o=!1,this._setDraggingStyle(!0,"vertical")):Math.abs(M)>f&&v()}if(!o){const M=g.clientY-l;h-=M*this._step*this._arrowKeyMultiplier(g),c+h>this._max?h=this._max-c:c+h<this._min&&(h=this._min-c),this._snapClampSetValue(c+h)}l=g.clientY},v=()=>{this._setDraggingStyle(!1,"vertical"),this._callOnFinishChange(),window.removeEventListener("mousemove",_),window.removeEventListener("mouseup",v)},m=()=>{this._inputFocused=!0},p=()=>{this._inputFocused=!1,this.updateDisplay(),this._callOnFinishChange()};this.$input.addEventListener("input",t),this.$input.addEventListener("keydown",r),this.$input.addEventListener("wheel",s,{passive:!1}),this.$input.addEventListener("mousedown",d),this.$input.addEventListener("focus",m),this.$input.addEventListener("blur",p)}_initSlider(){this._hasSlider=!0,this.$slider=document.createElement("div"),this.$slider.classList.add("slider"),this.$fill=document.createElement("div"),this.$fill.classList.add("fill"),this.$slider.appendChild(this.$fill),this.$widget.insertBefore(this.$slider,this.$input),this.domElement.classList.add("hasSlider");const e=(p,g,M,x,b)=>(p-g)/(M-g)*(b-x)+x,t=p=>{const g=this.$slider.getBoundingClientRect();let M=e(p,g.left,g.right,this._min,this._max);this._snapClampSetValue(M)},n=p=>{this._setDraggingStyle(!0),t(p.clientX),window.addEventListener("mousemove",r),window.addEventListener("mouseup",s)},r=p=>{t(p.clientX)},s=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener("mousemove",r),window.removeEventListener("mouseup",s)};let o=!1,a,u;const l=p=>{p.preventDefault(),this._setDraggingStyle(!0),t(p.touches[0].clientX),o=!1},c=p=>{p.touches.length>1||(this._hasScrollBar?(a=p.touches[0].clientX,u=p.touches[0].clientY,o=!0):l(p),window.addEventListener("touchmove",h,{passive:!1}),window.addEventListener("touchend",f))},h=p=>{if(o){const g=p.touches[0].clientX-a,M=p.touches[0].clientY-u;Math.abs(g)>Math.abs(M)?l(p):(window.removeEventListener("touchmove",h),window.removeEventListener("touchend",f))}else p.preventDefault(),t(p.touches[0].clientX)},f=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener("touchmove",h),window.removeEventListener("touchend",f)},d=this._callOnFinishChange.bind(this),_=400;let v;const m=p=>{if(Math.abs(p.deltaX)<Math.abs(p.deltaY)&&this._hasScrollBar)return;p.preventDefault();const M=this._normalizeMouseWheel(p)*this._step;this._snapClampSetValue(this.getValue()+M),this.$input.value=this.getValue(),clearTimeout(v),v=setTimeout(d,_)};this.$slider.addEventListener("mousedown",n),this.$slider.addEventListener("touchstart",c,{passive:!1}),this.$slider.addEventListener("wheel",m,{passive:!1})}_setDraggingStyle(e,t="horizontal"){this.$slider&&this.$slider.classList.toggle("active",e),document.body.classList.toggle("lil-gui-dragging",e),document.body.classList.toggle(`lil-gui-${t}`,e)}_getImplicitStep(){return this._hasMin&&this._hasMax?(this._max-this._min)/1e3:.1}_onUpdateMinMax(){!this._hasSlider&&this._hasMin&&this._hasMax&&(this._stepExplicit||this.step(this._getImplicitStep(),!1),this._initSlider(),this.updateDisplay())}_normalizeMouseWheel(e){let{deltaX:t,deltaY:n}=e;return Math.floor(e.deltaY)!==e.deltaY&&e.wheelDelta&&(t=0,n=-e.wheelDelta/120,n*=this._stepExplicit?1:10),t+-n}_arrowKeyMultiplier(e){let t=this._stepExplicit?1:10;return e.shiftKey?t*=10:e.altKey&&(t/=10),t}_snap(e){let t=0;return this._hasMin?t=this._min:this._hasMax&&(t=this._max),e-=t,e=Math.round(e/this._step)*this._step,e+=t,e=parseFloat(e.toPrecision(15)),e}_clamp(e){return e<this._min&&(e=this._min),e>this._max&&(e=this._max),e}_snapClampSetValue(e){this.setValue(this._clamp(this._snap(e)))}get _hasScrollBar(){const e=this.parent.root.$children;return e.scrollHeight>e.clientHeight}get _hasMin(){return this._min!==void 0}get _hasMax(){return this._max!==void 0}}class t1 extends mn{constructor(e,t,n,r){super(e,t,n,"option"),this.$select=document.createElement("select"),this.$select.setAttribute("aria-labelledby",this.$name.id),this.$display=document.createElement("div"),this.$display.classList.add("display"),this.$select.addEventListener("change",()=>{this.setValue(this._values[this.$select.selectedIndex]),this._callOnFinishChange()}),this.$select.addEventListener("focus",()=>{this.$display.classList.add("focus")}),this.$select.addEventListener("blur",()=>{this.$display.classList.remove("focus")}),this.$widget.appendChild(this.$select),this.$widget.appendChild(this.$display),this.$disable=this.$select,this.options(r)}options(e){return this._values=Array.isArray(e)?e:Object.values(e),this._names=Array.isArray(e)?e:Object.keys(e),this.$select.replaceChildren(),this._names.forEach(t=>{const n=document.createElement("option");n.textContent=t,this.$select.appendChild(n)}),this.updateDisplay(),this}updateDisplay(){const e=this.getValue(),t=this._values.indexOf(e);return this.$select.selectedIndex=t,this.$display.textContent=t===-1?e:this._names[t],this}}class n1 extends mn{constructor(e,t,n){super(e,t,n,"string"),this.$input=document.createElement("input"),this.$input.setAttribute("type","text"),this.$input.setAttribute("spellcheck","false"),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$input.addEventListener("input",()=>{this.setValue(this.$input.value)}),this.$input.addEventListener("keydown",r=>{r.code==="Enter"&&this.$input.blur()}),this.$input.addEventListener("blur",()=>{this._callOnFinishChange()}),this.$widget.appendChild(this.$input),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.value=this.getValue(),this}}var i1=`.lil-gui {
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
}`;function r1(i){const e=document.createElement("style");e.innerHTML=i;const t=document.querySelector("head link[rel=stylesheet], head style");t?document.head.insertBefore(e,t):document.head.appendChild(e)}let oc=!1;class ms{constructor({parent:e,autoPlace:t=e===void 0,container:n,width:r,title:s="Controls",closeFolders:o=!1,injectStyles:a=!0,touchStyles:u=!0}={}){if(this.parent=e,this.root=e?e.root:this,this.children=[],this.controllers=[],this.folders=[],this._closed=!1,this._hidden=!1,this.domElement=document.createElement("div"),this.domElement.classList.add("lil-gui"),this.$title=document.createElement("button"),this.$title.classList.add("title"),this.$title.setAttribute("aria-expanded",!0),this.$title.addEventListener("click",()=>this.openAnimated(this._closed)),this.$title.addEventListener("touchstart",()=>{},{passive:!0}),this.$children=document.createElement("div"),this.$children.classList.add("children"),this.domElement.appendChild(this.$title),this.domElement.appendChild(this.$children),this.title(s),this.parent){this.parent.children.push(this),this.parent.folders.push(this),this.parent.$children.appendChild(this.domElement);return}this.domElement.classList.add("root"),u&&this.domElement.classList.add("allow-touch-styles"),!oc&&a&&(r1(i1),oc=!0),n?n.appendChild(this.domElement):t&&(this.domElement.classList.add("autoPlace"),document.body.appendChild(this.domElement)),r&&this.domElement.style.setProperty("--width",r+"px"),this._closeFolders=o}add(e,t,n,r,s){if(Object(n)===n)return new t1(this,e,t,n);const o=e[t];switch(typeof o){case"number":return new e1(this,e,t,n,r,s);case"boolean":return new Yg(this,e,t);case"string":return new n1(this,e,t);case"function":return new ho(this,e,t)}console.error(`gui.add failed
	property:`,t,`
	object:`,e,`
	value:`,o)}addColor(e,t,n=1){return new Qg(this,e,t,n)}addFolder(e){const t=new ms({parent:this,title:e});return this.root._closeFolders&&t.close(),t}load(e,t=!0){return e.controllers&&this.controllers.forEach(n=>{n instanceof ho||n._name in e.controllers&&n.load(e.controllers[n._name])}),t&&e.folders&&this.folders.forEach(n=>{n._title in e.folders&&n.load(e.folders[n._title])}),this}save(e=!0){const t={controllers:{},folders:{}};return this.controllers.forEach(n=>{if(!(n instanceof ho)){if(n._name in t.controllers)throw new Error(`Cannot save GUI with duplicate property "${n._name}"`);t.controllers[n._name]=n.save()}}),e&&this.folders.forEach(n=>{if(n._title in t.folders)throw new Error(`Cannot save GUI with duplicate folder "${n._title}"`);t.folders[n._title]=n.save()}),t}open(e=!0){return this._setClosed(!e),this.$title.setAttribute("aria-expanded",!this._closed),this.domElement.classList.toggle("closed",this._closed),this}close(){return this.open(!1)}_setClosed(e){this._closed!==e&&(this._closed=e,this._callOnOpenClose(this))}show(e=!0){return this._hidden=!e,this.domElement.style.display=this._hidden?"none":"",this}hide(){return this.show(!1)}openAnimated(e=!0){return this._setClosed(!e),this.$title.setAttribute("aria-expanded",!this._closed),requestAnimationFrame(()=>{const t=this.$children.clientHeight;this.$children.style.height=t+"px",this.domElement.classList.add("transition");const n=s=>{s.target===this.$children&&(this.$children.style.height="",this.domElement.classList.remove("transition"),this.$children.removeEventListener("transitionend",n))};this.$children.addEventListener("transitionend",n);const r=e?this.$children.scrollHeight:0;this.domElement.classList.toggle("closed",!e),requestAnimationFrame(()=>{this.$children.style.height=r+"px"})}),this}title(e){return this._title=e,this.$title.textContent=e,this}reset(e=!0){return(e?this.controllersRecursive():this.controllers).forEach(n=>n.reset()),this}onChange(e){return this._onChange=e,this}_callOnChange(e){this.parent&&this.parent._callOnChange(e),this._onChange!==void 0&&this._onChange.call(this,{object:e.object,property:e.property,value:e.getValue(),controller:e})}onFinishChange(e){return this._onFinishChange=e,this}_callOnFinishChange(e){this.parent&&this.parent._callOnFinishChange(e),this._onFinishChange!==void 0&&this._onFinishChange.call(this,{object:e.object,property:e.property,value:e.getValue(),controller:e})}onOpenClose(e){return this._onOpenClose=e,this}_callOnOpenClose(e){this.parent&&this.parent._callOnOpenClose(e),this._onOpenClose!==void 0&&this._onOpenClose.call(this,e)}destroy(){this.parent&&(this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.folders.splice(this.parent.folders.indexOf(this),1)),this.domElement.parentElement&&this.domElement.parentElement.removeChild(this.domElement),Array.from(this.children).forEach(e=>e.destroy())}controllersRecursive(){let e=Array.from(this.controllers);return this.folders.forEach(t=>{e=e.concat(t.controllersRecursive())}),e}foldersRecursive(){let e=Array.from(this.folders);return this.folders.forEach(t=>{e=e.concat(t.foldersRecursive())}),e}}function s1(i,e,t,n,r,s){const o=new Ug(i,e);o.enableDamping=!0,o.dampingFactor=.1,o.minDistance=.12,o.maxDistance=120,o.maxPolarAngle=Math.PI-.01;const a=T=>document.getElementById(T),u={view:"general"},l=new ms({title:"Capas",width:205}),c={cubiertas:"Cubiertas",cielos_rasos:"Cielos rasos",aberturas:"Puertas y rejas",vegetacion:"Vegetación",muros:"Muros",estructura:"Estructura",pisos:"Pisos",escaleras:"Escaleras",cerramientos:"Cerramientos",terreno:"Terreno y calle"},h=()=>window.dispatchEvent(new Event("layers"));let f,d;for(const[T,R]of Object.entries(c)){const y=l.add(t[T],"visible").name(R).onChange(h);T==="cubiertas"&&(f=y),T==="cielos_rasos"&&(d=y)}const _=l.add(t.instalaciones,"visible").name("Instalaciones").onChange(h),v=l.addFolder("Moderno");for(const[T,R]of Object.entries({mobiliario:"Mobiliario",electrodomesticos:"Electrodomésticos",anclajes:"Guías del patio"}))v.add(t[T],"visible").name(R).listen().onChange(h);v.add(s,"bath").name("Baño privado").listen().onChange(h),v.add(s,"piso",["120 × 120","120 × 240"]).name("Piso · cm").onChange(h);for(const[T,R]of[["ambiental","Luz ambiental"],["tareas","Luz de trabajo"],["atardecer","Atardecer"]])v.add(s,T).name(R).listen().onChange(h);v.add({frontal(){t.anclajes.visible=!0,v.controllers.forEach(T=>T.updateDisplay()),b("frontal")}},"frontal").name("Vista desde P-07");const m=()=>{_.show(document.body.dataset.scene==="actual"),v.show(document.body.dataset.scene==="moderno")};window.addEventListener("layers",m),m(),l.close();const p=new ms({container:a("views"),title:"Cámaras"}),g={"Vista general":"general",Planta:"planta","Acceso desde la calle":"acceso","P-07 · Hacia el patio":"frontal"};for(const T of n)g[T.id+" · "+T.name]=T.id;const M=p.add(u,"view",g).name("Cámara").onChange(b);M.domElement.querySelector("select").setAttribute("aria-label","Cámara");let x=null;function b(T){u.view=T,M.updateDisplay();const R=T==="planta";R&&x===null&&(x=[t.cubiertas.visible,t.cielos_rasos.visible]),R?(f.setValue(!1),d.setValue(!1)):x!==null&&(f.setValue(x[0]),d.setValue(x[1]),x=null),a("home").classList.toggle("active",T==="general"),a("plan").classList.toggle("active",R),o.enableDamping=!1,o.update();const y=T==="acceso"?{eye:[4.8,1.35,Math.max(8.6,14/i.aspect)],target:[4.8,1.18,0],fov:55}:T==="frontal"?{eye:[10.1,1.75,-9.61],target:[10.1,1.45,-14],fov:62}:n.find(S=>S.id===T);if(y)i.near=.025,i.far=200,i.fov=document.body.dataset.scene==="moderno"?Math.min(86,y.fov+10):y.fov,i.position.fromArray(y.eye),o.target.fromArray(y.target);else{const S=r.getSize(new L);r.getCenter(o.target),i.fov=R?12:42;const C=Math.max(S.x/i.aspect,S.z)/2/Math.tan(i.fov*Math.PI/360),I=R?new L(0,1,1e-4):new L(-.52,.86,1);i.position.copy(o.target).addScaledVector(I.normalize(),C*(R?1.34:1.55)),o.maxDistance=Math.max(120,C*2),i.near=R?.2:.05,i.far=o.maxDistance+S.length()*2}i.updateProjectionMatrix(),o.update(),o.enableDamping=!0,h()}function A(T){const R=n.findIndex(S=>S.id===u.view),y=R===-1&&T<0?0:R;b(n[(y+T+n.length)%n.length].id)}return a("home").onclick=()=>b("general"),a("plan").onclick=()=>b("planta"),a("reset").onclick=()=>b(u.view),a("prev").onclick=()=>A(-1),a("next").onclick=()=>A(1),window.addEventListener("keydown",T=>{!o.enabled||document.querySelector("dialog[open]")||T.target.matches("select,input")||T.metaKey||T.ctrlKey||T.altKey||(T.key==="ArrowRight"&&A(1),T.key==="ArrowLeft"&&A(-1),T.key==="Home"&&b("general"),T.key.toLowerCase()==="r"&&b(u.view))}),o.enabled=!1,{orbit:o,start(){o.enabled=!0,b(u.view)},stop(){x!==null&&(f.setValue(x[0]),d.setValue(x[1]),x=null),o.enabled=!1,l.close()},resize(){u.view.startsWith("CAM-")||b(u.view)}}}function ac(i,e=!0){const t={};function n(c,h,f,d,_=[],v){t[c]={id:c,name:h,pos:f,look:d,images:_,feature:v,edges:{}}}function r(c,h,f,d,..._){t[c].edges[h]={to:f,door:d,via:_},t[f].edges.s={to:c,door:d,via:[..._].reverse()}}const s=["fachada-A"],o=["porche-interior"],a=["corredor"],u=["principal-suite","principal-armario"],l=["cocina-trabajo","cocina-comedor"];return n("street","Fachada",[2.2,.69,-6.6],[3.9,1.24,0],s,"day"),n("steps","Entrada",i?[2.2,1.012,-1.734]:[2.2,1.19,-1.37],[2.2,1.24,.4],s),n("porch","Porche",i?[.604,1.57,.79]:[2.05,1.57,.79],i?[6.57,1.37,.927]:[2.05,1.48,2.6],o,"day"),n("gallery","Corredor",[-.51,1.57,1.16],[-.7,1.36,5.67],a,"day"),n("hammocks","Lateral izquierdo",[-.5,1.57,4.42],[-1.08,1.14,6.6],a),n("garden","Jardín lateral",[-.48,1.57,8.05],[4.85,1.3,13.5],[],"tree"),n("porchEnd","Fondo del porche",[6.23,1.57,.76],i&&e?[1,1.37,.75]:[9.1,1.37,.75],o),n("living","Sala",[2.05,1.58,3.19],i?[1.254,1.088,5.043]:[1.3,1.28,6.4],[],"day"),n("livingEnd","Fondo de la sala",[2.63,1.58,6.34],[4.82,1.38,6.34]),n("hall","Distribuidor",[4.66,1.58,6.34],[7.7,1.48,6.34]),n("spare","Espacio sin uso",[4.84,1.58,3.87],[4.65,1.24,1.5]),n("common","Baño común",[4.66,1.73,7.94],[5.1,1.46,9.6]),n("passage","Pasillo",[6.75,1.73,6.34],[10,1.53,6.34]),n("guest","Huéspedes",i?[6.806,1.605,7.776]:[6.83,1.73,7.29],i?[7.966,1.221,8.521]:[8.36,1.12,8.53],["huespedes"],"day"),n("guestWindow","Ventana de huéspedes",[6.89,1.73,8.94],[7.65,1.59,9.63],["huespedes"],"shade"),n("master","Dormitorio principal",[6.75,1.73,4.74],i?[7.905,1.241,3.034]:[8.22,1.07,3.32],u,"tv"),n("closet","Armario",[6.76,1.73,2.14],i?[7.892,1.27,5.38]:[7.98,1.39,5.38],[...u].reverse(),"day"),n("kitchen","Cocina",[9.98,1.73,6.33],i?[11.316,1.406,3.22]:[11.44,1.25,4.12],l,"appliances"),n("counter","Zona de trabajo",[9.98,1.73,4.12],[11.49,1.33,2.42],l,"task"),n("dining","Comedor",i?[9.901,1.607,6.758]:[10.01,1.73,7.29],i?[10.985,1.253,8.367]:[11.27,1,7.91],[...l].reverse(),"day"),n("backDoor","Salida de cocina",[10.1,1.73,8.66],[10.1,1.42,11],[...l].reverse()),n("patio","Patio posterior",[10.1,1.58,10.55],[7.4,1.79,15],[],"tree"),n("tree","Mamón",[6.89,1.58,11.77],[5.2,2.69,13.5],[],"tree"),n("terrace","Escalera exterior",[11.94,1.58,12.9],[14.25,1.12,12.9]),n("upper","Terraza alta",[14.98,2.43,12.9],[7.8,1.52,10],[],"day"),n("road","Calle lateral",[-5.2,.36,-4.38],[-6.45,.78,6],s,"day"),r("street","a","road",null,[-2,.46,-5.3]),r("street","w","steps",null,[2.2,.66,-2.03]),r("steps","w","porch","P-10",[2.2,1.58,-.38],[2.2,1.58,.36]),r("porch","a","gallery",null,[-.51,1.57,.79]),r("gallery","w","hammocks"),r("hammocks","w","garden"),r("porch","d","porchEnd"),r("porch","w","living","P-01",...i?[[2.05,1.57,.79]]:[]),r("living","w","livingEnd"),r("livingEnd","w","hall"),r("hall","a","common","P-03",[4.66,1.58,6.73],[4.66,1.73,7.08]),r("hall","d","spare"),r("hall","w","passage",null,[5.81,1.58,6.34],[6.14,1.73,6.34]),r("passage","a","guest","P-05"),r("guest","w","guestWindow"),r("passage","d","master","P-04"),r("master","w","closet"),r("passage","w","kitchen"),r("kitchen","d","counter"),r("kitchen","w","dining"),r("dining","w","backDoor"),r("backDoor","w","patio","P-07",[10.1,1.73,9.43],[10.1,1.58,9.82]),r("patio","a","tree"),r("patio","d","terrace"),r("terrace","w","upper",null,[12.99,1.58,12.9],[14.35,2.43,12.9]),i&&(n("outdoor","Comedor exterior",[10.1,1.58,13.13],[11.06,1.26,15.18],[],"day"),n("grill","Parrillera",[12.76,1.58,15.09],[12.63,1.15,16.56],[],"grill"),r("patio","w","outdoor"),r("outdoor","d","grill",null,[12.76,1.58,13.13])),i&&e?(n("bathEntry","Acceso al baño",[8.43,1.618,2.311],[8.57,1.372,.23],["bano-privado"]),n("suite","Baño privado",[8.43,1.55,1.417],[8.715,1.316,.21],["bano-privado"],"task"),r("closet","d","bathEntry"),r("bathEntry","w","suite","P-11")):(n("frontYard","Patio frontal",[9.82,1.57,.83],[7.05,1.28,.74],o),r("porchEnd","w","frontYard")),t}const is={"fachada-A":"Fachada con rampa","porche-interior":"Interior del porche",corredor:"Corredor y hamacas","principal-suite":"Dormitorio principal","principal-armario":"Armario del dormitorio","bano-privado":"Baño privado",huespedes:"Dormitorio de huéspedes","cocina-trabajo":"Cocina · zona de trabajo","cocina-comedor":"Cocina · comedor de cuatro plazas"},lc={"P-01":"sala","P-03":"baño común","P-04":"principal","P-05":"huéspedes","P-07":"patio","P-10":"entrada","P-11":"baño privado"};function o1(i,e,t=!0){if(!t)return e<1?82:i==="street"?60:70;const n=["suite","guest","master","dining","steps","bathEntry"].includes(i);return au((i==="street"?69:n?82:77)+Math.max(0,1.5-e)*13)}function au(i){return Math.min(86,Math.max(32,i))}function a1(i,e){const t=i.slice(1).map((r,s)=>Math.hypot(...r.map((o,a)=>o-i[s][a])));let n=e*t.reduce((r,s)=>r+s,0);for(let r=0;r<t.length;r++){if(n<=t[r])return i[r].map((s,o)=>s+(i[r+1][o]-s)*n/t[r]);n-=t[r]}return i.at(-1)}const Fe=i=>document.getElementById(i),fo=i=>[...document.querySelectorAll(i)],rs=ur.clamp,lu=i=>"./renders/"+i+".png",cc={a:"Izquierda",s:"Volver",w:"Avanzar",d:"Derecha"};function l1(i){const e=Fe("gallery"),t=Fe("picture-list"),n=Object.keys(is);for(const a of n)t.add(new Option(is[a],a));let r=[],s=0;function o(a){s=(a+r.length)%r.length;const u=r[s];t.value=u,Fe("picture").src=lu(u),Fe("picture").alt=is[u],Fe("caption").textContent=is[u]+" · "+(s+1)+" / "+r.length}Fe("render").onclick=()=>{const{images:a,name:u}=i();r=[...a,...n.filter(l=>!a.includes(l))],Fe("missing").hidden=a.length>0,Fe("missing").textContent=u+" todavía no tiene un render aprobado. Puedes consultar los otros espacios.",Fe("picture-title").textContent=a.length?"Diseño · "+u:"Galería del proyecto",o(0),e.showModal()},t.onchange=()=>o(r.indexOf(t.value)),Fe("earlier").onclick=()=>o(s-1),Fe("later").onclick=()=>o(s+1),e.addEventListener("keydown",a=>{a.target!==t&&(a.key==="ArrowLeft"&&o(s-1),a.key==="ArrowRight"&&o(s+1))}),e.onclose=()=>Fe("picture").removeAttribute("src")}function c1({camera:i,canvas:e,options:t,doors:n,layers:r,navigation:s,invalidate:o}){let a=!0,u=ac(!0,t.bath),l="street",c=null,h=0,f=0,d=70,_=!1,v=!0;const m=()=>u[l],p=()=>Fe("reduce").checked;Fe("reduce").checked=window.matchMedia("(prefers-reduced-motion: reduce)").matches;const g=W=>{Fe("announcement").textContent=W};function M(W){const[Z,de,pe]=W.pos,[H,q,ae]=W.look;return[Math.atan2(H-Z,ae-pe),Math.atan2(q-de,Math.hypot(H-Z,ae-pe))]}function x(){f=rs(f,-1.42,1.42),i.rotation.set(f,-h,0,"YXZ"),i.near=.02,i.far=245,i.fov=d,i.updateProjectionMatrix(),i.updateMatrixWorld(),o()}function b(W){c&&(c.zoomed=!0),_=!0,d=au(d+W),x()}function A(W){return o1(W,i.aspect,a)}function T([W,Z,de]){i.position.set(W,Z,-de)}function R(){const W=m();[h,f]=M(W),_=!1,d=A(l),x()}function y(W){c=null,l=W,T(m().pos),R(),G(),g("Estás en "+m().name)}function S(W){if(!v||c)return;const Z=m().edges[W];if(!Z)return;const de=Z.door&&!n.isOpen(Z.door)?.4:0;if(Z.door&&n.set(Z.door,!0),Z.to==="bathEntry"&&n.set("P-11",!0),p())return n.tick(1,!0),y(Z.to);_=!1;const pe=u[Z.to],H=[m().pos,...Z.via,pe.pos],q=H.slice(1).reduce((D,De,fe)=>D+Math.hypot(...De.map((Ee,Me)=>Ee-H[fe][Me])),0),[ae,xe]=M(pe),Se=Math.atan2(pe.pos[0]-m().pos[0],pe.pos[2]-m().pos[2]),Ve=(D,De)=>Math.atan2(Math.sin(D-De),Math.cos(D-De)),et=W==="s"?0:Ve(Se,h);c={points:H,to:Z.to,elapsed:-de,duration:rs(q/1.75,.83,2.85),yaw:h,pitch:f,turn:et,dy:Ve(ae,h+et),dp:xe-f,manual:!1,fov:d},Fe("travel").querySelector("span").textContent=pe.name,Fe("travel").querySelector("progress").value=0,G(),g("Hacia "+pe.name)}function C(W){if(!c)return;const Z=c;Z.elapsed+=W;const de=rs(Z.elapsed/Z.duration,0,1),pe=de*de*(3-2*de);T(a1(Z.points,pe)),Z.manual||(h=Z.yaw+Z.turn*ur.smoothstep(de,0,.42)+Z.dy*ur.smoothstep(de,.43,1),f=Z.pitch+Z.dp*pe),Z.zoomed||(d=ur.lerp(Z.fov,A(Z.to),pe)),Fe("travel").querySelector("progress").value=de,x(),de>=1&&(l=Z.to,c=null,G(),g("Estás en "+m().name))}function I(W,Z){c&&(c.manual=!0),h+=W,f+=Z,x()}const U=()=>window.dispatchEvent(new Event("layers"));function z(W){n.set(W,!n.isOpen(W)),g("Puerta de "+lc[W]+(n.isOpen(W)?" abierta":" cerrada")),X()}function F(){const W={day:[t,"atardecer","Atardecer","Volver al día"],task:[t,"tareas","Encender luz","Apagar luz"],appliances:[r.electrodomesticos,"visible","Ver equipos","Ocultar equipos"],tv:[t,"tv","Encender TV","Apagar TV"],shade:[t,"shade","Bajar persiana","Subir persiana"],grill:[t,"grill","Encender parrillera","Apagar parrillera"],tree:[r.anclajes,"visible","Mostrar guías","Ocultar guías"]},Z=m().feature;return!a&&Z!=="day"?W.day:W[Z]}function O(){return Object.values(m().edges).map(W=>W.door).filter(Boolean)}function X(){const W=Fe("actions"),Z=W.contains(document.activeElement)?document.activeElement.dataset.control:null;W.replaceChildren();const de=(H,q,ae)=>{const xe=document.createElement("button");xe.dataset.control=H,xe.textContent=q,xe.onclick=ae,W.append(xe),Z===H&&xe.focus({preventScroll:!0})};if(r.aberturas.visible)for(const H of O())de(H,(n.isOpen(H)?"Cerrar · ":"Abrir · ")+lc[H],()=>z(H));const pe=F();if(pe){const[H,q,ae,xe]=pe;de(q,H[q]?xe:ae,()=>{H[q]=!H[q],U(),X(),g(H[q]?ae:xe)})}}function G(){const W=m();Fe("location").textContent=W.name,Fe("places").setAttribute("aria-label","Elegir destino. Ahora en "+W.name),Fe("travel").hidden=!c,Fe("directions").hidden=Fe("actions").hidden=!!c,Fe("center").disabled=!!c;for(const de of fo("[data-step]")){const pe=de.dataset.step,H=W.edges[pe];if(de.hidden=!H,!H)continue;const q=u[H.to].name;de.querySelector("span").textContent=q,de.setAttribute("aria-label",cc[pe]+" · "+q)}const Z=W.images[0];Fe("thumb").hidden=!Z,Z&&(Fe("thumb").src=lu(Z)),Fe("render").querySelector("span").textContent=Z?"Ver render":"Galería",X()}for(const W of fo("[data-step]"))W.onclick=()=>S(W.dataset.step);for(const W of fo("[data-close]"))W.onclick=()=>W.closest("dialog").close();Fe("skip").onclick=()=>{c&&(n.tick(1,!0),y(c.to))},Fe("places").onclick=()=>{const W=Fe("destinations");W.replaceChildren();for(const Z of Object.values(u)){const de=document.createElement("button");de.textContent=Z.name,Z===m()&&de.setAttribute("aria-current","location"),de.onclick=()=>{Fe("map").close(),y(Z.id)},W.append(de)}Fe("map").showModal()},Fe("help").onclick=()=>{Fe("annex").checked=t.bath,Fe("evening").checked=t.atardecer,Fe("suite-control").hidden=!a,Fe("guide").showModal()},Fe("annex").onchange=()=>{t.bath=Fe("annex").checked,U()},Fe("evening").onchange=()=>{t.atardecer=Fe("evening").checked,U(),X()},Fe("reduce").onchange=()=>{c&&p()&&y(c.to)},Fe("center").onclick=()=>{c||R()},Fe("zoom-in").onclick=()=>b(-7),Fe("zoom-out").onclick=()=>b(7),Fe("switch").onclick=()=>{v=!v,document.body.classList.toggle("overview",!v),Fe("switch").querySelector("span").textContent=v?"Maqueta":"Recorrido",v?(s.stop(),y(l)):(c=null,s.start())},l1(m);const Q=new Map;let te=0;const oe=()=>{const[W,Z]=Q.values();return Math.hypot(W.x-Z.x,W.y-Z.y)};e.addEventListener("pointerdown",W=>{!v||W.button!==0||(e.setPointerCapture(W.pointerId),Q.set(W.pointerId,{x:W.clientX,y:W.clientY}),te=Q.size>1?100:0)}),e.addEventListener("pointermove",W=>{const Z=Q.get(W.pointerId);if(!Z||!v)return;const de=Q.size===2?oe():0,pe=W.clientX-Z.x,H=W.clientY-Z.y;te+=Math.hypot(pe,H),Z.x=W.clientX,Z.y=W.clientY,de?b((de-oe())*.16):Q.size===1&&I(-pe*d*61e-6,H*d*61e-6)}),e.addEventListener("pointerup",W=>{var H,q;if(!Q.delete(W.pointerId)||c||!v||te>7)return;const Z=new Hd;Z.setFromCamera(new ce(2*W.clientX/innerWidth-1,1-2*W.clientY/innerHeight),i);const de=[];for(const ae of Object.values(r))ae.traverseVisible(xe=>{xe.isMesh&&de.push(xe)});const pe=(H=Z.intersectObjects(de,!1)[0])==null?void 0:H.object;if(pe!=null&&pe.userData.door&&O().includes(pe.userData.door))z(pe.userData.door);else if(["Televisor","V-06","Equipos","Brasas"].includes(pe==null?void 0:pe.name)){const ae={Televisor:"tv","V-06":"shade",Equipos:"visible",Brasas:"grill"}[pe.name];(q=Fe("actions").querySelector('[data-control="'+ae+'"]'))==null||q.click()}});for(const W of["pointercancel","lostpointercapture"])e.addEventListener(W,Z=>Q.delete(Z.pointerId));return e.addEventListener("wheel",W=>{v&&(W.preventDefault(),b(rs(W.deltaY*.045,-9,9)))},{passive:!1}),window.addEventListener("keydown",W=>{if(!v||W.ctrlKey||W.altKey||W.metaKey||document.querySelector("dialog[open]")||W.target.matches("select,input,textarea"))return;const Z=W.key.toLowerCase();if(Object.hasOwn(cc,Z))W.repeat||S(Z);else if(Z==="arrowleft")I(-.1,0);else if(Z==="arrowright")I(.1,0);else if(Z==="arrowup")I(0,.09);else if(Z==="arrowdown")I(0,-.09);else if(Z==="+"||Z==="=")b(-5);else if(Z==="-")b(5);else if(Z==="r"&&!c)R();else if(Z==="home")y("street");else return;W.preventDefault()}),y(l),{active:()=>v,tick:C,reduced:p,resize(){!c&&!_&&(d=A(l)),x()},changeMode(W,Z){const de=a!==W;a=W;const pe=ac(a,Z);for(;!pe[l];)l=u[l].edges.s.to;u=pe,v&&(c||m().pos.some((H,q)=>Math.abs(H-[i.position.x,i.position.y,-i.position.z][q])>.001)?y(l):(de&&!_&&(d=A(l),x()),G()))}}}const rn=new Uc,li=new Ft(55,1,.025,250),Pn=new w_({canvas:document.querySelector("canvas"),antialias:!0}),Tr=Hn.terreno_y_exterior,u1=Hn.niveles[0],h1=Cg(Hn.materiales,Tr.terreno,Math.min(4,Pn.capabilities.getMaxAnisotropy())),sn={},cu=new In,kn=ng(tu),d1=vg(rn,Pn),f1=xg(rn,kn),kt={atardecer:!1,ambiental:!0,tareas:!0,piso:"120 × 120",bath:!0,tv:!1,shade:!0},Fa=Pg(),uc=new Set;let Oa="moderno",ca,Bi=!0,pn;function uu(i,e,t){if(!sn[i]){const r=new nn;r.name=i,r.visible=i!=="anclajes",rn.add(r),sn[i]=r}const n=new Map;for(const{id:r,mat:s,xyz:o,leaf:a,normals:u}of e){if(t==="actual"&&i==="muros"&&r==="REJ-C")continue;const l=s==="MAT-017"&&(o[5]-o[2])*(o[6]-o[0])-(o[3]-o[0])*(o[8]-o[2])<0,c=[r,s,l,a].join("/");n.has(c)||n.set(c,{id:r,mat:s,reverse:l,leaf:a,positions:[],smooth:[]});const h=n.get(c);u&&h.smooth.push([h.positions.length,u]),h.positions.push(...o)}for(const{id:r,mat:s,reverse:o,leaf:a,positions:u,smooth:l}of n.values()){const c=new Tt;c.setAttribute("position",new rt(u,3)),c.computeVertexNormals(),Tg(c);for(const[_,v]of l)c.attributes.normal.array.set(v,_);const h=i==="terreno"&&s in Tr.terreno.pesos_actual,f=kn[s]??h1(s,t==="actual",h,o);i==="vegetacion"&&t==="actual"&&(f.side=It);const d=new ct(c,f);d.castShadow=i!=="terreno"&&!f.transparent&&!f.transmission,d.receiveShadow=!0,d.name=r,d.userData={mat:s,mode:t==="actual"?"actual":"moderno",variant:t},a&&Fa.register(d,a),sn[i].add(d)}}function hu(i){if(uc.has(i))return;const e=i==="actual"?{...ru(Hn),aberturas:Ag(u1,Hn.materiales),cielos_rasos:yg(Hn),vegetacion:bg(Tr)}:mg(Hn,tu,i==="suite");if(i==="actual"){e.instalaciones=[];for(const t of Tr.instalaciones){const n=ot(e.instalaciones,t.id);for(let r=1;r<t.recorrido_xyz.length;r++)n.rod(t.material,t.recorrido_xyz[r-1],t.recorrido_xyz[r],t.diametro)}}for(const[t,n]of Object.entries(e))uu(t,n,i);uc.add(i)}hu("suite");uu("instalaciones",[],"actual");for(const i of["pisos","muros","cubiertas"])cu.expandByObject(sn[i]);const hc=new In().setFromObject(rn),p1=Rg(rn,Pn,hc.getCenter(new L),hc.getSize(new L).length()),dc=Ig(rn),du=Dg(Tr);rn.add(du);const fu=kn.negro.clone();fu.emissive.setHex(5414337);function m1(){const i=Oa==="moderno",e=i?kt.bath?"suite":"paso":"actual",t=ca!==e;ca=e,hu(e);for(const n of Object.values(sn))for(const r of n.children)r.visible=r.userData.variant===e,r.visible&&(r.name==="Televisor"&&(r.material=kt.tv?fu:kn.negro),r.name==="V-06"&&r.userData.mat==="visillo"&&(r.visible=kt.shade));du.visible=sn.vegetacion.visible,dc.group.visible=sn.terreno.visible,dc.update(kt.atardecer),kn.porcelana.map.repeat.y=1/(kt.piso==="120 × 240"?2.4:1.2),kn.carbon.emissive.setHex(kt.grill?16731656:0),kn.luz.emissiveIntensity=kt.ambiental?1.2:0,kn.tarea.emissiveIntensity=kt.tareas?1.1:0,p1(i,kt),d1(i,kt,sn),t&&(pn==null||pn.changeMode(i,kt.bath)),Bi=!0}function pu(i){Oa=i,document.body.dataset.scene=i;for(const e of document.querySelectorAll("[data-mode]"))e.tagName==="BUTTON"&&e.setAttribute("aria-pressed",String(e.dataset.mode===i));window.dispatchEvent(new Event("layers"))}for(const i of document.querySelectorAll("button[data-mode]"))i.onclick=()=>pu(i.dataset.mode);window.addEventListener("layers",m1);pu(Oa);function mu(){Pn.setPixelRatio(Math.min(devicePixelRatio,2)),Pn.setSize(innerWidth,innerHeight,!1),li.aspect=innerWidth/innerHeight,li.updateProjectionMatrix(),Bi=!0}mu();const Ss=s1(li,Pn.domElement,sn,J_(Hn),cu,kt),_u=()=>{Bi=!0};pn=c1({camera:li,canvas:Pn.domElement,options:kt,doors:Fa,layers:sn,navigation:Ss,invalidate:_u});window.addEventListener("resize",()=>{mu(),pn.active()?pn.resize():Ss.resize()});Ss.orbit.addEventListener("change",_u);let fc=0;Pn.setAnimationLoop(i=>{const e=Math.min(.08,Math.max(0,(i-fc)/1e3));fc=i,Fa.tick(e,pn.reduced())&&(Bi=!0),pn.active()?pn.tick(e):Ss.orbit.update(),Bi&&(rn.fog.near=pn.active()?24:Math.max(24,li.position.length()+12),rn.fog.far=rn.fog.near+116,f1(li,ca==="suite"&&sn.mobiliario.visible),Pn.render(rn,li),Bi=!1)});
